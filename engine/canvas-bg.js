/* Interactive Canvas Background — Kinetic Origami Lattice Edition
   GPU-safe 2D canvas, pauses on document.hidden, sleeps at 0% CPU when idle,
   respects prefers-reduced-motion. */
(function (root) {
  'use strict';

  const SEED_PALETTES = {
    blue: {
      dark:  { colors: ['#9FA9DA', '#81C995', '#FDD663', '#F28B82'], accentRgb: '159, 169, 218' },
      light: { colors: ['#445EBA', '#188038', '#B87800', '#C43E52'], accentRgb: '68, 94, 186' },
    },
    green: {
      dark:  { colors: ['#76D6A8', '#9FA9DA', '#FDD663', '#F28B82'], accentRgb: '118, 214, 168' },
      light: { colors: ['#1C8A58', '#445EBA', '#B87800', '#C43E52'], accentRgb: '28, 138, 88' },
    },
    yellow: {
      dark:  { colors: ['#EBC672', '#F28B82', '#76D6A8', '#9FA9DA'], accentRgb: '235, 198, 114' },
      light: { colors: ['#B0780E', '#C43E52', '#1C8A58', '#445EBA'], accentRgb: '176, 120, 14' },
    },
    red: {
      dark:  { colors: ['#EC8494', '#EBC672', '#9FA9DA', '#76D6A8'], accentRgb: '236, 132, 148' },
      light: { colors: ['#C43E52', '#B0780E', '#445EBA', '#1C8A58'], accentRgb: '196, 62, 82' },
    },
  };

  /* Kinetic Origami Lattice tuning */
  const ORIGAMI_CFG = {
    cursorGravity: 1.0,
    telemetryRate: 0.04,
    origamiDepth: 1.5,
    gridSpacing: 46,
    influenceRadius: 190,
    springStiffness: 0.075,
    springDamping: 0.82,
  };

  let canvas = null;
  let ctx = null;
  let rafId = null;
  let seed = 'blue';
  let theme = 'dark';
  let width = 0;
  let height = 0;
  let dpr = 1;
  let reducedMotion = false;
  let resizeTimer = null;

  /* Origami lattice state */
  let cols = 0;
  let rows = 0;
  let nodes = [];
  let pulses = [];
  let origamiRipples = [];
  const cornerGlow = [0, 0, 0, 0];

  /* Shared pointer state */
  const pointer = { x: -9999, y: -9999, smoothX: 0, smoothY: 0, energy: 0, lastMove: 0, active: false };

  function getPal() {
    const entry = SEED_PALETTES[seed] || SEED_PALETTES.blue;
    return theme === 'light' ? entry.light : entry.dark;
  }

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
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop();
      else if (!reducedMotion) start();
    });

    renderOnceOrStart();
  }

  function buildOrigamiGrid() {
    const s = ORIGAMI_CFG.gridSpacing;
    cols = Math.ceil(width / s) + 2;
    rows = Math.ceil(height / s) + 2;
    const offsetX = (width - (cols - 1) * s) * 0.5;
    const offsetY = (height - (rows - 1) * s) * 0.5;

    nodes = new Array(rows * cols);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const hx = offsetX + c * s;
        const hy = offsetY + r * s;
        nodes[r * cols + c] = {
          r, c, hx, hy, x: hx, y: hy,
          vx: 0, vy: 0, morph: 0, energy: 0,
        };
      }
    }
    pulses = [];
  }

  function resize() {
    if (!canvas || !ctx) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = document.documentElement.clientWidth || window.innerWidth;
    height = document.documentElement.clientHeight || window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.removeProperty('width');
    canvas.style.removeProperty('height');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildOrigamiGrid();
    renderOrigami();
  }

  function setOptions(opts) {
    if (!opts) return;
    if (opts.seed) seed = opts.seed;
    if (opts.theme) theme = opts.theme;
    if (!ctx) return;
    if (!nodes.length) buildOrigamiGrid();
    renderOnceOrStart();
  }

  function renderOnceOrStart() {
    if (!ctx) return;
    renderOrigami();
    if (!reducedMotion && !document.hidden) start();
    else stop();
  }

  function ensureActive() {
    if (!reducedMotion && !document.hidden && !rafId) {
      start();
    }
  }

  function onPointerMove(e) {
    if (e.pointerType === 'touch') return;
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
    pointer.lastMove = performance.now();
    pointer.energy = 1;
    ensureActive();
  }

  function triggerOrigamiRipple(x, y, strengthScale = 1) {
    if (reducedMotion) return;
    origamiRipples.push({
      x, y,
      radius: 0,
      maxRadius: Math.hypot(width, height) * 0.65,
      speed: 7.5,
      strength: strengthScale,
    });
    if (origamiRipples.length > 5) origamiRipples.shift();
    ensureActive();
  }

  function illuminateClosestCorner(x, y, amount) {
    const cx = x < width * 0.5 ? 0 : 1;
    const cy = y < height * 0.5 ? 0 : 1;
    const idx = cy === 0 ? (cx === 0 ? 0 : 1) : (cx === 1 ? 2 : 3);
    cornerGlow[idx] = Math.min(1, cornerGlow[idx] + amount);
  }

  function onPointerDown(e) {
    if (reducedMotion) return;
    if (e.target && e.target.closest && e.target.closest('.modal, #vernier-scroller')) return;
    triggerOrigamiRipple(e.clientX, e.clientY, 1);
    illuminateClosestCorner(e.clientX, e.clientY, 0.35);
    if (pulses.length < 2) spawnTelemetryPulse();
  }

  function spawnTelemetryPulse() {
    if (cols < 3 || rows < 3) return;
    const horizontal = Math.random() < 0.5;
    const dir = Math.random() < 0.5 ? 1 : -1;
    if (horizontal) {
      const row = 1 + Math.floor(Math.random() * (rows - 2));
      pulses.push({
        horizontal: true,
        line: row,
        pos: dir === 1 ? 0 : cols - 1,
        dir,
        speed: 0.16 + Math.random() * 0.08,
        trail: 4.5,
      });
    } else {
      const col = 1 + Math.floor(Math.random() * (cols - 2));
      pulses.push({
        horizontal: false,
        line: col,
        pos: dir === 1 ? 0 : rows - 1,
        dir,
        speed: 0.16 + Math.random() * 0.08,
        trail: 4.5,
      });
    }
  }

  function updateOrigamiSimulation() {
    if (reducedMotion) return false;
    const pointerIdle = !pointer.active || (performance.now() - pointer.lastMove > 2200);

    const targetNormX = !pointerIdle ? (pointer.x / Math.max(1, width) - 0.5) * 2 : 0;
    const targetNormY = !pointerIdle ? (pointer.y / Math.max(1, height) - 0.5) * 2 : 0;
    pointer.smoothX += (targetNormX - pointer.smoothX) * 0.08;
    pointer.smoothY += (targetNormY - pointer.smoothY) * 0.08;

    let anyMotion = !pointerIdle
      || Math.abs(pointer.smoothX) > 0.002
      || Math.abs(pointer.smoothY) > 0.002;

    if (!pointerIdle && pulses.length < 2 && Math.random() < ORIGAMI_CFG.telemetryRate * 0.14) {
      spawnTelemetryPulse();
    }

    for (let i = pulses.length - 1; i >= 0; i--) {
      const p = pulses[i];
      p.pos += p.dir * p.speed;
      const limit = p.horizontal ? cols - 1 : rows - 1;
      const headIdx = Math.round(p.pos);

      if (headIdx >= 0 && headIdx <= limit) {
        const node = p.horizontal
          ? nodes[p.line * cols + headIdx]
          : nodes[headIdx * cols + p.line];
        if (node) node.energy = Math.max(node.energy, 0.85);
      }

      if ((p.dir === 1 && p.pos >= limit) || (p.dir === -1 && p.pos <= 0)) {
        const hitNode = p.horizontal
          ? nodes[p.line * cols + (p.dir === 1 ? limit : 0)]
          : nodes[(p.dir === 1 ? limit : 0) * cols + p.line];
        if (hitNode) illuminateClosestCorner(hitNode.hx, hitNode.hy, 0.5);
        pulses.splice(i, 1);
      }
      anyMotion = true;
    }

    for (let i = origamiRipples.length - 1; i >= 0; i--) {
      const rp = origamiRipples[i];
      rp.radius += rp.speed;
      rp.strength = Math.max(0, 1 - rp.radius / rp.maxRadius);
      if (rp.strength <= 0.01) origamiRipples.splice(i, 1);
      anyMotion = true;
    }

    for (let c = 0; c < 4; c++) {
      cornerGlow[c] *= 0.94;
      if (cornerGlow[c] < 0.004) cornerGlow[c] = 0;
      else anyMotion = true;
    }

    const rMax = ORIGAMI_CFG.influenceRadius;
    const rMaxSq = rMax * rMax;

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      let targetX = n.hx;
      let targetY = n.hy;
      let targetMorph = 0;
      let targetEnergy = 0;

      if (!pointerIdle) {
        const dx = pointer.x - n.hx;
        const dy = pointer.y - n.hy;
        const distSq = dx * dx + dy * dy;
        if (distSq < rMaxSq) {
          const dist = Math.sqrt(distSq);
          const falloff = 1 - dist / rMax;
          const eased = falloff * falloff * (3 - 2 * falloff);
          const pull = eased * 18 * ORIGAMI_CFG.cursorGravity;
          if (dist > 0.001) {
            targetX += (dx / dist) * pull;
            targetY += (dy / dist) * pull;
          }
          targetMorph = Math.max(targetMorph, eased);
          targetEnergy = Math.max(targetEnergy, eased * 0.9);
        }
      }

      for (let j = 0; j < origamiRipples.length; j++) {
        const rp = origamiRipples[j];
        const dx = n.hx - rp.x;
        const dy = n.hy - rp.y;
        const dist = Math.hypot(dx, dy);
        const band = Math.abs(dist - rp.radius);
        if (band < 48 && dist > 0.001) {
          const wave = (1 - band / 48) * rp.strength;
          targetX += (dx / dist) * wave * 14;
          targetY += (dy / dist) * wave * 14;
          targetMorph = Math.max(targetMorph, wave * 0.95);
          targetEnergy = Math.max(targetEnergy, wave);
        }
      }

      const ax = (targetX - n.x) * ORIGAMI_CFG.springStiffness;
      const ay = (targetY - n.y) * ORIGAMI_CFG.springStiffness;
      n.vx = (n.vx + ax) * ORIGAMI_CFG.springDamping;
      n.vy = (n.vy + ay) * ORIGAMI_CFG.springDamping;
      n.x += n.vx;
      n.y += n.vy;

      n.morph += (targetMorph - n.morph) * 0.14;
      n.energy = Math.max(targetEnergy, n.energy * 0.91);

      if (!anyMotion && (
        Math.abs(n.x - n.hx) > 0.03 ||
        Math.abs(n.y - n.hy) > 0.03 ||
        Math.abs(n.vx) > 0.03 ||
        Math.abs(n.vy) > 0.03 ||
        n.morph > 0.004 ||
        n.energy > 0.004
      )) {
        anyMotion = true;
      }
    }
    return anyMotion;
  }

  function drawOrigamiLayer(points, fill, glow, px, py, accentRgb, isLight) {
    ctx.save();
    ctx.translate(px, py);
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.closePath();

    ctx.fillStyle = fill;
    ctx.fill();

    const rimAlpha = (isLight ? 0.07 : 0.055) + glow * (isLight ? 0.28 : 0.26);
    ctx.strokeStyle = `rgba(${accentRgb}, ${rimAlpha.toFixed(3)})`;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
  }

  function renderOrigami() {
    const keepGoing = updateOrigamiSimulation();
    const pal = getPal();
    const isLight = theme === 'light';
    const accentRgb = pal.accentRgb;

    /* 1. Transparent clear so html var(--md-sys-color-surface) renders seamlessly under header/cards */
    ctx.clearRect(0, 0, width, height);

    /* 2. Elastic blueprint grid lines */
    ctx.strokeStyle = isLight ? 'rgba(20, 32, 54, 0.055)' : 'rgba(209, 209, 229, 0.045)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const n = nodes[r * cols + c];
        if (c < cols - 1) {
          const right = nodes[r * cols + (c + 1)];
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(right.x, right.y);
        }
        if (r < rows - 1) {
          const down = nodes[(r + 1) * cols + c];
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(down.x, down.y);
        }
      }
    }
    ctx.stroke();

    /* 3. Orthogonal telemetry streaks */
    for (let i = 0; i < pulses.length; i++) {
      const p = pulses[i];
      const limit = p.horizontal ? cols - 1 : rows - 1;
      for (let step = 0; step < p.trail; step++) {
        const idxA = Math.round(p.pos - p.dir * step);
        const idxB = idxA - p.dir;
        if (idxA < 0 || idxA > limit || idxB < 0 || idxB > limit) continue;
        const nA = p.horizontal ? nodes[p.line * cols + idxA] : nodes[idxA * cols + p.line];
        const nB = p.horizontal ? nodes[p.line * cols + idxB] : nodes[idxB * cols + p.line];
        if (!nA || !nB) continue;
        const alpha = (1 - step / p.trail) * (isLight ? 0.55 : 0.65);
        ctx.strokeStyle = `rgba(${accentRgb}, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(nA.x, nA.y);
        ctx.lineTo(nB.x, nB.y);
        ctx.stroke();
      }
    }

    /* 4. Magnetic lattice nodes (dots morphing into 90° rotating '+' crosshairs) */
    const dotBase = isLight ? 'rgba(20, 32, 54, 0.22)' : 'rgba(209, 209, 229, 0.22)';
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      const e = n.energy;
      const m = n.morph;
      if (m < 0.08) {
        const radius = 1.15 + e * 1.1;
        const alpha = 0.22 + e * 0.55;
        ctx.fillStyle = e > 0.15 ? `rgba(${accentRgb}, ${alpha.toFixed(3)})` : dotBase;
        ctx.beginPath();
        ctx.arc(n.x, n.y, radius, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const arm = 2.2 + m * 2.6;
        const angle = m * (Math.PI * 0.5);
        const alpha = 0.28 + Math.max(m, e) * 0.68;
        ctx.save();
        ctx.translate(n.x, n.y);
        ctx.rotate(angle);
        ctx.strokeStyle = `rgba(${accentRgb}, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1.15;
        ctx.beginPath();
        ctx.moveTo(-arm, 0); ctx.lineTo(arm, 0);
        ctx.moveTo(0, -arm); ctx.lineTo(0, arm);
        ctx.stroke();
        ctx.restore();
      }
    }

    /* 5. Stepped translucent origami corner facets blending into surface tokens */
    const depth = ORIGAMI_CFG.origamiDepth;
    const unit = Math.min(width, height) * 0.14 * depth;
    const breathe = 0;
    const layers = isLight
      ? [
          { scale: 1.0,  parallax: 12 * depth, fill: 'rgba(20, 36, 72, 0.025)' },
          { scale: 0.72, parallax: 18 * depth, fill: 'rgba(20, 36, 72, 0.032)' },
          { scale: 0.46, parallax: 24 * depth, fill: `rgba(${accentRgb}, 0.045)` },
        ]
      : [
          { scale: 1.0,  parallax: 12 * depth, fill: 'rgba(5, 8, 16, 0.28)' },
          { scale: 0.72, parallax: 18 * depth, fill: 'rgba(8, 13, 24, 0.34)' },
          { scale: 0.46, parallax: 24 * depth, fill: `rgba(${accentRgb}, 0.038)` },
        ];

    for (let l = 0; l < layers.length; l++) {
      const layer = layers[l];
      const s = unit * layer.scale + breathe * (1 - l * 0.22);
      const px = -pointer.smoothX * layer.parallax;
      const py = -pointer.smoothY * layer.parallax;
      const pad = 60;

      drawOrigamiLayer([[-pad, -pad], [s * 1.35, -pad], [s * 0.92, s * 0.42], [s * 0.42, s * 0.92], [-pad, s * 1.35]], layer.fill, cornerGlow[0], px, py, accentRgb, isLight);
      drawOrigamiLayer([[width + pad, -pad], [width - s * 1.35, -pad], [width - s * 0.92, s * 0.42], [width - s * 0.42, s * 0.92], [width + pad, s * 1.35]], layer.fill, cornerGlow[1], px, py, accentRgb, isLight);
      drawOrigamiLayer([[width + pad, height + pad], [width - s * 1.35, height + pad], [width - s * 0.92, height - s * 0.42], [width - s * 0.42, height - s * 0.92], [width + pad, height - s * 1.35]], layer.fill, cornerGlow[2], px, py, accentRgb, isLight);
      drawOrigamiLayer([[-pad, height + pad], [s * 1.35, height + pad], [s * 0.92, height - s * 0.42], [s * 0.42, height - s * 0.92], [-pad, height - s * 1.35]], layer.fill, cornerGlow[3], px, py, accentRgb, isLight);
    }

    return keepGoing;
  }

  function frame() {
    rafId = null;
    if (document.hidden || !ctx) return;
    const keepGoing = renderOrigami();
    if (keepGoing && !reducedMotion) {
      rafId = requestAnimationFrame(frame);
    }
  }

  function pulseAt(targetOrX, optY) {
    if (!ctx || reducedMotion) return;
    let px = typeof targetOrX === 'number' ? targetOrX : null;
    let py = typeof optY === 'number' ? optY : null;
    if (targetOrX && typeof targetOrX === 'object' && targetOrX.getBoundingClientRect) {
      const r = targetOrX.getBoundingClientRect();
      px = r.left + r.width * 0.5;
      py = r.top + r.height * 0.5;
    }
    if (!Number.isFinite(px) || !Number.isFinite(py)) return;
    triggerOrigamiRipple(px, py, 1.15);
    illuminateClosestCorner(px, py, 0.65);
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
