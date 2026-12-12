/* The HTML grid owns signing state. Worker and inline renderers only illustrate it. */
(() => {
  'use strict';

  const hero = document.querySelector('.hero');
  const grid = document.getElementById('quorum-grid');
  let canvas = hero?.querySelector('canvas');
  if (!hero || !grid || !canvas) return;

  const stage = hero.querySelector('.quorum-art');
  const copy = hero.querySelector('.hero-copy');
  const controls = hero.querySelector('.quorum-actions');
  const nodes = [...grid.querySelectorAll('.share-btn')];
  const bridge = grid.querySelector('.lattice-bridge');
  nodes.forEach((node, i) => node.style.setProperty('--i', i));
  document.querySelectorAll('.brand-q .q-share').forEach((node, i) => node.style.setProperty('--i', i));
  const tempo = parseFloat(getComputedStyle(hero).getPropertyValue('--motion-tempo')) || 1;
  let visible = true;
  let started = false;
  let transferred = false;
  let send;
  let state;
  let valid;
  let animate;
  const impacts = new Set();

  // Position every trace relative to the real grid, including after a language change.
  function layout() {
    const box = canvas.getBoundingClientRect();
    const q = grid.getBoundingClientRect();
    const text = copy.getBoundingClientRect();
    const stacked = text.bottom <= q.top;
    send({
      type: 'layout', width: box.width, height: box.height, size: q.width,
      cx: q.left - box.left + q.width / 2,
      cy: q.top - box.top + q.height / 2,
      left: stacked ? 0 : Math.max(0, text.right - box.left),
      top: stacked ? Math.max(0, text.bottom - box.top) : 0,
      bottom: controls.getBoundingClientRect().top - box.top,
      dpr: Math.min(devicePixelRatio || 1, 2),
      tempo,
    });
  }

  function sync() {
    animate = visible && !document.hidden && document.documentElement.dataset.motion === 'on';
    if (!animate || !valid) {
      for (const effect of impacts) effect.cancel();
      impacts.clear();
    }
    send({ type: 'state', state, valid, animate });
  }

  function receive({ type, index }) {
    if (!animate || !valid || !state[index] || typeof grid.animate !== 'function') return;
    // Short mechanical detents on packet arrival. Keep keyboard focus rings at rest.
    const seal = type === 'seal';
    const target = seal ? bridge : nodes[index];
    if (target.matches(':focus-visible')) return;
    const effect = target.animate(
      seal ? [{ opacity: .4 }, { opacity: 1 }]
        : [{ scale: '1' }, { scale: '.9', offset: .32 }, { scale: '1' }],
      { duration: seal ? 260 : 210, easing: 'ease-out' }
    );
    impacts.add(effect);
    effect.onfinish = () => impacts.delete(effect);
  }

  function start(post) {
    send = post;
    state = nodes.map(node => node.getAttribute('aria-pressed') === 'true');
    valid = grid.closest('aside').dataset.valid === 'true';
    layout();
    sync();
    if (started) return;
    started = true;

    const observer = new ResizeObserver(layout);
    for (const el of [hero, stage, copy, grid, controls]) observer.observe(el);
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
      valid = event.detail.valid;
      sync();
    });

    // Pointer coordinates are canvas-local. Never capture a drag or a tap on a control.
    function point(event, type) {
      if (!animate || !valid) return;
      const box = canvas.getBoundingClientRect();
      send({ type, x: event.clientX - box.left, y: event.clientY - box.top });
    }
    hero.addEventListener('pointermove', event => {
      if (event.pointerType !== 'touch') point(event, 'pointer');
    }, { passive: true });
    hero.addEventListener('pointerleave', () => send({ type: 'pointer', x: null }));
    hero.addEventListener('click', event => {
      if (event.target.closest('.hero-copy, .quorum-actions, a, button') || !window.getSelection()?.isCollapsed) return;
      point(event, 'pulse');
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
      start(window.QtnLatticeRenderer(canvas, receive));
      return;
    }
    const script = document.createElement('script');
    script.src = '/lattice-worker.js';
    script.onload = () => start(window.QtnLatticeRenderer(canvas, receive));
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
      worker.onmessage = ({ data }) => {
        if (data.type === 'ready') start(msg => worker.postMessage(msg));
        else receive(data);
      };
      worker.postMessage({ type: 'init', canvas: surface }, [surface]);
    } catch {
      worker?.terminate();
      inline();
    }
  } else inline();
})();
