/* Minimal M3 Expressive Clover Cursor — RVCE Grade Ledger
   - Desktop fine-pointer only (auto-disabled on touch & prefers-reduced-motion)
   - 100% GPU compositor-only (translate3d + scale/rotate, zero width/height layout thrash)
   - Sleeps at 0% CPU once settled
   - Morphs dot -> cute mini 4-petal M3 clover on interactive elements,
     gently tinting to the hovered element's Material semantic color. */
(function (root) {
  'use strict';

  function init() {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;

    const wrap = document.createElement('div');
    wrap.className = 'm3-cursor';
    wrap.setAttribute('aria-hidden', 'true');
    wrap.innerHTML = `
      <div class="m3-cursor-ring-pos"><div class="m3-cursor-ring"></div></div>
      <div class="m3-cursor-dot-pos">
        <div class="m3-cursor-dot">
          <span class="m3-cursor-pip"></span>
          <svg class="m3-cursor-clover" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M8 1.5c1.8 0 2.9 1.4 2.9 3.2 1.8 0 3.2 1.1 3.2 2.9s-1.4 2.9-3.2 2.9c0 1.8-1.1 3.2-2.9 3.2s-2.9-1.4-2.9-3.2c-1.8 0-3.2-1.1-3.2-2.9s1.4-2.9 3.2-2.9C5.1 2.9 6.2 1.5 8 1.5z"/>
          </svg>
        </div>
      </div>
    `;
    document.body.appendChild(wrap);
    document.documentElement.classList.add('has-m3-cursor');

    const ringPos = wrap.querySelector('.m3-cursor-ring-pos');
    const dotPos = wrap.querySelector('.m3-cursor-dot-pos');

    let tx = -100, ty = -100;
    let rx = -100, ry = -100;
    let visible = false;
    let rafId = null;
    let lastTone = '';
    let lastTarget = null;
    let autoscrolling = false;
    let autoStartTs = 0;
    let autoScrolled = false;

    const INTERACTIVE = 'button, a, [role="button"], .m3-toggle, label.m3-toggle';
    const NATIVE_HIDE = 'input, textarea, select';

    function setAutoscroll(active) {
      if (autoscrolling === active) return;
      autoscrolling = active;
      document.documentElement.classList.toggle('is-autoscrolling', active);
      wrap.classList.toggle('is-native', active);
      if (active) wrap.classList.remove('is-down', 'is-hover');
    }

    function pickTone(el) {
      if (!el) return '';
      if (el.matches('.btn-danger, .tone-danger, .pill-danger, .is-risk')) return 'tone-red';
      if (el.matches('.tone-safe, .pill-safe, .cat-lab')) return 'tone-green';
      if (el.matches('.tone-orange, .pill-orange, .cat-integrated')) return 'tone-orange';
      if (el.matches('.tone-warn, .pill-warn')) return 'tone-yellow';
      if (el.matches('.tone-blue, .cat-theory')) return 'tone-blue';
      return '';
    }

    function setTone(tone) {
      if (tone === lastTone) return;
      if (lastTone) wrap.classList.remove(lastTone);
      if (tone) wrap.classList.add(tone);
      lastTone = tone;
    }

    function step() {
      rafId = null;
      const dx = tx - rx;
      const dy = ty - ry;
      if (Math.hypot(dx, dy) > 280) {
        rx = tx;
        ry = ty;
        ringPos.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
        return;
      }
      rx += dx * 0.28;
      ry += dy * 0.28;
      ringPos.style.transform = `translate3d(${rx.toFixed(2)}px, ${ry.toFixed(2)}px, 0)`;
      if (Math.abs(dx) > 0.2 || Math.abs(dy) > 0.2) {
        rafId = requestAnimationFrame(step);
      } else {
        rx = tx;
        ry = ty;
        ringPos.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      }
    }

    function wake() {
      if (!rafId) rafId = requestAnimationFrame(step);
    }

    window.addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      if (autoscrolling) return;
      tx = e.clientX;
      ty = e.clientY;
      dotPos.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      if (!visible) {
        visible = true;
        rx = tx; ry = ty;
        ringPos.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
        wrap.classList.add('is-visible');
      }

      const target = e.target;
      if (target !== lastTarget || wrap.classList.contains('is-native')) {
        lastTarget = target;
        if (target && target.closest && target.closest(NATIVE_HIDE)) {
          wrap.classList.add('is-native');
          wrap.classList.remove('is-hover');
          setTone('');
        } else {
          wrap.classList.remove('is-native');
          const hit = target && target.closest ? target.closest(INTERACTIVE) : null;
          if (hit && !hit.disabled) {
            wrap.classList.add('is-hover');
            setTone(pickTone(hit));
          } else {
            wrap.classList.remove('is-hover');
            setTone('');
          }
        }
      }
      wake();
    }, { passive: true });

    window.addEventListener('mousedown', e => {
      if (autoscrolling) {
        setAutoscroll(false);
        return;
      }
      if (e.button === 1 && !(e.target && e.target.closest && e.target.closest('#vernier-scroller, a'))) {
        const scroller = e.target && e.target.closest ? e.target.closest('.modal, .cheat-table-wrap') : null;
        const modalCanScroll = Boolean(scroller && (scroller.scrollHeight > scroller.clientHeight + 2 || scroller.scrollWidth > scroller.clientWidth + 2));
        const canScroll = document.documentElement.scrollHeight > window.innerHeight + 2 || modalCanScroll;
        if (canScroll) {
          autoStartTs = performance.now();
          autoScrolled = false;
          setAutoscroll(true);
        }
      }
    }, { passive: true });

    window.addEventListener('scroll', () => {
      if (autoscrolling) autoScrolled = true;
    }, { passive: true });

    window.addEventListener('mouseup', e => {
      if (e.button === 1 && autoscrolling && (autoScrolled || performance.now() - autoStartTs > 220)) {
        setAutoscroll(false);
      }
    }, { passive: true });

    window.addEventListener('keydown', e => {
      if (e.key === 'Escape' && autoscrolling) setAutoscroll(false);
    }, { passive: true });

    window.addEventListener('blur', () => {
      if (autoscrolling) setAutoscroll(false);
    }, { passive: true });

    window.addEventListener('pointerdown', e => {
      if (e.pointerType === 'touch') return;
      if (e.button !== 1 && autoscrolling) setAutoscroll(false);
      if (autoscrolling) return;
      wrap.classList.add('is-down');
    }, { passive: true });

    window.addEventListener('pointerup', () => {
      wrap.classList.remove('is-down');
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
      visible = false;
      setAutoscroll(false);
      wrap.classList.remove('is-visible', 'is-down', 'is-hover');
    });
  }

  root.RVCE_CURSOR = { init };
})(typeof window !== 'undefined' ? window : globalThis);
