/* Interactive Halftone Canvas Background — GDG RVCE M3 Expressive Edition
   Crash-proof, on-demand RAF: sleeps at 0% CPU/GPU when idle or tab hidden.
   Modes: dots (default), topo, field, waves, off. */
(function (root) {
  'use strict';

  const SEED_PALETTES = {
    blue:   { dark: ['#A8C7FA', '#81C995', '#FDD663', '#F28B82'], light: ['#1A73E8', '#188038', '#E37400', '#D93025'] },
    green:  { dark: ['#81C995', '#A8C7FA', '#FDD663', '#F28B82'], light: ['#188038', '#1A73E8', '#E37400', '#D93025'] },
    yellow: { dark: ['#FDD663', '#F28B82', '#81C995', '#A8C7FA'], light: ['#E37400', '#D93025', '#188038', '#1A73E8'] },
    red:    { dark: ['#F28B82', '#FDD663', '#A8C7FA', '#81C995'], light: ['#D93025', '#E37400', '#1A73E8', '#188038'] },
  };

  let canvas = null;
  let ctx = null;
  let rafId = null;
  let mode = 'dots';
  let seed = 'blue';
  let theme = 'dark';
  let width = 0;
  let height = 0;
  let dpr = 1;
  let reducedMotion = false;
  let resizeTimer = null;

  const pointer = { x: -9999, y: -9999, energy: 0, lastMove: 0, active: false };
  const ripples = [];

  function init(canvasEl, opts) {
    canvas = canvasEl;
    if (!canvas) return;
    try {
      ctx = canvas.getContext('2d', { alpha: true });
    } catch (e) {
      ctx = null;
      return;
    }
    if (!ctx) return;

    mode = (opts && opts.mode) || 'dots';
    seed = (opts && opts.seed) || 'blue';
    theme = (opts && opts.theme) || 'dark';
    reducedMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    resize();
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 120);
    }, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', () => { pointer.active = false; }, { passive: true });
    window.addEventListener('click', onClick, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop();
      else if (mode !== 'off' && mode !== 'dots' && !reducedMotion) start();
    });

    renderOnceOrStart();
  }

  function renderOnceOrStart() {
    if (!ctx) return;
    if (mode === 'off') {
      stop();
      ctx.clearRect(0, 0, width, height);
      return;
    }
    if (reducedMotion || mode === 'dots') {
      stop();
      drawFrame(performance.now());
      return;
    }
    start();
  }

  function setOptions(opts) {
    if (opts.mode !== undefined) mode = opts.mode;
    if (opts.seed !== undefined) seed = opts.seed;
    if (opts.theme !== undefined) theme = opts.theme;
    renderOnceOrStart();
  }

  function resize() {
    if (!canvas || !ctx) return;
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = Math.max(1, window.innerWidth || 1280);
    height = Math.max(1, window.innerHeight || 720);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    renderOnceOrStart();
  }

  function wake() {
    if (!ctx || mode === 'off' || reducedMotion || document.hidden) return;
    if (!rafId) start();
  }

  function onPointerMove(e) {
    if (e.pointerType === 'touch') return;
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.lastMove = performance.now();
    pointer.active = true;
    if (mode === 'dots' || mode === 'field') wake();
  }

  function onClick(e) {
    if (mode !== 'dots' || reducedMotion) return;
    if (e.target && e.target.closest('button, input, select, a, .modal')) return;
    ripples.push({ x: e.clientX, y: e.clientY, born: performance.now(), colorIdx: ripples.length % 4 });
    if (ripples.length > 3) ripples.shift();
    wake();
  }

  function getBaseDotColor() {
    return theme === 'light' ? 'rgba(23, 28, 38, 0.12)' : 'rgba(232, 237, 248, 0.11)';
  }

  function getAccents() {
    const pal = SEED_PALETTES[seed] || SEED_PALETTES.blue;
    return theme === 'light' ? pal.light : pal.dark;
  }

  function renderDots(now) {
    const spacing = width < 768 ? 38 : 34;
    const baseR = 1.25;
    const accents = getAccents();
    const baseColor = getBaseDotColor();

    const idleMs = now - pointer.lastMove;
    const targetEnergy = (pointer.active && idleMs < 2400) ? 1 : 0;
    pointer.energy += (targetEnergy - pointer.energy) * 0.1;
    if (pointer.energy < 0.005 && targetEnergy === 0) pointer.energy = 0;

    for (let i = ripples.length - 1; i >= 0; i--) {
      if (now - ripples[i].born > 1200) ripples.splice(i, 1);
    }

    const buckets = [[], [], [], [], []];
    const radius = width < 768 ? 130 : 175;
    const r2 = radius * radius;
    const activePointer = pointer.energy > 0.008;
    const hasRipples = ripples.length > 0;

    for (let y = spacing * 0.5; y < height; y += spacing) {
      for (let x = spacing * 0.5; x < width; x += spacing) {
        let boost = 0;
        let bucketIdx = 0;

        if (activePointer) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < r2) {
            const dist = Math.sqrt(d2);
            const falloff = 1 - dist / radius;
            boost = falloff * pointer.energy * 1.45;
            if (falloff * pointer.energy > 0.3) {
              bucketIdx = 1 + (Math.abs(Math.floor((x + y) / spacing)) % 4);
            }
          }
        }

        if (hasRipples) {
          for (let i = 0; i < ripples.length; i++) {
            const rp = ripples[i];
            const age = (now - rp.born) / 1200;
            const ringR = age * 320;
            const dist = Math.hypot(x - rp.x, y - rp.y);
            const band = Math.abs(dist - ringR);
            if (band < 38) {
              const f = (1 - band / 38) * (1 - age);
              if (f > 0.15) {
                boost = Math.max(boost, f * 2.1);
                bucketIdx = 1 + rp.colorIdx;
              }
            }
          }
        }

        buckets[bucketIdx].push(x, y, baseR + boost * 1.3);
      }
    }

    for (let b = 0; b < 5; b++) {
      const arr = buckets[b];
      if (!arr.length) continue;
      ctx.beginPath();
      for (let i = 0; i < arr.length; i += 3) {
        const x = arr[i], y = arr[i + 1], r = arr[i + 2];
        ctx.moveTo(x + r, y);
        ctx.arc(x, y, r, 0, Math.PI * 2);
      }
      if (b === 0) {
        ctx.fillStyle = baseColor;
        ctx.globalAlpha = 1;
      } else {
        ctx.fillStyle = accents[b - 1];
        ctx.globalAlpha = theme === 'light' ? 0.42 : 0.48;
      }
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Sleep cleanly at 0% CPU/GPU once animation settles
    return activePointer || hasRipples;
  }

  function renderTopo(now) {
    const t = now * 0.00022;
    const accents = getAccents();
    ctx.lineWidth = 1;
    const bands = 8;
    for (let i = 0; i < bands; i++) {
      ctx.beginPath();
      const baseY = (height / (bands + 1)) * (i + 1);
      for (let x = 0; x <= width; x += 32) {
        const y = baseY + Math.sin(x * 0.0045 + t + i * 0.65) * 24 + Math.cos(x * 0.002 - t * 0.8 + i) * 12;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = i % 3 === 0 ? accents[0] : getBaseDotColor();
      ctx.globalAlpha = i % 3 === 0 ? (theme === 'light' ? 0.14 : 0.16) : 0.6;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    return true;
  }

  function renderField(now) {
    const spacing = width < 768 ? 48 : 42;
    const t = now * 0.0005;
    const accents = getAccents();
    const idleMs = now - pointer.lastMove;
    const targetEnergy = (pointer.active && idleMs < 3000) ? 1 : 0;
    pointer.energy += (targetEnergy - pointer.energy) * 0.08;

    const fx = pointer.energy > 0.05 ? pointer.x : width * (0.5 + 0.28 * Math.sin(t * 0.6));
    const fy = pointer.energy > 0.05 ? pointer.y : height * (0.45 + 0.18 * Math.cos(t * 0.5));

    ctx.beginPath();
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = getBaseDotColor();
    const accSegs = [];

    for (let y = spacing * 0.5; y < height; y += spacing) {
      for (let x = spacing * 0.5; x < width; x += spacing) {
        const dx = fx - x;
        const dy = fy - y;
        const dist = Math.hypot(dx, dy);
        const angle = Math.atan2(dy, dx) + Math.sin(x * 0.006 + t) * 0.3;
        const len = 5 + Math.max(0, 1 - dist / 260) * 5;
        const x1 = x - Math.cos(angle) * len * 0.5;
        const y1 = y - Math.sin(angle) * len * 0.5;
        const x2 = x + Math.cos(angle) * len * 0.5;
        const y2 = y + Math.sin(angle) * len * 0.5;
        if (dist < 160) accSegs.push(x1, y1, x2, y2);
        else { ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); }
      }
    }
    ctx.stroke();

    if (accSegs.length) {
      ctx.beginPath();
      for (let i = 0; i < accSegs.length; i += 4) {
        ctx.moveTo(accSegs[i], accSegs[i + 1]);
        ctx.lineTo(accSegs[i + 2], accSegs[i + 3]);
      }
      ctx.strokeStyle = accents[0];
      ctx.globalAlpha = theme === 'light' ? 0.3 : 0.36;
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
    return true;
  }

  function renderWaves(now) {
    const t = now * 0.0007;
    const accents = getAccents();
    const spacing = width < 768 ? 40 : 36;
    ctx.beginPath();
    for (let y = spacing; y < height; y += spacing) {
      for (let x = spacing * 0.5; x < width; x += spacing) {
        const wy = y + Math.sin(x * 0.012 + t + y * 0.008) * 6;
        ctx.moveTo(x + 1.25, wy);
        ctx.arc(x, wy, 1.25, 0, Math.PI * 2);
      }
    }
    ctx.fillStyle = getBaseDotColor();
    ctx.fill();

    ctx.beginPath();
    const midY = height * 0.32;
    for (let x = 0; x <= width; x += 24) {
      const y = midY + Math.sin(x * 0.008 + t) * 22;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = accents[0];
    ctx.globalAlpha = theme === 'light' ? 0.14 : 0.18;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.globalAlpha = 1;
    return true;
  }

  function drawFrame(now) {
    if (!ctx || mode === 'off') return false;
    ctx.clearRect(0, 0, width, height);
    if (mode === 'dots') return renderDots(now);
    if (mode === 'topo') return renderTopo(now);
    if (mode === 'field') return renderField(now);
    if (mode === 'waves') return renderWaves(now);
    return false;
  }

  function frame(now) {
    rafId = null;
    if (document.hidden || mode === 'off') return;
    const keepGoing = drawFrame(now);
    if (keepGoing && !reducedMotion) {
      rafId = requestAnimationFrame(frame);
    }
  }

  function pulseAt(targetOrX, optY, colorIdx) {
    if (!ctx || reducedMotion || mode !== 'dots') return;
    let px = typeof targetOrX === 'number' ? targetOrX : null;
    let py = typeof optY === 'number' ? optY : null;
    if (targetOrX && typeof targetOrX === 'object' && targetOrX.getBoundingClientRect) {
      const r = targetOrX.getBoundingClientRect();
      px = r.left + r.width * 0.5;
      py = r.top + r.height * 0.5;
    }
    if (!Number.isFinite(px) || !Number.isFinite(py)) return;
    ripples.push({
      x: px,
      y: py,
      born: performance.now(),
      colorIdx: Number.isFinite(colorIdx) ? colorIdx % 4 : (ripples.length % 4),
    });
    if (ripples.length > 4) ripples.shift();
    wake();
  }

  function start() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(frame);
  }

  function stop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  root.RVCE_CANVAS_BG = { init, setOptions, pulseAt };
})(typeof window !== 'undefined' ? window : globalThis);
