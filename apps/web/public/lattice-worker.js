/* Living Lattice · one renderer for OffscreenCanvas and the main-thread fallback.
 * All times are illustrative. The origin is the centre of the live HTML grid. */
(() => {
  'use strict';

  const SILVER = '#f0efea';
  const GOLD = '#d9a441';
  const CORAL = '#e05a47';
  const LEVELS = [.025, .065, .11, .17];
  const ROUND = 2000;
  const SEAL = 1360;
  const TRAVEL = 340;
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  // Perimeter first, then the two gold contacts on the diagonal.
  const ORDER = [0, 1, 2, 3, 7, 11, 14, 13, 12, 8, 4, 5, 6, 9, 10, 15];
  const clamp = n => Math.max(0, Math.min(1, n));

  function attach(canvas, post) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return () => {};
    const raf = typeof requestAnimationFrame === 'function'
      ? cb => requestAnimationFrame(cb)
      : cb => setTimeout(() => cb(performance.now()), 16);
    const cancel = typeof cancelAnimationFrame === 'function'
      ? id => cancelAnimationFrame(id) : id => clearTimeout(id);
    let box;
    let pitch;
    let cells = [];
    let paths = [];
    let online = [];
    let count = 0;
    let valid = false;
    let running = false;
    let pointer = null;
    let pulse = null;
    let frame = null;
    let previous = null;
    let elapsed = 0;
    let lastPhase = -1;

    // Geometry and edge attenuation are invariant between resizes. No cells behind text.
    function layout(msg) {
      box = msg;
      const { width, height, dpr, size, cx, cy, left, top, bottom } = box;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, cx * dpr, cy * dpr);
      pitch = Math.round(size / 10);
      cells = [];
      if (!pitch) return;
      const edge = size / 2;
      for (let r = Math.ceil((top - cy) / pitch); r <= (bottom - cy) / pitch; r++) {
        for (let c = Math.ceil((left - cx) / pitch); c <= (width - cx) / pitch; c++) {
          const x = c * pitch;
          const y = r * pitch;
          const depth = Math.max(Math.abs(x), Math.abs(y)) - edge;
          if (depth < pitch * .7) continue;
          const margin = Math.min(x + cx - left, width - cx - x, y + cy - top, bottom - cy - y);
          const fade = clamp((margin - pitch * .4) / (pitch * 2.5)) * clamp(1.55 - depth / (pitch * 10));
          if (!fade) continue;
          cells.push({
            x, y, c, r, fade, depth: depth / pitch,
            threshold: (BAYER[(r & 3) * 4 + (c & 3)] + .5) / 16,
            waveA: Math.hypot(c - 5, r + 4) * .82,
            waveB: Math.hypot(c + 7, r - 2) * .82,
          });
        }
      }
      paths = ORDER.map(trace);
    }

    // Eight lanes per side. Inner contacts are reached through the gaps between rows.
    function trace(index) {
      const { size, cx, width, left } = box;
      const row = index >> 2;
      const col = index & 3;
      const side = col < 2 ? -1 : 1;
      const vertical = row < 2 ? -1 : 1;
      const inner = col === 1 || col === 2;
      const unit = size / 56; // four 11-unit contacts, three 4-unit gaps
      const edge = size / 2;
      const room = (side < 0 ? cx - left : width - cx) - edge;
      const span = Math.max(1, Math.min(room - 8, size * .96));
      const y = (row - 1.5) * 15 * unit;
      const lane = inner ? y + vertical * 7.5 * unit : y;
      const x = inner ? side * 7.5 * unit : side * edge;
      const reach = (inner ? .68 : .92) + (row % 2) * .08;
      const pin = side * (edge + span * reach);
      const bend = side * (edge + span * (inner ? .28 : .47));
      const origin = lane + vertical * (inner ? 2 : -2) * unit;
      const points = [[pin, origin], [bend, origin], [bend, lane], [x, lane]];
      if (inner) points.push([x, lane - vertical * 2 * unit]);
      let length = 0;
      const wire = new Path2D();
      wire.moveTo(pin, origin);
      for (let i = 1; i < points.length; i++) {
        const [px, py] = points[i - 1];
        const [nx, ny] = points[i];
        length += Math.abs(nx - px) + Math.abs(ny - py);
        points[i].push(length);
        wire.lineTo(nx, ny);
      }
      return { index, points, length, wire, gold: index === 10 || index === 15 };
    }

    function field(phase) {
      const t = elapsed / 810;
      const wavefront = (phase - SEAL - 80) / 60;
      const side = Math.round(pitch * .71);
      const inset = Math.floor(side / 2);
      const decay = pulse ? (elapsed - pulse.start) / 48 : 0;
      if (decay > 12) pulse = null;
      for (const cell of cells) {
        const { x, y, fade, depth, waveA, waveB, threshold } = cell;
        const wave = .5 + .25 * (Math.cos(waveA - t) + Math.cos(waveB + t * .77));
        const level = Math.floor(wave * wave * 3 + threshold);
        let opacity = LEVELS[level];
        let color = valid ? SILVER : CORAL;
        if (running && wavefront >= 0) {
          const ring = Math.max(0, 1 - Math.abs(wavefront - depth) / 1.4);
          if (ring) {
            opacity += ring * .5 * clamp(1 - depth / 10);
            color = GOLD;
          }
        }
        if (pulse) {
          const d = Math.max(Math.abs(x - pulse.x), Math.abs(y - pulse.y)) / pitch;
          const ripple = clamp(1 - Math.abs(d - decay) / 1.5) * (1 - decay / 12);
          if (ripple > 0) {
            color = GOLD;
            opacity += ripple * .48;
          }
        }
        if (pointer) {
          const col = cell.c - pointer.c + 1;
          const row = cell.r - pointer.r + 1;
          if (col >= 0 && row >= 0 && col < 4 && row < 4) {
            const index = row * 4 + col;
            color = index === 10 || index === 15 ? GOLD : SILVER;
            opacity = online[index] ? .46 : .025;
          }
        }
        ctx.globalAlpha = opacity * fade;
        ctx.fillStyle = color;
        ctx.fillRect(x - inset, y - inset, side, side);
      }
    }

    // Keep the first seal entirely inside the breathing room above the controls.
    function seal(phase) {
      const p = (phase - SEAL) / 360;
      if (p < 0 || p >= 1) return;
      const radius = box.size / 2 + 4 + pitch * (1 - (1 - p) ** 2);
      ctx.globalAlpha = .84 * (1 - p);
      ctx.strokeStyle = GOLD;
      ctx.strokeRect(-radius, -radius, radius * 2, radius * 2);
    }

    // Traverse by distance, so packets keep their speed when turning a corner.
    function packet(path, progress) {
      const distance = progress * path.length;
      const points = path.points;
      let [x, y] = points[0];
      let start = 0;
      ctx.beginPath();
      ctx.moveTo(x, y);
      for (let i = 1; i < points.length; i++) {
        const [tx, ty, end] = points[i];
        const f = Math.min(1, (distance - start) / (end - start));
        x += (tx - x) * f;
        y += (ty - y) * f;
        ctx.lineTo(x, y);
        if (distance <= end) break;
        start = end;
      }
      ctx.globalAlpha = .66;
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.fillRect(x - 2.5, y - 2.5, 5, 5);
    }

    function draw() {
      if (!box || !pitch || !online.length) return;
      const phase = elapsed % ROUND;
      if (phase < lastPhase) lastPhase = -1;
      ctx.clearRect(-box.cx, -box.cy, box.width, box.height);
      field(phase);
      let rank = 0;
      for (const path of paths) {
        const { index, wire, points, gold } = path;
        const active = online[index];
        const [x, y] = points[0];
        const arrival = 380 + rank * 900 / Math.max(1, count - 1);
        const arrived = running && phase >= arrival && phase < SEAL;
        ctx.fillStyle = ctx.strokeStyle = !valid ? CORAL : gold ? GOLD : SILVER;
        ctx.globalAlpha = active ? (arrived ? .44 : .22) : .11;
        ctx.stroke(wire);
        ctx.globalAlpha = active ? .88 : .4;
        if (!active) {
          ctx.strokeRect(x - 2.5, y - 2.5, 5, 5);
          continue;
        }
        ctx.fillRect(x - 3, y - 3, 6, 6);
        rank++;
        if (!running) continue;
        if (phase >= arrival - TRAVEL && phase < arrival) {
          packet(path, 1 - (arrival - phase) / TRAVEL);
        }
        if (phase >= arrival && lastPhase < arrival) post({ type: 'arrive', index });
      }
      if (running && phase >= SEAL) {
        seal(phase);
        if (lastPhase < SEAL && online[10] && online[15]) post({ type: 'seal', index: 15 });
      }
      lastPhase = phase;
    }

    function tick(now) {
      if (previous !== null) elapsed += Math.min(now - previous, 64) * box.tempo;
      previous = now;
      draw();
      frame = raf(tick);
    }

    return msg => {
      if (msg.type === 'layout') layout(msg);
      if (msg.type === 'pointer') {
        pointer = running && msg.x !== null && pitch ? {
          c: Math.floor((msg.x - box.cx) / pitch),
          r: Math.floor((msg.y - box.cy) / pitch),
        } : null;
        return;
      }
      if (msg.type === 'pulse') {
        if (running) pulse = { x: msg.x - box.cx, y: msg.y - box.cy, start: elapsed };
        return;
      }
      if (msg.type === 'state') {
        const changed = msg.state.some((on, i) => on !== online[i]);
        online = msg.state;
        count = online.filter(Boolean).length;
        valid = msg.valid;
        running = msg.animate && valid;
        if (changed) {
          elapsed = 0;
          lastPhase = -1;
        }
        if (!running) {
          pointer = pulse = previous = null;
          if (frame !== null) cancel(frame);
          frame = null;
        }
      }
      draw();
      if (running && frame === null) frame = raf(tick);
    };
  }

  if (typeof document !== 'undefined') {
    window.QtnLatticeRenderer = attach;
  } else {
    self.onmessage = ({ data }) => {
      const handle = attach(data.canvas, msg => self.postMessage(msg));
      self.onmessage = event => handle(event.data);
      self.postMessage({ type: 'ready' });
    };
  }
})();
