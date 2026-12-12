//! One absolute deadline across every partial TCP read/write, including
//! the prefix and body of a length-delimited frame.
use std::{
    io::{self, Read, Write},
    net::TcpStream,
    time::{Duration, Instant},
};

pub(crate) struct Timed<'a> {
    socket: &'a mut TcpStream,
    deadline: Instant,
}
impl<'a> Timed<'a> {
    pub fn until(socket: &'a mut TcpStream, deadline: Instant) -> Self {
        Self { socket, deadline }
    }
    pub fn for_duration(socket: &'a mut TcpStream, limit: Duration) -> Self {
        Self::until(socket, Instant::now() + limit)
    }
    fn remaining(&self) -> io::Result<Duration> {
        let left = self.deadline.saturating_duration_since(Instant::now());
        if left.is_zero() {
            Err(io::ErrorKind::TimedOut.into())
        } else {
            Ok(left)
        }
    }
}
impl Read for Timed<'_> {
    fn read(&mut self, buf: &mut [u8]) -> io::Result<usize> {
        self.socket.set_read_timeout(Some(self.remaining()?))?;
        self.socket.read(buf)
    }
}
impl Write for Timed<'_> {
    fn write(&mut self, buf: &[u8]) -> io::Result<usize> {
        self.socket.set_write_timeout(Some(self.remaining()?))?;
        self.socket.write(buf)
    }
    fn flush(&mut self) -> io::Result<()> {
        self.socket.flush()
    }
}

#[test]
fn partial_io_does_not_renew_the_budget() {
    use std::net::TcpListener;
    let listener = TcpListener::bind("127.0.0.1:0").unwrap();
    let mut client = TcpStream::connect(listener.local_addr().unwrap()).unwrap();
    let (mut server, _) = listener.accept().unwrap();
    client.write_all(b"ab").unwrap();
    let mut io = Timed::for_duration(&mut server, Duration::from_millis(100));
    let mut byte = [0];
    io.read_exact(&mut byte).unwrap();
    io.deadline = Instant::now();
    assert_eq!(
        io.read(&mut byte).unwrap_err().kind(),
        io::ErrorKind::TimedOut
    );
    assert_eq!(io.write(b"x").unwrap_err().kind(), io::ErrorKind::TimedOut);
}
