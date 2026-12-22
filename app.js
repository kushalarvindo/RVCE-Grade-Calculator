/* RVCE Grade Ledger — M3 Expressive Interactive Controller */
(function (root) {
  'use strict';

  const G = root.RVCE_GRADING;
  const IMP = root.RVCE_PDF_IMPORTER;
  const BG = root.RVCE_CANVAS_BG;

  const ICONS = {
    clover:  '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5c2.6 0 4.2 2.1 4.2 4.7 2.6 0 4.7 1.6 4.7 4.2s-2.1 4.2-4.7 4.2c0 2.6-1.6 4.7-4.2 4.7s-4.2-2.1-4.2-4.7c-2.6 0-4.7-1.6-4.7-4.2s2.1-4.2 4.7-4.2C7.8 4.6 9.4 2.5 12 2.5z"/></svg>',
    scallop: '<svg viewBox="0 0 100 100" fill="currentColor"><path d="M50 2c4.5 0 7.2 4.5 11.4 5.7 4.2 1.2 9-1.1 12.6 1.5 3.6 2.6 3.5 7.9 6.6 11.1 3.1 3.1 8.5 3 11.1 6.6 2.6 3.6.3 8.4 1.5 12.6 1.2 4.2 5.7 6.9 5.7 11.4s-4.5 7.2-5.7 11.4c-1.2 4.2 1.1 9-1.5 12.6-2.6 3.6-7.9 3.5-11.1 6.6-3.1 3.1-3 8.5-6.6 11.1-3.6 2.6-8.4.3-12.6 1.5-4.2 1.2-6.9 5.7-11.4 5.7s-7.2-4.5-11.4-5.7c-4.2-1.2-9 1.1-12.6-1.5-3.6-2.6-3.5-7.9-6.6-11.1-3.1-3.1-8.5-3-11.1-6.6-2.6-3.6-.3-8.4-1.5-12.6C6.5 57.2 2 54.5 2 50s4.5-7.2 5.7-11.4c1.2-4.2-1.1-9 1.5-12.6 2.6-3.6 7.9-3.5 11.1-6.6 3.1-3.1 3-8.5 6.6-11.1 3.6-2.6 8.4-.3 12.6-1.5C42.8 6.5 45.5 2 50 2z"/></svg>',
    brush:   '<svg viewBox="0 0 24 24" fill="none"><path d="M18.3 3.7a2.4 2.4 0 0 1 3.4 3.4l-8.1 8.1-3.4-3.4 8.1-8.1Z" fill="currentColor" fill-opacity=".22" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M10.2 11.8c-2.2-.3-4.2.9-4.7 3.1-.3 1.4-1.1 2.2-2.2 2.6 1.5 1.8 4.4 2.7 6.8 1.4 1.6-.9 2.3-2.6 2-4.3" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    book:    '<svg viewBox="0 0 24 24" fill="none"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v17H6.5A2.5 2.5 0 0 1 4 17.5v-12Z" fill="currentColor" fill-opacity=".18" stroke="currentColor" stroke-width="1.7"/><path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H12v17h5.5a2.5 2.5 0 0 0 2.5-2.5v-12Z" stroke="currentColor" stroke-width="1.7"/></svg>',
    copy:    '<svg viewBox="0 0 24 24" fill="none"><rect x="8" y="8" width="12" height="12" rx="2.5" fill="currentColor" fill-opacity=".18" stroke="currentColor" stroke-width="1.7"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    table:   '<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="16" rx="3" stroke="currentColor" stroke-width="1.7"/><path d="M3 9.5h18" fill="currentColor" fill-opacity=".2"/><path d="M3 9.5h18M9.5 9.5V20M15.5 9.5V20" stroke="currentColor" stroke-width="1.7"/></svg>',
    paper:   '<svg viewBox="0 0 24 24" fill="none"><path d="M6 3h8l5 5v12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" fill="currentColor" fill-opacity=".16" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M14 3v5h5M9 13h6M9 16.5h4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    undo:    '<svg viewBox="0 0 24 24" fill="none"><path d="M9 14 4 9l5-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    sun:     '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="4" fill="currentColor" fill-opacity=".22" stroke="currentColor" stroke-width="1.7"/><path d="M12 2.5v2M12 19.5v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2.5 12h2M19.5 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    moon:    '<svg viewBox="0 0 24 24" fill="none"><path d="M20.2 14.6A8.5 8.5 0 0 1 9.4 3.8a8.5 8.5 0 1 0 10.8 10.8Z" fill="currentColor" fill-opacity=".2" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
    sliders: '<svg viewBox="0 0 24 24" fill="none"><path d="M4 7h16M4 17h16M9 4v6M15 14v6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="9" cy="7" r="2.2" fill="currentColor" fill-opacity=".25" stroke="currentColor" stroke-width="1.6"/><circle cx="15" cy="17" r="2.2" fill="currentColor" fill-opacity=".25" stroke="currentColor" stroke-width="1.6"/></svg>',
    target:  '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="4.5" fill="currentColor" fill-opacity=".18" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/></svg>',
    math:    '<svg viewBox="0 0 24 24" fill="none"><path d="M4 18 9 7l3 6 3.5-8 4.5 13" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><rect x="3.5" y="3.5" width="17" height="17" rx="3.5" fill="currentColor" fill-opacity=".1"/></svg>',
    leaf:    '<svg viewBox="0 0 24 24" fill="none"><path d="M19.5 4.5C12 4.5 6 9 6 16.5c0 1.4.4 2.5 1 3 1.5-5 5-8 9.5-9.5-3.5 2-5.5 4.8-6.5 8.5 5.5 0 9.5-4.5 9.5-14Z" fill="currentColor" fill-opacity=".2" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
    nodes:   '<svg viewBox="0 0 24 24" fill="none"><path d="M12 6.5 6.5 17M12 6.5 17.5 17M6.5 17h11" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="6" r="2.3" fill="currentColor" fill-opacity=".25" stroke="currentColor" stroke-width="1.6"/><circle cx="6" cy="17" r="2.3" fill="currentColor" fill-opacity=".25" stroke="currentColor" stroke-width="1.6"/><circle cx="18" cy="17" r="2.3" fill="currentColor" fill-opacity=".25" stroke="currentColor" stroke-width="1.6"/></svg>',
    cpu:     '<svg viewBox="0 0 24 24" fill="none"><rect x="6.5" y="6.5" width="11" height="11" rx="2" fill="currentColor" fill-opacity=".18" stroke="currentColor" stroke-width="1.7"/><path d="M9.5 3.5v3M14.5 3.5v3M9.5 17.5v3M14.5 17.5v3M3.5 9.5h3M3.5 14.5h3M17.5 9.5h3M17.5 14.5h3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    atom:    '<svg viewBox="0 0 24 24" fill="none"><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(35 12 12)" stroke="currentColor" stroke-width="1.5"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(-35 12 12)" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="12" r="2.2" fill="currentColor" fill-opacity=".3" stroke="currentColor" stroke-width="1.5"/></svg>',
    bulb:    '<svg viewBox="0 0 24 24" fill="none"><path d="M9 18h6M10 21h4M8.2 14.5A6 6 0 1 1 15.8 14.5c-.7.7-1.1 1.6-1.3 2.5h-5c-.2-.9-.6-1.8-1.3-2.5Z" fill="currentColor" fill-opacity=".18" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/></svg>',
    network: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8.5" fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-width="1.6"/><ellipse cx="12" cy="12" rx="3.8" ry="8.5" stroke="currentColor" stroke-width="1.5"/><path d="M4 9.5h16M4 14.5h16" stroke="currentColor" stroke-width="1.5"/></svg>',
    spark:   '<svg viewBox="0 0 24 24" fill="none"><path d="M12 3 14.4 9.6 21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4L12 3Z" fill="currentColor" fill-opacity=".22" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
    check:   '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" fill="currentColor" fill-opacity=".18" stroke="currentColor" stroke-width="1.7"/><path d="m8.2 12.2 2.6 2.6 5-5.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    alert:   '<svg viewBox="0 0 24 24" fill="none"><path d="M12 3.8 21 19.5H3L12 3.8Z" fill="currentColor" fill-opacity=".18" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M12 10v4.2M12 17.2h.01" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    upload:  '<svg viewBox="0 0 24 24" fill="none"><path d="M12 15V5m0 0-4 4m4-4 4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 15.5v2A2.5 2.5 0 0 0 6.5 20h11a2.5 2.5 0 0 0 2.5-2.5v-2" fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    reset:   '<svg viewBox="0 0 24 24" fill="none"><path d="M4 12a8 8 0 1 0 2.35-5.65L4 8.7" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 4v4.7h4.7" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" fill="none"><path d="m6.5 9.5 5.5 5.5 5.5-5.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    tick:    '<svg viewBox="0 0 24 24" fill="none"><path d="m5.5 12.5 4.2 4.2 8.8-9.2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  };

  const IS_MAC = typeof navigator !== 'undefined' && /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || '');
  const SHORTCUT_K = IS_MAC ? '⌘K' : 'Ctrl+K';

  const SEEDS = ['blue', 'green', 'yellow', 'red'];
  const ROMAN_SEM = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];

  const BRANCH_CATEGORIES = [
    {
      key: 'comp', title: 'Computing & AI', icon: 'nodes',
      sub: 'CSE, AI & ML, Data Science, Cyber Security, ISE',
      branches: [
        { key: 'cs', title: 'CSE', name: 'Computer Science & Engineering', codes: { '2025': 'CS', '2022': 'CS' } },
        { key: 'aiml', title: 'AI & ML', name: 'Artificial Intelligence & Machine Learning', codes: { '2025': 'CI', '2022': 'AI' } },
        { key: 'ds', title: 'Data Science', name: 'CSE (Data Science)', codes: { '2025': 'CD', '2022': 'CD' } },
        { key: 'cy', title: 'Cyber Security', name: 'CSE (Cyber Security)', codes: { '2025': 'CY', '2022': 'CY' } },
        { key: 'is', title: 'ISE', name: 'Information Science & Engineering', codes: { '2022': 'IS' } },
      ],
    },
    {
      key: 'elec', title: 'Electrical & Electronics', icon: 'cpu',
      sub: 'ECE, EEE, ETE, EIE',
      branches: [
        { key: 'ec', title: 'ECE', name: 'Electronics & Communication Engineering', codes: { '2025': 'EC', '2022': 'EC' } },
        { key: 'ee', title: 'EEE', name: 'Electrical & Electronics Engineering', codes: { '2025': 'EE', '2022': 'EE' } },
        { key: 'et', title: 'ETE', name: 'Electronics & Telecommunication Engineering', codes: { '2025': 'ET' } },
        { key: 'ei', title: 'EIE', name: 'Electronics & Instrumentation Engineering', codes: { '2022': 'EI' } },
      ],
    },
    {
      key: 'mech', title: 'Mechanical & Aero', icon: 'sliders',
      sub: 'Mechanical, Aerospace, Industrial & Mgmt',
      branches: [
        { key: 'me', title: 'Mechanical', name: 'Mechanical Engineering', codes: { '2025': 'ME', '2022': 'ME' } },
        { key: 'as', title: 'Aerospace', name: 'Aerospace Engineering', codes: { '2025': 'AS' } },
        { key: 'im', title: 'IEM', name: 'Industrial Engineering & Management', codes: { '2025': 'IM' } },
      ],
    },
    {
      key: 'bio', title: 'Chem, Civil & Biotech', icon: 'leaf',
      sub: 'Biotechnology, Chemical, Civil',
      branches: [
        { key: 'bt', title: 'Biotech', name: 'Biotechnology', codes: { '2025': 'BT' } },
        { key: 'ch', title: 'Chemical', name: 'Chemical Engineering', codes: { '2025': 'CH' } },
        { key: 'cv', title: 'Civil', name: 'Civil Engineering', codes: { '2025': 'CV' } },
      ],
    },
  ];

  let state = G.loadState();
  if (!SEEDS.includes(state.seed)) state.seed = 'blue';
  state.bgMode = 'origami';
  const hasSavedMarks = Object.values(state.semesters || {}).some(s => s && s.entries && Object.keys(s.entries).length > 0);
  if (state.onboarded === undefined) state.onboarded = hasSavedMarks;
  const onboardDraft = { scheme: state.scheme || '2025', entryType: state.entryType || 'regular', branch: state.branch || 'CS', sem: Number(state.sem) || 3, cycleOrder: state.cycleOrder || 'chem_first' };

  const expandedCards = new Set();
  const expandedPaperCards = new Set();
  let autoExpandedOnce = false;
  let goalSgpa = 9.0;
  let undoSnapshot = null;
  let toastTimer = null;
  let activeTransition = null;

  const branchDraft = { step: 1, anim: '', catKey: 'comp', subKey: 'cs', scheme: state.scheme, entryType: state.entryType, sem: state.sem, cycleOrder: state.cycleOrder };
  const importSession = { files: [], overrides: {}, excludedSlots: new Set(), entryType: null, busy: false, error: null };

  const $ = sel => document.querySelector(sel);
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const icon = (name, cls = '') => `<span class="ico ${cls}">${ICONS[name] || ICONS.book}</span>`;
  const roundHalf = n => Math.round(n * 2) / 2;
  let lastKpiNum = null;
  let kpiAnimId = null;
  let scallopDeg = 0;
  let moodTapIndex = -1;
  let resetConfirmTimer = null;
  let detachVernier = () => {};
  const segRectCache = {};

  function pickMoodKaomoji(ctx, semSummary, solved) {
    if (semSummary.dxCount > 0 || semSummary.failCount > 0 || (ctx.auditEval && ctx.auditEval.isDX)) {
      return { face: '( ; ﹏ ; )', cls: 'mood-danger', hint: 'check attendance or CIE cutoffs' };
    }
    if (semSummary.condonationCount > 0 || (semSummary.projectedSgpa !== null && semSummary.projectedSgpa < 6.5)) {
      return { face: '(；′⌒`)', cls: 'mood-orange', hint: 'keep an eye on attendance and passing cuts' };
    }
    if (solved && !solved.achievable) {
      return { face: '(っ °Д °;)っ', cls: 'mood-warn', hint: 'target SGPA is above current ceiling' };
    }
    if (semSummary.projectedSgpa !== null && semSummary.projectedSgpa >= 9.0) {
      return { face: '(•̀ ω •́ )✧', cls: 'mood-safe', hint: 'on track for 9.0+ SGPA' };
    }
    if (semSummary.cieReadyCredits === semSummary.totalCredits && semSummary.totalCredits > 0) {
      return { face: '(ᵔ◡ᵔ)', cls: 'mood-blue', hint: 'eligible for SEE across all subjects' };
    }
    if (ctx.evaluations.some(e => e.cieTotal !== null || e.entry.targetGrade)) {
      return { face: '( •̀ᴗ•́ )و', cls: 'mood-blue', hint: 'CIE in progress' };
    }
    return { face: '(·‿·)', cls: '', hint: 'drop a progress report PDF or pick a subject' };
  }

  function syncSegIndicators(onlyKey) {
    document.querySelectorAll('.segmented').forEach(seg => {
      const key = seg.dataset.segKey;
      if (onlyKey && key !== onlyKey) return;
      const activeBtn = seg.querySelector('.seg-btn.active');
      if (!activeBtn) return;
      let glider = seg.querySelector('.seg-glider');
      if (!glider) {
        glider = document.createElement('span');
        glider.className = 'seg-glider';
        glider.setAttribute('aria-hidden', 'true');
        seg.prepend(glider);
      }
      seg.classList.add('has-glider');
      const nextX = activeBtn.offsetLeft;
      const nextW = activeBtn.offsetWidth;
      if (!nextW) return;
      const prev = key ? segRectCache[key] : null;
      const alreadyMounted = glider.dataset.mounted === '1';

      if (alreadyMounted) {
        glider.classList.remove('no-anim');
        glider.style.width = `${nextW}px`;
        glider.style.transform = `translate3d(${nextX}px, 0, 0)`;
        glider.classList.add('is-ready');
      } else if (prev && (prev.x !== nextX || prev.w !== nextW)) {
        glider.classList.add('no-anim');
        glider.style.width = `${prev.w}px`;
        glider.style.transform = `translate3d(${prev.x}px, 0, 0)`;
        glider.classList.add('is-ready');
        glider.dataset.mounted = '1';
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            if (!glider.isConnected) return;
            glider.classList.remove('no-anim');
            glider.style.width = `${nextW}px`;
            glider.style.transform = `translate3d(${nextX}px, 0, 0)`;
          });
        });
      } else {
        glider.classList.add('no-anim');
        glider.style.width = `${nextW}px`;
        glider.style.transform = `translate3d(${nextX}px, 0, 0)`;
        glider.classList.add('is-ready');
        glider.dataset.mounted = '1';
        requestAnimationFrame(() => { if (glider.isConnected) glider.classList.remove('no-anim'); });
      }
      if (key) segRectCache[key] = { x: nextX, w: nextW };
    });
  }

  let tickAudioCtx = null;
  function playVernierTick() {
    if (!state.tickSound) return;
    try {
      if (!tickAudioCtx) tickAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (tickAudioCtx.state === 'suspended') tickAudioCtx.resume();
      const now = tickAudioCtx.currentTime;
      const osc = tickAudioCtx.createOscillator();
      const gain = tickAudioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1450, now);
      osc.frequency.exponentialRampToValueAtTime(420, now + 0.012);
      gain.gain.setValueAtTime(0.03, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.014);
      osc.connect(gain); gain.connect(tickAudioCtx.destination);
      osc.start(now); osc.stop(now + 0.016);
    } catch {}
  }

  function fireInkSparks(anchorEl) {
    if (!anchorEl) return;
    const reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    if (reduced) return;
    const rect = anchorEl.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > window.innerHeight) return;
    const layer = document.createElement('div');
    layer.className = 'ink-spark-burst';
    layer.style.left = `${rect.left + rect.width * 0.5}px`;
    layer.style.top = `${rect.top + rect.height * 0.5}px`;
    const glyphs = ['+', '✦', '◆', '●'];
    const colors = ['var(--md-sys-color-primary)', 'var(--safe)', 'var(--warn)', 'var(--m-blue)'];
    for (let i = 0; i < 10; i++) {
      const sp = document.createElement('span');
      sp.className = 'ink-spark';
      sp.textContent = glyphs[i % glyphs.length];
      const ang = (i / 10) * Math.PI * 2 + (Math.random() - 0.5) * 0.28;
      const dist = 34 + Math.random() * 24;
      sp.style.setProperty('--dx', `${(Math.cos(ang) * dist).toFixed(1)}px`);
      sp.style.setProperty('--dy', `${(Math.sin(ang) * dist).toFixed(1)}px`);
      sp.style.setProperty('--rot', `${Math.round((Math.random() - 0.5) * 140)}deg`);
      sp.style.color = colors[i % colors.length];
      layer.appendChild(sp);
    }
    document.body.appendChild(layer);
    setTimeout(() => layer.remove(), 560);
  }

  function getQuietTimeSub() {
    const h = new Date().getHours();
    if (h >= 22 || h < 5) return 'Late-night SEE math? Zero sign-in, stays on your device — drop your progress report PDF or pick your branch.';
    if (h < 11) return 'Quick morning check-in. Zero sign-in, stays local — drop your progress report PDF or pick your branch.';
    return 'Zero sign-in, stays on your device. Drop your progress report PDF to auto-fill, or pick your branch below.';
  }

  function animateKpiIfChanged() {
    const el = $('#kpi-val');
    if (!el) return;
    const targetNum = parseFloat(el.textContent);
    if (!Number.isFinite(targetNum)) { lastKpiNum = null; return; }
    const reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    if (lastKpiNum === null || Math.abs(targetNum - lastKpiNum) < 0.005 || reduced) {
      lastKpiNum = targetNum;
      return;
    }
    const from = lastKpiNum;
    lastKpiNum = targetNum;
    if (kpiAnimId) cancelAnimationFrame(kpiAnimId);
    const startTs = performance.now();
    const dur = 280;
    const sc = $('#kpi-scallop');
    if (sc) {
      scallopDeg += 28;
      sc.style.transform = `rotate(${scallopDeg}deg)`;
    }
    const crossedMilestone = (from < 8.5 && targetNum >= 8.5)
      || (from < 9.0 && targetNum >= 9.0)
      || (from < 9.5 && targetNum >= 9.5);
    if (crossedMilestone) {
      const kpiWrap = $('#kpi-badge-wrap');
      fireInkSparks(kpiWrap);
      if (BG && BG.pulseAt) BG.pulseAt(kpiWrap, undefined, 1);
    }
    function tick(now) {
      const t = Math.min(1, (now - startTs) / dur);
      const eased = 1 - Math.pow(1 - t, 4);
      el.textContent = (from + (targetNum - from) * eased).toFixed(2);
      if (t < 1) kpiAnimId = requestAnimationFrame(tick);
      else { el.textContent = targetNum.toFixed(2); kpiAnimId = null; }
    }
    kpiAnimId = requestAnimationFrame(tick);
  }

  function findFamilyByBranchCode(code, scheme) {
    for (const cat of BRANCH_CATEGORIES) {
      for (const sub of cat.branches) {
        if ((scheme && sub.codes[scheme] === code) || Object.values(sub.codes).includes(code)) {
          return { cat, sub };
        }
      }
    }
    return { cat: BRANCH_CATEGORIES[0], sub: BRANCH_CATEGORIES[0].branches[0] };
  }

  function pickCourseIcon(course) {
    const c = (course.code || '').toUpperCase();
    const t = (course.title || '').toUpperCase();
    if (course.isAudit) return 'alert';
    if (course.shape === 'PROJ100') return 'spark';
    if (course.shape === 'L50') return c.includes('DL') ? 'bulb' : 'sliders';
    if (c.startsWith('MA') || t.includes('ALGEBRA') || t.includes('PROBABILITY') || t.includes('CALCULUS')) return 'math';
    if (c.startsWith('CV') || c.startsWith('BT') || c.startsWith('CM') || t.includes('ENVIRONMENT') || t.includes('CHEM')) return 'leaf';
    if (c.startsWith('CI') || c.startsWith('AI') || t.includes('AI') || t.includes('MACHINE') || t.includes('NEURAL')) return 'spark';
    if (t.includes('NETWORK') || t.includes('COMMUNICATION')) return 'network';
    if (c.startsWith('PY') || t.includes('QUANTUM') || t.includes('PHYSICS')) return 'atom';
    if (c.startsWith('EC') || c.startsWith('EE') || c.startsWith('ET') || t.includes('DIGITAL') || t.includes('EMBEDDED') || t.includes('VLSI')) return 'cpu';
    if (t.includes('DATA') || t.includes('ALGORITHM')) return 'nodes';
    return 'book';
  }

  /* ---- GDG Radial View Transitions (Theme & 4-Seed Switching) ---- */
  function applyAppearanceDOM() {
    const html = document.documentElement;
    const isDark = state.theme !== 'light';
    html.classList.toggle('dark', isDark);
    html.setAttribute('data-seed', state.seed || 'blue');

    const themeIco = $('#ico-btn-theme');
    if (themeIco) themeIco.innerHTML = ICONS[isDark ? 'sun' : 'moon'];

    document.querySelectorAll('.seed-dot').forEach(dot => {
      dot.classList.toggle('active', dot.dataset.seed === state.seed);
    });

    if (BG) BG.setOptions({ seed: state.seed, theme: isDark ? 'dark' : 'light' });
  }

  function runRadialTransition(triggerEl, updateFn) {
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!document.startViewTransition || reduced) {
      updateFn();
      applyAppearanceDOM();
      return;
    }
    if (activeTransition) {
      try { activeTransition.skipTransition(); } catch (e) {}
      activeTransition = null;
    }
    const rect = triggerEl ? triggerEl.getBoundingClientRect() : null;
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 40;
    const y = rect ? rect.top + rect.height / 2 : 32;
    const endRadius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    const transition = document.startViewTransition(() => {
      updateFn();
      applyAppearanceDOM();
    });
    activeTransition = transition;
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${endRadius}px at ${x}px ${y}px)`] },
        { duration: 480, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', pseudoElement: '::view-transition-new(root)' }
      );
    }).catch(() => {});
    transition.finished.finally(() => {
      if (activeTransition === transition) activeTransition = null;
    });
  }

  function persist(silent = false) {
    const ok = G.saveState(state);
    if (!ok && !silent) showToast('Browser storage is full — export a JSON backup so nothing gets lost.', null);
  }

  function pushUndoSnapshot() {
    undoSnapshot = JSON.stringify(state);
  }

  const numericAnimMap = new WeakMap();
  function animateNumericText(el, nextText, durationMs = 240, fromOverride = null) {
    if (!el) return;
    const prevText = fromOverride !== null ? fromOverride : el.textContent;
    if (prevText === nextText) { el.textContent = nextText; return; }
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fromVal = parseFloat(prevText);
    const toVal = parseFloat(nextText);
    const isPureNum = /^-?\d+(?:\.\d+)?$/.test(String(nextText).trim()) && /^-?\d+(?:\.\d+)?$/.test(String(prevText).trim());
    if (reduced || !isPureNum || !Number.isFinite(fromVal) || !Number.isFinite(toVal) || Math.abs(toVal - fromVal) < 0.001) {
      const prevRaf = numericAnimMap.get(el);
      if (prevRaf) cancelAnimationFrame(prevRaf);
      el.textContent = nextText;
      return;
    }
    const decMatch = String(nextText).trim().match(/\.(\d+)$/);
    const decimals = decMatch ? decMatch[1].length : 0;
    const prevRaf = numericAnimMap.get(el);
    if (prevRaf) cancelAnimationFrame(prevRaf);
    const start = performance.now();
    function step(now) {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      const cur = fromVal + (toVal - fromVal) * eased;
      el.textContent = decimals > 0 ? cur.toFixed(decimals) : String(Math.round(cur));
      if (t < 1 && el.isConnected) {
        numericAnimMap.set(el, requestAnimationFrame(step));
      } else {
        el.textContent = nextText;
        numericAnimMap.delete(el);
      }
    }
    numericAnimMap.set(el, requestAnimationFrame(step));
  }

  async function copyTextSafe(text, successMsg) {
    if (!text) return false;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(text);
        if (successMsg) showToast(successMsg, null);
        return true;
      }
    } catch (e) {}
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:-9999px;left:-9999px;opacity:0;';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      if (ok) {
        if (successMsg) showToast(successMsg, null);
        return true;
      }
    } catch (e) {}
    showToast('Could not copy automatically — select and press Ctrl+C.', null);
    return false;
  }

  let toastRemainingMs = 0;
  let toastStartedAt = 0;
  function showToast(msg, onUndo) {
    const el = $('#toast');
    if (!el) return;
    clearTimeout(toastTimer);
    const dur = onUndo ? 8000 : 3200;
    toastRemainingMs = dur;
    el.style.setProperty('--toast-dur', `${dur}ms`);
    if (onUndo && undoSnapshot) {
      el.className = 'toast show has-action';
      el.innerHTML = `<span>${esc(msg)}</span><button type="button" class="toast-undo" id="toast-undo-btn">${icon('undo', 'ico-sm')} Undo</button><span class="toast-progress" aria-hidden="true"></span>`;
      $('#toast-undo-btn').onclick = () => {
        try {
          state = JSON.parse(undoSnapshot);
          undoSnapshot = null;
          persist(true);
          applyAppearanceDOM();
          renderWorkspace(true);
          el.className = 'toast';
          showToast('Undid that change.', null);
        } catch (e) {}
      };
    } else {
      el.className = 'toast show';
      el.innerHTML = `<span>${esc(msg)}</span><span class="toast-progress" aria-hidden="true"></span>`;
    }
    const bar = el.querySelector('.toast-progress');
    if (bar) {
      bar.style.animation = 'none';
      void bar.offsetWidth;
      bar.style.animation = '';
    }
    const scheduleDismiss = (ms) => {
      clearTimeout(toastTimer);
      toastStartedAt = performance.now();
      toastTimer = setTimeout(() => { el.className = 'toast'; }, ms);
    };
    el.onmouseenter = () => {
      if (!el.classList.contains('show')) return;
      clearTimeout(toastTimer);
      toastRemainingMs = Math.max(400, toastRemainingMs - (performance.now() - toastStartedAt));
      el.classList.add('is-paused');
    };
    el.onmouseleave = () => {
      if (!el.classList.contains('show')) return;
      el.classList.remove('is-paused');
      scheduleDismiss(toastRemainingMs);
    };
    scheduleDismiss(dur);
  }

  function formatPctText(pct) {
    if (pct === null || pct === undefined || !Number.isFinite(pct)) return '0';
    return Number.isInteger(pct) ? String(pct) : pct.toFixed(1);
  }

  function getActiveContext() {
    const availBranches = G.getSchemeBundle(state.scheme)?.branches || {};
    if (!availBranches[state.branch]) {
      state.branch = Object.keys(availBranches)[0] || 'CS';
    }
    const availSems = G.getAvailableSemesters(state.scheme, state.branch, state.entryType, state);
    if (!availSems.includes(Number(state.sem))) {
      state.sem = availSems[0] || 3;
    }
    const ck = G.contextKey(state.scheme, state.branch, state.sem, state.cycleOrder);
    if (!state.semesters[ck]) state.semesters[ck] = { entries: {} };
    if (!state.semesters[ck].commonEl) state.semesters[ck].commonEl = { el1: null, el2: null, elTotal: null };
    const semEntries = state.semesters[ck].entries;
    const commonEl = state.semesters[ck].commonEl;
    const customs = state.customCoursesByCtx[ck] || [];
    const br = G.getBranchMeta(state.scheme, state.branch);
    const resolved = G.resolveSemesterCourses(state.scheme, state.branch, state.sem, state.cycleOrder, semEntries, customs, state.entryType);
    const evaluations = resolved.courses.map(c => G.evaluateCourse(c, semEntries[c.slotId], state.scheme));
    const auditEval = resolved.auditCourse ? G.evaluateCourse(resolved.auditCourse, semEntries[resolved.auditCourse.slotId], state.scheme) : null;
    const semSummary = G.calculateSemesterSummary(evaluations);
    const cgpaSummary = G.calculateCgpaSummary(state, semSummary);
    const clutch = G.findEasiestClutch ? G.findEasiestClutch(evaluations) : null;

    return { ck, br, availSems, semEntries, commonEl, resolved, evaluations, auditEval, semSummary, cgpaSummary, clutch };
  }

  function ensureEntryObj(ctx, course) {
    if (!ctx.semEntries[course.slotId]) {
      ctx.semEntries[course.slotId] = G.createBlankEntry(course);
    }
    return ctx.semEntries[course.slotId];
  }

  function hasAnyStoredLedgerData() {
    if (Number(state.priorCredits) > 0 || Number(state.priorCgpa) > 0) return true;
    const hasCust = Object.values(state.customCoursesByCtx || {}).some(arr => Array.isArray(arr) && arr.length > 0);
    if (hasCust) return true;
    return Object.values(state.semesters || {}).some(semObj =>
      semObj && semObj.entries && Object.values(semObj.entries).some(ent => {
        if (!ent || typeof ent !== 'object') return false;
        if (ent.targetGrade || ent.useDirectCie || ent.useReQuiz || ent.useImp || ent.usePaper) return true;
        return ['q1', 'q2', 'reQuiz', 't1', 't2', 'imp', 'el1', 'el2', 'elTotal', 'labEx', 'labTest', 'labPbl', 'directCieT', 'directCieL', 'seeT', 'seeL', 'attendance']
          .some(k => ent[k] !== null && ent[k] !== undefined);
      })
    );
  }

  function syncTopbarChrome() {
    document.body.classList.toggle('is-onboarding', !state.onboarded);
    document.body.classList.toggle('is-empty-ledger', !hasAnyStoredLedgerData());
    const livePill = $('#nav-live-pill');
    if (!state.onboarded && livePill) livePill.hidden = true;
  }

  let heroOutOfView = false;
  let heroObserver = null;

  function syncLiveNavPill(ctx) {
    const pill = $('#nav-live-pill');
    if (!pill) return;
    if (!state.onboarded || !heroOutOfView || !ctx) {
      pill.hidden = true;
      return;
    }
    const isCgpa = state.mode === 'cgpa';
    const val = isCgpa ? ctx.cgpaSummary.cgpa : ctx.semSummary.projectedSgpa;
    const tot = ctx.evaluations.length;
    const setCnt = ctx.evaluations.filter(e => e.effectiveGp !== null).length;
    const tierCls = val !== null ? sgpaTierClass(val) : '';
    const html = val !== null
      ? `<span class="nav-live-dot" aria-hidden="true"></span><span>${val.toFixed(2)}<span class="nav-live-unit"> ${isCgpa ? 'CGPA' : 'SGPA'}</span></span>`
      : (tot > 0 ? `<span class="nav-live-dot" aria-hidden="true"></span><span>${setCnt}/${tot} set</span>` : '');
    if (!html) {
      pill.hidden = true;
      return;
    }
    pill.hidden = false;
    pill.className = `nav-live-pill ${tierCls}`;
    pill.innerHTML = html;
  }

  function observeHeroVisibility() {
    if (heroObserver) { heroObserver.disconnect(); heroObserver = null; }
    const heroScore = $('#rail-slot .hero-score-line') || $('#rail-slot .hero-deck');
    if (!heroScore || !state.onboarded || typeof IntersectionObserver !== 'function') {
      heroOutOfView = false;
      const pill = $('#nav-live-pill');
      if (pill) pill.hidden = true;
      return;
    }
    heroObserver = new IntersectionObserver((entries) => {
      const entry = entries[0];
      heroOutOfView = Boolean(entry && !entry.isIntersecting && entry.boundingClientRect.top < 80);
      syncLiveNavPill(getActiveContext());
    }, { rootMargin: '-68px 0px 0px 0px', threshold: 0 });
    heroObserver.observe(heroScore);
  }

  let navBumpTimer = null;
  function updateNavPill(ctx, bump = false) {
    syncTopbarChrome();
    const codeEl = $('#nav-ctx-code');
    const lblEl = $('#nav-ctx-label');
    const pillBtn = $('#btn-branch-switch');
    if (!codeEl || !lblEl) return;

    if (!state.onboarded) {
      const brMeta = G.getBranchMeta(onboardDraft.scheme, onboardDraft.branch);
      const brShort = brMeta ? brMeta.short : onboardDraft.branch;
      const entryTag = onboardDraft.entryType === 'lateral' ? ' · Lat' : '';
      codeEl.textContent = onboardDraft.branch;
      lblEl.textContent = `${onboardDraft.scheme} · ${brShort}${entryTag} · Sem ${ROMAN_SEM[onboardDraft.sem] || onboardDraft.sem}`;
    } else {
      const brShort = ctx.br ? ctx.br.short : state.branch;
      const entryTag = state.entryType === 'lateral' ? ' · Lat' : '';
      const semShort = `S${state.sem}`;
      codeEl.textContent = state.branch;
      lblEl.textContent = `${state.scheme} · ${brShort}${entryTag} · ${semShort}`;
      syncLiveNavPill(ctx);
    }

    if (bump && pillBtn) {
      pillBtn.classList.add('is-bump');
      clearTimeout(navBumpTimer);
      navBumpTimer = setTimeout(() => pillBtn.classList.remove('is-bump'), 220);
    }
  }

  function renderSemStripHTML(ctx) {
    const brName = ctx.br ? ctx.br.short : state.branch;
    const cycTag = ctx.resolved.cycleName ? ` · ${ctx.resolved.cycleName.replace(' Cycle', '')}` : '';
    const emptyNotice = !ctx.resolved.courses.length ? '<span class="pill pill-warn">No syllabus template yet — add a course below</span>' : '';

    const semBtns = ctx.availSems.map(s =>
      `<button type="button" class="seg-btn ${Number(s) === Number(state.sem) ? 'active' : ''}" data-sem="${s}">Sem ${ROMAN_SEM[s] || s}</button>`
    ).join('');

    const canAddSem = [1, 2, 3, 4, 5, 6, 7, 8].some(s => (state.entryType === 'regular' || s >= 3) && !ctx.availSems.includes(s));

    return `
      <div class="sem-heading">
        <h1>${esc(brName)} · Sem ${ROMAN_SEM[state.sem] || state.sem}</h1>
        <span class="meta-line mono">${ctx.resolved.officialCredits} credits${esc(cycTag)}</span>
        ${emptyNotice}
      </div>
      <div class="sem-subactions">
        ${(state.scheme === '2025' && Number(state.sem) <= 2) ? `
          <button type="button" class="chip-btn" id="btn-swap-cycle" title="Switch Physics / Chemistry cycle">
            ${icon('sliders', 'ico-sm')} Swap Cycle
          </button>` : ''}
        <div class="segmented" data-seg-key="sem" role="tablist" aria-label="Semester">
          <span class="seg-glider" aria-hidden="true"></span>
          ${semBtns}
        </div>
        ${canAddSem ? `<button type="button" class="chip-btn" id="btn-add-sem">+ Sem</button>` : ''}
        ${ctx.evaluations.length > 1 ? `<button type="button" class="chip-btn" id="btn-toggle-all-cards">${expandedCards.size >= ctx.evaluations.length ? 'Collapse all' : 'Expand all'}</button>` : ''}
      </div>
    `;
  }

  function renderGoalSummaryHTML(ctx) {
    const solved = G.solveTargetSgpa ? G.solveTargetSgpa(ctx.evaluations, goalSgpa) : null;
    if (!solved || solved.projectedSgpa === null) {
      return `<span>Add a course to plan your SGPA</span>`;
    }
    if (!Object.keys(solved.plan || {}).length) {
      const hasBlocked = ctx.evaluations.some(e => e.isDX || e.isNsar);
      const allFinal = ctx.evaluations.every(e => e.status === 'ACTUAL' || e.status === 'F' || e.status === 'X');
      if (allFinal) return `<span>All final SEE marks entered</span>`;
      if (hasBlocked) return `<span>Clear DX / attendance blocks to plan SEE</span>`;
      return `<span>No plannable subjects left</span>`;
    }
    const hasAnyCie = ctx.evaluations.some(e => e.cieTotal !== null);
    if (solved.achievable) {
      const msg = hasAnyCie && solved.avgSeePct !== null
        ? `Needs <strong>~${solved.avgSeePct}% avg</strong> in SEE`
        : `Balanced <strong>${solved.projectedSgpa.toFixed(2)}</strong> mix across ${ctx.evaluations.length} subjects`;
      return `
        <span>${msg}</span>
        <button type="button" class="btn btn-primary btn-sm" id="btn-apply-goal-plan">Auto-fill</button>`;
    }
    return `
      <span>Max right now: <strong>${solved.maxPossibleSgpa.toFixed(2)}</strong> <span class="kaomoji-inline" aria-hidden="true">(；′⌒\`)</span></span>
      <button type="button" class="btn btn-sm" id="btn-apply-goal-plan">Set max</button>`;
  }



  function renderOnboardingHTML() {
    const bundle = G.getSchemeBundle(onboardDraft.scheme);
    const branches = bundle ? Object.values(bundle.branches) : [];
    if (!branches.some(b => b.code === onboardDraft.branch) && branches.length) {
      onboardDraft.branch = branches[0].code;
    }
    const availSems = G.getAvailableSemesters(onboardDraft.scheme, onboardDraft.branch, onboardDraft.entryType, state);
    if (!availSems.includes(Number(onboardDraft.sem))) {
      onboardDraft.sem = availSems[0] || 3;
    }

    return `
      <section class="onboard-stage" aria-label="Setup your semester">
        <div class="onboard-hero">
          <span class="onboard-eyebrow">${icon('clover', 'ico-sm')} RVCE · 2025 &amp; 2022 · Private &amp; Offline</span>
          <h1 class="onboard-title">Drop your progress report.<br>See what you need in SEE.</h1>
          <p class="onboard-sub">${esc(getQuietTimeSub())}</p>
        </div>

        <button type="button" class="onboard-drop" id="ob-drop-pdf">
          <div class="onboard-drop-lead">
            <div class="onboard-drop-ico">${icon('upload', 'ico-lg')}</div>
            <div>
              <div class="onboard-drop-title">Drop your RVCE progress report PDF</div>
              <div class="onboard-drop-sub">Finds your branch &amp; semester automatically · merges multiple reports</div>
            </div>
          </div>
          <span class="btn btn-primary btn-sm">Choose PDF</span>
        </button>

        <div class="onboard-divider">or pick manually</div>

        <div class="onboard-card">
          <div class="onboard-row-grid">
            <div class="onboard-row">
              <span class="onboard-label">Scheme</span>
              <div class="pill-grid">
                <button type="button" class="pick-pill ${onboardDraft.scheme === '2025' ? 'active' : ''}" data-ob-scheme="2025">2025</button>
                <button type="button" class="pick-pill ${onboardDraft.scheme === '2022' ? 'active' : ''}" data-ob-scheme="2022">2022</button>
              </div>
            </div>
            <div class="onboard-row">
              <span class="onboard-label">Entry</span>
              <div class="pill-grid">
                <button type="button" class="pick-pill ${onboardDraft.entryType === 'regular' ? 'active' : ''}" data-ob-entry="regular">Regular</button>
                <button type="button" class="pick-pill ${onboardDraft.entryType === 'lateral' ? 'active' : ''}" data-ob-entry="lateral">Lateral</button>
              </div>
            </div>
          </div>

          <div class="onboard-row">
            <span class="onboard-label">Branch</span>
            <div class="pill-grid">
              ${branches.map(b => `<button type="button" class="pick-pill ${b.code === onboardDraft.branch ? 'active' : ''}" data-ob-branch="${esc(b.code)}" title="${esc(b.name)}">${esc(b.short || b.code)}</button>`).join('')}
            </div>
          </div>

          <div class="onboard-row">
            <span class="onboard-label">Semester</span>
            <div class="pill-grid">
              ${availSems.map(s => `<button type="button" class="pick-pill ${Number(s) === Number(onboardDraft.sem) ? 'active' : ''}" data-ob-sem="${s}">Sem ${ROMAN_SEM[s] || s}</button>`).join('')}
            </div>
          </div>
          ${onboardDraft.scheme === '2025' && Number(onboardDraft.sem) <= 2 ? `
            <div class="onboard-row">
              <span class="onboard-label">1st-Year Cycle</span>
              <div class="pill-grid">
                <button type="button" class="pick-pill ${(onboardDraft.cycleOrder || G.getDefaultCycleOrder('2025', onboardDraft.branch)) === 'chem_first' ? 'active' : ''}" data-ob-cyc="chem_first">Chemistry Cycle first</button>
                <button type="button" class="pick-pill ${(onboardDraft.cycleOrder || G.getDefaultCycleOrder('2025', onboardDraft.branch)) === 'phys_first' ? 'active' : ''}" data-ob-cyc="phys_first">Physics Cycle first</button>
              </div>
            </div>` : ''}

          <div class="onboard-foot">
            <button type="button" class="link-btn" id="ob-try-sample">${icon('spark', 'ico-sm')} Just browsing? Try sample marks</button>
            <button type="button" class="btn btn-primary" id="ob-start-btn">Open my ledger <span class="cta-arrow" aria-hidden="true">→</span></button>
          </div>
        </div>
      </section>
    `;
  }

  function sgpaTierClass(val) {
    if (val === null || val === undefined || !Number.isFinite(val)) return '';
    if (val >= 9.0) return 'tier-green';
    if (val >= 8.0) return 'tier-blue';
    if (val >= 7.0) return 'tier-yellow';
    if (val >= 6.0) return 'tier-orange';
    return 'tier-red';
  }

  function gradeToneClass(gp) {
    if (gp >= 9) return 'tone-safe';
    if (gp >= 7) return 'tone-blue';
    if (gp >= 5) return 'tone-warn';
    if (gp >= 4) return 'tone-orange';
    return 'tone-danger';
  }

  function computeDeckModel(ctx) {
    const { evaluations, auditEval, semSummary, cgpaSummary, clutch } = ctx;
    const isCgpa = state.mode === 'cgpa';
    const sgpaVal = semSummary.projectedSgpa;
    const cgpaVal = cgpaSummary.cgpa;

    const cov = semSummary.projectedCredits;
    const tot = semSummary.totalCredits;
    const isPartial = !isCgpa && cov > 0 && cov < tot;
    const setCount = evaluations.filter(e => e.effectiveGp !== null).length;

    const kpiNum = isCgpa
      ? (cgpaVal !== null ? cgpaVal.toFixed(2) : '—')
      : (sgpaVal !== null ? sgpaVal.toFixed(2) : '—');
    const kpiClass = (isCgpa ? cgpaVal : sgpaVal) !== null
      ? (isPartial ? 'kpi-val' : 'kpi-val is-accent')
      : 'kpi-val is-muted';
    const tierCls = !isPartial ? sgpaTierClass(isCgpa ? cgpaVal : sgpaVal) : '';

    let metaTop, metaBot;
    if (isCgpa) {
      metaTop = `<strong>${cgpaSummary.totalTrackedCredits}</strong> / ${cgpaSummary.degreeTotalCredits} credits tracked`;
      metaBot = (!cgpaSummary.priorConfigured && state.sem > 1 && !(state.entryType === 'lateral' && state.sem === 3))
        ? 'Add past CGPA to blend'
        : (cgpaSummary.isLateral ? 'Lateral entry · Sem III–VIII' : `${cgpaSummary.priorCredits} prior credits`);
    } else if (cov === 0) {
      metaTop = `<strong>No targets yet</strong>`;
      metaBot = 'Drop a PDF or tap any subject';
    } else if (isPartial) {
      metaTop = `<strong>Partial · ${setCount} of ${evaluations.length}</strong> subjects set`;
      metaBot = 'Set the rest (or hit Auto-fill) for full SGPA';
    } else {
      metaTop = `<strong>All ${evaluations.length} subjects</strong> set (${tot} cr)`;
      metaBot = semSummary.actualSgpa !== null && semSummary.actualCredits > 0
        ? `Confirmed SEE: ${semSummary.actualSgpa.toFixed(2)}`
        : 'Based on your targets';
    }

    let statusCls = 'hero-status-line', statusMsg = 'Drop your progress report PDF or tap any subject below to start.';
    let statusIco = 'check';
    if (semSummary.dxCount > 0 || semSummary.failCount > 0) {
      statusCls += ' is-danger';
      statusIco = 'alert';
      const n = semSummary.dxCount + semSummary.failCount;
      statusMsg = `${n} subject${n === 1 ? '' : 's'} below the passing cut.`;
    } else if (semSummary.condonationCount > 0) {
      statusCls += ' is-orange';
      statusIco = 'alert';
      const n = semSummary.condonationCount;
      statusMsg = `${n} subject${n === 1 ? '' : 's'} between 75–84% attendance — watch your classes.`;
    } else if (auditEval && auditEval.isDX) {
      statusCls += ' is-danger';
      statusIco = 'alert';
      statusMsg = `Bridge audit (${auditEval.course.code}) needs ≥40% to pass.`;
    } else if (semSummary.cieReadyCredits === semSummary.totalCredits && semSummary.totalCredits > 0) {
      statusCls += ' is-safe';
      statusMsg = `All clear — you're eligible for SEE across every subject.`;
    } else {
      const entered = evaluations.filter(e => e.cieTotal !== null).length;
      if (entered > 0) statusMsg = `${entered} of ${evaluations.length} subjects have CIE filled in.`;
    }

    const clutchHtml = clutch && clutch.sgpaGain > 0 ? `
      <div class="clutch-card" style="margin-bottom:0">
        <span>Easiest jump: push <strong>${esc(clutch.code)}</strong> to <strong>${esc(clutch.toGrade)}</strong> (${clutch.reqSee}/${clutch.maxSee} in SEE for <strong>+${clutch.sgpaGain.toFixed(2)} SGPA</strong>)</span>
        <button type="button" class="btn btn-sm" data-apply-clutch="${esc(clutch.slotId)}" data-clutch-grade="${esc(clutch.toGrade)}">Apply</button>
      </div>` : '';

    const hasAnyInput = evaluations.some(ev => ev.cieTotal !== null || ev.seeTotal !== null || ev.entry.targetGrade);
    const solved = G.solveTargetSgpa ? G.solveTargetSgpa(evaluations, goalSgpa) : null;
    const goalWarnCls = solved && !solved.achievable ? 'is-warn' : '';
    const fillPct = Math.max(0, Math.min(100, ((goalSgpa - 6.0) / 4.0) * 100));
    const mood = pickMoodKaomoji(ctx, semSummary, solved);

    return {
      evaluations, cgpaSummary, kpiNum, kpiClass, tierCls, metaTop, metaBot,
      statusCls, statusMsg, statusIco, clutchHtml, hasAnyInput, goalWarnCls, fillPct, setCount, tot, mood,
    };
  }

  function renderCommandDeckHTML(ctx) {
    const m = computeDeckModel(ctx);
    const mosaicHtml = m.evaluations.map(ev => {
      const cr = Math.max(1, ev.course.credits || 1);
      const segMeta = formatMosaicSegMeta(ev);
      return `<button type="button" class="mosaic-seg ${segMeta.tone}" style="flex:${cr}" data-jump-card="${esc(ev.course.slotId)}" title="${esc(segMeta.tip)}" aria-label="${esc(ev.course.code)} ${esc(segMeta.label)}"></button>`;
    }).join('');

    return `
      <div class="hero-deck">
        <div class="hero-main-row">
          <div class="hero-score-col">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
              <div class="segmented" data-seg-key="mode" role="tablist" aria-label="SGPA or CGPA">
                <span class="seg-glider" aria-hidden="true"></span>
                <button type="button" class="seg-btn ${state.mode === 'sgpa' ? 'active' : ''}" data-mode="sgpa">SGPA</button>
                <button type="button" class="seg-btn ${state.mode === 'cgpa' ? 'active' : ''}" data-mode="cgpa">CGPA</button>
              </div>
              <button type="button" class="chip-btn" id="btn-open-prior">
                ${icon('sliders', 'ico-sm')} <span id="prior-btn-label">${!m.cgpaSummary.hasPriorSems ? (state.entryType === 'lateral' ? 'Lateral · 120 cr' : 'First sem') : (m.cgpaSummary.priorConfigured ? `Prior ${m.cgpaSummary.priorCgpa.toFixed(2)}` : 'Past semesters')}</span>
              </button>
              <button type="button" class="chip-btn mood-pill ${m.mood.cls}" id="mood-kaomoji-pill" title="${esc(m.mood.hint)} · tap to cycle">${esc(m.mood.face)}</button>
            </div>

            <div class="hero-score-line">
              <div class="kpi-badge-wrap ${m.tierCls}" id="kpi-badge-wrap">
                <span class="kpi-scallop-spin" aria-hidden="true"><span class="kpi-scallop" id="kpi-scallop" style="transform:rotate(${scallopDeg}deg)">${ICONS.scallop}</span></span>
                <div class="${m.kpiClass}" id="kpi-val">${m.kpiNum}</div>
              </div>
              <div style="display:flex;flex-direction:column;gap:2px">
                <span class="kpi-sub" id="kpi-meta-top">${m.metaTop}</span>
                <span class="kpi-sub" id="kpi-meta-bot">${m.metaBot}</span>
              </div>
            </div>
          </div>

          <div class="goal-box">
            <div class="goal-top">
              <span class="goal-label">${icon('target', 'ico-sm')} Target SGPA · <span class="goal-val-readout" id="goal-val-pill">${goalSgpa.toFixed(1)}</span></span>
              <div class="goal-presets" role="group" aria-label="Quick goals">
                ${[8.5, 9.0, 9.5].map(v => `<button type="button" class="goal-preset ${Math.abs(goalSgpa - v) < 0.05 ? 'active' : ''}" data-goal-preset="${v}">${v.toFixed(1)}</button>`).join('')}
              </div>
            </div>
            <div class="goal-slider-row">
              <input type="range" class="goal-slider" id="goal-sgpa-slider" min="6.0" max="10.0" step="0.1" value="${goalSgpa.toFixed(1)}" style="--fill:${m.fillPct.toFixed(1)}%" aria-label="Target SGPA">
            </div>
            <div class="goal-foot ${m.goalWarnCls}" id="goal-summary-row">
              ${renderGoalSummaryHTML(ctx)}
            </div>
          </div>
        </div>

        ${m.evaluations.length ? `
          <div class="mosaic-wrap">
            <div class="mosaic-head">
              <span>Semester overview</span>
              <span class="mono" id="mosaic-count">${m.setCount}/${m.evaluations.length} set · tap a bar to jump</span>
            </div>
            <div class="credit-mosaic" id="credit-mosaic" aria-label="Semester progress">${mosaicHtml}</div>
          </div>` : ''}

        <div id="hero-clutch-slot">${m.clutchHtml}</div>

        <div class="hero-footer-bar">
          <span class="${m.statusCls}" id="hero-status-line">
            ${icon(m.statusIco, 'ico-sm')}
            <span>${esc(m.statusMsg)}</span>
          </span>
          <div style="display:flex;flex-wrap:wrap;gap:6px" id="hero-footer-action">
            ${!m.hasAnyInput
              ? `<button type="button" class="chip-btn" id="rail-btn-sample">${icon('spark', 'ico-sm')} Try sample</button>`
              : `<button type="button" class="chip-btn" id="rail-btn-clear">${icon('undo', 'ico-sm')} Clear</button>`}
          </div>
        </div>
      </div>
    `;
  }

  function patchCommandDeck(ctx, syncTabs = false) {
    if (!$('#kpi-val')) {
      const rail = $('#rail-slot');
      if (rail) { rail.innerHTML = renderCommandDeckHTML(ctx); syncSegIndicators('mode'); animateKpiIfChanged(); }
      return;
    }
    const m = computeDeckModel(ctx);

    if (syncTabs) {
      document.querySelectorAll('#rail-slot [data-mode]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.mode === state.mode);
      });
      syncSegIndicators('mode');
    }
    const priorLbl = $('#prior-btn-label');
    if (priorLbl) priorLbl.textContent = !m.cgpaSummary.hasPriorSems ? (state.entryType === 'lateral' ? 'Lateral · 120 cr' : 'First sem') : (m.cgpaSummary.priorConfigured ? `Prior ${m.cgpaSummary.priorCgpa.toFixed(2)}` : 'Past semesters');
    const moodBtn = $('#mood-kaomoji-pill');
    if (moodBtn && moodTapIndex < 0) {
      moodBtn.className = `chip-btn mood-pill ${m.mood.cls}`;
      moodBtn.textContent = m.mood.face;
      moodBtn.title = `${m.mood.hint} · tap to cycle`;
    }

    const badge = $('#kpi-badge-wrap');
    if (badge) badge.className = `kpi-badge-wrap ${m.tierCls}`;
    const kpiEl = $('#kpi-val');
    if (kpiEl) {
      kpiEl.className = m.kpiClass;
      kpiEl.textContent = m.kpiNum;
    }
    const mt = $('#kpi-meta-top'); if (mt) mt.innerHTML = m.metaTop;
    const mb = $('#kpi-meta-bot'); if (mb) mb.innerHTML = m.metaBot;

    const pill = $('#goal-val-pill'); if (pill) pill.textContent = goalSgpa.toFixed(1);
    const slider = $('#goal-sgpa-slider');
    if (slider) {
      if (Number(slider.value) !== goalSgpa) slider.value = goalSgpa.toFixed(1);
      slider.style.setProperty('--fill', `${m.fillPct.toFixed(1)}%`);
    }
    document.querySelectorAll('.goal-preset').forEach(b => {
      b.classList.toggle('active', Math.abs(Number(b.dataset.goalPreset) - goalSgpa) < 0.05);
    });
    const goalRow = $('#goal-summary-row');
    if (goalRow) {
      const nextWarnCls = `goal-foot ${m.goalWarnCls}`;
      if (goalRow.className !== nextWarnCls) goalRow.className = nextWarnCls;
      const nextGoalHtml = renderGoalSummaryHTML(ctx);
      if (goalRow.innerHTML !== nextGoalHtml) goalRow.innerHTML = nextGoalHtml;
    }

    const mc = $('#mosaic-count');
    const nextMc = `${m.setCount}/${m.evaluations.length} set · tap a bar to jump`;
    if (mc && mc.textContent !== nextMc) mc.textContent = nextMc;
    m.evaluations.forEach(ev => {
      const seg = document.querySelector(`#credit-mosaic [data-jump-card="${CSS.escape(ev.course.slotId)}"]`);
      if (!seg) return;
      const segMeta = formatMosaicSegMeta(ev);
      const nextCls = `mosaic-seg ${segMeta.tone}`;
      if (seg.className !== nextCls) seg.className = nextCls;
      if (seg.title !== segMeta.tip) seg.title = segMeta.tip;
      const nextAria = `${ev.course.code} ${segMeta.label}`;
      if (seg.getAttribute('aria-label') !== nextAria) seg.setAttribute('aria-label', nextAria);
    });

    const clutchSlot = $('#hero-clutch-slot');
    if (clutchSlot && clutchSlot.innerHTML !== m.clutchHtml) clutchSlot.innerHTML = m.clutchHtml;

    const stEl = $('#hero-status-line');
    if (stEl && (stEl.className !== m.statusCls || stEl.dataset.msg !== m.statusMsg)) {
      stEl.className = m.statusCls;
      stEl.dataset.msg = m.statusMsg;
      stEl.innerHTML = `${icon(m.statusIco, 'ico-sm')}<span>${esc(m.statusMsg)}</span>`;
    }
    const actEl = $('#hero-footer-action');
    if (actEl) {
      const wantClear = m.hasAnyInput;
      const hasClear = Boolean(actEl.querySelector('#rail-btn-clear'));
      if (wantClear !== hasClear) {
        actEl.innerHTML = !wantClear
          ? `<button type="button" class="chip-btn" id="rail-btn-sample">${icon('spark', 'ico-sm')} Try sample</button>`
          : `<button type="button" class="chip-btn" id="rail-btn-clear">${icon('undo', 'ico-sm')} Clear</button>`;
      }
    }
    animateKpiIfChanged();
    syncLiveNavPill(ctx);
  }

  function formatMosaicSegMeta(ev) {
    let tone = '';
    if (ev.isDX || ev.status === 'F' || ev.status === 'X') tone = 'tone-danger';
    else if (ev.attStatus === 'condonation') tone = 'tone-orange';
    else if (ev.effectiveGp !== null && ev.effectiveGp !== undefined) tone = gradeToneClass(ev.effectiveGp);
    const pills = formatCourseSummaryPills(ev);
    const label = pills.rightText && pills.rightText !== 'Set goal'
      ? pills.rightText
      : (ev.displayGrade && ev.displayGrade !== '—' ? ev.displayGrade : 'Not set');
    const tip = `${ev.course.code} · ${ev.course.title} (${ev.course.credits} cr) — ${label}`;
    return { tone, label, tip };
  }

  function formatCourseSummaryPills(ev) {
    const { rc, cieTotal, cieMax, cieMaxEntered } = ev;
    const cieText = cieTotal === null
      ? 'No CIE yet'
      : (rc.mode === 'partial' && cieMaxEntered < cieMax ? `CIE ${cieTotal}/${cieMaxEntered}` : `CIE ${cieTotal}/${cieMax}`);

    let rightText = 'Set goal';
    let rightTitle = '';
    let toneCls = '';
    if (ev.isAudit) {
      rightText = ev.displayGrade === '—' ? '0★ Audit' : `${ev.displayGrade} · Audit`;
      toneCls = ev.status === 'PP' ? 'tone-safe' : (ev.status === 'NP' ? 'tone-danger' : '');
    } else if (ev.status === 'DX') {
      rightText = 'DX'; toneCls = 'tone-danger';
      rightTitle = ev.dxReasons.join(' · ');
    } else if (ev.status === 'ACTUAL') {
      rightText = `${ev.displayGrade} · ${formatPctText(ev.pct)}%`;
      toneCls = gradeToneClass(ev.gp);
    } else if (ev.status === 'F' || ev.status === 'X') {
      rightText = ev.status === 'X' ? 'X* Make-up' : 'F'; toneCls = 'tone-danger';
      rightTitle = ev.xAssumesAttendance
        ? [...ev.seeFailReasons, 'X* assumes ≥85% attendance'].filter(Boolean).join(' · ')
        : ev.seeFailReasons.join(' · ');
    } else if (ev.activeTargetRow && ev.activeTargetRow.reqSee !== null) {
      const tr = ev.activeTargetRow;
      if (tr.reachable) {
        rightText = `${tr.grade} needs ${tr.reqSee}/${tr.maxSee}`;
        toneCls = gradeToneClass(tr.gp);
        rightTitle = (rc.mode === 'partial' && tr.minSeeWithPotential < tr.reqSee)
          ? `${tr.grade}: needs ${tr.reqSee}/${tr.maxSee} ${tr.unit} at current ${cieTotal} CIE (drops to ${tr.minSeeWithPotential}/${tr.maxSee} at max remaining CIE)`
          : `${tr.grade}: needs ${tr.reqSee}/${tr.maxSee} ${tr.unit}`;
      } else if (rc.mode === 'partial' && tr.reachableWithPotential) {
        const extraCie = tr.minExtraCie ?? Math.max(1, Math.ceil((tr.minPct / 100) * ev.maxTotal - (cieTotal ?? 0) - tr.maxSee));
        rightText = `${tr.grade} +${extraCie} CIE*`;
        toneCls = gradeToneClass(tr.gp);
        rightTitle = `Stretch: needs ≥${extraCie} more CIE + ${tr.maxSee}/${tr.maxSee} ${tr.unit} (down to ${tr.minSeeWithPotential}/${tr.maxSee} ${tr.unit} at max remaining CIE)`;
      } else {
        rightText = `${tr.grade} out of reach`;
        toneCls = 'tone-danger';
      }
    } else if (ev.entry.targetGrade) {
      rightText = `Goal ${ev.entry.targetGrade}`;
      toneCls = 'tone-accent';
    } else if (ev.isCieQualifiedNow) {
      const topReach = ev.matrix.find(m => m.reachable);
      if (topReach) {
        rightText = `${topReach.grade} at ≥${topReach.reqSee}`;
        toneCls = gradeToneClass(topReach.gp);
      }
    }
    return { cieText, rightText, rightTitle, toneCls };
  }

  function renderAssessGridHTML(ev, newlyAddedKey = null) {
    const { course, entry, spec, rc, sc } = ev;
    const cid = course.slotId;
    const field = (label, max, key, val, dropped, placeholder = '—', extraCls = '') => {
      const overMax = val !== null && val !== undefined && (Number(val) > max || Number(val) < 0);
      const enterCls = newlyAddedKey && key === newlyAddedKey ? 'is-opt-enter' : '';
      return `
        <label class="assess-field ${enterCls} ${dropped ? 'is-dropped' : ''} ${overMax ? 'is-over-max' : ''} ${extraCls}">
          <span class="assess-label"><span>${esc(label)}${dropped ? ' · drop' : ''}</span><span>/${max}</span></span>
          <input class="mark-input" type="number" step="any" min="0" max="${max}" placeholder="${placeholder}"
            data-cid="${esc(cid)}" data-field="${esc(key)}" data-max="${max}" value="${val === null || val === undefined ? '' : val}">
        </label>`;
    };
    const syncedField = (label, max, key, val) => `
      <div class="assess-field is-synced" title="Auto-summed from SEE Units sliders below">
        <span class="assess-label"><span>${esc(label)} · units</span><span>/${max}</span></span>
        <div class="mark-synced" data-cid="${esc(cid)}" data-synced-see="${esc(key)}">${val === null || val === undefined ? '—' : val}</div>
      </div>`;
    const useTheoryPaper = Boolean(entry.usePaper && spec.seeMaxT === 100);
    const useLabPaper = Boolean(entry.usePaper && !spec.hasTheory && spec.hasLab);

    if (entry.useDirectCie) {
      let seeHtml = '';
      if (!spec.isAudit) {
        if (!spec.hasTheory) {
          seeHtml = useLabPaper
            ? syncedField('Lab SEE', spec.seeMaxL, 'seeL', sc.seeL)
            : field('Lab SEE', spec.seeMaxL, 'seeL', entry.seeL, false);
        } else if (spec.hasLab && (entry.splitSee || useTheoryPaper)) {
          seeHtml = (useTheoryPaper
            ? syncedField('Theory SEE', spec.seeMaxT, 'seeT', sc.seeT)
            : field('Theory SEE', spec.seeMaxT, 'seeT', entry.seeT, false))
            + field('Lab SEE', spec.seeMaxL, 'seeL', entry.seeL, false);
        } else {
          seeHtml = useTheoryPaper
            ? syncedField('Theory SEE', spec.seeMaxT, 'seeT', sc.seeT)
            : field(spec.hasLab ? 'Total SEE' : 'SEE Marks', spec.seeMaxT + spec.seeMaxL, 'seeT', entry.seeT, false);
        }
      }
      return `
        <div class="assess-grid">
          ${spec.hasTheory && !spec.isZeroCie ? field('Theory CIE', spec.cieMaxT, 'directCieT', entry.directCieT, false, '—', 'is-total-field' + (entry.directCieT !== null ? ' is-override-active' : '')) : ''}
          ${spec.hasLab ? field('Lab CIE', spec.cieMaxL, 'directCieL', entry.directCieL, false, '—', 'is-total-field' + (entry.directCieL !== null ? ' is-override-active' : '')) : ''}
          ${seeHtml}
          ${field('Attendance', 100, 'attendance', entry.attendance, false, '%')}
        </div>`;
    }

    if (!spec.hasTheory) {
      const prof = G.getLabProfile(course);
      const parts = entry.labParts || {};
      const labOver = entry.directCieL !== null && entry.directCieL !== undefined;
      const labPh = !labOver && rc.computedCieLParts > 0 ? `= ${rc.computedCieLParts}` : '—';
      return `
        <div class="assess-grid">
          ${prof.cie.map(p => field(p.label.split('·')[0].trim(), p.max, `labPart:${p.key}`, parts[p.key] ?? null, false, '—', labOver ? 'is-dulled' : '')).join('')}
          ${field('Lab Total', spec.cieMaxL, 'directCieL', entry.directCieL, false, labPh, 'is-total-field' + (labOver ? ' is-override-active' : ''))}
          ${useLabPaper ? syncedField('Lab SEE', spec.seeMaxL, 'seeL', sc.seeL) : field('Lab SEE', spec.seeMaxL, 'seeL', entry.seeL, false)}
          ${field('Attendance', 100, 'attendance', entry.attendance, false, '%')}
        </div>`;
    }

    const thOver = entry.directCieT !== null && entry.directCieT !== undefined;
    const labOver = spec.hasLab && entry.directCieL !== null && entry.directCieL !== undefined;
    const elOver = !thOver && spec.elMax === 40 && entry.elTotal !== null && entry.elTotal !== undefined;
    const thDullCls = thOver ? 'is-dulled' : '';
    const elPhaseDullCls = (thOver || elOver) ? 'is-dulled' : '';
    const labDullCls = labOver ? 'is-dulled' : '';
    const fields = [];

    if (!spec.isZeroCie) {
      fields.push(field('Quiz 1', spec.quizMax || 10, 'q1', entry.q1, !thOver && rc.droppedQuiz === 'q1', '—', thDullCls));
      fields.push(field('Quiz 2', spec.quizMax || 10, 'q2', entry.q2, !thOver && rc.droppedQuiz === 'q2', '—', thDullCls));
      if (entry.useReQuiz) fields.push(field('Re-Quiz', spec.quizMax || 10, 'reQuiz', entry.reQuiz, !thOver && rc.droppedQuiz === 'reQuiz', '—', thDullCls));

      const tMax = spec.testRawMax || 50;
      fields.push(field('Test 1', tMax, 't1', entry.t1, !thOver && rc.droppedTest === 't1', '—', thDullCls));
      fields.push(field('Test 2', tMax, 't2', entry.t2, !thOver && rc.droppedTest === 't2', '—', thDullCls));
      if (entry.useImp) fields.push(field('Imp Test', tMax, 'imp', entry.imp, !thOver && rc.droppedTest === 'imp', '—', thDullCls));

      if (spec.elMax === 20) {
        fields.push(field('EL', 20, 'el1', entry.el1, false, '—', thDullCls));
      } else if (spec.elMax === 40) {
        const semObj = state.semesters[G.contextKey(state.scheme, state.branch, state.sem, state.cycleOrder)];
        const cel = semObj && semObj.commonEl;
        const celActive = Boolean(cel && (cel.el1 !== null || cel.el2 !== null || cel.elTotal !== null));
        const elTag = celActive ? (entry.customEl ? ' · custom' : ' · shared') : '';
        if (course.elPart2Label) {
          fields.push(field(`EL Part I${elTag}`, 20, 'el1', entry.el1, false, '—', elPhaseDullCls));
          fields.push(field(`${course.elPart2Label} (Part II)`, 20, 'el2', entry.el2, false, '—', elPhaseDullCls));
        } else {
          fields.push(field(`EL Phase 1${elTag}`, 20, 'el1', entry.el1, false, '—', elPhaseDullCls));
          fields.push(field(`EL Phase 2${elTag}`, 20, 'el2', entry.el2, false, '—', elPhaseDullCls));
        }
        const elPh = !elOver && rc.computedElPhases > 0 ? `= ${rc.computedElPhases}` : '—';
        fields.push(field(`EL Total${elTag}`, 40, 'elTotal', entry.elTotal, false, elPh, (thOver ? 'is-dulled ' : '') + 'is-total-field' + (elOver ? ' is-override-active' : '')));
      }

      const thPh = !thOver && rc.computedCieTParts > 0 ? `= ${rc.computedCieTParts}` : '—';
      fields.push(field(spec.hasLab ? 'Th CIE Total' : 'CIE Total', spec.cieMaxT, 'directCieT', entry.directCieT, false, thPh, 'is-total-field' + (thOver ? ' is-override-active' : '')));
    }

    if (spec.hasLab) {
      const labCieDefs = (spec.tlLabProfile && G.LAB_PROFILES[spec.tlLabProfile] && G.LAB_PROFILES[spec.tlLabProfile].cie)
        ? G.LAB_PROFILES[spec.tlLabProfile].cie
        : [
          { key: 'labEx', label: 'Lab Record', max: 30 },
          { key: 'labTest', label: 'Lab Test', max: 10 },
          { key: 'labPbl', label: 'Lab EL', max: 10 },
        ];
      labCieDefs.forEach(d => {
        fields.push(field(d.label.replace(' / Mini-Project', '').replace(' & Report', ''), d.max, d.key, entry[d.key], false, '—', labDullCls));
      });
      const labPh = !labOver && rc.computedCieLParts > 0 ? `= ${rc.computedCieLParts}` : '—';
      fields.push(field('Lab Total', spec.cieMaxL, 'directCieL', entry.directCieL, false, labPh, 'is-total-field' + (labOver ? ' is-override-active' : '')));
    }

    if (!spec.isAudit) {
      if (spec.hasLab && (entry.splitSee || useTheoryPaper)) {
        fields.push(useTheoryPaper
          ? syncedField('Theory SEE', spec.seeMaxT, 'seeT', sc.seeT)
          : field('Theory SEE', spec.seeMaxT, 'seeT', entry.seeT, false));
        fields.push(field('Lab SEE', spec.seeMaxL, 'seeL', entry.seeL, false));
      } else if (useTheoryPaper) {
        fields.push(syncedField('Theory SEE', spec.seeMaxT, 'seeT', sc.seeT));
      } else {
        fields.push(field(spec.hasLab ? 'Total SEE' : 'SEE (optional)', spec.seeMaxT + spec.seeMaxL, 'seeT', entry.seeT, false));
      }
    }
    fields.push(field('Attendance', 100, 'attendance', entry.attendance, false, '%'));
    return `<div class="assess-grid">${fields.join('')}</div>`;
  }

  function renderPaperDrawerHTML(ev) {
    const { course, entry, spec } = ev;
    const cid = course.slotId;
    if (!expandedPaperCards.has(cid) || spec.isAudit) return '';

    const sp = entry.seePaper || {};
    if (!spec.hasTheory && spec.hasLab) {
      const prof = G.getLabProfile(course);
      const parts = sp.labSeeParts || {};
      return `
        <div class="paper-list" data-paper-box="${esc(cid)}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px">
            <label class="m3-toggle">
              <input type="checkbox" data-toggle="usePaper" data-cid="${esc(cid)}" ${entry.usePaper ? 'checked' : ''}>
              <span class="m3-track"></span>
              <span>Use these sliders for Lab SEE (/${spec.seeMaxL})</span>
            </label>
            <span class="paper-sum-pill" data-paper-total="${esc(cid)}">${ev.sc.seeL !== null && entry.usePaper ? ev.sc.seeL : 0} / ${spec.seeMaxL}</span>
          </div>
          ${prof.see.map(s => {
            const v = parts[s.key] ?? 0;
            return `<div class="paper-row">
              <div><div class="paper-unit-head">${esc(s.label)}</div></div>
              <div class="paper-ctrl">
                <input type="range" min="0" max="${s.max}" step="0.5" value="${v}" data-cid="${esc(cid)}" data-paper="lab:${esc(s.key)}">
                <input type="number" class="num-input" min="0" max="${s.max}" step="0.5" value="${parts[s.key] ?? ''}" placeholder="0" data-cid="${esc(cid)}" data-paper="lab:${esc(s.key)}">
              </div>
            </div>`;
          }).join('')}
        </div>`;
    }

    if (spec.seeMaxT === 100) {
      const unitNames = course.units || [
        'Unit I · Foundations',
        'Unit II · Models & Design',
        'Unit III · Systems',
        'Unit IV · Analysis',
        'Unit V · Applications',
      ];
      const is2022 = state.scheme === '2022';
      const uMax = is2022 ? 16 : 18;
      const rows = [
        { k: 'partA', title: 'Part A · Short Questions', max: is2022 ? 20 : 10, comp: true },
        { k: 'u1', title: unitNames[0] || 'Unit I', max: uMax },
        { k: 'u2', title: unitNames[1] || 'Unit II', max: uMax },
        { k: 'u3', title: unitNames[2] || 'Unit III', max: uMax },
        { k: 'u4', title: unitNames[3] || 'Unit IV', max: uMax },
        { k: 'u5', title: unitNames[4] || 'Unit V', max: uMax },
      ];
      return `
        <div class="paper-list" data-paper-box="${esc(cid)}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px">
            <label class="m3-toggle">
              <input type="checkbox" data-toggle="usePaper" data-cid="${esc(cid)}" ${entry.usePaper ? 'checked' : ''}>
              <span class="m3-track"></span>
              <span>Use Unit I–V split for Theory SEE (/100)</span>
            </label>
            <span class="paper-sum-pill" data-paper-total="${esc(cid)}">${ev.sc.seeT !== null && entry.usePaper ? ev.sc.seeT : 0} / 100</span>
          </div>
          ${rows.map(r => {
            const v = sp[r.k] ?? 0;
            return `<div class="paper-row">
              <div>
                <div class="paper-unit-head">${esc(r.title)} ${r.comp ? '<span class="paper-tag is-comp">Compulsory</span>' : '<span class="paper-tag">/' + r.max + '</span>'}</div>
              </div>
              <div class="paper-ctrl">
                <input type="range" min="0" max="${r.max}" step="1" value="${v}" data-cid="${esc(cid)}" data-paper="th:${r.k}">
                <input type="number" class="num-input" min="0" max="${r.max}" value="${sp[r.k] ?? ''}" placeholder="0" data-cid="${esc(cid)}" data-paper="th:${r.k}">
              </div>
            </div>`;
          }).join('')}
        </div>`;
    }
    return '';
  }

  function formatRunwayNodeState(ev, m) {
    const hasCie = ev.rc.mode !== 'empty';
    const sel = ev.entry.targetGrade === m.grade;
    const tone = gradeToneClass(m.gp);
    const canPartial = ev.rc.mode === 'partial' && m.reachableWithPotential;
    const canClick = !hasCie || m.reachable || canPartial;

    let valText = 'Aim';
    let tip = `Aim for ${m.grade} (${m.minPct}%+)`;
    if (hasCie) {
      if (ev.isDX) {
        valText = '×';
        tip = `${m.grade} (${m.minPct}%+) blocked — ${ev.dxReasons.join('; ') || 'DX'} `;
      } else if (m.reachable) {
        valText = `${m.reqSee}`;
        tip = (ev.rc.mode === 'partial' && m.minSeeWithPotential < m.reqSee)
          ? `${m.grade} (${m.minPct}%+): need ${m.reqSee}/${m.maxSee} ${m.unit} from current ${ev.cieTotal} CIE (drops to ${m.minSeeWithPotential}/${m.maxSee} at full CIE)`
          : `${m.grade} (${m.minPct}%+): need ${m.reqSee}/${m.maxSee} ${m.unit}`;
      } else if (canPartial) {
        const extraCie = m.minExtraCie ?? Math.max(1, Math.ceil((m.minPct / 100) * ev.maxTotal - (ev.cieTotal ?? 0) - m.maxSee));
        valText = `+${extraCie}*`;
        tip = `${m.grade} (${m.minPct}%+): need +${extraCie} more CIE + ${m.maxSee}/${m.maxSee} ${m.unit} (or ${m.minSeeWithPotential}/${m.maxSee} ${m.unit} at full CIE)`;
      } else {
        valText = '×';
        tip = `${m.grade} (${m.minPct}%+): out of reach with current CIE`;
      }
    }
    const stretchCls = (!m.reachable && canPartial) ? 'is-stretch' : '';
    return { sel, tone, canClick, valText, tip, stretchCls };
  }

  function renderTargetStripHTML(ev) {
    if (ev.isAudit) return '';
    const { course, entry, matrix, rc, spec } = ev;
    const cid = course.slotId;
    const hasCie = rc.mode !== 'empty';

    // Ascending order P (40%) -> O (90%) so the runway reads naturally left-to-right
    const ascending = [...matrix].reverse();
    const ciePctOfTotal = (ev.cieTotal !== null && ev.maxTotal > 0)
      ? Math.max(0, Math.min(100, (ev.cieTotal / ev.maxTotal) * 100))
      : 0;
    const railCls = ev.isDX ? 'is-danger' : (ev.isCieQualifiedNow ? 'is-safe' : '');

    const nodes = ascending.map(m => {
      const ui = formatRunwayNodeState(ev, m);
      const dis = ui.canClick ? '' : 'disabled';
      return `
        <button type="button" class="runway-node ${ui.sel ? 'is-selected' : ''} ${ui.tone} ${ui.stretchCls}" data-target="${m.grade}" data-cid="${esc(cid)}" ${dis} title="${esc(ui.tip)}">
          <span class="rn-grade">${m.grade}</span>
          <span class="rn-see">${ui.valText}</span>
          <span class="rn-cut">${m.minPct}%</span>
        </button>`;
    }).join('');

    let headHint = hasCie
      ? `Pick your grade goal · SEE needed out of ${ev.seeMax}`
      : 'Pick a grade goal, then enter your CIE below';

    if (spec.hasTheory && spec.hasLab && entry.splitSee) {
      headHint = ev.sc.seeL !== null
        ? `SEE Runway · Theory SEE (/${spec.seeMaxT}) with ${ev.sc.seeL}/${spec.seeMaxL} Lab SEE`
        : `SEE Runway · Theory SEE (/${spec.seeMaxT}) assuming min pass (${spec.seeMinL}/${spec.seeMaxL}) Lab SEE`;
    }

    return `
      <div class="target-section" data-target-box="${esc(cid)}">
        <div class="target-head">
          <span>${icon('target', 'ico-sm')} ${esc(headHint)}</span>
          ${spec.hasTheory && spec.hasLab ? `
            <label class="m3-toggle">
              <input type="checkbox" data-toggle="splitSee" data-cid="${esc(cid)}" ${entry.splitSee ? 'checked' : ''}>
              <span class="m3-track"></span>
              <span>Split Lab SEE</span>
            </label>` : ''}
        </div>
        <div class="runway-wrap">
          <div class="runway-rail" title="Locked-in CIE contribution: ${Math.round(ciePctOfTotal)}% of total course marks">
            <div class="runway-cie-fill ${railCls}" style="width:${ciePctOfTotal.toFixed(1)}%"></div>
          </div>
          <div class="runway-nodes">${nodes}</div>
        </div>
      </div>`;
  }

  function renderFootNoteHTML(ev) {
    const parts = [];
    let cls = 'card-foot-note';
    if (ev.isDX && ev.dxReasons.length) {
      cls += ' is-danger';
      parts.push(ev.dxReasons.join(' · '));
    } else if (ev.targetWarning) {
      cls += ' is-warn';
      parts.push(ev.targetWarning);
    } else if (ev.seeFailReasons.length) {
      cls += ' is-danger';
      parts.push(ev.seeFailReasons.join(' · '));
      if (ev.xAssumesAttendance) parts.push('X* assumes ≥85% attendance');
    } else if (ev.attStatus === 'condonation' || ev.combinedSeeSplitWarning) {
      cls += ' is-warn';
      if (ev.attStatus === 'condonation') {
        parts.push(`${ev.rc.attendance}% attendance — stay above 85% to skip condonation`);
      }
      if (ev.combinedSeeSplitWarning) {
        parts.push(`Combined SEE assumes Theory ≥ ${ev.spec.seeMinT} & Lab ≥ ${ev.spec.seeMinL} separately — toggle Split SEE to verify.`);
      }
    } else if (ev.rc.mode === 'partial') {
      if (!ev.spec.hasTheory && ev.spec.hasLab) {
        const needL = Math.max(0, roundHalf(ev.spec.cieMinL - ev.rc.cieL));
        parts.push(needL > 0 ? `${ev.cieTotal}/${ev.cieMaxEntered} Lab CIE so far — need ${needL} more for the 40% cut` : `${ev.cieTotal}/${ev.cieMaxEntered} Lab CIE entered so far`);
      } else {
        const needT = Math.max(0, roundHalf(ev.spec.cieMinT - ev.rc.cieT));
        const needL = ev.spec.hasLab ? Math.max(0, roundHalf(ev.spec.cieMinL - ev.rc.cieL)) : 0;
        if (needT > 0) {
          parts.push(`${ev.cieTotal}/${ev.cieMaxEntered} CIE so far — need ${needT} more in Theory for the 40% cut`);
        } else if (ev.qtGatePending) {
          parts.push(`CIE ${ev.cieTotal}/${ev.cieMaxEntered} (≥40%), still need +${ev.qtShortfall} in Quiz+Test (${ev.rc.qtSum}/${ev.spec.qtMin})`);
        } else if (needL > 0) {
          parts.push(`${ev.cieTotal}/${ev.cieMaxEntered} CIE so far — need ${needL} more in Lab for the 40% cut`);
        } else {
          parts.push(`${ev.cieTotal}/${ev.cieMaxEntered} CIE entered so far`);
        }
      }
    } else if (ev.spec.hasTheory && !ev.entry.useDirectCie && ev.rc.testSwapUpside > 0) {
      parts.push(`Imp Test could add up to +${ev.rc.testSwapUpside} CIE`);
    } else if (ev.isAudit) {
      parts.push('0-credit bridge audit — pass (≥40%) required, does not affect SGPA');
    } else {
      parts.push(ev.course.ltp ? `${ev.course.ltp} · ${ev.course.category}` : (ev.course.category || 'Course'));
    }

    const canPaper = !ev.isAudit && (ev.spec.seeMaxT === 100 || !ev.spec.hasTheory);
    return `
      <div class="${cls}" data-foot="${esc(ev.course.slotId)}">
        <span>${esc(parts.join(' · '))}</span>
        ${canPaper ? `<button type="button" class="link-btn" data-toggle-paper="${esc(ev.course.slotId)}">
          ${icon('paper', 'ico-sm')} ${expandedPaperCards.has(ev.course.slotId) ? 'Hide SEE split' : 'Plan SEE units'}
        </button>` : ''}
      </div>`;
  }

  function renderCardModeBarHTML(ev) {
    const c = ev.course;
    const cid = c.slotId;
    return `
      <span class="assess-title">${ev.isAudit ? 'Bridge CIE (/50)' : 'CIE & SEE Marks'}</span>
      <div class="assess-actions">
        ${ev.spec.hasTheory && !ev.entry.useDirectCie ? `
          <button type="button" class="chip-btn ${ev.entry.useReQuiz ? 'active' : ''}" data-toggle-btn="useReQuiz" data-cid="${esc(cid)}">+ Re-Quiz</button>
          <button type="button" class="chip-btn ${ev.entry.useImp ? 'active' : ''}" data-toggle-btn="useImp" data-cid="${esc(cid)}">+ Imp Test</button>` : ''}
        <button type="button" class="chip-btn ${ev.entry.useDirectCie ? 'active' : ''}" data-toggle-btn="useDirectCie" data-cid="${esc(cid)}">Direct CIE</button>
        ${c.isCustom ? `<button type="button" class="chip-btn" style="color:var(--danger)" data-del-custom="${esc(cid)}">Remove</button>` : ''}
      </div>`;
  }

  function renderCardInnerHTML(ev) {
    const c = ev.course;
    const cid = c.slotId;
    const selectorHtml = (c.options && c.options.length > 1) ? `
      <div>
        <div style="font-size:11.5px;color:var(--md-sys-color-muted);margin-bottom:5px">${esc(c.slotLabel || 'Pick your elective / basket course')}</div>
        <select class="elective-select" data-select-opt="${esc(cid)}">
          ${c.options.map(o => `<option value="${esc(o.code)}" ${o.code === c.code ? 'selected' : ''}>${esc(o.code)} — ${esc(o.title)} (${o.credits} cr)</option>`).join('')}
        </select>
      </div>` : '';

    return `
      ${selectorHtml}
      ${renderTargetStripHTML(ev)}
      <div class="assess-bar" data-bar-wrap="${esc(cid)}">${renderCardModeBarHTML(ev)}</div>
      <div data-grid-wrap="${esc(cid)}">${renderAssessGridHTML(ev)}</div>
      <div data-paper-wrap="${esc(cid)}">${renderPaperDrawerHTML(ev)}</div>
      ${renderFootNoteHTML(ev)}
    `;
  }

  function renderCardHTML(ev, idx) {
    const c = ev.course;
    const cid = c.slotId;
    const exp = expandedCards.has(cid);
    const pills = formatCourseSummaryPills(ev);
    const catCls = c.isAudit ? 'cat-audit' : (ev.spec.hasLab && ev.spec.hasTheory ? 'cat-integrated' : (ev.spec.hasLab ? 'cat-lab' : 'cat-theory'));
    const riskCls = (ev.isDX || ev.status === 'F' || ev.status === 'X') ? 'is-risk' : '';
    const attCls = ev.attStatus === 'nsar' ? 'pill-danger' : (ev.attStatus === 'condonation' ? 'pill-orange' : 'pill-safe');
    const attPill = `<span class="pill ${attCls}" data-att-pill="${esc(cid)}" ${ev.rc.attendance === null ? 'hidden' : ''}>${ev.rc.attendance !== null ? `${ev.rc.attendance}%` : ''}</span>`;

    return `
      <article class="card ${exp ? 'is-expanded' : ''} ${riskCls}" style="--i:${idx + 1}" data-card="${esc(cid)}">
        <button type="button" class="card-trigger" aria-expanded="${exp ? 'true' : 'false'}" data-expand="${esc(cid)}">
          <div class="card-lead">
            <div class="subject-icon ${catCls}">${icon(pickCourseIcon(c))}</div>
            <div class="card-title-col">
              <div class="card-code-row">
                <span class="meta-code">${esc(c.code)}</span>
                <span class="meta-line">${c.isAudit ? '0★ Audit' : `${c.credits} cr`} · ${esc(c.category || 'Theory')}</span>
                ${attPill}
              </div>
              <h2 class="course-title">${esc(c.title)}</h2>
            </div>
          </div>
          <div class="card-summary-right">
            <span class="cie-pill-compact" data-cie-pill="${esc(cid)}">${esc(pills.cieText)}</span>
            <span class="target-summary-pill ${pills.toneCls}" data-sum-pill="${esc(cid)}" ${pills.rightTitle ? `title="${esc(pills.rightTitle)}"` : ''}>${esc(pills.rightText)}</span>
            <span class="chev" aria-hidden="true">▾</span>
          </div>
        </button>
        <div class="mini-runway ${ev.cieTotal === null ? 'is-empty' : ''}" data-mini-wrap="${esc(cid)}" aria-hidden="true">
          <div class="mini-runway-fill ${ev.isDX || ev.status === 'F' ? 'tone-danger' : (ev.isCieQualifiedNow ? 'tone-safe' : (ev.cieTotal !== null ? '' : ''))}" data-mini-runway="${esc(cid)}" style="width:${ev.cieTotal !== null && ev.cieMax > 0 ? Math.min(100, Math.round((ev.cieTotal / ev.cieMax) * 100)) : 0}%"></div>
        </div>
        <div class="card-body">
          <div class="card-body-inner">
            <div class="card-content" data-card-content="${esc(cid)}">
              ${renderCardInnerHTML(ev)}
            </div>
          </div>
        </div>
      </article>`;
  }

  function getCommonElStats(ctx) {
    const eligible = ctx.evaluations.filter(ev => ev.spec.elMax === 40 && !ev.isAudit);
    const cel = ctx.commonEl || { el1: null, el2: null, elTotal: null };
    const active = cel.el1 !== null || cel.el2 !== null || cel.elTotal !== null;
    const totalActive = cel.elTotal !== null && cel.elTotal !== undefined;
    let syncedCount = 0, customCount = 0;
    const splitLabels = [];
    eligible.forEach(ev => {
      if (ev.course && ev.course.elPart2Label && !splitLabels.includes(ev.course.elPart2Label)) {
        splitLabels.push(ev.course.elPart2Label);
      }
      const isOverall = ev.entry.useDirectCie || (ev.entry.directCieT !== null && ev.entry.directCieT !== undefined);
      if (isOverall || ev.entry.customEl) customCount++;
      else syncedCount++;
    });
    return { eligible, cel, active, totalActive, total: eligible.length, syncedCount, customCount, splitLabels };
  }

  function formatCommonElStatus(st) {
    const splitNote = st.splitLabels.length > 0 ? ` · ${st.splitLabels.join('/')} Part II kept separate` : '';
    return st.active
      ? `Synced to ${st.syncedCount}/${st.total} subjects${st.customCount > 0 ? ` · ${st.customCount} custom` : ''}${splitNote}`
      : `Enter phases or Total /40 once for all ${st.total} theory subjects${splitNote} · edit any card to override`;
  }

  function renderCommonElBarHTML(ctx) {
    const st = getCommonElStats(ctx);
    if (st.total < 2) return '';
    const subText = formatCommonElStatus(st);
    const e1 = st.cel.el1 === null || st.cel.el1 === undefined ? '' : st.cel.el1;
    const e2 = st.cel.el2 === null || st.cel.el2 === undefined ? '' : st.cel.el2;
    const eTot = st.cel.elTotal === null || st.cel.elTotal === undefined ? '' : st.cel.elTotal;
    const phaseSum = (st.cel.el1 !== null || st.cel.el2 !== null) ? G.round1((st.cel.el1 ?? 0) + (st.cel.el2 ?? 0)) : null;
    const totPh = !st.totalActive && phaseSum !== null ? `=${phaseSum}` : '—';
    return `
      <div class="common-el-bar ${st.active ? 'is-active' : ''}" id="common-el-bar">
        <div class="common-el-copy">
          <div class="common-el-title">Main EL <span class="common-el-badge">Shared · /40</span></div>
          <div class="common-el-sub" data-common-el-status>${esc(subText)}</div>
        </div>
        <div class="common-el-controls">
          <label class="common-el-field ${st.totalActive ? 'is-dulled' : ''}">
            <span>Phase 1 <em>/20</em></span>
            <input type="number" class="common-el-input" step="any" min="0" max="20" placeholder="—" data-common-el="el1" value="${e1}">
          </label>
          <label class="common-el-field ${st.totalActive ? 'is-dulled' : ''}">
            <span>Phase 2 <em>/20</em></span>
            <input type="number" class="common-el-input" step="any" min="0" max="20" placeholder="—" data-common-el="el2" value="${e2}">
          </label>
          <label class="common-el-field is-total-field ${st.totalActive ? 'is-override-active' : ''}">
            <span>Total <em>/40</em></span>
            <input type="number" class="common-el-input" step="any" min="0" max="40" placeholder="${totPh}" data-common-el="elTotal" value="${eTot}">
          </label>
          <button type="button" class="btn-chip common-el-sync-btn" data-action="sync-common-el" ${st.active && st.customCount > 0 ? '' : 'hidden'} title="Overwrite custom EL on all 40M subjects with this shared Main EL">Sync all</button>
        </div>
      </div>`;
  }

  function patchCommonElBar(ctx) {
    const bar = $('#common-el-bar');
    if (!bar) return;
    const st = getCommonElStats(ctx);
    bar.classList.toggle('is-active', st.active);
    const subEl = bar.querySelector('[data-common-el-status]');
    if (subEl) subEl.textContent = formatCommonElStatus(st);
    const p1 = bar.querySelector('[data-common-el="el1"]')?.closest('.common-el-field');
    const p2 = bar.querySelector('[data-common-el="el2"]')?.closest('.common-el-field');
    const pt = bar.querySelector('[data-common-el="elTotal"]');
    const ptBox = pt?.closest('.common-el-field');
    if (p1) p1.classList.toggle('is-dulled', st.totalActive);
    if (p2) p2.classList.toggle('is-dulled', st.totalActive);
    if (ptBox) ptBox.classList.toggle('is-override-active', st.totalActive);
    if (pt && !st.totalActive) {
      const ps = (st.cel.el1 !== null || st.cel.el2 !== null) ? G.round1((st.cel.el1 ?? 0) + (st.cel.el2 ?? 0)) : null;
      pt.placeholder = ps !== null ? `=${ps}` : '—';
    }
    const syncBtn = bar.querySelector('[data-action="sync-common-el"]');
    if (syncBtn) syncBtn.hidden = !(st.active && st.customCount > 0);
  }

  function syncCardElLabels(cid, ctx) {
    const cel = ctx.commonEl || { el1: null, el2: null, elTotal: null };
    const celActive = cel.el1 !== null || cel.el2 !== null || cel.elTotal !== null;
    const ent = ctx.semEntries[cid];
    const course = ctx.resolved.courses.find(c => c.slotId === cid);
    const tag = celActive ? (ent && ent.customEl ? ' · custom' : ' · shared') : '';
    ['el1', 'el2', 'elTotal'].forEach((k, idx) => {
      const inp = document.querySelector(`.mark-input[data-cid="${CSS.escape(cid)}"][data-field="${k}"]`);
      if (!inp) return;
      const lbl = inp.closest('.assess-field')?.querySelector('.assess-label > span:first-child');
      if (!lbl) return;
      if (k === 'elTotal') {
        lbl.textContent = `EL Total${tag}`;
      } else if (course && course.elPart2Label) {
        lbl.textContent = idx === 0 ? `EL Part I${tag}` : `${course.elPart2Label} (Part II)`;
      } else {
        lbl.textContent = `EL Phase ${idx + 1}${tag}`;
      }
    });
  }

  function renderWorkspace(animate = false) {
    detachVernier();
    const ctx = getActiveContext();
    updateNavPill(ctx);
    const app = $('#app');
    app.className = animate ? 'workspace view-enter' : 'workspace';
    if (animate) setTimeout(() => app.classList.remove('view-enter'), 460);

    if (!state.onboarded) {
      app.innerHTML = renderOnboardingHTML();
      observeHeroVisibility();
      return;
    }
    if (!autoExpandedOnce && ctx.evaluations.length > 0 && expandedCards.size === 0) {
      expandedCards.add(ctx.evaluations[0].course.slotId);
      autoExpandedOnce = true;
    }

    const allCards = [...ctx.evaluations];
    if (ctx.auditEval) allCards.push(ctx.auditEval);

    app.innerHTML = `
      <div class="sem-strip" id="sem-strip">${renderSemStripHTML(ctx)}</div>
      <section class="command-deck" id="rail-slot" aria-label="SGPA Command Deck">${renderCommandDeckHTML(ctx)}</section>
      <section class="subject-list" aria-label="Semester subjects">
        <div class="section-head">
          <span class="section-title">Subjects</span>
          <span class="section-meta">${ctx.evaluations.length} graded${ctx.auditEval ? ' + 1 audit' : ''} · ${ctx.semSummary.totalCredits} cr</span>
        </div>
        ${renderCommonElBarHTML(ctx)}
        ${allCards.map((ev, i) => renderCardHTML(ev, i)).join('')}
        <div class="add-course-card">
          <span>Taking an extra elective, minor, or custom subject?</span>
          <button type="button" class="btn btn-sm" id="btn-add-custom">+ Add Course</button>
        </div>
      </section>
    `;
    syncSegIndicators();
    mountM3Selects(app);
    animateKpiIfChanged();
    observeHeroVisibility();
  }

  function rerenderCardOnly(cid, opts = {}) {
    detachVernier();
    const ctx = getActiveContext();
    const allEvals = [...ctx.evaluations, ...(ctx.auditEval ? [ctx.auditEval] : [])];
    const ev = allEvals.find(e => e.course.slotId === cid);
    if (!ev) return;

    const { part = 'all', newlyAddedKey = null } = opts;
    if (part === 'grid' || part === 'mode') {
      const barEl = document.querySelector(`[data-bar-wrap="${CSS.escape(cid)}"]`);
      if (barEl && part === 'mode') barEl.innerHTML = renderCardModeBarHTML(ev);
      const gridEl = document.querySelector(`[data-grid-wrap="${CSS.escape(cid)}"]`);
      if (gridEl) gridEl.innerHTML = renderAssessGridHTML(ev, newlyAddedKey);
    } else if (part === 'paper') {
      const paperEl = document.querySelector(`[data-paper-wrap="${CSS.escape(cid)}"]`);
      if (paperEl) paperEl.innerHTML = renderPaperDrawerHTML(ev);
    } else {
      const contentEl = document.querySelector(`[data-card-content="${CSS.escape(cid)}"]`);
      if (contentEl) {
        contentEl.innerHTML = renderCardInnerHTML(ev);
        mountM3Selects(contentEl);
      }
    }
    updateLiveMetrics(cid);
  }

  function patchTargetStrip(ev) {
    const tBox = document.querySelector(`[data-target-box="${CSS.escape(ev.course.slotId)}"]`);
    if (!tBox || ev.isAudit) return;
    const { entry, matrix, rc, spec } = ev;
    const hasCie = rc.mode !== 'empty';
    const ciePctOfTotal = (ev.cieTotal !== null && ev.maxTotal > 0)
      ? Math.max(0, Math.min(100, (ev.cieTotal / ev.maxTotal) * 100))
      : 0;
    const railCls = ev.isDX ? 'is-danger' : (ev.isCieQualifiedNow ? 'is-safe' : '');
    const railEl = tBox.querySelector('.runway-rail');
    if (railEl) railEl.title = `Locked-in CIE contribution: ${Math.round(ciePctOfTotal)}% of total course marks`;
    const fillEl = tBox.querySelector('.runway-cie-fill');
    if (fillEl) {
      fillEl.style.width = `${ciePctOfTotal.toFixed(1)}%`;
      fillEl.className = `runway-cie-fill ${railCls}`;
    }
    const headSpan = tBox.querySelector('.target-head > span');
    if (headSpan) {
      let headHint = hasCie
        ? `Pick your grade goal · SEE needed out of ${ev.seeMax}`
        : 'Pick a grade goal, then enter your CIE below';
      if (spec.hasTheory && spec.hasLab && entry.splitSee) {
        headHint = ev.sc.seeL !== null
          ? `SEE Runway · Theory SEE (/${spec.seeMaxT}) with ${ev.sc.seeL}/${spec.seeMaxL} Lab SEE`
          : `SEE Runway · Theory SEE (/${spec.seeMaxT}) assuming min pass (${spec.seeMinL}/${spec.seeMaxL}) Lab SEE`;
      }
      headSpan.innerHTML = `${icon('target', 'ico-sm')} ${esc(headHint)}`;
    }
    const splitCb = tBox.querySelector('[data-toggle="splitSee"]');
    if (splitCb) splitCb.checked = Boolean(entry.splitSee);
    matrix.forEach(m => {
      const btn = tBox.querySelector(`.runway-node[data-target="${m.grade}"]`);
      if (!btn) return;
      const ui = formatRunwayNodeState(ev, m);
      btn.className = `runway-node ${ui.sel ? 'is-selected' : ''} ${ui.tone} ${ui.stretchCls}`;
      btn.disabled = !ui.canClick;
      btn.title = ui.tip;
      const seeEl = btn.querySelector('.rn-see');
      if (seeEl) seeEl.textContent = ui.valText;
    });
  }

  function updateLiveMetrics(cid) {
    moodTapIndex = -1;
    const ctx = getActiveContext();
    updateNavPill(ctx);
    patchCommandDeck(ctx);

    const allEvals = [...ctx.evaluations, ...(ctx.auditEval ? [ctx.auditEval] : [])];
    const ev = allEvals.find(e => e.course.slotId === cid);
    if (!ev) return;

    const pills = formatCourseSummaryPills(ev);
    const attPill = document.querySelector(`[data-att-pill="${CSS.escape(cid)}"]`);
    if (attPill) {
      if (ev.rc.attendance === null) {
        attPill.hidden = true;
        attPill.textContent = '';
      } else {
        attPill.hidden = false;
        attPill.textContent = `${ev.rc.attendance}%`;
        attPill.className = `pill ${ev.attStatus === 'nsar' ? 'pill-danger' : (ev.attStatus === 'condonation' ? 'pill-orange' : 'pill-safe')}`;
      }
    }
    const ciePill = document.querySelector(`[data-cie-pill="${CSS.escape(cid)}"]`);
    if (ciePill) ciePill.textContent = pills.cieText;
    const sumPill = document.querySelector(`[data-sum-pill="${CSS.escape(cid)}"]`);
    if (sumPill) {
      const prevSig = sumPill.dataset.tierSig || `${sumPill.textContent}|${sumPill.className}`;
      const nextSig = `${pills.rightText}|target-summary-pill ${pills.toneCls}`;
      sumPill.textContent = pills.rightText;
      sumPill.className = `target-summary-pill ${pills.toneCls}`;
      if (pills.rightTitle) sumPill.title = pills.rightTitle;
      else sumPill.removeAttribute('title');
      if (prevSig !== nextSig && pills.rightText && pills.rightText !== '—') {
        sumPill.classList.remove('is-tier-shift');
        void sumPill.offsetWidth;
        sumPill.classList.add('is-tier-shift');
      }
      sumPill.dataset.tierSig = nextSig;
    }
    const miniWrap = document.querySelector(`[data-mini-wrap="${CSS.escape(cid)}"]`);
    if (miniWrap) miniWrap.classList.toggle('is-empty', ev.cieTotal === null);
    const miniBar = document.querySelector(`[data-mini-runway="${CSS.escape(cid)}"]`);
    if (miniBar) {
      const pct = ev.cieTotal !== null && ev.cieMax > 0 ? Math.min(100, Math.round((ev.cieTotal / ev.cieMax) * 100)) : 0;
      miniBar.style.width = `${pct}%`;
      miniBar.className = `mini-runway-fill ${ev.isDX || ev.status === 'F' ? 'tone-danger' : (ev.isCieQualifiedNow ? 'tone-safe' : 'tone-blue')}`;
    }
    const cardEl = document.querySelector(`[data-card="${CSS.escape(cid)}"]`);
    if (cardEl) {
      const risk = ev.isDX || ev.status === 'F' || ev.status === 'X';
      cardEl.classList.toggle('is-risk', risk);
    }
    patchTargetStrip(ev);
    const syncedSeeT = document.querySelector(`[data-cid="${CSS.escape(cid)}"][data-synced-see="seeT"]`);
    if (syncedSeeT) syncedSeeT.textContent = ev.sc.seeT === null ? '—' : String(ev.sc.seeT);
    const syncedSeeL = document.querySelector(`[data-cid="${CSS.escape(cid)}"][data-synced-see="seeL"]`);
    if (syncedSeeL) syncedSeeL.textContent = ev.sc.seeL === null ? '—' : String(ev.sc.seeL);
    const paperTotalEl = document.querySelector(`[data-paper-total="${CSS.escape(cid)}"]`);
    if (paperTotalEl) {
      if (!ev.spec.hasTheory && ev.spec.hasLab) {
        paperTotalEl.textContent = `${ev.sc.seeL !== null && ev.entry.usePaper ? ev.sc.seeL : 0} / ${ev.spec.seeMaxL}`;
      } else {
        paperTotalEl.textContent = `${ev.sc.seeT !== null && ev.entry.usePaper ? ev.sc.seeT : 0} / 100`;
      }
    }
    const footEl = document.querySelector(`[data-foot="${CSS.escape(cid)}"]`);
    if (footEl) footEl.outerHTML = renderFootNoteHTML(ev);

    ['q1', 'q2', 'reQuiz', 't1', 't2', 'imp'].forEach(fKey => {
      const inp = document.querySelector(`.mark-input[data-cid="${CSS.escape(cid)}"][data-field="${fKey}"]`);
      if (!inp) return;
      const box = inp.closest('.assess-field');
      const isDrop = ev.rc.cieTMode !== 'overall' && (ev.rc.droppedQuiz === fKey || ev.rc.droppedTest === fKey);
      if (box) {
        const wasDrop = box.classList.contains('is-dropped');
        box.classList.toggle('is-dropped', isDrop);
        if (isDrop && !wasDrop) {
          box.classList.remove('is-just-dropped');
          requestAnimationFrame(() => { if (box.isConnected) box.classList.add('is-just-dropped'); });
        }
      }
    });

    /* Live dull-out & "= sum" placeholder updates for Total EL & Overall CIE */
    const thOver = ev.entry.directCieT !== null && ev.entry.directCieT !== undefined;
    const labOver = ev.spec.hasLab && ev.entry.directCieL !== null && ev.entry.directCieL !== undefined;
    const elOver = !thOver && ev.spec.elMax === 40 && ev.entry.elTotal !== null && ev.entry.elTotal !== undefined;
    const qEsc = CSS.escape(cid);
    const setDull = (fKey, dull) => {
      const el = document.querySelector(`.mark-input[data-cid="${qEsc}"][data-field="${fKey}"]`);
      el?.closest('.assess-field')?.classList.toggle('is-dulled', Boolean(dull));
    };
    ['q1', 'q2', 'reQuiz', 't1', 't2', 'imp'].forEach(k => setDull(k, thOver));
    if (ev.spec.elMax === 20) setDull('el1', thOver);
    if (ev.spec.elMax === 40) {
      setDull('el1', thOver || elOver);
      setDull('el2', thOver || elOver);
      const elTotInp = document.querySelector(`.mark-input[data-cid="${qEsc}"][data-field="elTotal"]`);
      if (elTotInp) {
        const box = elTotInp.closest('.assess-field');
        box?.classList.toggle('is-dulled', thOver);
        box?.classList.toggle('is-override-active', elOver);
        if (!elOver) elTotInp.placeholder = ev.rc.computedElPhases > 0 ? `= ${ev.rc.computedElPhases}` : '—';
      }
    }
    const thTotInp = document.querySelector(`.mark-input[data-cid="${qEsc}"][data-field="directCieT"]`);
    if (thTotInp) {
      thTotInp.closest('.assess-field')?.classList.toggle('is-override-active', thOver);
      if (!thOver) thTotInp.placeholder = ev.rc.computedCieTParts > 0 ? `= ${ev.rc.computedCieTParts}` : '—';
    }
    if (ev.spec.hasLab) {
      document.querySelectorAll(`.mark-input[data-cid="${qEsc}"][data-field^="labPart:"], .mark-input[data-cid="${qEsc}"][data-field="labEx"], .mark-input[data-cid="${qEsc}"][data-field="labTest"], .mark-input[data-cid="${qEsc}"][data-field="labPbl"]`).forEach(el => {
        el.closest('.assess-field')?.classList.toggle('is-dulled', labOver);
      });
      const labTotInp = document.querySelector(`.mark-input[data-cid="${qEsc}"][data-field="directCieL"]`);
      if (labTotInp) {
        labTotInp.closest('.assess-field')?.classList.toggle('is-override-active', labOver);
        if (!labOver) labTotInp.placeholder = ev.rc.computedCieLParts > 0 ? `= ${ev.rc.computedCieLParts}` : '—';
      }
    }
    patchCommonElBar(ctx);
  }

  /* ---- MODALS ---- */
  let lastFocusedBeforeModal = null;
  function openModal(id) {
    detachVernier();
    const toastEl = $('#toast');
    if (toastEl && toastEl.classList.contains('show') && !toastEl.classList.contains('has-action')) {
      clearTimeout(toastTimer);
      toastEl.className = 'toast';
    }
    const alreadyOpen = document.querySelector('.modal-backdrop.open');
    if (!alreadyOpen && document.activeElement && document.activeElement !== document.body) {
      lastFocusedBeforeModal = document.activeElement;
    }
    document.querySelectorAll('.modal-backdrop.open').forEach(m => m.classList.remove('open'));
    const el = $(`#${id}`);
    if (el) {
      el.classList.add('open');
      document.body.classList.add('modal-open');
    }
  }
  /* ---- Material 3 Expressive Floating Custom Dropdowns ---- */
  let activeM3Select = null;
  let m3MenuCloseTimer = null;

  function parseSelectOptionParts(text) {
    const str = String(text || '');
    const sep = str.indexOf(' — ');
    if (sep > 0 && sep < 24) {
      return { code: str.slice(0, sep).trim(), label: str.slice(sep + 3).trim() };
    }
    return { code: null, label: str };
  }

  function renderSelectValueHTML(text) {
    const parts = parseSelectOptionParts(text);
    if (parts.code) {
      return `<span class="m3-opt-code">${esc(parts.code)}</span><span class="m3-opt-label">${esc(parts.label)}</span>`;
    }
    return `<span class="m3-opt-label">${esc(parts.label)}</span>`;
  }

  function syncM3SelectButton(sel, btn) {
    if (!sel || !btn) return;
    const opt = sel.options[sel.selectedIndex] || sel.options[0];
    const valEl = btn.querySelector('.m3-select-val');
    if (valEl && opt) valEl.innerHTML = renderSelectValueHTML(opt.textContent);
    btn.classList.toggle('is-unmapped', sel.classList.contains('is-unmapped'));
    btn.disabled = Boolean(sel.disabled);
  }

  function mountM3Selects(scope = document) {
    if (!scope || !scope.querySelectorAll) return;
    scope.querySelectorAll('select.elective-select, select.th-col-select').forEach(sel => {
      if (sel.dataset.m3Upgraded === '1' && sel.parentElement && sel.parentElement.classList.contains('m3-select')) {
        syncM3SelectButton(sel, sel.parentElement.querySelector('.m3-select-btn'));
        return;
      }
      const isCompact = sel.classList.contains('th-col-select');
      const wrap = document.createElement('div');
      wrap.className = `m3-select${isCompact ? ' is-compact' : ''}`;
      sel.parentNode.insertBefore(wrap, sel);
      wrap.appendChild(sel);
      sel.classList.add('m3-native-select');
      sel.tabIndex = -1;
      sel.setAttribute('aria-hidden', 'true');
      sel.dataset.m3Upgraded = '1';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `m3-select-btn${isCompact ? ' is-compact' : ''}${sel.classList.contains('is-unmapped') ? ' is-unmapped' : ''}`;
      btn.setAttribute('aria-haspopup', 'listbox');
      btn.setAttribute('aria-expanded', 'false');
      if (sel.getAttribute('aria-label')) btn.setAttribute('aria-label', sel.getAttribute('aria-label'));
      btn.innerHTML = `<span class="m3-select-val"></span><span class="m3-select-chev" aria-hidden="true">${ICONS.chevron}</span>`;
      wrap.appendChild(btn);
      syncM3SelectButton(sel, btn);
    });
  }

  function positionM3Menu(btn, menu) {
    const r = btn.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const gap = 6;
    const minW = Math.max(r.width, btn.classList.contains('is-compact') ? 210 : r.width);
    const menuW = Math.min(Math.max(minW, r.width), vw - 24);
    const spaceBelow = vh - r.bottom - 14;
    const spaceAbove = r.top - 14;
    const placeTop = spaceBelow < 210 && spaceAbove > spaceBelow;
    const maxH = Math.max(120, Math.min(296, placeTop ? spaceAbove : spaceBelow));

    menu.dataset.place = placeTop ? 'top' : 'bottom';
    menu.style.width = `${Math.round(menuW)}px`;
    menu.style.maxHeight = `${Math.round(maxH)}px`;

    let left = r.left;
    if (left + menuW > vw - 12) left = vw - 12 - menuW;
    if (left < 12) left = 12;
    menu.style.left = `${Math.round(left)}px`;

    if (placeTop) {
      menu.style.top = 'auto';
      menu.style.bottom = `${Math.round(vh - r.top + gap)}px`;
    } else {
      menu.style.bottom = 'auto';
      menu.style.top = `${Math.round(r.bottom + gap)}px`;
    }
  }

  function closeM3Menu(immediate = false, returnFocus = false) {
    const menu = $('#m3-select-menu');
    const prev = activeM3Select;
    activeM3Select = null;
    clearTimeout(m3MenuCloseTimer);
    if (prev && prev.btn) {
      prev.btn.setAttribute('aria-expanded', 'false');
      if (returnFocus && prev.btn.isConnected) prev.btn.focus();
    }
    if (!menu || menu.hidden) return;
    menu.classList.remove('is-open');
    if (immediate) {
      menu.classList.remove('is-closing');
      menu.hidden = true;
      menu.innerHTML = '';
      return;
    }
    menu.classList.add('is-closing');
    m3MenuCloseTimer = setTimeout(() => {
      menu.classList.remove('is-closing');
      menu.hidden = true;
      menu.innerHTML = '';
    }, 140);
  }

  function setM3MenuFocusIdx(idx) {
    const menu = $('#m3-select-menu');
    if (!menu || !activeM3Select) return;
    const items = Array.from(menu.querySelectorAll('.m3-menu-item'));
    if (!items.length) return;
    const clamped = ((idx % items.length) + items.length) % items.length;
    activeM3Select.focusIdx = clamped;
    items.forEach((it, i) => it.classList.toggle('is-focused', i === clamped));
    items[clamped].scrollIntoView({ block: 'nearest' });
  }

  function openM3Menu(sel, btn) {
    const menu = $('#m3-select-menu');
    if (!menu || !sel || !btn) return;
    if (activeM3Select && activeM3Select.sel === sel && !menu.hidden) {
      closeM3Menu(false, true);
      return;
    }
    clearTimeout(m3MenuCloseTimer);
    if (activeM3Select && activeM3Select.btn) {
      activeM3Select.btn.setAttribute('aria-expanded', 'false');
    }

    const opts = Array.from(sel.options);
    menu.innerHTML = opts.map((opt, idx) => {
      const selected = idx === sel.selectedIndex;
      const parts = parseSelectOptionParts(opt.textContent);
      const mainHtml = parts.code
        ? `<span class="m3-opt-code">${esc(parts.code)}</span><span class="m3-menu-item-title">${esc(parts.label)}</span>`
        : `<span class="m3-menu-item-title">${esc(parts.label)}</span>`;
      return `
        <button type="button" class="m3-menu-item${selected ? ' is-selected is-focused' : ''}" role="option" aria-selected="${selected ? 'true' : 'false'}" data-m3-idx="${idx}" value="${esc(opt.value)}">
          <span class="m3-menu-item-main">${mainHtml}</span>
          <span class="m3-menu-check" aria-hidden="true">${ICONS.tick}</span>
        </button>`;
    }).join('');

    menu.classList.remove('is-closing', 'is-open');
    menu.hidden = false;
    positionM3Menu(btn, menu);
    btn.setAttribute('aria-expanded', 'true');
    activeM3Select = {
      sel, btn,
      focusIdx: Math.max(0, sel.selectedIndex),
      anchorScrollY: window.scrollY,
      openedAt: performance.now(),
    };

    void menu.offsetWidth;
    menu.classList.add('is-open');
    const selectedBtn = menu.querySelector('.m3-menu-item.is-selected');
    if (selectedBtn) {
      const targetTop = selectedBtn.offsetTop - (menu.clientHeight - selectedBtn.offsetHeight) / 2;
      menu.scrollTop = Math.max(0, targetTop);
    }
  }

  function closeAllModals() {
    closeM3Menu(true);
    detachVernier();
    const hadOpen = document.querySelector('.modal-backdrop.open');
    document.querySelectorAll('.modal-backdrop.open').forEach(m => m.classList.remove('open'));
    document.body.classList.remove('modal-open');
    if (hadOpen && lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function' && lastFocusedBeforeModal.isConnected) {
      try { lastFocusedBeforeModal.focus({ preventScroll: true }); } catch (e) {}
    }
    lastFocusedBeforeModal = null;
  }

  /* 1. Guided Branch / Scheme / Semester Switcher */
  function openBranchModal() {
    const { cat, sub } = findFamilyByBranchCode(state.branch, state.scheme);
    branchDraft.step = 1;
    branchDraft.anim = '';
    branchDraft.catKey = cat.key;
    branchDraft.subKey = sub.key;
    branchDraft.scheme = state.scheme;
    branchDraft.entryType = state.entryType;
    branchDraft.sem = state.sem;
    branchDraft.cycleOrder = state.cycleOrder;
    renderBranchModal();
    openModal('branch-modal');
  }

  function renderBranchModal() {
    const activeCat = BRANCH_CATEGORIES.find(c => c.key === branchDraft.catKey) || BRANCH_CATEGORIES[0];
    const activeSub = activeCat.branches.find(b => b.key === branchDraft.subKey) || activeCat.branches[0];
    const availSchemes = ['2025', '2022'].filter(sc => Boolean(activeSub.codes[sc]));
    if (!availSchemes.includes(branchDraft.scheme)) branchDraft.scheme = availSchemes[0] || '2025';
    const targetBranchCode = activeSub.codes[branchDraft.scheme] || Object.values(activeSub.codes)[0];
    const availSems = G.getAvailableSemesters(branchDraft.scheme, targetBranchCode, branchDraft.entryType, state);
    if (!availSems.includes(Number(branchDraft.sem))) branchDraft.sem = availSems[0] || 3;

    const stepTitles = {
      1: 'Pick your department group',
      2: `Choose branch · ${activeCat.title}`,
      3: `${activeSub.title} — Scheme & Sem`,
    };
    const stageCls = `picker-stage ${branchDraft.anim || ''}`;

    const crumbsHtml = `
      <div class="picker-crumbs" role="navigation" aria-label="Program steps">
        <button type="button" class="crumb-btn ${branchDraft.step === 1 ? 'is-active' : ''}" data-bd-step="1">Group</button>
        <span class="crumb-sep" aria-hidden="true">›</span>
        <button type="button" class="crumb-btn ${branchDraft.step === 2 ? 'is-active' : ''}" data-bd-step="2">${esc(activeCat.title)}</button>
        <span class="crumb-sep" aria-hidden="true">›</span>
        <button type="button" class="crumb-btn ${branchDraft.step === 3 ? 'is-active' : ''}" data-bd-step="3">${esc(activeSub.title)} · Sem</button>
      </div>`;

    let bodyHtml = '';
    if (branchDraft.step === 1) {
      bodyHtml = `
        <div class="${stageCls}">
          <div class="cat-grid">
            ${BRANCH_CATEGORIES.map(c => `
              <button type="button" class="cat-tile ${c.key === branchDraft.catKey ? 'is-current' : ''}" data-bd-cat="${esc(c.key)}">
                <div class="cat-icon">${icon(c.icon)}</div>
                <div>
                  <div class="cat-tile-title">${esc(c.title)}</div>
                  <div class="cat-tile-sub">${esc(c.sub)}</div>
                  <span class="cat-tile-badge">${c.branches.length} branches</span>
                </div>
              </button>`).join('')}
          </div>
          <div class="picker-foot">
            <span class="modal-sub">Or jump straight to scheme &amp; sem for ${esc(state.branch)}</span>
            <button type="button" class="btn btn-sm" data-bd-step="3">Keep ${esc(state.branch)} · Sem ${ROMAN_SEM[state.sem] || state.sem}</button>
          </div>
        </div>`;
    } else if (branchDraft.step === 2) {
      bodyHtml = `
        <div class="${stageCls}">
          <div class="subbranch-grid">
            ${activeCat.branches.map(sub => {
              const schemesLabel = ['2025', '2022'].filter(sc => sub.codes[sc]).join(' · ');
              const codeHint = Object.values(sub.codes).filter((v, i, a) => a.indexOf(v) === i).join('/');
              return `
                <button type="button" class="subbranch-tile ${sub.key === branchDraft.subKey ? 'is-current' : ''}" data-bd-sub="${esc(sub.key)}">
                  <div>
                    <div class="branch-opt-title">${esc(sub.title)}</div>
                    <div class="branch-opt-sub">${esc(sub.name)}</div>
                    <div class="branch-opt-sub" style="color:var(--md-sys-color-primary)">${esc(schemesLabel)}</div>
                  </div>
                  <span class="meta-code">${esc(codeHint)}</span>
                </button>`;
            }).join('')}
          </div>
          <div class="picker-foot">
            <button type="button" class="btn btn-sm" data-bd-back="1">← Groups</button>
            <span class="modal-sub">Next: scheme &amp; semester</span>
          </div>
        </div>`;
    } else {
      const has2025 = Boolean(activeSub.codes['2025']);
      const has2022 = Boolean(activeSub.codes['2022']);
      const sems25 = has2025 ? G.getAvailableSemesters('2025', activeSub.codes['2025'], branchDraft.entryType, state) : [];
      const sems22 = has2022 ? G.getAvailableSemesters('2022', activeSub.codes['2022'], branchDraft.entryType, state) : [];

      bodyHtml = `
        <div class="${stageCls}">
          <div class="step-section">
            <div class="step-section-label">Scheme</div>
            <div class="scheme-grid">
              <button type="button" class="scheme-tile ${branchDraft.scheme === '2025' ? 'is-selected' : ''}" data-bd-scheme="2025" ${has2025 ? '' : 'disabled'}>
                <span class="scheme-tile-title">2025 Scheme</span>
                <span class="scheme-tile-sub">${has2025 ? `Code ${activeSub.codes['2025']} · Sem ${ROMAN_SEM[sems25[0]]}–${ROMAN_SEM[sems25[sems25.length - 1]]}` : 'Not in 2025 catalog'}</span>
              </button>
              <button type="button" class="scheme-tile ${branchDraft.scheme === '2022' ? 'is-selected' : ''}" data-bd-scheme="2022" ${has2022 ? '' : 'disabled'}>
                <span class="scheme-tile-title">2022 Scheme</span>
                <span class="scheme-tile-sub">${has2022 ? `Code ${activeSub.codes['2022']} · Sem ${ROMAN_SEM[sems22[0]]}–${ROMAN_SEM[sems22[sems22.length - 1]]}` : 'Use 2025 or Custom'}</span>
              </button>
            </div>
          </div>

          <div class="step-section">
            <div class="step-section-label">Entry Track</div>
            <div class="scheme-grid">
              <button type="button" class="scheme-tile ${branchDraft.entryType === 'regular' ? 'is-selected' : ''}" data-bd-entry="regular">
                <span class="scheme-tile-title">Regular · 160 cr</span>
                <span class="scheme-tile-sub">Sem I to VIII (includes 1st year)</span>
              </button>
              <button type="button" class="scheme-tile ${branchDraft.entryType === 'lateral' ? 'is-selected' : ''}" data-bd-entry="lateral">
                <span class="scheme-tile-title">Lateral · 120 cr</span>
                <span class="scheme-tile-sub">Diploma entry · Sem III to VIII + Bridge</span>
              </button>
            </div>
          </div>

          <div class="step-section">
            <div class="step-section-label">Semester</div>
            <div class="sem-btn-grid">
              ${availSems.map(s => `<button type="button" class="sem-tile ${Number(branchDraft.sem) === Number(s) ? 'is-selected' : ''}" data-bd-sem="${s}">Sem ${ROMAN_SEM[s] || s}</button>`).join('')}
            </div>
            ${(branchDraft.scheme === '2025' && Number(branchDraft.sem) <= 2) ? `
              <div class="sem-btn-grid" style="margin-top:6px">
                <button type="button" class="chip-btn ${branchDraft.cycleOrder === 'chem_first' ? 'active' : ''}" data-bd-cyc="chem_first">Sem I: Chem / Sem II: Phys</button>
                <button type="button" class="chip-btn ${branchDraft.cycleOrder === 'phys_first' ? 'active' : ''}" data-bd-cyc="phys_first">Sem I: Phys / Sem II: Chem</button>
              </div>` : ''}
          </div>

          <div class="picker-foot">
            <button type="button" class="btn btn-sm" data-bd-back="2">← ${esc(activeCat.title)}</button>
            <button type="button" class="btn btn-primary" id="btn-apply-program">Open ${esc(activeSub.title)} · Sem ${ROMAN_SEM[branchDraft.sem] || branchDraft.sem}</button>
          </div>
        </div>`;
    }

    $('#branch-modal-inner').innerHTML = `
      <div class="modal-head">
        <div>
          <h2 id="branch-modal-title">${esc(stepTitles[branchDraft.step])}</h2>
          <div class="modal-sub">2025 &amp; 2022 RVCE syllabus</div>
        </div>
        <button type="button" class="btn btn-sm btn-ghost" data-close-modal>Close</button>
      </div>
      ${crumbsHtml}
      ${bodyHtml}
    `;
  }

  /* 2. Hardened Progress Report PDF Importer Modal */
  function openImportModal() {
    renderImportModal();
    openModal('import-modal');
  }

  async function handlePdfFiles(fileList) {
    const pdfs = Array.from(fileList || []).filter(f => /\.pdf$/i.test(f.name) || f.type === 'application/pdf');
    if (!pdfs.length) { showToast('Needs a real .pdf progress report.', null); return; }
    importSession.busy = true;
    importSession.error = null;
    renderImportModal();
    let skippedDup = 0;
    const errors = [];
    const MAX_PDF_BYTES = 20 * 1024 * 1024;
    try {
      for (const file of pdfs) {
        if (file.size > MAX_PDF_BYTES) {
          errors.push(`${file.name}: too large (over 20 MB).`);
          continue;
        }
        const isDup = importSession.files.some(existing => existing.name === file.name && existing.size === file.size);
        if (isDup) { skippedDup++; continue; }
        try {
          const parsed = await IMP.parseProgressReportFile(file);
          parsed.size = file.size;
          importSession.files.push(parsed);
        } catch (fileErr) {
          errors.push(`${file.name}: ${fileErr.message || 'could not read cleanly.'}`);
        }
      }
      if (errors.length) importSession.error = errors.join(' ');
      if (skippedDup > 0) showToast(`Skipped ${skippedDup} duplicate PDF${skippedDup > 1 ? 's' : ''}.`, null);
    } finally {
      importSession.busy = false;
      renderImportModal();
    }
  }

  function renderImportModal() {
    const hasFiles = importSession.files.length > 0;
    const allParsedRows = importSession.files.flatMap(f => f.rows || []);
    const looksLateralPdf = allParsedRows.some(r => /^MAT1[34]9/i.test(r.code || '') || /bridge/i.test(r.title || ''));
    if (hasFiles && !importSession.entryType) {
      importSession.entryType = looksLateralPdf ? 'lateral' : (state.entryType || 'regular');
    }
    const plan = IMP.buildImportPlan(importSession, state);
    const br = G.getBranchMeta(state.scheme, state.branch);
    const targetSemNum = plan && plan.mismatchSuggestion ? Number(plan.mismatchSuggestion.sem) : Number(state.sem);
    const activeImpEntry = importSession.entryType || state.entryType || 'regular';
    const entryToggleHtml = hasFiles && targetSemNum >= 3 ? `
      <div class="imp-meta-bar" style="margin-top:8px;margin-bottom:4px;gap:8px;flex-wrap:wrap">
        <span>Entry track:</span>
        <div class="pill-grid" style="gap:6px">
          <button type="button" class="pick-pill ${activeImpEntry === 'regular' ? 'active' : ''}" data-imp-entry="regular" style="padding:4px 10px;font-size:12px">Regular · 160 cr</button>
          <button type="button" class="pick-pill ${activeImpEntry === 'lateral' ? 'active' : ''}" data-imp-entry="lateral" style="padding:4px 10px;font-size:12px">Lateral · 120 cr</button>
        </div>
      </div>` : '';

    const fileChips = importSession.files.map(f => {
      const dtStr = f.latestDateMs ? new Date(f.latestDateMs).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }) : '';
      return `<span class="file-chip">
        <span class="file-chip-name" title="${esc(f.name)}">${esc(f.name)}</span>
        <span class="file-chip-meta">${f.rows.length} rows${dtStr ? ` · ${dtStr}` : ''}</span>
        <button type="button" class="file-chip-rm" data-rm-pdf="${esc(f.id)}" aria-label="Remove ${esc(f.name)}">&times;</button>
      </span>`;
    }).join('');

    let alertsHtml = '';
    if (importSession.error) {
      alertsHtml += `<div class="imp-alert is-danger"><span>${esc(importSession.error)} <span class="kaomoji-inline" aria-hidden="true">(っ- ‸ - ς)</span></span></div>`;
    }
    if (plan) {
      if (plan.mismatchSuggestion) {
        const ms = plan.mismatchSuggestion;
        alertsHtml += `
          <div class="imp-alert is-warn">
            <span>Looks like <strong>${esc(ms.scheme)} · ${esc(ms.branchShort)} · Sem ${ROMAN_SEM[ms.sem] || ms.sem}</strong> (${ms.matches} matching courses).</span>
            <button type="button" class="btn btn-sm btn-primary" id="btn-switch-detected">Switch to ${esc(ms.branchShort)} Sem ${ROMAN_SEM[ms.sem] || ms.sem}</button>
          </div>`;
      }
      const seenAlerts = new Set();
      plan.alerts.forEach(a => {
        if (seenAlerts.has(a.text)) return;
        seenAlerts.add(a.text);
        const cls = a.level === 'error' ? 'is-danger' : (a.level === 'warn' ? 'is-warn' : 'is-info');
        alertsHtml += `<div class="imp-alert ${cls}"><span>${esc(a.text)}</span></div>`;
      });
    }

    let tableHtml = '';
    if (plan && plan.rows.length > 0) {
      const thCols = plan.columns.map(col => `
        <th>
          <div class="th-col-wrap">
            <select class="th-col-select ${col.dest === 'ignore' ? 'is-unmapped' : ''}" data-imp-col="${esc(col.key)}" aria-label="Map ${esc(col.label)}">
              ${IMP.SLOT_DEFS.map(sd => `<option value="${sd.key}" ${col.dest === sd.key ? 'selected' : ''}>${esc(sd.short)}${sd.key !== 'ignore' && sd.max ? ` (/${sd.max})` : ''}</option>`).join('')}
            </select>
            <span class="th-col-src" title="PDF column header">${esc(col.label)}</span>
          </div>
        </th>`).join('');

      const bodyRows = plan.rows.map(row => {
        const checked = !importSession.excludedSlots.has(row.slotId);
        const optNote = row.switchOptionCode && row.switchOptionCode !== row.course.code
          ? `<div style="font-size:10.5px;color:var(--md-sys-color-primary)">switches to ${esc(row.switchOptionCode)}</div>` : '';
        const tds = plan.columns.map(col => {
          if (col.dest === 'ignore') return `<td class="mono" style="color:var(--md-sys-color-muted)">—</td>`;
          const cell = row.slots[col.dest];
          if (!cell) return `<td class="mono" style="color:var(--md-sys-color-muted)">—</td>`;
          const unit = col.dest === 'attendance' ? '%' : '';
          const diffHtml = cell.oldVal === null || cell.oldVal === undefined
            ? `<span class="imp-val-add">${cell.newVal}${unit}</span>`
            : (cell.oldVal === cell.newVal
              ? `<span style="color:var(--md-sys-color-on-surface-variant)">${cell.newVal}${unit}</span>`
              : `<span class="imp-val-old">${cell.oldVal}</span> → <span class="imp-val-add">${cell.newVal}${unit}</span>`);
          const scaleBadge = cell.scaled ? `<span class="imp-scale-tag">/${cell.pdfMax}→/${cell.targetMax}</span>` : '';
          return `<td class="mono">${diffHtml}${scaleBadge}</td>`;
        }).join('');

        return `
          <tr>
            <td><input type="checkbox" class="imp-check" data-imp-row="${esc(row.slotId)}" ${checked ? 'checked' : ''}></td>
            <td>
              <div class="meta-code">${esc(row.switchOptionCode || row.course.code)}</div>
              <div style="font-size:12px;font-weight:600">${esc(row.course.title)}</div>
              ${optNote}
            </td>
            ${tds}
          </tr>`;
      }).join('');

      tableHtml = `
        <div class="imp-meta-bar">
          <span>Into: <strong>${esc(state.scheme)} · ${esc(br?.short || state.branch)} · Sem ${ROMAN_SEM[state.sem] || state.sem}</strong>${plan.usn ? ` · ${esc(plan.usn)}` : ''}</span>
          <span>Tap any column header to remap or skip</span>
        </div>
        <div class="cheat-table-wrap">
          <table class="matrix-table">
            <thead>
              <tr>
                <th style="width:28px"><input type="checkbox" class="imp-check" id="imp-check-all" ${importSession.excludedSlots.size === 0 ? 'checked' : ''}></th>
                <th>Subject</th>
                ${thCols}
              </tr>
            </thead>
            <tbody>${bodyRows}</tbody>
          </table>
        </div>`;
    }

    const includedCount = plan ? plan.rows.filter(r => !importSession.excludedSlots.has(r.slotId) && Object.keys(r.slots).length > 0).length : 0;

    $('#import-modal-inner').innerHTML = `
      <div class="modal-head">
        <div>
          <h2 id="import-modal-title">Import Progress Report</h2>
          <div class="modal-sub">Drop one or more report PDFs — Quiz 1, Test 1, Quiz 2 &amp; Test 2 merge on their own</div>
        </div>
        <button type="button" class="btn btn-sm btn-ghost" data-close-modal>Close</button>
      </div>

      <div class="import-dropzone ${hasFiles ? 'is-compact' : ''}" id="imp-dropzone" tabindex="0" role="button">
        ${icon('upload', hasFiles ? 'ico-sm' : 'ico-lg')}
        <div>
          <div class="import-drop-title">${importSession.busy ? 'Reading PDF locally…' : (hasFiles ? '+ Add another report PDF' : 'Drop your progress report PDF(s) or click to pick')}</div>
          <div class="import-drop-sub">Detects Quiz, Test, EL &amp; Attendance columns · leaves blank slots untouched</div>
        </div>
      </div>

      ${fileChips ? `<div class="file-chip-row">${fileChips}</div>` : ''}
      ${entryToggleHtml}
      ${alertsHtml ? `<div class="imp-alerts">${alertsHtml}</div>` : ''}
      ${tableHtml}

      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-top:14px">
        ${hasFiles ? `<button type="button" class="btn btn-sm btn-ghost" id="btn-imp-reset">Clear files</button>` : '<span></span>'}
        <div style="display:flex;gap:8px">
          <button type="button" class="btn" data-close-modal>Cancel</button>
          <button type="button" class="btn btn-primary" id="btn-imp-apply" ${includedCount === 0 ? 'disabled' : ''}>Apply to ${includedCount} subject${includedCount === 1 ? '' : 's'}</button>
        </div>
      </div>
    `;
    mountM3Selects($('#import-modal-inner'));
  }

  function applyImportPlan() {
    const plan = IMP.buildImportPlan(importSession, state);
    if (!plan) return;
    pushUndoSnapshot();
    if (importSession.entryType && Number(state.sem) >= 3 && importSession.entryType !== state.entryType) {
      state.entryType = importSession.entryType;
      state.priorCredits = 0;
      state.priorCgpa = 0;
    }
    const isFirstSemNow = state.entryType === 'lateral' ? Number(state.sem) <= 3 : Number(state.sem) <= 1;
    if (isFirstSemNow) {
      state.priorCredits = 0;
      state.priorCgpa = 0;
    }
    const ctx = getActiveContext();

    const COMPONENT_KEYS = new Set(['q1', 'q2', 'reQuiz', 't1', 't2', 'imp', 'el1', 'el2', 'elTotal', 'labEx', 'labTest', 'labPbl']);
    let updatedSubjects = 0;

    plan.rows.forEach(row => {
      if (importSession.excludedSlots.has(row.slotId)) return;
      const slotKeys = Object.keys(row.slots);
      if (!slotKeys.length) return;
      const ent = ensureEntryObj(ctx, row.course);
      if (row.switchOptionCode) ent.selectedCode = row.switchOptionCode;

      const spec = G.getShapeSpec(row.course);
      const prof = G.getLabProfile(row.course);
      const hasCompImport = slotKeys.some(k => COMPONENT_KEYS.has(k));
      const hasDirectImport = slotKeys.includes('directCieT') || slotKeys.includes('directCieL');

      if (hasCompImport && !hasDirectImport) ent.useDirectCie = false;

      slotKeys.forEach(sk => {
        const ch = row.slots[sk];
        if (sk === 'reQuiz') ent.useReQuiz = true;
        if (sk === 'imp') ent.useImp = true;
        if (sk === 'directCieT' || sk === 'directCieL') ent.useDirectCie = true;
        if (sk === 'seeL' && row.course.shape.startsWith('TL')) ent.splitSee = true;

        // Edge case fix: Pure Lab (L50 / PROJ100) courses store CIE in ent.labParts
        if (!spec.hasTheory && (sk === 'labEx' || sk === 'labTest' || sk === 'labPbl')) {
          const idx = sk === 'labEx' ? 0 : (sk === 'labTest' ? 1 : 2);
          const partDef = prof.cie[idx];
          if (partDef) {
            if (!ent.labParts) ent.labParts = {};
            ent.labParts[partDef.key] = Math.min(partDef.max, ch.newVal);
          }
        } else {
          ent[sk] = ch.newVal;
        }
        if (ch.asOnDate) ent.pdfDates[sk] = ch.asOnDate;
      });
      expandedCards.add(row.slotId);
      updatedSubjects++;
    });

    const wasOnboarded = state.onboarded;
    state.onboarded = true;
    moodTapIndex = -1;
    persist();
    closeAllModals();
    renderWorkspace(!wasOnboarded);
    if (BG && BG.pulseAt) setTimeout(() => BG.pulseAt($('#kpi-badge-wrap'), undefined, 1), 160);
    showToast(`Filled marks for ${updatedSubjects} subject${updatedSubjects === 1 ? '' : 's'}.`, true);
  }

  /* 3. Exam-Week Target Table */
  function openCheatSheetModal() {
    const ctx = getActiveContext();
    const rows = ctx.evaluations.map(ev => {
      const hasCie = ev.rc.mode !== 'empty';
      const cols = G.TARGET_GRADES.map(g => {
        const m = ev.matrix.find(x => x.grade === g.grade);
        if (!hasCie) return `<td class="mono" style="color:var(--md-sys-color-muted)">—</td>`;
        const ui = m ? formatRunwayNodeState(ev, m) : null;
        if (!m || (!m.reachable && !(ev.rc.mode === 'partial' && m.reachableWithPotential))) {
          return `<td class="mono" style="color:var(--danger);opacity:.55" title="${ui ? esc(ui.tip) : ''}">×</td>`;
        }
        if (!m.reachable) {
          return `<td class="mono" style="color:var(--warn)" title="${esc(ui.tip)}"><strong>${esc(ui.valText)}</strong></td>`;
        }
        return `<td class="mono" title="${esc(ui.tip)}"><strong>${m.reqSee}</strong><span style="font-size:10px;color:var(--md-sys-color-muted)">/${m.maxSee}</span></td>`;
      }).join('');
      const cieCol = ev.cieTotal !== null
        ? (ev.rc.mode === 'partial' && ev.cieMaxEntered < ev.cieMax ? `${ev.cieTotal}/${ev.cieMaxEntered}` : `${ev.cieTotal}/${ev.cieMax}`)
        : `—/${ev.cieMax}`;
      return `
        <tr>
          <td>
            <div class="meta-code">${esc(ev.course.code)}</div>
            <div style="font-size:12px;font-weight:600">${esc(ev.course.title)}</div>
          </td>
          <td class="mono">${cieCol}</td>
          ${cols}
        </tr>`;
    }).join('');

    $('#cheatsheet-modal-inner').innerHTML = `
      <div class="modal-head">
        <div>
          <h2 id="cheatsheet-modal-title">Exam-Week SEE Targets</h2>
          <div class="modal-sub">${esc(ctx.br?.short || state.branch)} · Sem ${ROMAN_SEM[state.sem] || state.sem} · Minimum SEE score needed for each grade</div>
        </div>
        <div class="no-print" style="display:flex;gap:8px">
          <button type="button" class="btn btn-sm" id="btn-print-sheet">Print / Save PDF</button>
          <button type="button" class="btn btn-sm btn-ghost" data-close-modal>Close</button>
        </div>
      </div>
      <div class="cheat-table-wrap">
        <table class="matrix-table">
          <thead>
            <tr>
              <th>Subject</th><th>CIE</th>
              ${G.TARGET_GRADES.map(g => `<th>${g.grade} (${g.min}+)</th>`).join('')}
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
    openModal('cheatsheet-modal');
  }

  /* 4. Prior Semesters / Lateral 120cr Editor */
  function openPriorModal() {
    const ctx = getActiveContext();
    const isLat = state.entryType === 'lateral';
    const hasPriorSems = ctx.cgpaSummary.hasPriorSems;
    const maxPrior = ctx.cgpaSummary.maxPriorCredits;
    const savedRows = [];
    const availSems = G.getAvailableSemesters(state.scheme, state.branch, state.entryType, state);
    availSems.forEach(s => {
      const ck = G.contextKey(state.scheme, state.branch, s, state.cycleOrder);
      const sd = state.semesters[ck];
      const res = G.resolveSemesterCourses(state.scheme, state.branch, s, state.cycleOrder, (sd && sd.entries) || {}, state.customCoursesByCtx[ck] || [], state.entryType);
      const evals = res.courses.map(c => G.evaluateCourse(c, sd && sd.entries && sd.entries[c.slotId], state.scheme));
      const sum = G.calculateSemesterSummary(evals);
      if (sum.projectedCredits > 0) savedRows.push({ sem: s, cr: sum.projectedCredits, sgpa: sum.projectedSgpa });
    });

    $('#prior-modal-inner').innerHTML = `
      <div class="modal-head">
        <div>
          <h2 id="prior-modal-title">${isLat ? 'Lateral Entry · 120 cr Degree' : 'Past Semesters & CGPA'}</h2>
          <div class="modal-sub">${!hasPriorSems
            ? (isLat
              ? 'Sem III is your first RVCE semester — 1st year (40 cr) is waived, so CGPA equals your Sem III SGPA until you move to Sem IV.'
              : 'Sem I is your first RVCE semester — CGPA equals your Sem I SGPA until you move to Sem II.')
            : (isLat
              ? '1st year (40 cr) waived — CGPA runs across Sem III–VIII (120 cr).'
              : 'Add your completed credits & CGPA to see your cumulative standing.')}</div>
        </div>
        <button type="button" class="btn btn-sm btn-ghost" data-close-modal>Close</button>
      </div>

      ${hasPriorSems ? `
        <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-bottom:14px">
          <label class="assess-field">
            <span class="assess-label"><span>Completed Prior Credits</span><span>max ${maxPrior}</span></span>
            <input type="number" class="mark-input" id="prior-cr-in" min="0" max="${maxPrior}" step="1" value="${state.priorCredits ? Math.min(state.priorCredits, maxPrior) : ''}" placeholder="e.g. ${Math.min(40, maxPrior)}">
          </label>
          <label class="assess-field">
            <span class="assess-label"><span>Prior CGPA</span><span>/10</span></span>
            <input type="number" class="mark-input" id="prior-cgpa-in" min="0" max="10" step="0.01" value="${state.priorCgpa || ''}" placeholder="e.g. 8.95">
          </label>
        </div>` : ''}

      ${!isLat && Number(state.sem) >= 3 ? `
        <div class="rail-quick" style="margin-top:0;padding-top:0;border:none;margin-bottom:12px">
          ${hasPriorSems && maxPrior >= 40 ? `<button type="button" class="chip-btn" id="btn-set-yr1-40">Year 1 = 40 cr</button>` : ''}
          <button type="button" class="chip-btn" id="btn-switch-lateral-here">Switch to Lateral (120 cr)</button>
        </div>` : ''}

      ${savedRows.length ? `
        <div class="modal-sub" style="margin-bottom:6px">Semesters tracked here:</div>
        <div class="cheat-table-wrap">
          <table class="matrix-table">
            <thead><tr><th>Semester</th><th>Credits</th><th>SGPA</th></tr></thead>
            <tbody>${savedRows.map(r => `<tr><td>Sem ${ROMAN_SEM[r.sem] || r.sem}${Number(r.sem) === Number(state.sem) ? ' (now)' : ''}</td><td class="mono">${r.cr} cr</td><td class="mono">${r.sgpa.toFixed(2)}</td></tr>`).join('')}</tbody>
          </table>
        </div>` : ''}

      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:12px">
        ${hasPriorSems ? `
          <button type="button" class="btn" data-close-modal>Cancel</button>
          <button type="button" class="btn btn-primary" id="btn-save-prior">Save</button>
        ` : `<button type="button" class="btn btn-primary" data-close-modal>Got it</button>`}
      </div>
    `;
    openModal('prior-modal');
  }

  /* 5. Custom Course Modal */
  function openCustomModal() {
    $('#custom-modal-inner').innerHTML = `
      <div class="modal-head">
        <div>
          <h2 id="custom-modal-title">Add a Course</h2>
          <div class="modal-sub">Add an elective, minor, or custom lab to Sem ${ROMAN_SEM[state.sem] || state.sem}</div>
        </div>
        <button type="button" class="btn btn-sm btn-ghost" data-close-modal>Close</button>
      </div>
      <div style="display:flex;flex-direction:column;gap:10px">
        <div style="display:grid;grid-template-columns:130px 1fr;gap:10px">
          <label class="assess-field">
            <span class="assess-label"><span>Code</span></span>
            <input type="text" class="mark-input" id="cust-code" maxlength="16" placeholder="CS352AI" style="font-size:14px;text-transform:uppercase">
          </label>
          <label class="assess-field">
            <span class="assess-label"><span>Title</span></span>
            <input type="text" class="mark-input" id="cust-title" placeholder="Course Name" style="font-size:14px;font-family:var(--font-sans)">
          </label>
        </div>
        <div style="display:grid;grid-template-columns:100px 1fr;gap:10px">
          <label class="assess-field">
            <span class="assess-label"><span>Credits</span><span>0–12</span></span>
            <input type="number" class="mark-input" id="cust-credits" min="0" max="12" value="3">
          </label>
          <label class="assess-field">
            <span class="assess-label"><span>Course Type</span></span>
            <select class="elective-select" id="cust-shape" style="padding:5px 28px 5px 8px">
              <option value="T100">Theory (100 CIE + 100 SEE)</option>
              <option value="TL150">Theory + Lab (150 CIE + 150 SEE)</option>
              <option value="TL100_BEST">BEST Theory + Lab (50T+50L / 50T+50L)</option>
              <option value="L50">Lab / Practical (50 CIE + 50 SEE)</option>
              <option value="T50">NPTEL / Short Theory (50 CIE + 50 SEE)</option>
              <option value="PROJ100">Major Project / Internship (100 CIE + 100 SEE)</option>
              <option value="AUDIT50">0-Credit Audit Bridge (50 CIE)</option>
            </select>
          </label>
        </div>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:16px">
        <button type="button" class="btn" data-close-modal>Cancel</button>
        <button type="button" class="btn btn-primary" id="btn-save-custom">Add Course</button>
      </div>
    `;
    mountM3Selects($('#custom-modal-inner'));
    const shapeSel = $('#cust-shape');
    const crInp = $('#cust-credits');
    if (shapeSel && crInp) {
      const syncAuditCredits = () => {
        if (shapeSel.value === 'AUDIT50') {
          crInp.value = '0';
          crInp.disabled = true;
        } else {
          crInp.disabled = false;
          if (crInp.value === '0') crInp.value = '3';
        }
      };
      shapeSel.addEventListener('change', syncAuditCredits);
      syncAuditCredits();
    }
    openModal('custom-modal');
    setTimeout(() => $('#cust-code')?.focus(), 40);
  }

  /* 6. Summary & JSON Backup */
  function openExportModal() {
    const ctx = getActiveContext();
    const lines = [
      `RVCE Grade Ledger · ${state.scheme} · ${ctx.br?.short || state.branch} · ${state.entryType === 'lateral' ? 'Lateral (120 cr)' : 'Regular (160 cr)'} · Sem ${ROMAN_SEM[state.sem] || state.sem}`,
      `SGPA: ${ctx.semSummary.projectedSgpa !== null ? ctx.semSummary.projectedSgpa.toFixed(2) : '—'} (${ctx.semSummary.projectedCredits}/${ctx.semSummary.totalCredits} cr) | CGPA: ${ctx.cgpaSummary.cgpa !== null ? ctx.cgpaSummary.cgpa.toFixed(2) : '—'}`,
      '------------------------------------------------------------',
      ...ctx.evaluations.map(ev => {
        const cie = ev.cieTotal !== null ? `${ev.cieTotal}/${ev.cieMax}` : `—/${ev.cieMax}`;
        const right = ev.status === 'ACTUAL'
          ? `SEE ${ev.seeTotal}/${ev.seeMax} -> ${ev.displayGrade} (${formatPctText(ev.pct)}%)`
          : (ev.activeTargetRow?.reachable ? `Goal ${ev.activeTargetRow.grade}: need ${ev.activeTargetRow.reqSee}/${ev.activeTargetRow.maxSee} SEE` : ev.displayGrade);
        return `${ev.course.code.padEnd(10)} (${ev.course.credits}cr) | CIE ${cie.padEnd(8)} | ${right}`;
      }),
    ];
    if (ctx.auditEval) {
      lines.push(`${ctx.auditEval.course.code.padEnd(10)} (Audit) | CIE ${ctx.auditEval.cieTotal ?? '—'}/50 | ${ctx.auditEval.displayGrade}`);
    }
    const textReport = lines.join('\n');

    $('#export-modal-inner').innerHTML = `
      <div class="modal-head">
        <div>
          <h2 id="export-modal-title">Summary &amp; Backup</h2>
          <div class="modal-sub">Saved right in your browser — download a backup anytime to move devices</div>
        </div>
        <button type="button" class="btn btn-sm btn-ghost" data-close-modal>Close</button>
      </div>
      <pre id="export-pre">${esc(textReport)}</pre>
      <div style="display:flex;justify-content:flex-start;flex-wrap:wrap;gap:8px">
        <button type="button" class="btn btn-primary" id="btn-copy-summary">${icon('copy', 'ico-sm')} Copy Text</button>
        <button type="button" class="btn" id="btn-dl-json">Export JSON</button>
        <button type="button" class="btn" id="btn-ul-json">Restore JSON</button>
      </div>
    `;
    openModal('export-modal');
  }

  /* 7. RVCE Grading Rules */
  function openRulesModal() {
    $('#rules-modal-inner').innerHTML = `
      <div class="modal-head">
        <div>
          <h2 id="rules-modal-title">RVCE Grading &amp; Passing Rules</h2>
          <div class="modal-sub">2025 &amp; 2022 UG Scheme rules used by the calculator</div>
        </div>
        <button type="button" class="btn btn-sm btn-ghost" data-close-modal>Close</button>
      </div>
      <div class="cheat-table-wrap">
        <table class="matrix-table">
          <thead><tr><th>Grade</th><th>Score %</th><th>Points</th><th>Status</th></tr></thead>
          <tbody>
            ${G.GRADE_SCALE.map(g => `<tr><td><strong>${g.grade}</strong></td><td class="mono">${g.min === 0 ? '< 40%' : `${g.min}%+`}</td><td class="mono">${g.gp}</td><td>${g.gp === 0 ? 'Fail / Re-register' : 'Pass'}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>
      <div style="font-size:12.5px;color:var(--md-sys-color-on-surface-variant);display:flex;flex-direction:column;gap:7px">
        <div>• <strong>CIE Gates</strong>: ≥40% in Theory CIE (in 2025 Scheme, Quiz+Test must also hit ≥24/60 for 100T or ≥12/30 for 50T), ≥40% in Lab CIE (≥20/50), and ≥40% combined.</div>
        <div>• <strong>SEE Gates</strong>: ≥35% separately in Theory SEE (≥35/100 or ≥18/50) and Lab SEE (≥18/50), plus ≥40% overall.</div>
        <div>• <strong>Attendance &amp; X-Grade</strong>: Under 75% triggers NSAR (DX). If you have ≥90% CIE and ≥85% attendance but miss 35% in SEE, you qualify for the <strong>X-Grade</strong> make-up.</div>
        <div>• <strong>Lateral Entry</strong>: 120 credits total (Sem III–VIII). First-year 40 credits are waived, while 0★ Bridge audits still need ≥40% (PP).</div>
        <div>• <strong>Rounding</strong>: Scaled CIE &amp; SEE keep 0.1 resolution against exact grade boundaries (e.g. 89.5% stays A+); SGPA &amp; CGPA round to 2 decimal places.</div>
      </div>
    `;
    openModal('rules-modal');
  }

  /* 8. Marks Calculator (Ctrl/Cmd + K) */
  const palCalc = { slotId: null, expr: '' };

  function humanCourseLabel(course) {
    const raw = String((course && course.title) || '').trim();
    if (!raw) return (course && course.code) || 'Subject';
    const shortcuts = [
      [/linear algebra/i, 'Linear Algebra'],
      [/environment.*sustain/i, 'Sustainability'],
      [/digital logic/i, 'Logic Design'],
      [/automata.*compiler/i, 'Automata & Compilers'],
      [/data structures/i, 'Data Structures'],
      [/operating systems/i, 'Operating Systems'],
      [/database management/i, 'DBMS'],
      [/computer networks/i, 'Comp Networks'],
      [/computer organization/i, 'Comp Organization'],
      [/object oriented/i, 'OOP'],
      [/discrete math/i, 'Discrete Math'],
      [/bridge.*math/i, 'Bridge Math'],
      [/indian constitution/i, 'Constitution'],
      [/scientific foundations/i, 'SFH'],
      [/social connect/i, 'Social Connect'],
    ];
    for (const [rx, label] of shortcuts) {
      if (rx.test(raw)) return label;
    }
    let clean = raw
      .replace(/^(Introduction to|Fundamentals of|Principles of|Basics of|Elements of)\s+/i, '')
      .replace(/^Bridge Course:\s*/i, 'Bridge: ')
      .replace(/\s+and\s+Applications$/i, '')
      .replace(/\s+and\s+Management$/i, ' & Mgmt')
      .replace(/\s+Theory$/i, '')
      .replace(/\s+Engineering$/i, '')
      .replace(/\s+and\s+/gi, ' & ')
      .trim();
    if (clean.length <= 20) return clean;
    const words = clean.split(/\s+/);
    let out = '';
    for (const w of words) {
      if (out && out.length + w.length + 1 > 19) break;
      out = out ? `${out} ${w}` : w;
    }
    return (out || clean.slice(0, 19)) + (out.length < clean.length ? '…' : '');
  }

  function evalSafeMathExpr(raw) {
    const cleaned = String(raw || '')
      .replace(/×/g, '*').replace(/÷/g, '/').replace(/[−–]/g, '-')
      .replace(/\s+/g, '')
      .replace(/(\d|\))\(/g, '$1*(')
      .replace(/\)(\d)/g, ')*$1');
    if (!cleaned || /[^0-9.+\-*/()%]/.test(cleaned)) return null;
    let i = 0;
    function parseExpr() {
      let left = parseTerm();
      while (i < cleaned.length && (cleaned[i] === '+' || cleaned[i] === '-')) {
        const op = cleaned[i++];
        const right = parseTerm();
        if (left === null || right === null) return null;
        left = op === '+' ? left + right : left - right;
      }
      return left;
    }
    function parseTerm() {
      let left = parseUnary();
      while (i < cleaned.length && (cleaned[i] === '*' || cleaned[i] === '/')) {
        const op = cleaned[i++];
        const right = parseUnary();
        if (left === null || right === null) return null;
        if (op === '/' && Math.abs(right) < 1e-12) return null;
        left = op === '*' ? left * right : left / right;
      }
      return left;
    }
    function parseUnary() {
      if (cleaned[i] === '+') { i++; return parseUnary(); }
      if (cleaned[i] === '-') { i++; const v = parseUnary(); return v === null ? null : -v; }
      return parsePrimary();
    }
    function parsePrimary() {
      let val = null;
      if (cleaned[i] === '(') {
        i++;
        val = parseExpr();
        if (cleaned[i] !== ')') return null;
        i++;
      } else {
        const start = i;
        let seenDot = false;
        while (i < cleaned.length && ((cleaned[i] >= '0' && cleaned[i] <= '9') || (!seenDot && cleaned[i] === '.'))) {
          if (cleaned[i] === '.') seenDot = true;
          i++;
        }
        if (i === start || (i === start + 1 && cleaned[start] === '.')) return null;
        val = parseFloat(cleaned.slice(start, i));
      }
      while (i < cleaned.length && cleaned[i] === '%') { i++; val /= 100; }
      return Number.isFinite(val) ? val : null;
    }
    const res = parseExpr();
    if (res === null || i !== cleaned.length || !Number.isFinite(res)) return null;
    return Math.round(res * 100) / 100;
  }

  function simulatePalApply(ctx, ev, kind, val) {
    if (!ev || !Number.isFinite(val)) return null;
    const cloned = G.mergeEntryWithCourse(ev.course, JSON.parse(JSON.stringify(ev.entry || {})));
    if (kind === 'see') {
      if (ev.isAudit || ev.seeMax <= 0) return null;
      const clamped = Math.max(0, Math.min(ev.seeMax, G.round1(val)));
      cloned.splitSee = false;
      cloned.usePaper = false;
      if (ev.spec.hasTheory) { cloned.seeT = clamped; cloned.seeL = null; }
      else { cloned.seeL = clamped; cloned.seeT = null; }
      const simEv = G.evaluateCourse(ev.course, cloned, state.scheme);
      const simEvals = ctx.evaluations.map(x => x.course.slotId === ev.course.slotId ? simEv : x);
      const simSum = G.calculateSemesterSummary(simEvals);
      return { kind: 'see', clamped, max: ev.seeMax, simEv, baseSgpa: ctx.semSummary.projectedSgpa, nextSgpa: simSum.projectedSgpa };
    }
    if (kind === 'cie') {
      const cieMax = ev.cieMax || 100;
      const clamped = Math.max(0, Math.min(cieMax, G.round1(val)));
      cloned.useDirectCie = true;
      if (ev.spec.hasTheory && ev.spec.hasLab) {
        const tShare = Math.min(ev.spec.cieMaxT, G.round1(clamped * (ev.spec.cieMaxT / cieMax)));
        const lShare = Math.min(ev.spec.cieMaxL, G.round1(clamped - tShare));
        cloned.directCieT = tShare; cloned.directCieL = lShare;
      } else if (ev.spec.hasTheory) {
        cloned.directCieT = clamped; cloned.directCieL = null;
      } else {
        cloned.directCieL = clamped; cloned.directCieT = null;
      }
      const simEv = G.evaluateCourse(ev.course, cloned, state.scheme);
      const simEvals = ctx.evaluations.map(x => x.course.slotId === ev.course.slotId ? simEv : x);
      const simSum = G.calculateSemesterSummary(simEvals);
      return { kind: 'cie', clamped, max: cieMax, simEv, baseSgpa: ctx.semSummary.projectedSgpa, nextSgpa: simSum.projectedSgpa };
    }
    return null;
  }

  function formatPalNum(val) {
    return Number.isInteger(val) ? String(val) : val.toFixed(2).replace(/\.?0+$/, '');
  }

  function renderPalCalcPreview() {
    const outBox = $('#pal-calc-output');
    if (!outBox) return;
    const clearBtn = $('#pal-calc-clear');
    const backBtn = $('#pal-calc-back');
    const hasExpr = Boolean(palCalc.expr && palCalc.expr.trim());
    if (clearBtn) clearBtn.hidden = !hasExpr;
    if (backBtn) backBtn.hidden = !hasExpr;

    const ctx = getActiveContext();
    const allEvals = [...ctx.evaluations, ...(ctx.auditEval ? [ctx.auditEval] : [])];
    const ev = allEvals.find(e => e.course.slotId === palCalc.slotId) || allEvals[0];
    const val = evalSafeMathExpr(palCalc.expr);

    if (val === null) {
      const hint = hasExpr
        ? 'Finish the expression (+, −, ×, ÷, %, parentheses)'
        : 'Tap any pill above or type math to test your grade.';
      outBox.innerHTML = `<div class="pal-calc-empty"><span>${esc(hint)}</span></div>`;
      return;
    }

    const fmtVal = formatPalNum(val);
    const pctOfTotal = ev && ev.maxTotal > 0 ? G.round1((val / ev.maxTotal) * 100) : null;
    const rawGrade = pctOfTotal !== null && val >= 0 && val <= ev.maxTotal ? G.lookupGrade(pctOfTotal) : null;

    const seeSim = (ev && val >= 0 && val <= ev.seeMax) ? simulatePalApply(ctx, ev, 'see', val) : null;
    const cieSim = (ev && val >= 0 && val <= ev.cieMax) ? simulatePalApply(ctx, ev, 'cie', val) : null;

    const fmtCompactSgpa = (base, next) => {
      if (next === null) return '';
      if (base === null) return `<strong>${next.toFixed(2)}</strong> SGPA`;
      const d = next - base;
      const sign = d > 0.004 ? '+' : '';
      const cls = d > 0.004 ? 'is-up' : (d < -0.004 ? 'is-down' : '');
      const delta = Math.abs(d) > 0.004 ? ` <span class="pal-delta ${cls}">(${sign}${d.toFixed(2)})</span>` : '';
      return `<strong>${next.toFixed(2)}</strong> SGPA${delta}`;
    };

    const simCards = [];
    if (seeSim) {
      const tone = seeSim.simEv.status === 'F' || seeSim.simEv.status === 'X' || seeSim.simEv.isDX ? 'is-down' : 'is-up';
      const seeSgpaHtml = fmtCompactSgpa(seeSim.baseSgpa, seeSim.nextSgpa);
      simCards.push(`
        <div class="pal-sim-card">
          <div class="pal-sim-info">
            <span class="pal-sim-k">Use as SEE (${formatPalNum(seeSim.clamped)}/${seeSim.max})</span>
            <span class="pal-sim-v"><strong class="${tone}">${esc(seeSim.simEv.displayGrade)}</strong>${seeSgpaHtml ? ` · ${seeSgpaHtml}` : ''}</span>
          </div>
          <button type="button" class="btn btn-sm btn-primary" data-pal-apply="see" data-pal-val="${seeSim.clamped}">Set SEE</button>
        </div>
      `);
    }
    if (cieSim) {
      const cieSgpaHtml = fmtCompactSgpa(cieSim.baseSgpa, cieSim.nextSgpa);
      const cStatus = ev.isAudit
        ? `<strong>${esc(cieSim.simEv.displayGrade)}</strong>`
        : (cieSim.simEv.isDX
          ? `<strong class="is-down">DX</strong>`
          : (cieSim.simEv.isCieQualifiedNow
            ? `<strong class="is-up">Eligible</strong>${cieSgpaHtml ? ` · ${cieSgpaHtml}` : ''}`
            : `<strong>Still in progress</strong>`));
      simCards.push(`
        <div class="pal-sim-card">
          <div class="pal-sim-info">
            <span class="pal-sim-k">Use as CIE (${formatPalNum(cieSim.clamped)}/${cieSim.max})</span>
            <span class="pal-sim-v">${cStatus}</span>
          </div>
          <button type="button" class="btn btn-sm" data-pal-apply="cie" data-pal-val="${cieSim.clamped}">Set CIE</button>
        </div>
      `);
    }

    let tagHtml = '<span class="pal-grade-tag">Calculated score</span>';
    if (val < 0) {
      tagHtml = '<span class="pal-grade-tag">Difference</span>';
    } else if (ev && ev.cieTotal !== null && val <= ev.seeMax && !ev.isAudit) {
      const comb = G.round1(ev.cieTotal + val);
      const combPct = formatPctText(G.round1((comb / ev.maxTotal) * 100));
      tagHtml = `<span class="pal-grade-tag">Total <strong>${formatPctText(comb)}/${ev.maxTotal}</strong> (${combPct}%)</span>`;
    } else if (rawGrade) {
      tagHtml = `<span class="pal-grade-tag">${formatPctText(pctOfTotal)}% · <strong>${esc(rawGrade.grade)}</strong> (${rawGrade.gp} GP)</span>`;
    }

    const prevResText = $('#pal-copy-res') ? $('#pal-copy-res').textContent : null;
    outBox.innerHTML = `
      <div class="pal-res-head">
        <div class="pal-res-copy-wrap">
          <button type="button" class="pal-res-num" id="pal-copy-res" title="Copy result">${esc(fmtVal)}</button>
          <span class="pal-copy-hint" id="pal-copy-hint">Copy</span>
        </div>
        <div class="pal-res-meta">${tagHtml}</div>
      </div>
      ${simCards.length ? `<div class="pal-sim-grid">${simCards.join('')}</div>` : ''}
    `;
    const resBtn = $('#pal-copy-res');
    if (resBtn && prevResText !== null && prevResText !== fmtVal) {
      animateNumericText(resBtn, fmtVal, 110, prevResText);
    }
  }

  function openPaletteModal(preserveFocus = false) {
    const ctx = getActiveContext();
    const allEvals = [...ctx.evaluations, ...(ctx.auditEval ? [ctx.auditEval] : [])];
    if (!palCalc.slotId || !allEvals.some(e => e.course.slotId === palCalc.slotId)) {
      palCalc.slotId = allEvals[0] ? allEvals[0].course.slotId : null;
    }
    const activeEv = allEvals.find(e => e.course.slotId === palCalc.slotId) || allEvals[0];

    /* Build plain-language mark & grade target pills */
    const chips = [];
    if (activeEv) {
      const ent = activeEv.entry || {};
      if (activeEv.cieTotal !== null) chips.push({ label: `My CIE ${activeEv.cieTotal}`, val: activeEv.cieTotal });
      if (activeEv.spec.hasTheory && !ent.useDirectCie) {
        const qSum = (G.numOrNull(ent.q1) ?? 0) + (G.numOrNull(ent.q2) ?? 0);
        if (ent.q1 !== null || ent.q2 !== null) chips.push({ label: `Quizzes ${G.round1(qSum)}`, val: G.round1(qSum) });
        if (activeEv.rc && activeEv.rc.testScaled > 0) chips.push({ label: `Tests ${activeEv.rc.testScaled}`, val: activeEv.rc.testScaled });
        if (activeEv.rc && activeEv.rc.elSum > 0) chips.push({ label: `EL ${activeEv.rc.elSum}`, val: activeEv.rc.elSum });
      }
      if (activeEv.spec.hasLab && activeEv.rc && activeEv.rc.cieLEntered) {
        chips.push({ label: `Lab ${activeEv.rc.cieL}`, val: activeEv.rc.cieL });
      }
      if (activeEv.seeTotal !== null && activeEv.seeMax > 0) {
        chips.push({ label: `SEE ${activeEv.seeTotal}`, val: activeEv.seeTotal });
      }
      if (!activeEv.isAudit && activeEv.matrix && activeEv.matrix.length) {
        let count = 0;
        for (const g of ['O', 'A+', 'A']) {
          if (count >= 3) break;
          const row = activeEv.matrix.find(m => m.grade === g && m.reachable && m.reqSee !== null);
          if (row) {
            chips.push({ label: `For ${g}: ${row.reqSee}`, val: row.reqSee, target: true });
            count++;
          }
        }
      }
    }

    const subjMeta = activeEv
      ? `${activeEv.course.code} · ${activeEv.isAudit ? 'Audit' : `${activeEv.course.credits} cr`} · CIE ${activeEv.cieTotal ?? '—'}/${activeEv.cieMax}`
      : 'Pick a subject above';
    const hasExpr = Boolean(palCalc.expr && palCalc.expr.trim());

    $('#palette-modal-inner').innerHTML = `
      <div class="modal-head" style="margin-bottom:10px">
        <div class="pal-head-title">
          <h2>Marks Calculator</h2>
          <span class="pal-kbd">${esc(SHORTCUT_K)}</span>
        </div>
        <div class="pal-head-actions">
          <button type="button" class="btn btn-sm btn-ghost" id="pal-tick-sound" title="Toggle dial sound">${state.tickSound ? 'Click: On' : 'Click: Off'}</button>
          <button type="button" class="btn btn-sm btn-ghost" data-close-modal>Close</button>
        </div>
      </div>

      ${allEvals.length ? `
        <div class="pal-subj-strip" role="tablist" aria-label="Select subject">
          ${allEvals.map((e, idx) => `
            <button type="button" class="pal-subj-pill ${e.course.slotId === palCalc.slotId ? 'active' : ''}" style="--pi:${idx}" data-pal-subj="${esc(e.course.slotId)}" title="${esc(e.course.code)} · ${esc(e.course.title)}">
              <span>${esc(humanCourseLabel(e.course))}</span>
              <small>${e.cieTotal !== null ? e.cieTotal : '—'}</small>
            </button>
          `).join('')}
        </div>
        <div class="pal-subj-meta">
          <span title="${esc(activeEv ? activeEv.course.title : subjMeta)}">${esc(subjMeta)}</span>
          ${activeEv ? `<button type="button" class="pal-jump-link" data-pal-jump="${esc(activeEv.course.slotId)}">Open card →</button>` : ''}
        </div>
      ` : ''}

      <div class="pal-console" style="margin-bottom:0">
        <div class="pal-input-bar">
          <input type="text" id="pal-calc-input" class="pal-calc-input mono" value="${esc(palCalc.expr)}" placeholder="Type marks or math (e.g. 42 + 44)" autocomplete="off" spellcheck="false" />
          <button type="button" class="pal-icon-act" id="pal-calc-back" title="Backspace" aria-label="Backspace" ${hasExpr ? '' : 'hidden'}>⌫</button>
          <button type="button" class="pal-icon-act" id="pal-calc-clear" title="Clear" aria-label="Clear expression" ${hasExpr ? '' : 'hidden'}>✕</button>
        </div>

        <div class="pal-toolbar">
          ${chips.length ? `
            <div class="pal-chips-row">
              ${chips.map(c => `<button type="button" class="pal-val-chip ${c.target ? 'is-target' : ''}" data-pal-insert="${c.val}">${c.target ? '<span class="pal-chip-dot"></span>' : ''}${esc(c.label)}</button>`).join('')}
            </div>
          ` : ''}

          <div class="pal-ops-row">
            <div class="pal-ops-group">
              ${['+', '-', '*', '/', '(', ')'].map(op => `<button type="button" class="pal-op-btn" data-pal-op="${op}">${op === '*' ? '×' : (op === '/' ? '÷' : (op === '-' ? '−' : op))}</button>`).join('')}
            </div>
            <div class="pal-ops-group">
              ${['-5', '-1', '+1', '+5'].map(d => `<button type="button" class="pal-op-btn is-nudge" data-pal-nudge="${d}">${d.replace('-', '−')}</button>`).join('')}
            </div>
          </div>
        </div>

        <div id="pal-calc-output" class="pal-calc-output"></div>
      </div>
    `;
    openModal('palette-modal');
    renderPalCalcPreview();
    requestAnimationFrame(() => {
      const activePill = $('.pal-subj-pill.active');
      if (activePill && activePill.scrollIntoView) {
        activePill.scrollIntoView({ inline: 'nearest', block: 'nearest' });
      }
      if (!preserveFocus) {
        const inp = $('#pal-calc-input');
        if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
      }
    });
  }

  /* ---- EVENT DELEGATION ---- */
  function bindEvents() {
    $('#brand-icon').innerHTML = ICONS.clover;
    $('#ico-btn-import').innerHTML = ICONS.upload;
    $('#ico-btn-sheet').innerHTML = ICONS.table;
    $('#ico-btn-export').innerHTML = ICONS.copy;
    $('#ico-btn-rules').innerHTML = ICONS.sliders;
    $('#ico-btn-reset').innerHTML = ICONS.reset;
    $('#ico-btn-studio').innerHTML = ICONS.brush;
    $('#ico-drop-overlay').innerHTML = ICONS.upload;

    const kbdKeyEl = $('#footer-kbd-key');
    if (kbdKeyEl) kbdKeyEl.textContent = SHORTCUT_K;
    $('#btn-footer-calc')?.addEventListener('click', () => openPaletteModal(false));
    $('#nav-live-pill')?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    $('#brand-home').onclick = e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
    $('#btn-branch-switch').onclick = openBranchModal;
    $('#btn-import').onclick = openImportModal;
    $('#btn-cheatsheet').onclick = openCheatSheetModal;
    $('#btn-export').onclick = openExportModal;
    $('#btn-rules').onclick = openRulesModal;

    /* Collapsible Paintbrush Studio */
    const studioWrap = $('#appearance-studio');
    const studioBtn = $('#btn-studio-toggle');
    const studioTray = $('#studio-tray');
    function closeStudio() {
      if (!studioWrap.classList.contains('is-open')) return;
      studioWrap.classList.remove('is-open');
      studioBtn.setAttribute('aria-expanded', 'false');
      studioTray.setAttribute('aria-hidden', 'true');
    }
    studioBtn.onclick = e => {
      e.stopPropagation();
      const open = studioWrap.classList.toggle('is-open');
      studioBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      studioTray.setAttribute('aria-hidden', open ? 'false' : 'true');
    };

    $('#btn-theme').onclick = e => {
      runRadialTransition(e.currentTarget, () => {
        state.theme = state.theme === 'light' ? 'dark' : 'light';
        persist(true);
      });
    };

    /* Global click delegation */
    document.addEventListener('click', e => {
      const m3Item = e.target.closest('#m3-select-menu .m3-menu-item');
      if (m3Item && activeM3Select) {
        const idx = Number(m3Item.dataset.m3Idx);
        const { sel, btn } = activeM3Select;
        if (Number.isInteger(idx) && sel.options[idx]) {
          sel.selectedIndex = idx;
          sel.value = sel.options[idx].value;
          syncM3SelectButton(sel, btn);
          sel.dispatchEvent(new Event('change', { bubbles: true }));
        }
        closeM3Menu(false, btn.isConnected);
        return;
      }

      const m3Btn = e.target.closest('.m3-select-btn');
      if (m3Btn) {
        const sel = m3Btn.parentElement?.querySelector('select.m3-native-select');
        if (sel) openM3Menu(sel, m3Btn);
        return;
      }

      if (activeM3Select && !e.target.closest('#m3-select-menu')) {
        closeM3Menu(false, false);
      }

      if (!studioWrap.contains(e.target)) closeStudio();

      if (e.target.matches('.modal-backdrop') || e.target.closest('[data-close-modal]')) {
        closeAllModals();
        return;
      }

      const seedEl = e.target.closest('button[data-seed]');
      if (seedEl && SEEDS.includes(seedEl.dataset.seed)) {
        const nextSeed = seedEl.dataset.seed;
        if (nextSeed !== state.seed) {
          runRadialTransition(seedEl, () => {
            state.seed = nextSeed;
            persist(true);
          });
        }
        if ($('#palette-modal').classList.contains('open')) openPaletteModal();
        return;
      }

      const modeBtn = e.target.closest('[data-mode]');
      if (modeBtn) {
        moodTapIndex = -1;
        state.mode = modeBtn.dataset.mode;
        persist(true);
        patchCommandDeck(getActiveContext(), true);
        return;
      }

      if (e.target.closest('#mood-kaomoji-pill')) {
        const pill = $('#mood-kaomoji-pill');
        if (!pill) return;
        const m = computeDeckModel(getActiveContext());
        const extras = [';)', '(•‿•)', '(ᵔ◡ᵔ)', '- _ -', '^ _ ^', '(｡•́︿•̀｡)', '( ; ﹏ ; )', '(っ °Д °;)っ'].filter(f => f !== m.mood.face);
        const faces = [m.mood.face, ...extras];
        moodTapIndex = moodTapIndex < 0 ? 1 : (moodTapIndex + 1) % faces.length;
        pill.textContent = faces[moodTapIndex];
        pill.classList.remove('is-wink');
        requestAnimationFrame(() => { if (pill.isConnected) pill.classList.add('is-wink'); });
        setTimeout(() => pill.classList.remove('is-wink'), 200);
        return;
      }

      const clutchBtn = e.target.closest('[data-apply-clutch]');
      if (clutchBtn) {
        const cid = clutchBtn.dataset.applyClutch;
        const grade = clutchBtn.dataset.clutchGrade;
        const ctx = getActiveContext();
        const course = ctx.resolved.courses.find(c => c.slotId === cid);
        if (course) {
          pushUndoSnapshot();
          const ent = ensureEntryObj(ctx, course);
          ent.targetGrade = grade;
          expandedCards.add(cid);
          persist(true);
          renderWorkspace(false);
          showToast(`Set ${course.code} target to ${grade}.`, true);
        }
        return;
      }

      const semBtn = e.target.closest('[data-sem]');
      if (semBtn && semBtn.closest('#sem-strip')) {
        moodTapIndex = -1;
        state.sem = Number(semBtn.dataset.sem);
        expandedCards.clear();
        autoExpandedOnce = false;
        persist(true);
        renderWorkspace(false);
        return;
      }
      if (e.target.closest('#btn-swap-cycle')) {
        state.cycleOrder = state.cycleOrder === 'chem_first' ? 'phys_first' : 'chem_first';
        persist(true);
        renderWorkspace(false);
        return;
      }
      if (e.target.closest('#btn-add-sem')) {
        const key = `${state.scheme}__${state.branch}`;
        const cur = G.getAvailableSemesters(state.scheme, state.branch, state.entryType, state);
        const maxCur = Math.max(0, ...cur); const allCandidates = [1, 2, 3, 4, 5, 6, 7, 8].filter(s => (state.entryType === 'regular' || s >= 3) && !cur.includes(s)); const nextSem = allCandidates.find(s => s > maxCur) ?? allCandidates[0];
        if (nextSem) {
          if (!state.extraSemesters[key]) state.extraSemesters[key] = [];
          state.extraSemesters[key].push(nextSem);
          state.sem = nextSem;
          persist(true);
          renderWorkspace(false);
        }
        return;
      }

      /* Initial Onboarding Stage */
      if (e.target.closest('#ob-drop-pdf')) {
        openImportModal();
        $('#pdf-file-input')?.click();
        return;
      }
      const obSc = e.target.closest('[data-ob-scheme]');
      if (obSc) { onboardDraft.scheme = obSc.dataset.obScheme; renderWorkspace(false); updateNavPill(getActiveContext(), true); return; }
      const obEn = e.target.closest('[data-ob-entry]');
      if (obEn) { onboardDraft.entryType = obEn.dataset.obEntry; renderWorkspace(false); updateNavPill(getActiveContext(), true); return; }
      const obBr = e.target.closest('[data-ob-branch]');
      if (obBr) {
        onboardDraft.branch = obBr.dataset.obBranch;
        onboardDraft.cycleOrder = G.getDefaultCycleOrder(onboardDraft.scheme, onboardDraft.branch);
        renderWorkspace(false);
        updateNavPill(getActiveContext(), true);
        return;
      }
      const obSem = e.target.closest('[data-ob-sem]');
      if (obSem) {
        onboardDraft.sem = Number(obSem.dataset.obSem);
        renderWorkspace(false);
        updateNavPill(getActiveContext(), true);
        return;
      }
      const obCyc = e.target.closest('[data-ob-cyc]');
      if (obCyc) {
        onboardDraft.cycleOrder = obCyc.dataset.obCyc;
        renderWorkspace(false);
        updateNavPill(getActiveContext(), true);
        return;
      }
      if (e.target.closest('#ob-start-btn')) {
        const entryChanged = onboardDraft.entryType !== state.entryType;
        state.scheme = onboardDraft.scheme;
        state.entryType = onboardDraft.entryType;
        state.branch = onboardDraft.branch;
        state.sem = Number(onboardDraft.sem);
        state.cycleOrder = onboardDraft.cycleOrder || G.getDefaultCycleOrder(state.scheme, state.branch);
        const isFirstSemNow = state.entryType === 'lateral' ? state.sem <= 3 : state.sem <= 1;
        if (entryChanged || isFirstSemNow) {
          state.priorCredits = 0;
          state.priorCgpa = 0;
        }
        state.onboarded = true;
        expandedCards.clear();
        autoExpandedOnce = false;
        heroOutOfView = false;
        persist(true);
        window.scrollTo({ top: 0, behavior: 'instant' });
        renderWorkspace(true);
        return;
      }
      if (e.target.closest('#ob-try-sample')) {
        state.scheme = onboardDraft.scheme;
        state.entryType = onboardDraft.entryType;
        state.branch = onboardDraft.branch;
        state.sem = Number(onboardDraft.sem);
        state.cycleOrder = onboardDraft.cycleOrder || G.getDefaultCycleOrder(state.scheme, state.branch);
        state.onboarded = true;
        const ctx = getActiveContext();
        ctx.semEntries = G.makeSampleEntriesForCourses(ctx.resolved.courses, ctx.resolved.auditCourse, state.scheme);
        state.semesters[ctx.ck].entries = ctx.semEntries;
        expandedCards.clear();
        autoExpandedOnce = false;
        heroOutOfView = false;
        persist(true);
        window.scrollTo({ top: 0, behavior: 'instant' });
        renderWorkspace(true);
        showToast('Loaded sample marks — edit any score or import your PDF.', null);
        return;
      }

      /* Goal SGPA preset pills */
      const goalPre = e.target.closest('[data-goal-preset]');
      if (goalPre) {
        goalSgpa = Number(goalPre.dataset.goalPreset) || 9.0;
        patchCommandDeck(getActiveContext());
        return;
      }

      /* Apply optimal Goal SGPA target mix across all courses */
      if (e.target.closest('#btn-apply-goal-plan')) {
        const ctx = getActiveContext();
        const solved = G.solveTargetSgpa ? G.solveTargetSgpa(ctx.evaluations, goalSgpa) : null;
        if (solved && Object.keys(solved.plan).length) {
          pushUndoSnapshot();
          ctx.resolved.courses.forEach(c => {
            const p = solved.plan[c.slotId];
            if (!p) return;
            const ent = ensureEntryObj(ctx, c);
            ent.targetGrade = p.grade;
          });
          state.onboarded = true;
    persist();
          renderWorkspace(false);
          showToast(`Set targets for ${solved.projectedSgpa.toFixed(2)} SGPA — adjust any subject anytime.`, true);
        }
        return;
      }

      /* Credit Mosaic segment click -> expand & scroll to that subject card */
      const jumpSeg = e.target.closest('[data-jump-card]');
      if (jumpSeg) {
        const cid = jumpSeg.dataset.jumpCard;
        expandedCards.add(cid);
        const card = document.querySelector(`[data-card="${CSS.escape(cid)}"]`);
        if (card) {
          card.classList.add('is-expanded');
          const trig = card.querySelector('.card-trigger');
          if (trig) trig.setAttribute('aria-expanded', 'true');
          card.classList.remove('is-spotlight');
          requestAnimationFrame(() => { if (card.isConnected) card.classList.add('is-spotlight'); });
          setTimeout(() => card.classList.remove('is-spotlight'), 1150);
          card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        return;
      }

      if (e.target.closest('#btn-toggle-all-cards')) {
        const ctx = getActiveContext();
        const allIds = [...ctx.evaluations, ...(ctx.auditEval ? [ctx.auditEval] : [])].map(ev => ev.course.slotId);
        if (expandedCards.size >= ctx.evaluations.length) expandedCards.clear();
        else allIds.forEach(id => expandedCards.add(id));
        renderWorkspace(false);
        return;
      }

      if (e.target.closest('#rail-btn-import')) { openImportModal(); return; }
      if (e.target.closest('#rail-btn-sheet')) { openCheatSheetModal(); return; }
      if (e.target.closest('#btn-open-prior')) { openPriorModal(); return; }
      if (e.target.closest('#btn-add-custom')) { openCustomModal(); return; }
      if (e.target.closest('#rail-btn-sample')) {
        moodTapIndex = -1;
        const ctx = getActiveContext();
        pushUndoSnapshot();
        ctx.semEntries = G.makeSampleEntriesForCourses(ctx.resolved.courses, ctx.resolved.auditCourse, state.scheme);
        state.semesters[ctx.ck].entries = ctx.semEntries;
        state.onboarded = true;
        persist();
        renderWorkspace(false);
        showToast('Loaded sample marks — edit any score or import your PDF.', true);
        return;
      }
      if (e.target.closest('[data-action="sync-common-el"]')) {
        const ctx = getActiveContext();
        const cel = ctx.commonEl || { el1: null, el2: null, elTotal: null };
        ctx.resolved.courses.forEach(c => {
          const spec = G.getShapeSpec(c, state.scheme);
          if (spec.elMax !== 40) return;
          const ent = ensureEntryObj(ctx, c);
          if (ent.useDirectCie || (ent.directCieT !== null && ent.directCieT !== undefined)) return;
          ent.customEl = false;
          if (cel.elTotal !== null && cel.elTotal !== undefined && !c.elPart2Label) {
            ent.elTotal = cel.elTotal;
          } else {
            ent.elTotal = null;
            ent.el1 = cel.el1;
            if (!c.elPart2Label) ent.el2 = cel.el2;
          }
        });
        persist(true);
        renderWorkspace(false);
        showToast('Shared Main EL synced to all theory subjects.', null);
        return;
      }

      if (e.target.closest('#rail-btn-clear')) {
        moodTapIndex = -1;
        const ctx = getActiveContext();
        pushUndoSnapshot();
        state.semesters[ctx.ck] = { entries: {} };
        state.onboarded = true;
        persist();
        renderWorkspace(false);
        showToast(`Cleared Sem ${ROMAN_SEM[state.sem] || state.sem}.`, true);
        return;
      }

      /* Accordion expand/collapse */
      const expBtn = e.target.closest('[data-expand]');
      if (expBtn) {
        const cid = expBtn.dataset.expand;
        if (expandedCards.has(cid)) expandedCards.delete(cid);
        else expandedCards.add(cid);
        const card = expBtn.closest('.card');
        if (card) {
          const isExp = expandedCards.has(cid);
          card.classList.toggle('is-expanded', isExp);
          if (isExp) {
            card.classList.add('is-just-expanded');
            setTimeout(() => card.classList.remove('is-just-expanded'), 360);
          } else {
            card.classList.remove('is-just-expanded');
          }
          expBtn.setAttribute('aria-expanded', isExp ? 'true' : 'false');
          if (!isExp && document.activeElement && card.contains(document.activeElement)) {
            document.activeElement.blur();
            detachVernier();
          }
        }
        return;
      }

      /* Target grade chip click */
      const tChip = e.target.closest('[data-target]');
      if (tChip) {
        const cid = tChip.dataset.cid;
        const wanted = tChip.dataset.target;
        const ctx = getActiveContext();
        const allCourses = [...ctx.resolved.courses, ...(ctx.resolved.auditCourse ? [ctx.resolved.auditCourse] : [])];
        const course = allCourses.find(c => c.slotId === cid);
        if (!course) return;
        const ent = ensureEntryObj(ctx, course);
        const locking = ent.targetGrade !== wanted;
        ent.targetGrade = locking ? wanted : null;
        persist(true);
        updateLiveMetrics(cid);
        if (locking) {
          const cardEl = document.querySelector(`.card[data-card="${CSS.escape(cid)}"]`);
          const lockedBtn = cardEl && cardEl.querySelector(`.runway-node[data-target="${CSS.escape(wanted)}"]`);
          const fillEl = cardEl && cardEl.querySelector('.runway-rail');
          if (lockedBtn) {
            lockedBtn.classList.remove('is-detent');
            void lockedBtn.offsetWidth;
            lockedBtn.classList.add('is-detent');
            setTimeout(() => lockedBtn.classList.remove('is-detent'), 320);
            if (BG && BG.pulseAt) BG.pulseAt(lockedBtn);
          }
          if (fillEl) {
            fillEl.classList.remove('is-shimmer');
            void fillEl.offsetWidth;
            fillEl.classList.add('is-shimmer');
            setTimeout(() => fillEl.classList.remove('is-shimmer'), 520);
          }
        }
        return;
      }

      /* Card mode toggles (surgical DOM patch — zero card/runway flash!) */
      const tBtn = e.target.closest('[data-toggle-btn]');
      if (tBtn) {
        const cid = tBtn.dataset.cid;
        const prop = tBtn.dataset.toggleBtn;
        const ctx = getActiveContext();
        const allCourses = [...ctx.resolved.courses, ...(ctx.resolved.auditCourse ? [ctx.resolved.auditCourse] : [])];
        const course = allCourses.find(c => c.slotId === cid);
        if (!course) return;
        const ent = ensureEntryObj(ctx, course);
        ent[prop] = !ent[prop];
        persist(true);
        if (prop === 'useDirectCie') {
          rerenderCardOnly(cid, { part: 'mode' });
        } else {
          tBtn.classList.toggle('active', Boolean(ent[prop]));
          const newlyAddedKey = ent[prop] ? (prop === 'useImp' ? 'imp' : (prop === 'useReQuiz' ? 'reQuiz' : null)) : null;
          rerenderCardOnly(cid, { part: 'grid', newlyAddedKey });
        }
        return;
      }

      const paperBtn = e.target.closest('[data-toggle-paper]');
      if (paperBtn) {
        const cid = paperBtn.dataset.togglePaper;
        if (expandedPaperCards.has(cid)) expandedPaperCards.delete(cid);
        else expandedPaperCards.add(cid);
        rerenderCardOnly(cid, { part: 'paper' });
        return;
      }

      const delCustBtn = e.target.closest('[data-del-custom]');
      if (delCustBtn) {
        const cid = delCustBtn.dataset.delCustom;
        const ctx = getActiveContext();
        pushUndoSnapshot();
        state.customCoursesByCtx[ctx.ck] = (state.customCoursesByCtx[ctx.ck] || []).filter(c => c.slotId !== cid && c.id !== cid);
        delete ctx.semEntries[cid];
        expandedCards.delete(cid);
        if (palCalc.slotId === cid) palCalc.slotId = null;
        state.onboarded = true;
    persist();
        renderWorkspace(true);
        showToast('Removed custom course.', true);
        return;
      }

      /* Guided Branch Modal */
      const bdCat = e.target.closest('[data-bd-cat]');
      if (bdCat) {
        branchDraft.catKey = bdCat.dataset.bdCat;
        const cat = BRANCH_CATEGORIES.find(c => c.key === branchDraft.catKey);
        if (cat && !cat.branches.some(b => b.key === branchDraft.subKey)) branchDraft.subKey = cat.branches[0].key;
        branchDraft.anim = 'anim-fwd';
        branchDraft.step = 2;
        renderBranchModal();
        return;
      }
      const bdSub = e.target.closest('[data-bd-sub]');
      if (bdSub) {
        branchDraft.subKey = bdSub.dataset.bdSub;
        const cat = BRANCH_CATEGORIES.find(c => c.key === branchDraft.catKey) || BRANCH_CATEGORIES[0];
        const sub = cat.branches.find(b => b.key === branchDraft.subKey) || cat.branches[0];
        if (!sub.codes[branchDraft.scheme]) branchDraft.scheme = sub.codes['2025'] ? '2025' : '2022';
        branchDraft.anim = 'anim-fwd';
        branchDraft.step = 3;
        renderBranchModal();
        return;
      }
      const bdStep = e.target.closest('[data-bd-step], [data-bd-back]');
      if (bdStep) {
        const nextStep = Number(bdStep.dataset.bdStep || bdStep.dataset.bdBack);
        branchDraft.anim = nextStep > branchDraft.step ? 'anim-fwd' : (nextStep < branchDraft.step ? 'anim-back' : '');
        branchDraft.step = nextStep;
        renderBranchModal();
        return;
      }
      const bdScheme = e.target.closest('[data-bd-scheme]');
      if (bdScheme) { branchDraft.scheme = bdScheme.dataset.bdScheme; branchDraft.anim = ''; renderBranchModal(); return; }
      const bdEntry = e.target.closest('[data-bd-entry]');
      if (bdEntry) { branchDraft.entryType = bdEntry.dataset.bdEntry; branchDraft.anim = ''; renderBranchModal(); return; }
      const bdSem = e.target.closest('[data-bd-sem]');
      if (bdSem) { branchDraft.sem = Number(bdSem.dataset.bdSem); branchDraft.anim = ''; renderBranchModal(); return; }
      const bdCyc = e.target.closest('[data-bd-cyc]');
      if (bdCyc) { branchDraft.cycleOrder = bdCyc.dataset.bdCyc; branchDraft.anim = ''; renderBranchModal(); return; }
      if (e.target.closest('#btn-apply-program')) {
        const cat = BRANCH_CATEGORIES.find(c => c.key === branchDraft.catKey) || BRANCH_CATEGORIES[0];
        const sub = cat.branches.find(b => b.key === branchDraft.subKey) || cat.branches[0];
        const targetCode = sub.codes[branchDraft.scheme] || Object.values(sub.codes)[0];
        const entryChanged = branchDraft.entryType !== state.entryType;
        state.scheme = branchDraft.scheme;
        state.entryType = branchDraft.entryType;
        state.branch = targetCode;
        state.cycleOrder = branchDraft.scheme === '2025' ? branchDraft.cycleOrder : state.cycleOrder;
        const avail = G.getAvailableSemesters(state.scheme, state.branch, state.entryType, state);
        state.sem = avail.includes(Number(branchDraft.sem)) ? Number(branchDraft.sem) : (avail[0] || 3);
        const isFirstSemNow = state.entryType === 'lateral' ? state.sem <= 3 : state.sem <= 1;
        if (entryChanged || isFirstSemNow) {
          state.priorCredits = 0;
          state.priorCgpa = 0;
        }
        state.onboarded = true;
        expandedCards.clear();
        autoExpandedOnce = false;
        heroOutOfView = false;
        persist(true);
        closeAllModals();
        window.scrollTo({ top: 0, behavior: 'instant' });
        renderWorkspace(true);
        return;
      }

      /* Import Modal */
      if (e.target.closest('#imp-dropzone')) { $('#pdf-file-input')?.click(); return; }
      const rmPdf = e.target.closest('[data-rm-pdf]');
      if (rmPdf) {
        importSession.files = importSession.files.filter(f => f.id !== rmPdf.dataset.rmPdf);
        renderImportModal();
        return;
      }
      const impEntry = e.target.closest('[data-imp-entry]');
      if (impEntry) {
        importSession.entryType = impEntry.dataset.impEntry;
        importSession.excludedSlots.clear();
        renderImportModal();
        return;
      }
      if (e.target.closest('#btn-imp-reset')) {
        importSession.files = []; importSession.overrides = {}; importSession.excludedSlots.clear(); importSession.entryType = null; importSession.error = null;
        renderImportModal();
        return;
      }
      if (e.target.closest('#btn-switch-detected')) {
        const plan = IMP.buildImportPlan(importSession, state);
        if (plan && plan.mismatchSuggestion) {
          const ms = plan.mismatchSuggestion;
          state.scheme = ms.scheme; state.branch = ms.branch; state.sem = ms.sem;
          if (ms.cycleOrder) state.cycleOrder = ms.cycleOrder;
          if (ms.sem <= 2 && state.entryType === 'lateral') state.entryType = 'regular';
          importSession.excludedSlots.clear();
          persist(true);
          renderWorkspace(true);
          renderImportModal();
          showToast(`Switched to ${ms.scheme} · ${ms.branchShort} · Sem ${ROMAN_SEM[ms.sem] || ms.sem}`, null);
        }
        return;
      }
      if (e.target.closest('#btn-imp-apply')) { applyImportPlan(); return; }

      if (e.target.closest('#btn-print-sheet')) { root.print(); return; }

      /* Prior CGPA Modal */
      if (e.target.closest('#btn-set-yr1-40')) {
        const inp = $('#prior-cr-in'); if (inp) inp.value = 40;
        return;
      }
      if (e.target.closest('#btn-switch-lateral-here')) {
        state.entryType = 'lateral';
        state.priorCredits = 0;
        state.priorCgpa = 0;
        persist(true);
        closeAllModals();
        renderWorkspace(true);
        showToast('Switched to Lateral Entry (120 cr degree).', null);
        return;
      }
      if (e.target.closest('#btn-save-prior')) {
        const ctxNow = getActiveContext();
        const maxCr = ctxNow.cgpaSummary.maxPriorCredits;
        const nextCr = G.clampOrNull($('#prior-cr-in')?.value, 0, maxCr) ?? 0;
        const nextCgpa = G.clampOrNull($('#prior-cgpa-in')?.value, 0, 10) ?? 0;
        if ((nextCr > 0 && nextCgpa <= 0) || (nextCgpa > 0 && nextCr <= 0)) {
          showToast('Fill both prior credits and prior CGPA (or clear both).', null);
          return;
        }
        state.priorCredits = nextCr;
        state.priorCgpa = nextCgpa;
        persist(true);
        closeAllModals();
        renderWorkspace(false);
        return;
      }

      /* Custom Course */
      if (e.target.closest('#btn-save-custom')) {
        const code = ($('#cust-code')?.value || '').trim().toUpperCase().replace(/\s+/g, '').slice(0, 16) || `CUST${Date.now().toString().slice(-3)}`;
        const title = ($('#cust-title')?.value || '').trim() || 'Custom Course';
        const shape = $('#cust-shape')?.value || 'T100';
        const credits = shape === 'AUDIT50' ? 0 : (G.clampOrNull($('#cust-credits')?.value, 1, 12) ?? 3);
        const spec = G.EVAL_SHAPES[shape] || G.EVAL_SHAPES.T100;
        const ctx = getActiveContext();
        const obj = {
          id: `cust_${code}_${Date.now().toString(36)}`,
          code, title, credits, shape,
          cieT: spec.cieMaxT, cieL: spec.cieMaxL, seeT: spec.seeMaxT, seeL: spec.seeMaxL,
          category: spec.isAudit ? 'Audit' : (spec.hasTheory && spec.hasLab ? 'Theory+Lab' : (spec.hasLab ? 'Lab' : 'Theory')),
          isAudit: !!spec.isAudit, isCustom: true,
        };
        if (!state.customCoursesByCtx[ctx.ck]) state.customCoursesByCtx[ctx.ck] = [];
        state.customCoursesByCtx[ctx.ck].push(obj);
        expandedCards.add(obj.id);
        persist(true);
        closeAllModals();
        renderWorkspace(true);
        return;
      }

      /* Backup / Export */
      if (e.target.closest('#btn-copy-summary')) {
        const text = $('#export-pre')?.textContent || '';
        copyTextSafe(text, 'Copied summary.');
        return;
      }
      if (e.target.closest('#btn-dl-json')) {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `rvce-grade-ledger-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1500);
        showToast('Saved JSON backup.', null);
        return;
      }
      if (e.target.closest('#btn-ul-json')) { $('#json-restore-input')?.click(); return; }
      if (e.target.closest('#btn-top-reset')) {
        const resetBtn = $('#btn-top-reset');
        const lbl = $('#lbl-btn-reset');
        if (resetBtn && resetBtn.dataset.confirm !== '1') {
          resetBtn.dataset.confirm = '1';
          resetBtn.classList.add('is-confirming');
          if (lbl) lbl.textContent = 'Are you sure?';
          showToast('Tap Reset again to wipe all saved data.', null);
          clearTimeout(resetConfirmTimer);
          resetConfirmTimer = setTimeout(() => {
            if (resetBtn.isConnected) {
              delete resetBtn.dataset.confirm;
              resetBtn.classList.remove('is-confirming');
              if (lbl) lbl.textContent = 'Reset';
            }
          }, 5000);
          return;
        }
        clearTimeout(resetConfirmTimer);
        if (resetBtn) {
          delete resetBtn.dataset.confirm;
          resetBtn.classList.remove('is-confirming');
          if (lbl) lbl.textContent = 'Reset';
        }
        moodTapIndex = -1;
        expandedCards.clear();
        autoExpandedOnce = false;
        heroOutOfView = false;
        importSession.files = [];
        importSession.overrides = {};
        importSession.excludedSlots.clear();
        importSession.entryType = null;
        importSession.error = null;
        palCalc.slotId = null;
        palCalc.expr = '';
        pushUndoSnapshot();
        state = G.defaultState();
        state.onboarded = false;
        onboardDraft.scheme = state.scheme || '2025';
        onboardDraft.entryType = state.entryType || 'regular';
        onboardDraft.branch = state.branch || 'CS';
        onboardDraft.sem = Number(state.sem) || 3;
        onboardDraft.cycleOrder = state.cycleOrder || 'chem_first';
        try { localStorage.removeItem(G.STORAGE_KEY); } catch {}
        persist(true);
        closeAllModals();
        applyAppearanceDOM();
        window.scrollTo({ top: 0, behavior: 'instant' });
        renderWorkspace(false);
        showToast('Cleared all saved marks.', true);
        return;
      }

      /* Palette shortcuts */
            /* Smart Ctrl+K Calculator interactions */
      const palSubj = e.target.closest('[data-pal-subj]');
      if (palSubj) {
        palCalc.slotId = palSubj.dataset.palSubj;
        openPaletteModal(false);
        return;
      }
      const palJump = e.target.closest('[data-pal-jump]');
      if (palJump) {
        const cid = palJump.dataset.palJump;
        closeAllModals();
        expandedCards.add(cid);
        renderWorkspace(false);
        requestAnimationFrame(() => {
          const el = document.querySelector(`.card[data-card="${CSS.escape(cid)}"]`);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
        return;
      }
      const palIns = e.target.closest('[data-pal-insert]');
      if (palIns) {
        const v = palIns.dataset.palInsert;
        const cur = palCalc.expr.trim();
        palCalc.expr = cur ? (/[+\-*/(]$/.test(cur) ? `${cur} ${v}` : `${cur} + ${v}`) : String(v);
        const inp = $('#pal-calc-input');
        if (inp) { inp.value = palCalc.expr; inp.focus(); }
        renderPalCalcPreview();
        return;
      }
      const palOp = e.target.closest('[data-pal-op]');
      if (palOp) {
        const op = palOp.dataset.palOp;
        const cur = palCalc.expr.trimEnd();
        palCalc.expr = cur ? `${cur} ${op} ` : (op === '(' ? '(' : '');
        const inp = $('#pal-calc-input');
        if (inp) { inp.value = palCalc.expr; inp.focus(); }
        renderPalCalcPreview();
        return;
      }
      const palNudge = e.target.closest('[data-pal-nudge]');
      if (palNudge) {
        const raw = palNudge.dataset.palNudge;
        const sign = raw[0] === '-' ? '-' : '+';
        const mag = raw.slice(1);
        const cur = palCalc.expr.trim();
        if (cur) {
          palCalc.expr = `${cur} ${sign} ${mag}`;
        } else {
          const ctx = getActiveContext();
          const allEvals = [...ctx.evaluations, ...(ctx.auditEval ? [ctx.auditEval] : [])];
          const activeEv = allEvals.find(x => x.course.slotId === palCalc.slotId) || allEvals[0];
          palCalc.expr = activeEv && activeEv.cieTotal !== null ? `${activeEv.cieTotal} ${sign} ${mag}` : mag;
        }
        const inp = $('#pal-calc-input');
        if (inp) { inp.value = palCalc.expr; inp.focus(); }
        renderPalCalcPreview();
        return;
      }
      if (e.target.closest('#pal-calc-clear')) {
        palCalc.expr = '';
        const inp = $('#pal-calc-input');
        if (inp) { inp.value = ''; inp.focus(); }
        renderPalCalcPreview();
        return;
      }
      if (e.target.closest('#pal-calc-back')) {
        palCalc.expr = palCalc.expr.trimEnd().slice(0, -1);
        const inp = $('#pal-calc-input');
        if (inp) { inp.value = palCalc.expr; inp.focus(); }
        renderPalCalcPreview();
        return;
      }
      if (e.target.closest('#pal-copy-res')) {
        const txt = $('#pal-copy-res')?.textContent?.trim();
        const hintEl = $('#pal-copy-hint');
        if (hintEl) {
          hintEl.textContent = 'Copied';
          setTimeout(() => { if (hintEl.isConnected) hintEl.textContent = 'Copy'; }, 1200);
        }
        if (txt) copyTextSafe(txt, `Copied ${txt}.`);
        return;
      }
      const palApply = e.target.closest('[data-pal-apply]');
      if (palApply) {
        const kind = palApply.dataset.palApply;
        const val = parseFloat(palApply.dataset.palVal);
        const ctx = getActiveContext();
        const allCourses = [...ctx.resolved.courses, ...(ctx.resolved.auditCourse ? [ctx.resolved.auditCourse] : [])];
        const course = allCourses.find(c => c.slotId === palCalc.slotId);
        if (course && Number.isFinite(val)) {
          pushUndoSnapshot();
          const ent = ensureEntryObj(ctx, course);
          const spec = G.getShapeSpec(course);
          if (kind === 'see') {
            ent.splitSee = false;
            ent.usePaper = false;
            if (spec.hasTheory) { ent.seeT = val; ent.seeL = null; }
            else { ent.seeL = val; ent.seeT = null; }
          } else if (kind === 'cie') {
            ent.useDirectCie = true;
            const cieMax = spec.cieMaxT + spec.cieMaxL;
            if (spec.hasTheory && spec.hasLab) {
              const tShare = Math.min(spec.cieMaxT, G.round1(val * (spec.cieMaxT / cieMax)));
              const lShare = Math.min(spec.cieMaxL, G.round1(val - tShare));
              ent.directCieT = tShare; ent.directCieL = lShare;
            } else if (spec.hasTheory) {
              ent.directCieT = val; ent.directCieL = null;
            } else {
              ent.directCieL = val; ent.directCieT = null;
            }
          }
          state.onboarded = true;
          expandedCards.add(course.slotId);
          persist(true);
          closeAllModals();
          renderWorkspace(false);
          showToast(`Set ${course.code} ${kind === 'see' ? 'SEE' : 'Direct CIE'} to ${val}.`, true);
        }
        return;
      }

      if (e.target.closest('#pal-tick-sound')) {
        state.tickSound = !state.tickSound;
        persist(true);
        if (state.tickSound) playVernierTick();
        const btn = $('#pal-tick-sound');
        if (btn) btn.textContent = state.tickSound ? 'Click: On' : 'Click: Off';
        return;
      }
    });

    /* Live input delegation with over-max visual feedback */
    document.addEventListener('input', e => {
      if (e.target && e.target.id === 'goal-sgpa-slider') {
        goalSgpa = Number(e.target.value) || 9.0;
        const fillPct = Math.max(0, Math.min(100, ((goalSgpa - 6.0) / 4.0) * 100));
        e.target.style.setProperty('--fill', `${fillPct.toFixed(1)}%`);
        const pill = $('#goal-val-pill');
        if (pill) pill.textContent = goalSgpa.toFixed(1);
        document.querySelectorAll('.goal-preset').forEach(b => {
          b.classList.toggle('active', Math.abs(Number(b.dataset.goalPreset) - goalSgpa) < 0.05);
        });
        const ctx = getActiveContext();
        moodTapIndex = -1;
        const m = computeDeckModel(ctx);
        const moodBtn = $('#mood-kaomoji-pill');
        if (moodBtn) {
          moodBtn.className = `chip-btn mood-pill ${m.mood.cls}`;
          moodBtn.textContent = m.mood.face;
          moodBtn.title = `${m.mood.hint} · tap to cycle`;
        }
        const row = $('#goal-summary-row');
        if (row) {
          const solved = G.solveTargetSgpa ? G.solveTargetSgpa(ctx.evaluations, goalSgpa) : null;
          row.classList.toggle('is-warn', Boolean(solved && !solved.achievable));
          row.innerHTML = renderGoalSummaryHTML(ctx);
        }
        return;
      }
      const celInp = e.target.closest('.common-el-input[data-common-el]');
      if (celInp) {
        const key = celInp.dataset.commonEl;
        const maxVal = key === 'elTotal' ? 40 : 20;
        const ctx = getActiveContext();
        const val = G.numOrNull(celInp.value);
        const box = celInp.closest('.common-el-field');
        if (box) box.classList.toggle('is-over-max', val !== null && (val > maxVal || val < 0));
        const clampedVal = val === null ? null : Math.max(0, Math.min(maxVal, val));
        ctx.commonEl[key] = clampedVal;
        if ((key === 'el1' || key === 'el2') && clampedVal !== null && ctx.commonEl.elTotal !== null) {
          ctx.commonEl.elTotal = null;
          const tEl = document.querySelector('.common-el-input[data-common-el="elTotal"]');
          if (tEl) tEl.value = '';
        }
        ctx.resolved.courses.forEach(c => {
          const spec = G.getShapeSpec(c, state.scheme);
          if (spec.elMax !== 40) return;
          const ent = ensureEntryObj(ctx, c);
          if (ent.useDirectCie || (ent.directCieT !== null && ent.directCieT !== undefined) || ent.customEl) return;
          if (key === 'elTotal' && c.elPart2Label) return;
          if (key === 'el2' && c.elPart2Label) return;
          ent[key] = clampedVal;
          if ((key === 'el1' || key === 'el2') && clampedVal !== null) ent.elTotal = null;
          const cardInp = document.querySelector(`.mark-input[data-cid="${CSS.escape(c.slotId)}"][data-field="${key}"]`);
          if (cardInp) cardInp.value = clampedVal === null ? '' : String(clampedVal);
          if ((key === 'el1' || key === 'el2') && clampedVal !== null) {
            const ctInp = document.querySelector(`.mark-input[data-cid="${CSS.escape(c.slotId)}"][data-field="elTotal"]`);
            if (ctInp) ctInp.value = '';
          }
          syncCardElLabels(c.slotId, ctx);
          updateLiveMetrics(c.slotId);
        });
        persist(true);
        patchCommonElBar(getActiveContext());
        return;
      }

      const mi = e.target.closest('.mark-input[data-cid][data-field]');
      if (mi) {
        const cid = mi.dataset.cid, fieldKey = mi.dataset.field;
        const maxVal = Number(mi.dataset.max);
        const ctx = getActiveContext();
        const allCourses = [...ctx.resolved.courses, ...(ctx.resolved.auditCourse ? [ctx.resolved.auditCourse] : [])];
        const course = allCourses.find(c => c.slotId === cid);
        if (!course) return;
        const ent = ensureEntryObj(ctx, course);
        const val = G.numOrNull(mi.value);
        const box = mi.closest('.assess-field');
        if (box && Number.isFinite(maxVal)) {
          box.classList.toggle('is-over-max', val !== null && (val > maxVal || val < 0));
        }

        const THEORY_PART_KEYS = new Set(['q1', 'q2', 'reQuiz', 't1', 't2', 'imp', 'el1', 'el2', 'elTotal']);
        const LAB_PART_KEYS = new Set(['labEx', 'labTest', 'labPbl']);

        if (fieldKey.startsWith('labPart:')) {
          ent.labParts[fieldKey.slice(8)] = val;
          if (val !== null && ent.directCieL !== null && !ent.useDirectCie) {
            ent.directCieL = null;
            const dlInp = document.querySelector(`.mark-input[data-cid="${CSS.escape(cid)}"][data-field="directCieL"]`);
            if (dlInp) dlInp.value = '';
          }
        } else {
          ent[fieldKey] = val;
          if (val !== null && !ent.useDirectCie) {
            if (THEORY_PART_KEYS.has(fieldKey) && ent.directCieT !== null) {
              ent.directCieT = null;
              const dtInp = document.querySelector(`.mark-input[data-cid="${CSS.escape(cid)}"][data-field="directCieT"]`);
              if (dtInp) dtInp.value = '';
            }
            if ((fieldKey === 'el1' || fieldKey === 'el2') && ent.elTotal !== null) {
              ent.elTotal = null;
              const etInp = document.querySelector(`.mark-input[data-cid="${CSS.escape(cid)}"][data-field="elTotal"]`);
              if (etInp) etInp.value = '';
            }
            if (LAB_PART_KEYS.has(fieldKey) && ent.directCieL !== null) {
              ent.directCieL = null;
              const dlInp = document.querySelector(`.mark-input[data-cid="${CSS.escape(cid)}"][data-field="directCieL"]`);
              if (dlInp) dlInp.value = '';
            }
          }
        }
        if ((fieldKey === 'el1' || fieldKey === 'el2' || fieldKey === 'elTotal') && G.getShapeSpec(course, state.scheme).elMax === 40) {
          const cel = ctx.commonEl || { el1: null, el2: null, elTotal: null };
          if (fieldKey === 'elTotal') {
            ent.customEl = (ent.elTotal !== cel.elTotal);
          } else if (course.elPart2Label) {
            if (fieldKey === 'el1') ent.customEl = (ent.el1 !== cel.el1);
          } else {
            const matchesCommon = (ent.el1 === cel.el1 && ent.el2 === cel.el2 && ent.elTotal === cel.elTotal);
            ent.customEl = !matchesCommon;
          }
          syncCardElLabels(cid, ctx);
        }
        persist(true);
        updateLiveMetrics(cid);
        if (fieldKey === 'el1' || fieldKey === 'el2' || fieldKey === 'elTotal' || fieldKey === 'directCieT') patchCommonElBar(getActiveContext());
        return;
      }

      const pi = e.target.closest('[data-cid][data-paper]');
      if (pi) {
        const cid = pi.dataset.cid, pStr = pi.dataset.paper;
        const ctx = getActiveContext();
        const course = ctx.resolved.courses.find(c => c.slotId === cid);
        if (!course) return;
        const ent = ensureEntryObj(ctx, course);
        const wasUsePaper = Boolean(ent.usePaper);
        const wasSplitSee = Boolean(ent.splitSee);
        ent.usePaper = true;
        if (course.shape && course.shape.startsWith('TL')) ent.splitSee = true;
        const val = G.numOrNull(pi.value);
        if (pStr.startsWith('th:')) ent.seePaper[pStr.slice(3)] = val;
        else if (pStr.startsWith('lab:')) ent.seePaper.labSeeParts[pStr.slice(4)] = val;
        const row = pi.closest('.paper-row');
        if (row) {
          row.querySelectorAll('input').forEach(inp => {
            if (inp !== pi) inp.value = val === null ? (inp.type === 'range' ? 0 : '') : val;
          });
        }
        const cb = document.querySelector(`[data-toggle="usePaper"][data-cid="${CSS.escape(cid)}"]`);
        if (cb) cb.checked = true;
        persist(true);
        if (!wasUsePaper || (!wasSplitSee && ent.splitSee)) {
          rerenderCardOnly(cid, { part: 'grid' });
        } else {
          updateLiveMetrics(cid);
        }
      }
    });

    /* Clamp over-max / negative values cleanly on blur */
    document.addEventListener('blur', e => {
      const celInp = e.target.closest('.common-el-input[data-common-el]');
      if (celInp) {
        const key = celInp.dataset.commonEl;
        const maxVal = key === 'elTotal' ? 40 : 20;
        const val = G.numOrNull(celInp.value);
        if (val !== null && (val > maxVal || val < 0)) {
          const clamped = Math.max(0, Math.min(maxVal, val));
          celInp.value = clamped;
          const box = celInp.closest('.common-el-field');
          if (box) box.classList.remove('is-over-max');
          celInp.dispatchEvent(new Event('input', { bubbles: true }));
          showToast(`Max is ${maxVal} — adjusted automatically.`, null);
        }
        return;
      }
      const mi = e.target.closest('.mark-input[data-cid][data-field]');
      if (!mi) return;
      const maxVal = Number(mi.dataset.max);
      const val = G.numOrNull(mi.value);
      if (val === null || !Number.isFinite(maxVal)) return;
      if (val > maxVal || val < 0) {
        const clamped = Math.max(0, Math.min(maxVal, val));
        mi.value = clamped;
        const box = mi.closest('.assess-field');
        if (box) box.classList.remove('is-over-max');
        mi.dispatchEvent(new Event('input', { bubbles: true }));
        showToast(`Max is ${maxVal} — adjusted automatically.`, null);
      }
    }, true);

    /* Change delegation */
    document.addEventListener('change', e => {
      const selOpt = e.target.closest('[data-select-opt]');
      if (selOpt) {
        const cid = selOpt.dataset.selectOpt;
        const ctx = getActiveContext();
        const course = ctx.resolved.courses.find(c => c.slotId === cid);
        if (!course) return;
        const ent = ensureEntryObj(ctx, course);
        ent.selectedCode = selOpt.value;
        persist(true);
        renderWorkspace(false);
        return;
      }

      const togCb = e.target.closest('[data-toggle][data-cid]');
      if (togCb) {
        const cid = togCb.dataset.cid, prop = togCb.dataset.toggle;
        const ctx = getActiveContext();
        const allCourses = [...ctx.resolved.courses, ...(ctx.resolved.auditCourse ? [ctx.resolved.auditCourse] : [])];
        const course = allCourses.find(c => c.slotId === cid);
        if (!course) return;
        const ent = ensureEntryObj(ctx, course);
        const spec = G.getShapeSpec(course);
        const prevVal = Boolean(ent[prop]);
        const nextVal = !!togCb.checked;
        ent[prop] = nextVal;

        if (prop === 'usePaper') {
          if (nextVal && spec.hasTheory && spec.hasLab) {
            if (!ent.splitSee) {
              /* Switching from combined SEE to split SEE via SEE Units: preserve any excess above Theory max into Lab SEE */
              if (ent.seeT !== null && ent.seeL === null && ent.seeT > spec.seeMaxT) {
                ent.seeL = Math.min(spec.seeMaxL, G.round1(ent.seeT - spec.seeMaxT));
                ent.seeT = spec.seeMaxT;
              }
              ent.splitSee = true;
            }
          }
        } else if (prop === 'splitSee' && spec.hasTheory && spec.hasLab && prevVal !== nextVal) {
          if (nextVal) {
            /* Combined -> Split: prevent overflow in Theory SEE (/seeMaxT) by spilling excess into Lab SEE */
            if (ent.seeT !== null && ent.seeL === null && ent.seeT > spec.seeMaxT) {
              ent.seeL = Math.min(spec.seeMaxL, G.round1(ent.seeT - spec.seeMaxT));
              ent.seeT = spec.seeMaxT;
            }
          } else {
            /* Split -> Combined: turn off Theory SEE Units if active, combine Theory + Lab SEE cleanly, clear stale seeL */
            let theoryVal = ent.seeT;
            if (ent.usePaper && spec.seeMaxT === 100) {
              const scNow = G.evaluateCourse(course, { ...ent, splitSee: true }, state.scheme).sc;
              theoryVal = scNow.seeT;
              ent.usePaper = false;
              const paperCb = document.querySelector(`[data-toggle="usePaper"][data-cid="${CSS.escape(cid)}"]`);
              if (paperCb) paperCb.checked = false;
            }
            if (theoryVal !== null || ent.seeL !== null) {
              const combined = G.round1((theoryVal || 0) + (ent.seeL || 0));
              ent.seeT = Math.min(spec.seeMaxT + spec.seeMaxL, combined);
            }
            ent.seeL = null;
          }
        }
        persist(true);
        rerenderCardOnly(cid, { part: 'grid' });
        return;
      }

      const impSel = e.target.closest('[data-imp-col]');
      if (impSel) {
        importSession.overrides[impSel.dataset.impCol] = impSel.value;
        renderImportModal();
        return;
      }
      if (e.target.id === 'imp-check-all') {
        const plan = IMP.buildImportPlan(importSession, state);
        if (plan) {
          if (e.target.checked) importSession.excludedSlots.clear();
          else plan.rows.forEach(r => importSession.excludedSlots.add(r.slotId));
          renderImportModal();
        }
        return;
      }
      const impRowCb = e.target.closest('[data-imp-row]');
      if (impRowCb) {
        if (impRowCb.checked) importSession.excludedSlots.delete(impRowCb.dataset.impRow);
        else importSession.excludedSlots.add(impRowCb.dataset.impRow);
        renderImportModal();
      }
    });

    $('#pdf-file-input').addEventListener('change', e => {
      handlePdfFiles(e.target.files);
      e.target.value = '';
    });

    $('#json-restore-input').addEventListener('change', async e => {
      const f = e.target.files?.[0];
      e.target.value = '';
      if (!f) return;
      try {
        const obj = JSON.parse(await f.text());
        const isPlain = v => Boolean(v && typeof v === 'object' && !Array.isArray(v));
        if (isPlain(obj) && isPlain(obj.semesters)) {
          pushUndoSnapshot();
          const def = G.defaultState();
          const merged = { ...def, ...obj };
          if (merged.scheme !== '2025' && merged.scheme !== '2022') merged.scheme = def.scheme;
          const bundle = G.getSchemeBundle(merged.scheme);
          const validBranches = (bundle && bundle.branches) ? Object.keys(bundle.branches) : [];
          if (validBranches.length && !validBranches.includes(merged.branch)) merged.branch = validBranches[0];
          const semNum = Number(merged.sem);
          merged.sem = Number.isInteger(semNum) && semNum >= 1 && semNum <= 8 ? semNum : def.sem;
          merged.entryType = merged.entryType === 'lateral' ? 'lateral' : 'regular';
          merged.semesters = isPlain(merged.semesters) ? merged.semesters : {};
          merged.customCoursesByCtx = isPlain(merged.customCoursesByCtx) ? merged.customCoursesByCtx : {};
          merged.priorCredits = G.clampOrNull(merged.priorCredits, 0, merged.entryType === 'lateral' ? 100 : 140) ?? 0;
          merged.priorCgpa = G.clampOrNull(merged.priorCgpa, 0, 10) ?? 0;
          if ((merged.priorCredits > 0 && merged.priorCgpa <= 0) || (merged.priorCgpa > 0 && merged.priorCredits <= 0)) {
            merged.priorCredits = 0; merged.priorCgpa = 0;
          }
          merged.onboarded = true;
          if (!SEEDS.includes(merged.seed)) merged.seed = 'blue';
          merged.bgMode = 'origami';
          state = merged;
          persist(true);
          closeAllModals();
          applyAppearanceDOM();
          renderWorkspace(true);
          showToast('Restored from JSON backup.', true);
        } else showToast('That does not look like a valid backup file.', null);
      } catch {
        showToast('Could not read that JSON file.', null);
      }
    });

    /* Drag & drop anywhere */
    let dragCounter = 0;
    document.addEventListener('dragenter', e => {
      if (e.dataTransfer?.types?.includes('Files')) {
        dragCounter++;
        $('#page-drop-overlay')?.classList.add('show');
      }
    });
    document.addEventListener('dragleave', () => {
      dragCounter = Math.max(0, dragCounter - 1);
      if (dragCounter === 0) $('#page-drop-overlay')?.classList.remove('show');
    });
    document.addEventListener('dragover', e => { if (e.dataTransfer?.types?.includes('Files')) e.preventDefault(); });
    const resetDragOverlay = () => {
      dragCounter = 0;
      $('#page-drop-overlay')?.classList.remove('show');
    };
    window.addEventListener('blur', resetDragOverlay);
    document.addEventListener('dragend', resetDragOverlay);
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && dragCounter > 0) resetDragOverlay(); });
    document.addEventListener('drop', e => {
      resetDragOverlay();
      if (e.dataTransfer?.files?.length) {
        e.preventDefault();
        openImportModal();
        handlePdfFiles(e.dataTransfer.files);
      }
    });

    // Multi-tab localStorage sync so open tabs don't silently overwrite each other
    window.addEventListener('storage', e => {
      if (e.key !== G.STORAGE_KEY || !e.newValue) return;
      try {
        const fresh = JSON.parse(e.newValue);
        if (fresh && typeof fresh === 'object' && !Array.isArray(fresh) && fresh.semesters) {
          state = { ...G.defaultState(), ...fresh };
          applyAppearanceDOM();
          renderWorkspace(false);
        }
      } catch {}
    });

    document.addEventListener('input', e => {
      if (e.target && e.target.id === 'pal-calc-input') {
        palCalc.expr = e.target.value;
        renderPalCalcPreview();
      }
    });

    document.addEventListener('keydown', e => {
      if (activeM3Select) {
        const menu = $('#m3-select-menu');
        const items = menu ? Array.from(menu.querySelectorAll('.m3-menu-item')) : [];
        if (e.key === 'Escape') {
          e.preventDefault();
          closeM3Menu(false, true);
          return;
        }
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          const delta = e.key === 'ArrowDown' ? 1 : -1;
          setM3MenuFocusIdx((activeM3Select.focusIdx ?? 0) + delta);
          return;
        }
        if (e.key === 'Home') { e.preventDefault(); setM3MenuFocusIdx(0); return; }
        if (e.key === 'End' && items.length) { e.preventDefault(); setM3MenuFocusIdx(items.length - 1); return; }
        if ((e.key === 'Enter' || e.key === ' ') && items[activeM3Select.focusIdx]) {
          e.preventDefault();
          items[activeM3Select.focusIdx].click();
          return;
        }
        if (e.key === 'Tab') closeM3Menu(true, false);
      }

      if (e.key === 'Escape') {
        if (dialInput && document.activeElement === dialInput) dialInput.blur();
        detachVernier();
        closeAllModals();
        closeStudio();
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if ($('#palette-modal')?.classList.contains('open')) closeAllModals();
        else openPaletteModal();
      }
    });

    window.addEventListener('scroll', e => {
      if (!activeM3Select) return;
      const menu = $('#m3-select-menu');
      if (e.target && (e.target === menu || (menu && menu.contains(e.target)))) return;
      const { btn, anchorScrollY, openedAt } = activeM3Select;
      if (!btn || !btn.isConnected || !menu || menu.hidden) { closeM3Menu(true, false); return; }
      const r = btn.getBoundingClientRect();
      const outOfView = r.bottom < 48 || r.top > window.innerHeight - 16;
      const drifted = Math.abs(window.scrollY - anchorScrollY) > 64 && (performance.now() - openedAt) > 120;
      if (outOfView || drifted) {
        closeM3Menu(true, false);
      } else {
        positionM3Menu(btn, menu);
      }
    }, { passive: true, capture: true });

    let segResizeTimer = null;
    window.addEventListener('resize', () => {
      if (activeM3Select) closeM3Menu(true, false);
      clearTimeout(segResizeTimer);
      segResizeTimer = setTimeout(syncSegIndicators, 90);
    }, { passive: true });

    /* Vertical Frosted Vernier Scroller Pill — Apple-style continuous spring ruler */
    const VERNIER_PITCH = 7;
    const vernierDock = document.createElement('div');
    vernierDock.className = 'vernier-dock';
    vernierDock.id = 'vernier-scroller';
    vernierDock.innerHTML = `
      <span class="vernier-readout" id="vernier-readout">—</span>
      <div class="vernier-pill" id="vernier-pill" role="slider" aria-label="Scroll on ruler or drag up and down to adjust mark" title="Scroll on dial (or Shift+scroll in field), or drag up/down">
        <div class="vernier-mask">
          <div class="vernier-track" id="vernier-track"></div>
        </div>
        <div class="vernier-needle" aria-hidden="true"></div>
      </div>
    `;
    const vernierPill = vernierDock.querySelector('#vernier-pill');
    const vernierTrack = vernierDock.querySelector('#vernier-track');
    const vernierReadout = vernierDock.querySelector('#vernier-readout');

    let dialInput = null;
    let dialDragging = false;
    let dialTrackKey = '';
    let dialLimits = { min: 0, max: 100, tickUnit: 1, minUnits: 0, maxUnits: 100, majorEvery: 5, midEvery: 0, precision: 0 };
    let displayUnits = 0;
    let targetUnits = 0;
    let velUnits = 0;
    let dialRafId = null;
    let dialLastTs = 0;
    let wheelSnapTimer = null;
    let internalInputSync = false;

    const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

    function getDialLimits(inp) {
      const min = Number.isFinite(Number(inp.min)) && inp.min !== '' ? Number(inp.min) : 0;
      const max = Number.isFinite(Number(inp.dataset.max || inp.max)) && (inp.dataset.max || inp.max) !== '' ? Number(inp.dataset.max || inp.max) : 100;
      const rawStep = Number(inp.step);
      const step = Number.isFinite(rawStep) && rawStep > 0 ? rawStep : 1;
      const tickUnit = (max <= 20 && step === 0.5) ? 0.5 : (step === 0.01 ? 0.1 : 1);
      const majorEvery = tickUnit === 0.5 ? 2 : (tickUnit === 0.1 ? 10 : 5);
      const midEvery = tickUnit === 0.1 ? 5 : 0;
      const minUnits = Math.round(min / tickUnit);
      const maxUnits = Math.round(max / tickUnit);
      const precision = tickUnit < 0.1 ? 2 : (tickUnit < 1 ? 1 : 0);
      return { min, max, step, tickUnit, minUnits, maxUnits, majorEvery, midEvery, precision };
    }

    function getFieldLabel(inp) {
      const lbl = inp?.closest('.assess-field')?.querySelector('.assess-label span:first-child')?.textContent || 'Mark';
      const cleaned = lbl.replace(/\s*·\s*drop$/, '').trim();
      if (cleaned === 'Completed Prior Credits') return 'Prior Cr';
      if (cleaned === 'Prior CGPA') return 'Prior CGPA';
      return cleaned;
    }

    function ensureDialTrack(lim) {
      const key = `${lim.minUnits}:${lim.maxUnits}:${lim.majorEvery}:${lim.midEvery}`;
      if (dialTrackKey === key) return;
      dialTrackKey = key;
      const frag = document.createDocumentFragment();
      for (let idx = lim.minUnits; idx <= lim.maxUnits; idx++) {
        const sp = document.createElement('span');
        const isMajor = Math.abs(idx) % lim.majorEvery === 0;
        const isMid = !isMajor && lim.midEvery > 0 && Math.abs(idx) % lim.midEvery === 0;
        sp.className = isMajor ? 'vernier-tick is-major' : (isMid ? 'vernier-tick is-mid' : 'vernier-tick');
        sp.style.top = `${(-idx * VERNIER_PITCH).toFixed(1)}px`;
        frag.appendChild(sp);
      }
      vernierTrack.replaceChildren(frag);
    }

    function paintDialPosition() {
      vernierTrack.style.transform = `translate3d(0, ${(displayUnits * VERNIER_PITCH).toFixed(2)}px, 0)`;
    }

    function updateDialReadout(valNum) {
      if (!dialInput) return;
      const { min, max } = dialLimits;
      const showVal = valNum !== undefined ? valNum : G.numOrNull(dialInput.value);
      vernierReadout.textContent = `${getFieldLabel(dialInput)} · ${showVal === null ? '—' : showVal}/${max}`;
      vernierPill.setAttribute('aria-valuemin', String(min));
      vernierPill.setAttribute('aria-valuemax', String(max));
      vernierPill.setAttribute('aria-valuenow', String(showVal === null ? min : showVal));
    }

    function commitTickUnits(units) {
      if (!dialInput) return;
      const { min, max, tickUnit, minUnits, maxUnits, precision } = dialLimits;
      const clampedUnits = clamp(Math.round(units), minUnits, maxUnits);
      const next = clamp(Number((clampedUnits * tickUnit).toFixed(precision)), min, max);
      const cur = G.numOrNull(dialInput.value);
      if (cur !== next || dialInput.value === '') {
        internalInputSync = true;
        dialInput.value = String(next);
        dialInput.dispatchEvent(new Event('input', { bubbles: true }));
        internalInputSync = false;
        vernierReadout.classList.remove('is-pop');
        void vernierReadout.offsetWidth;
        vernierReadout.classList.add('is-pop');
        clearTimeout(vernierReadout._popT);
        vernierReadout._popT = setTimeout(() => vernierReadout.classList.remove('is-pop'), 130);
        playVernierTick();
      }
      updateDialReadout(next);
    }

    function stopDialMotion() {
      if (dialRafId) { cancelAnimationFrame(dialRafId); dialRafId = null; }
      clearTimeout(wheelSnapTimer);
      wheelSnapTimer = null;
      velUnits = 0;
      vernierPill.classList.remove('is-moving');
    }

    function stepDialPhysics(now) {
      dialRafId = null;
      if (!dialInput || !dialInput.isConnected || !vernierDock.isConnected) {
        detachDial();
        return;
      }
      const reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      if (reduced) {
        displayUnits = targetUnits;
        velUnits = 0;
        paintDialPosition();
        vernierPill.classList.remove('is-moving');
        return;
      }
      const dt = Math.min(0.032, Math.max(0.004, (now - (dialLastTs || now)) / 1000));
      dialLastTs = now;

      // Critically damped Apple spring (zeta = 1.0 -> silky smooth deceleration, zero vibration)
      const omega = dialDragging ? 34 : 13.5;
      const disp = displayUnits - targetUnits;
      const expTerm = Math.exp(-omega * dt);
      const nextDisp = (disp + (velUnits + omega * disp) * dt) * expTerm;
      const nextVel = (velUnits - (velUnits + omega * disp) * omega * dt) * expTerm;
      displayUnits = targetUnits + nextDisp;
      velUnits = nextVel;
      paintDialPosition();

      const settled = Math.abs(displayUnits - targetUnits) < 0.002 && Math.abs(velUnits) < 0.01;
      if (settled && !dialDragging) {
        displayUnits = targetUnits;
        velUnits = 0;
        paintDialPosition();
        vernierPill.classList.remove('is-moving');
      } else {
        vernierPill.classList.add('is-moving');
        dialRafId = requestAnimationFrame(stepDialPhysics);
      }
    }

    function wakeDialPhysics() {
      if (!dialRafId) {
        dialLastTs = performance.now();
        dialRafId = requestAnimationFrame(stepDialPhysics);
      }
    }

    function syncDialRuler(inp, instant = false) {
      if (!inp || !inp.isConnected || !vernierDock.isConnected) { detachDial(); return; }
      dialLimits = getDialLimits(inp);
      ensureDialTrack(dialLimits);
      const raw = G.numOrNull(inp.value);
      const base = raw === null ? dialLimits.min : raw;
      const nextUnits = clamp(base / dialLimits.tickUnit, dialLimits.minUnits, dialLimits.maxUnits);
      targetUnits = nextUnits;
      if (instant) {
        stopDialMotion();
        displayUnits = nextUnits;
        paintDialPosition();
      } else {
        wakeDialPhysics();
      }
      updateDialReadout(raw);
    }

    function detachDial() {
      dialDragging = false;
      dialInput = null;
      stopDialMotion();
      vernierPill.classList.remove('is-dragging');
      if (vernierDock.isConnected) vernierDock.remove();
    }
    detachVernier = detachDial;

    document.addEventListener('focusin', e => {
      const inp = e.target && e.target.closest ? e.target.closest('.assess-field input[type="number"].mark-input') : null;
      if (!inp || inp.closest('.card:not(.is-expanded)')) return;
      const sameInput = inp === dialInput && vernierDock.isConnected;
      dialInput = inp;
      if (!vernierDock.isConnected) document.body.appendChild(vernierDock);
      syncDialRuler(inp, !sameInput);
    });

    document.addEventListener('focusout', () => {
      requestAnimationFrame(() => {
        if (dialDragging) return;
        const active = document.activeElement;
        if (!active || !active.closest || !active.closest('.assess-field') || !active.matches('input[type="number"].mark-input')) {
          detachDial();
        }
      });
    });

    document.addEventListener('input', e => {
      if (dialInput && e.target === dialInput && !internalInputSync) {
        syncDialRuler(dialInput, false);
      }
    });

    document.addEventListener('wheel', e => {
      if (!dialInput || !vernierDock.isConnected) return;
      const activeField = dialInput.closest('.assess-field');
      const onRuler = e.target === vernierPill || (e.target.closest && e.target.closest('#vernier-scroller'));
      const onActiveField = Boolean(activeField && (e.target === dialInput || activeField.contains(e.target)));
      if (!onRuler && !dialDragging && !onActiveField) return;
      e.preventDefault();
      const rawDelta = (e.shiftKey && Math.abs(e.deltaY) < 0.01 && Math.abs(e.deltaX) > 0) ? e.deltaX : e.deltaY;
      if (!rawDelta) return;

      const isFineTrackpad = e.deltaMode === 0 && Math.abs(rawDelta) < 40;
      if (isFineTrackpad) {
        const deltaUnits = -rawDelta / (VERNIER_PITCH * 1.25);
        targetUnits = clamp(targetUnits + deltaUnits, dialLimits.minUnits - 0.35, dialLimits.maxUnits + 0.35);
        commitTickUnits(targetUnits);
      } else {
        const dir = rawDelta < 0 ? 1 : -1;
        const nextTick = clamp(Math.round(targetUnits) + dir, dialLimits.minUnits, dialLimits.maxUnits);
        targetUnits = nextTick;
        commitTickUnits(nextTick);
      }

      clearTimeout(wheelSnapTimer);
      wheelSnapTimer = setTimeout(() => {
        wheelSnapTimer = null;
        targetUnits = clamp(Math.round(targetUnits), dialLimits.minUnits, dialLimits.maxUnits);
        commitTickUnits(targetUnits);
        wakeDialPhysics();
      }, 300);
      wakeDialPhysics();
    }, { passive: false });

    vernierPill.addEventListener('mousedown', e => {
      if (e.button === 1) e.preventDefault();
    });

    let dragStartY = 0, dragStartUnits = 0, dragStartTs = 0, dragMoved = false, dragPid = null, dragSamples = [];
    vernierPill.addEventListener('pointerdown', e => {
      if (!dialInput || (e.button !== undefined && e.button > 1)) return;
      e.preventDefault();
      clearTimeout(wheelSnapTimer);
      dialDragging = true;
      dragPid = e.pointerId;
      dragStartY = e.clientY;
      dragStartTs = performance.now();
      dragMoved = false;
      const curVal = G.numOrNull(dialInput.value);
      targetUnits = clamp((curVal === null ? dialLimits.min : curVal) / dialLimits.tickUnit, dialLimits.minUnits, dialLimits.maxUnits);
      dragStartUnits = targetUnits;
      velUnits = 0;
      dragSamples = [{ y: e.clientY, t: dragStartTs }];
      vernierPill.classList.add('is-dragging', 'is-moving');
      try { vernierPill.setPointerCapture(e.pointerId); } catch {}
      wakeDialPhysics();
    });
    vernierPill.addEventListener('pointermove', e => {
      if (!dialDragging || e.pointerId !== dragPid || !dialInput) return;
      const now = performance.now();
      if (Math.abs(e.clientY - dragStartY) >= 4) dragMoved = true;
      const raw = dragStartUnits + (dragStartY - e.clientY) / VERNIER_PITCH;
      if (raw > dialLimits.maxUnits) {
        targetUnits = dialLimits.maxUnits + (raw - dialLimits.maxUnits) * 0.24;
      } else if (raw < dialLimits.minUnits) {
        targetUnits = dialLimits.minUnits + (raw - dialLimits.minUnits) * 0.24;
      } else {
        targetUnits = raw;
      }
      commitTickUnits(targetUnits);
      dragSamples.push({ y: e.clientY, t: now });
      while (dragSamples.length > 5 || (dragSamples.length > 2 && now - dragSamples[0].t > 95)) {
        dragSamples.shift();
      }
      wakeDialPhysics();
    });
    const endDialDrag = e => {
      if (!dialDragging || (e.pointerId !== undefined && e.pointerId !== dragPid)) return;
      dialDragging = false;
      vernierPill.classList.remove('is-dragging');
      const now = performance.now();
      if (!dragMoved && now - dragStartTs < 280) {
        const rect = vernierPill.getBoundingClientRect();
        const dyFromCenter = e.clientY - (rect.top + rect.height * 0.5);
        if (Math.abs(dyFromCenter) > 12) {
          const stepDir = dyFromCenter < 0 ? 1 : -1;
          targetUnits = clamp(Math.round(targetUnits) + stepDir, dialLimits.minUnits, dialLimits.maxUnits);
        } else {
          targetUnits = clamp(Math.round(targetUnits), dialLimits.minUnits, dialLimits.maxUnits);
        }
        velUnits = 0;
      } else {
        const recent = dragSamples.filter(s => now - s.t <= 95);
        let releaseVel = 0;
        if (recent.length >= 3) {
          const first = recent[0], last = recent[recent.length - 1];
          const elapsed = (last.t - first.t) / 1000;
          if (elapsed > 0.01 && (now - last.t) < 48) {
            releaseVel = clamp(((first.y - last.y) / VERNIER_PITCH) / elapsed, -34, 34);
          }
        }
        const coastUnits = Math.abs(releaseVel) > 2.4 ? releaseVel * 0.11 : 0;
        targetUnits = clamp(Math.round(targetUnits + coastUnits), dialLimits.minUnits, dialLimits.maxUnits);
        velUnits = (targetUnits === dialLimits.maxUnits || targetUnits === dialLimits.minUnits) ? releaseVel * 0.35 : releaseVel * 0.65;
      }
      commitTickUnits(targetUnits);
      wakeDialPhysics();
      if (dialInput) dialInput.focus({ preventScroll: true });
    };
    vernierPill.addEventListener('pointerup', endDialDrag);
    vernierPill.addEventListener('pointercancel', endDialDrag);
  }

  function renderRailOnly() {
    patchCommandDeck(getActiveContext());
  }

  /* Alive Kaomoji subtle auto-blink */
  setInterval(() => {
    if (document.hidden) return;
    const pill = $('#mood-kaomoji-pill');
    if (!pill || !pill.isConnected) return;
    const cur = pill.textContent.trim();
    if (cur === '(·‿·)' || cur === '(ᵔ◡ᵔ)') {
      pill.textContent = '(–‿–)';
      setTimeout(() => { if (pill.isConnected && pill.textContent.trim() === '(–‿–)') pill.textContent = cur; }, 150);
    }
  }, 5800);

  /* Tactile Input Guards, Calculator Horizontal Wheel & Pointer-Tracked Card Sheen */
  document.addEventListener('wheel', (e) => {
    const strip = e.target && e.target.closest ? e.target.closest('.pal-subj-strip, .pal-chips-row') : null;
    if (strip && strip.scrollWidth > strip.clientWidth + 1 && Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      const dy = e.deltaMode === 1 ? e.deltaY * 24 : e.deltaY;
      if (dy !== 0) {
        e.preventDefault();
        strip.scrollLeft += dy;
        return;
      }
    }
  }, { passive: false });

  const isNumericField = (el) => Boolean(el && el.classList && (el.classList.contains('mark-input') || el.classList.contains('num-input')));
  document.addEventListener('wheel', (e) => {
    const active = document.activeElement;
    if (!isNumericField(active)) return;
    if (e.defaultPrevented || e.shiftKey) return;
    const activeBox = active.closest && active.closest('.assess-field');
    if (activeBox && activeBox.contains(e.target)) return;
    if (e.target && e.target.closest && e.target.closest('#vernier-scroller')) return;
    active.blur();
  }, { passive: true });

  document.addEventListener('keydown', (e) => {
    if (isNumericField(e.target)) {
      if (e.key === 'e' || e.key === 'E' || e.key === '+' || e.key === '-') {
        e.preventDefault();
      }
    }
  });

  // Goal slider active pill ring while dragging
  document.addEventListener('pointerdown', (e) => {
    if (e.target && e.target.id === 'goal-sgpa-slider') {
      $('#goal-val-pill')?.classList.add('is-dragging');
    }
  });
  const clearGoalDrag = () => $('#goal-val-pill')?.classList.remove('is-dragging');
  window.addEventListener('pointerup', clearGoalDrag);
  window.addEventListener('pointercancel', clearGoalDrag);

  // Re-sync segmented pill glider on viewport resize so active pill never drifts
  let segResizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(segResizeTimer);
    segResizeTimer = setTimeout(() => syncSegIndicators(), 80);
  }, { passive: true });

  if (window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.addEventListener('pointermove', (e) => {
      const card = e.target && e.target.closest ? e.target.closest('.card') : null;
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${(e.clientX - r.left).toFixed(1)}px`);
      card.style.setProperty('--my', `${(e.clientY - r.top).toFixed(1)}px`);
    }, { passive: true });
  }

  /* Boot */
  if (root.RVCE_CURSOR) root.RVCE_CURSOR.init();
  if (BG) BG.init($('#bg-canvas'), { mode: state.bgMode, seed: state.seed, theme: state.theme });
  applyAppearanceDOM();
  bindEvents();
  renderWorkspace(true);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => syncSegIndicators());
  }
})(typeof window !== 'undefined' ? window : globalThis);
