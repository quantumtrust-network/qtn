/* Shared OffscreenCanvas / inline renderer. The buttons and signing state live in HTML. */
(() => {
  'use strict';

  function attach(canvas) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return () => {};
    let width = 0;
    let height = 0;
    let size = 0;
    let state = [];
    let timer = null;
    let time = 0;

    function field() {
      const pitch = size / 14;
      const cols = Math.ceil(width / pitch / 2);
      const rows = Math.ceil(height / pitch / 2);
      ctx.fillStyle = '#a4aab6';
      for (let x = -cols; x <= cols; x++) {
        for (let y = -rows; y <= rows; y++) {
          if (Math.abs(x) < 8 && Math.abs(y) < 8) continue;
          const wave = Math.cos(x * .4 + time) + Math.sin(y * .53 - time);
          ctx.globalAlpha = .18 + Math.round(wave) * .04;
          ctx.fillRect(Math.round(x * pitch) - 1, Math.round(y * pitch) - 1, 2, 2);
        }
      }
    }

    // Each row has a trace on each side. Only active shares send a pulse.
    function traces(valid) {
      const pitch = size / 14;
      for (const side of [-1, 1]) {
        for (let row = 0; row < 4; row++) {
          const index = row * 4 + (side < 0 ? 0 : 3);
          const start = side * size / 2;
          const y = (row - 1.5) * 3.75 * pitch;
          const bend = start + side * pitch * (row % 2 ? 3 : 2);
          const end = side * width / 2;
          const offset = (row < 2 ? -1 : 1) * pitch;
          ctx.beginPath();
          ctx.moveTo(start, y);
          ctx.lineTo(bend, y);
          ctx.lineTo(bend, y + offset);
          ctx.lineTo(end, y + offset);
          ctx.globalAlpha = state[index] ? .32 : .16;
          ctx.strokeStyle = '#8b93a3';
          ctx.stroke();
          if (!state[index]) continue;
          const x = bend + (end - bend) * ((time * .16 + index * .17) % 1);
          ctx.globalAlpha = .8;
          ctx.fillStyle = valid ? (index === 15 ? '#d9a441' : '#f0efea') : '#e05a47';
          ctx.fillRect(Math.round(x) - 2, Math.round(y + offset) - 2, 4, 4);
        }
      }
    }

    function draw() {
      if (!size) return;
      ctx.clearRect(-width / 2, -height / 2, width, height);
      field();
      traces(state.filter(Boolean).length >= 11);
    }

    return msg => {
      if (msg.type === 'layout') {
        ({ width, height, size } = msg);
        canvas.width = Math.round(width * msg.dpr);
        canvas.height = Math.round(height * msg.dpr);
        ctx.setTransform(msg.dpr, 0, 0, msg.dpr, canvas.width / 2, canvas.height / 2);
      } else if (msg.type === 'state') {
        state = msg.state;
        clearInterval(timer);
        if (msg.animate && state.filter(Boolean).length >= 11) {
          timer = setInterval(() => {
            time += 1 / 24;
            draw();
          }, 1000 / 24);
        }
      }
      draw();
    };
  }

  if (typeof document !== 'undefined') {
    window.QtnLatticeRenderer = attach;
  } else {
    self.onmessage = ({ data }) => {
      const handle = attach(data.canvas);
      self.onmessage = event => handle(event.data);
      self.postMessage('ready');
    };
  }
})();
