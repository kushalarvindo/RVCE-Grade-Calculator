/* Interactive Halftone Canvas Background — GDG RVCE M3 Expressive Edition
   4 Modes: dots (default), topo, field, waves + off.
   Batched canvas draws (~5 fills/frame), 10s idle lerp to 0, zero layout thrash. */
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

  const pointer = { x: -9999, y: -9999, energy: 0, lastMove: 0, active: false };
  const ripples = [];

  function init(canvasEl, opts) {
    canvas = canvasEl;
    if (!canvas) return;
    ctx = canvas.getContext('2d');
    mode = (opts && opts.mode) || 'dots';
    seed = (opts && opts.seed) || 'blue';
    theme = (opts && opts.theme) || 'dark';
    reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', () => { pointer.active = false; }, { passive: true });
    window.addEventListener('click', onClick, { passive: true });

    if (!reducedMotion && mode !== 'off') start();
    else renderStatic();
  }

  function setOptions(opts) {
    if (opts.mode !== undefined) mode = opts.mode;
    if (opts.seed !== undefined) seed = opts.seed;
    if (opts.theme !== undefined) theme = opts.theme;
    if (mode === 'off') {
      stop();
      if (ctx) ctx.clearRect(0, 0, width, height);
    } else if (reducedMotion) {
      stop();
      renderStatic();
    } else if (!rafId) {
      start();
    }
  }

  function resize() {
    if (!canvas || !ctx) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (reducedMotion && mode !== 'off') renderStatic();
  }

  function onPointerMove(e) {
    if (e.pointerType === 'touch') return;
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.lastMove = performance.now();
    pointer.active = true;
  }

  function onClick(e) {
    if (mode !== 'dots' || reducedMotion) return;
    if (e.target && e.target.closest('button, input, select, a, .modal')) return;
    ripples.push({ x: e.clientX, y: e.clientY, born: performance.now(), colorIdx: ripples.length % 4 });
    if (ripples.length > 4) ripples.shift();
  }

  function getBaseDotColor() {
    return theme === 'light' ? 'rgba(23, 28, 38, 0.13)' : 'rgba(232, 237, 248, 0.12)';
  }

  function getAccents() {
    const pal = SEED_PALETTES[seed] || SEED_PALETTES.blue;
    return theme === 'light' ? pal.light : pal.dark;
  }

  function renderDots(now) {
    const isMobile = width < 768;
    const spacing = isMobile ? 34 : 30;
    const baseR = 1.25;
    const accents = getAccents();
    const baseColor = getBaseDotColor();

    // Smoothly decay pointer energy after 10s idle
    const idleMs = now - pointer.lastMove;
    const targetEnergy = (pointer.active && idleMs < 10000) ? 1 : 0;
    pointer.energy += (targetEnergy - pointer.energy) * 0.06;

    // Autonomous gentle side-margin drift on mobile or idle
    const t = now * 0.00055;
    const driftX = width * (0.5 + 0.36 * Math.sin(t * 0.7));
    const driftY = height * (0.35 + 0.25 * Math.cos(t * 0.5));

    // Expire old ripples
    for (let i = ripples.length - 1; i >= 0; i--) {
      if (now - ripples[i].born > 1400) ripples.splice(i, 1);
    }

    const buckets = [[], [], [], [], []]; // 0 = base, 1..4 = accent colors
    const radius = isMobile ? 140 : 185;
    const r2 = radius * radius;

    for (let y = spacing * 0.5; y < height; y += spacing) {
      for (let x = spacing * 0.5; x < width; x += spacing) {
        let boost = 0;
        let bucketIdx = 0;

        if (pointer.energy > 0.01) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < r2) {
            const falloff = 1 - Math.sqrt(d2) / radius;
            const wave = 0.5 + 0.5 * Math.sin(Math.sqrt(d2) * 0.045 - now * 0.004);
            boost = Math.max(boost, falloff * pointer.energy * (1.2 + 0.6 * wave));
            if (falloff * pointer.energy > 0.28) {
              bucketIdx = 1 + (Math.abs(Math.floor((x + y) / spacing)) % 4);
            }
          }
        } else if (isMobile) {
          const dx = x - driftX;
          const dy = y - driftY;
          const d2 = dx * dx + dy * dy;
          if (d2 < r2) {
            const falloff = 1 - Math.sqrt(d2) / radius;
            boost = falloff * 0.65;
            if (falloff > 0.45) bucketIdx = 1;
          }
        }

        // Click ripples
        for (let i = 0; i < ripples.length; i++) {
          const rp = ripples[i];
          const age = (now - rp.born) / 1400;
          const ringR = age * 360;
          const dist = Math.hypot(x - rp.x, y - rp.y);
          const band = Math.abs(dist - ringR);
          if (band < 42) {
            const f = (1 - band / 42) * (1 - age);
            if (f > 0.15) {
              boost = Math.max(boost, f * 2.2);
              bucketIdx = 1 + rp.colorIdx;
            }
          }
        }

        buckets[bucketIdx].push(x, y, baseR + boost * 1.35);
      }
    }

    // Batched fills: max 5 ctx.fill() calls per frame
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
      } else {
        ctx.globalAlpha = theme === 'light' ? 0.42 : 0.48;
        ctx.fillStyle = accents[b - 1];
      }
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }

  function renderTopo(now) {
    const t = now * 0.00025;
    const accents = getAccents();
    ctx.lineWidth = 1;
    const bands = 9;
    for (let i = 0; i < bands; i++) {
      ctx.beginPath();
      const baseY = (height / (bands + 1)) * (i + 1);
      for (let x = 0; x <= width; x += 28) {
        const y = baseY + Math.sin(x * 0.0045 + t + i * 0.65) * 26 + Math.cos(x * 0.002 - t * 0.8 + i) * 14;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = i % 3 === 0 ? accents[0] : getBaseDotColor();
      ctx.globalAlpha = i % 3 === 0 ? (theme === 'light' ? 0.14 : 0.16) : 0.65;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  function renderField(now) {
    const spacing = width < 768 ? 44 : 38;
    const t = now * 0.0006;
    const accents = getAccents();
    const idleMs = now - pointer.lastMove;
    const targetEnergy = (pointer.active && idleMs < 10000) ? 1 : 0;
    pointer.energy += (targetEnergy - pointer.energy) * 0.06;

    const fx = pointer.energy > 0.05 ? pointer.x : width * (0.5 + 0.3 * Math.sin(t * 0.6));
    const fy = pointer.energy > 0.05 ? pointer.y : height * (0.45 + 0.2 * Math.cos(t * 0.5));

    ctx.beginPath();
    ctx.lineWidth = 1.25;
    ctx.strokeStyle = getBaseDotColor();
    const accentPath = new Path2D();

    for (let y = spacing * 0.5; y < height; y += spacing) {
      for (let x = spacing * 0.5; x < width; x += spacing) {
        const dx = fx - x;
        const dy = fy - y;
        const dist = Math.hypot(dx, dy);
        const angle = Math.atan2(dy, dx) + Math.sin(x * 0.006 + t) * 0.35;
        const len = 5 + Math.max(0, 1 - dist / 280) * 6;
        const x1 = x - Math.cos(angle) * len * 0.5;
        const y1 = y - Math.sin(angle) * len * 0.5;
        const x2 = x + Math.cos(angle) * len * 0.5;
        const y2 = y + Math.sin(angle) * len * 0.5;
        if (dist < 170) {
          accentPath.moveTo(x1, y1);
          accentPath.lineTo(x2, y2);
        } else {
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
        }
      }
    }
    ctx.stroke();
    ctx.strokeStyle = accents[0];
    ctx.globalAlpha = theme === 'light' ? 0.32 : 0.36;
    ctx.stroke(accentPath);
    ctx.globalAlpha = 1;
  }

  function renderWaves(now) {
    const t = now * 0.0008;
    const accents = getAccents();
    const spacing = width < 768 ? 36 : 32;
    ctx.beginPath();
    for (let y = spacing; y < height; y += spacing) {
      for (let x = spacing * 0.5; x < width; x += spacing) {
        const wy = y + Math.sin(x * 0.012 + t + y * 0.008) * 7;
        ctx.moveTo(x + 1.3, wy);
        ctx.arc(x, wy, 1.3, 0, Math.PI * 2);
      }
    }
    ctx.fillStyle = getBaseDotColor();
    ctx.fill();

    ctx.beginPath();
    const midY = height * 0.32;
    for (let x = 0; x <= width; x += 20) {
      const y = midY + Math.sin(x * 0.008 + t) * 24;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = accents[0];
    ctx.globalAlpha = theme === 'light' ? 0.14 : 0.18;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  function renderStatic() {
    if (!ctx || mode === 'off') return;
    ctx.clearRect(0, 0, width, height);
    const spacing = width < 768 ? 34 : 30;
    ctx.beginPath();
    for (let y = spacing * 0.5; y < height; y += spacing) {
      for (let x = spacing * 0.5; x < width; x += spacing) {
        ctx.moveTo(x + 1.25, y);
        ctx.arc(x, y, 1.25, 0, Math.PI * 2);
      }
    }
    ctx.fillStyle = getBaseDotColor();
    ctx.fill();
  }

  function frame(now) {
    if (!ctx || mode === 'off') return;
    ctx.clearRect(0, 0, width, height);
    if (mode === 'dots') renderDots(now);
    else if (mode === 'topo') renderTopo(now);
    else if (mode === 'field') renderField(now);
    else if (mode === 'waves') renderWaves(now);
    rafId = requestAnimationFrame(frame);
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

  root.RVCE_CANVAS_BG = { init, setOptions };
})(typeof window !== 'undefined' ? window : globalThis);
