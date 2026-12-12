/* Living Lattice is confined to the root signing demo, with no document-wide scroll work. */
(() => {
  'use strict';

  const stage = document.querySelector('.quorum-art');
  const grid = document.getElementById('quorum-grid');
  let canvas = stage?.querySelector('canvas');
  if (!stage || !grid || !canvas) return;

  let visible = true;
  let send;
  let started = false;
  let transferred = false;
  let state = [...grid.querySelectorAll('button')].map(button => button.getAttribute('aria-pressed') === 'true');

  function layout() {
    const box = canvas.getBoundingClientRect();
    send({
      type: 'layout',
      width: box.width,
      height: box.height,
      size: grid.getBoundingClientRect().width,
      dpr: Math.min(devicePixelRatio || 1, 2),
    });
  }

  function sync() {
    send({
      type: 'state',
      state,
      animate: visible && !document.hidden && document.documentElement.dataset.motion === 'on',
    });
  }

  function start(post) {
    send = post;
    layout();
    sync();
    if (started) return;
    started = true;
    new ResizeObserver(layout).observe(stage);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        sync();
      }).observe(stage);
    }
    document.addEventListener('visibilitychange', sync);
    document.addEventListener('qtn:motion', sync);
    document.addEventListener('qtn:quorum', event => {
      state = event.detail.state.map(Boolean);
      sync();
    });
  }

  function resetCanvas() {
    if (!transferred) return;
    const replacement = canvas.cloneNode();
    canvas.replaceWith(replacement);
    canvas = replacement;
    transferred = false;
  }

  function inline() {
    resetCanvas();
    if (typeof window.QtnLatticeRenderer === 'function') {
      start(window.QtnLatticeRenderer(canvas));
      return;
    }
    const script = document.createElement('script');
    script.src = '/lattice-worker.js';
    script.onload = () => start(window.QtnLatticeRenderer(canvas));
    document.head.append(script);
  }

  // A transferred canvas cannot be reused on the main thread.
  if ('Worker' in window && 'transferControlToOffscreen' in canvas) {
    let worker;
    try {
      worker = new Worker('/lattice-worker.js');
      worker.onerror = () => {
        worker.terminate();
        inline();
      };
      const surface = canvas.transferControlToOffscreen();
      transferred = true;
      worker.onmessage = () => start(msg => worker.postMessage(msg));
      worker.postMessage({ type: 'init', canvas: surface }, [surface]);
    } catch {
      worker?.terminate();
      inline();
    }
  } else inline();
})();
