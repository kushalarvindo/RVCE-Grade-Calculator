/* Pure RVCE Grading, Target-SEE Predictor, SGPA & CGPA Engine (Zero UI / Zero Network) */
(function (root) {
  'use strict';

  const STORAGE_KEY = 'rvce_grade_ledger_v5';
  const LEGACY_KEYS = ['rvce_grade_ledger_2025_v4', 'rvce_grade_ledger_2025_v3'];

  const GRADE_SCALE = [
    { grade: 'O',  min: 90, gp: 10, tone: 'ok' },
    { grade: 'A+', min: 80, gp: 9,  tone: 'ok' },
    { grade: 'A',  min: 70, gp: 8,  tone: 'info' },
    { grade: 'B+', min: 60, gp: 7,  tone: 'info' },
    { grade: 'B',  min: 55, gp: 6,  tone: 'warn' },
    { grade: 'C',  min: 50, gp: 5,  tone: 'warn' },
    { grade: 'P',  min: 40, gp: 4,  tone: 'warn' },
    { grade: 'F',  min: 0,  gp: 0,  tone: 'danger' },
  ];

  const TARGET_GRADES = GRADE_SCALE.filter(g => g.gp > 0);

  const LAB_PROFILES = {
    std_lab: {
      label: 'Conduction / Record + Lab Test + Lab EL',
      cie: [
        { key: 'labEx', label: 'Lab Conduction & Record', max: 30 },
        { key: 'labTest', label: 'Lab CIE Test', max: 10 },
        { key: 'labPbl', label: 'Lab EL / Mini-Project', max: 10 },
      ],
      see: [
        { key: 's1', label: 'Write-up / Algorithm', max: 10 },
        { key: 's2', label: 'Execution / Conduction', max: 30 },
        { key: 's3', label: 'Viva Voce', max: 10 },
      ],
    },
    dtl: {
      label: 'Design Thinking Lab (Phase Reviews)',
      cie: [
        { key: 'l1', label: 'Observation & Journal', max: 10 },
        { key: 'l2', label: 'Review & Prototype', max: 15 },
        { key: 'l3', label: 'EL & Final Demo', max: 25 },
      ],
      see: [
        { key: 's1', label: 'Prototype Demo', max: 20 },
        { key: 's2', label: 'Report & Validation', max: 15 },
        { key: 's3', label: 'Defense & Viva', max: 15 },
      ],
    },
    hs_el: {
      label: 'English / Language Lab (/50)',
      cie: [
        { key: 'l1', label: 'Module Completion', max: 10 },
        { key: 'l2', label: 'Lab Tests (2×50→20)', max: 20 },
        { key: 'l3', label: 'EL (50→20)', max: 20 },
      ],
      see: [
        { key: 's1', label: 'Objective Exam', max: 50 },
      ],
    },
    hs_yl: {
      label: 'Yoga / Activity Lab (/50)',
      cie: [
        { key: 'l1', label: 'Quiz', max: 10 },
        { key: 'l2', label: 'Demo Test', max: 30 },
        { key: 'l3', label: 'EL', max: 10 },
      ],
      see: [
        { key: 's1', label: 'Practical Demo', max: 40 },
        { key: 's2', label: 'Viva Voce', max: 10 },
      ],
    },
    me_dl: {
      label: 'CAED / Engineering Drawing Lab (/50)',
      cie: [
        { key: 'l1', label: 'Conduction & Report', max: 20 },
        { key: 'l2', label: 'Lab Test', max: 10 },
        { key: 'l3', label: 'Innovative Expt / EL', max: 20 },
      ],
      see: [
        { key: 's1', label: 'Drawing & Execution', max: 40 },
        { key: 's2', label: 'Viva Voce', max: 10 },
      ],
    },
    me_gl: {
      label: 'Workshop / Graphics Lab (/50)',
      cie: [
        { key: 'l1', label: 'Lab Record', max: 20 },
        { key: 'l2', label: 'Lab Test', max: 20 },
        { key: 'l3', label: 'Lab EL', max: 10 },
      ],
      see: [
        { key: 's1', label: 'Execution & Job', max: 40 },
        { key: 's2', label: 'Viva Voce', max: 10 },
      ],
    },
    ci_ai_tl: {
      label: 'Conduction / Report + Lab Test (/50)',
      cie: [
        { key: 'labEx', label: 'Conduction & Report', max: 40 },
        { key: 'labTest', label: 'Lab Test', max: 10 },
      ],
      see: [
        { key: 's1', label: 'Execution / Conduction', max: 40 },
        { key: 's2', label: 'Viva Voce', max: 10 },
      ],
    },
    ci_y2_tl: {
      label: 'Conduction + Test + Lab EL (/50)',
      cie: [
        { key: 'labEx', label: 'Conduction & Report', max: 20 },
        { key: 'labTest', label: 'Lab Test', max: 10 },
        { key: 'labPbl', label: 'Lab EL / Mini-Project', max: 20 },
      ],
      see: [
        { key: 's1', label: 'Write-up / Algorithm', max: 10 },
        { key: 's2', label: 'Execution / Conduction', max: 20 },
        { key: 's3', label: 'Viva Voce', max: 20 },
      ],
    },
    me_npd: {
      label: 'Product Design Review Evaluation (/100)',
      cie: [
        { key: 'l1', label: 'Review I', max: 20 },
        { key: 'l2', label: 'Review II', max: 30 },
        { key: 'l3', label: 'Review III', max: 50 },
      ],
      see: [
        { key: 's1', label: 'NPD Demo', max: 50 },
        { key: 's2', label: 'Report & Viva', max: 50 },
      ],
    },
    ae_standard: {
      label: 'AE / Club / Creative Course',
      cie: [
        { key: 'l1', label: 'Weekly Participation', max: 20 },
        { key: 'l2', label: 'Deliverable / Portfolio', max: 15 },
        { key: 'l3', label: 'Phase Presentation / Viva', max: 15 },
      ],
      see: [
        { key: 's1', label: 'Showcase / Performance', max: 25 },
        { key: 's2', label: 'Report & Documentation', max: 15 },
        { key: 's3', label: 'Viva Voce', max: 10 },
      ],
    },
    ae_pe: {
      label: 'Physical Education / Sports & Athletics',
      cie: [
        { key: 'l1', label: 'Drills & Attendance Record', max: 20 },
        { key: 'l2', label: 'Fitness Benchmark Test', max: 15 },
        { key: 'l3', label: 'Sports Rule & Skills Quiz', max: 15 },
      ],
      see: [
        { key: 's1', label: 'Skill & Match Practical', max: 25 },
        { key: 's2', label: 'Fitness Evaluation', max: 15 },
        { key: 's3', label: 'Sports Viva Voce', max: 10 },
      ],
    },
    ae_music: {
      label: 'Music (Practical & Composition)',
      cie: [
        { key: 'l1', label: 'Vocal / Instrument Practice', max: 20 },
        { key: 'l2', label: 'Notation & Rhythm', max: 15 },
        { key: 'l3', label: 'Solo Presentation', max: 15 },
      ],
      see: [
        { key: 's1', label: 'Final Raga / Piece Performance', max: 25 },
        { key: 's2', label: 'Rhythm & Scale Accuracy', max: 15 },
        { key: 's3', label: 'Music Theory Viva', max: 10 },
      ],
    },
    ae_dance: {
      label: 'Dance (Choreography & Performance)',
      cie: [
        { key: 'l1', label: 'Studio Drills & Posture', max: 20 },
        { key: 'l2', label: 'Rhythm & Choreography', max: 15 },
        { key: 'l3', label: 'Mid-Term Performance', max: 15 },
      ],
      see: [
        { key: 's1', label: 'Final Stage Performance', max: 25 },
        { key: 's2', label: 'Expression & Tala', max: 15 },
        { key: 's3', label: 'Dance Form Viva', max: 10 },
      ],
    },
    proj100: {
      label: 'Project / Summer Internship (/100)',
      cie: [
        { key: 'l1', label: 'Phase I · Review & Synopsis', max: 30 },
        { key: 'l2', label: 'Phase II · Implementation / Logbook', max: 40 },
        { key: 'l3', label: 'Phase III · Report & Pre-Defense', max: 30 },
      ],
      see: [
        { key: 's1', label: 'Final Project Demo / Work', max: 50 },
        { key: 's2', label: 'Thesis Report', max: 25 },
        { key: 's3', label: 'External Viva Voce', max: 25 },
      ],
    },
  };

  /* Shape specs eliminate special-case branching across course types. */
  const EVAL_SHAPES = {
    T100: {
      hasTheory: true, hasLab: false, cieMaxT: 100, cieMaxL: 0, seeMaxT: 100, seeMaxL: 0,
      quizMax: 10, quizMode: 'sum20', testRawMax: 50, testScaledMax: 40, elMax: 40,
      cieMinT: 40, cieMinL: 0, seeMinT: 35, seeMinL: 0, qtMin: 24, qtMax: 60,
    },
    TL150: {
      hasTheory: true, hasLab: true, cieMaxT: 100, cieMaxL: 50, seeMaxT: 100, seeMaxL: 50,
      quizMax: 10, quizMode: 'sum20', testRawMax: 50, testScaledMax: 40, elMax: 40,
      cieMinT: 40, cieMinL: 20, seeMinT: 35, seeMinL: 18, qtMin: 24, qtMax: 60,
    },
    TL100_BEST: {
      hasTheory: true, hasLab: true, cieMaxT: 50, cieMaxL: 50, seeMaxT: 50, seeMaxL: 50,
      quizMax: 10, quizMode: 'avg10', testRawMax: 25, testScaledMax: 20, elMax: 20,
      cieMinT: 20, cieMinL: 20, seeMinT: 18, seeMinL: 18, qtMin: 12, qtMax: 30,
    },
    L50: {
      hasTheory: false, hasLab: true, cieMaxT: 0, cieMaxL: 50, seeMaxT: 0, seeMaxL: 50,
      cieMinT: 0, cieMinL: 20, seeMinT: 0, seeMinL: 18, qtMin: 0, qtMax: 0,
    },
    T50: {
      hasTheory: true, hasLab: false, cieMaxT: 50, cieMaxL: 0, seeMaxT: 50, seeMaxL: 0,
      quizMax: 10, quizMode: 'avg10', testRawMax: 25, testScaledMax: 20, elMax: 20,
      cieMinT: 20, cieMinL: 0, seeMinT: 18, seeMinL: 0, qtMin: 12, qtMax: 30,
    },
    PROJ100: {
      hasTheory: false, hasLab: true, cieMaxT: 0, cieMaxL: 100, seeMaxT: 0, seeMaxL: 100,
      cieMinT: 0, cieMinL: 40, seeMinT: 0, seeMinL: 35, qtMin: 0, qtMax: 0,
    },
    AUDIT50: {
      hasTheory: true, hasLab: false, cieMaxT: 50, cieMaxL: 0, seeMaxT: 0, seeMaxL: 0,
      quizMax: 10, quizMode: 'sum20', testRawMax: 30, testScaledMax: 30, elMax: 0,
      cieMinT: 20, cieMinL: 0, seeMinT: 0, seeMinL: 0, qtMin: 20, qtMax: 50, isAudit: true,
    },
  };

  function numOrNull(v) {
    if (v === null || v === undefined || v === '') return null;
    const n = Number(v);
    return Number.isFinite(n) ? n : null;
  }

  function clampOrNull(v, min, max) {
    const n = numOrNull(v);
    return n === null ? null : Math.max(min, Math.min(max, n));
  }

  function round1(n) {
    return Math.round(n * 10) / 10;
  }

  /* Strip IEEE-754 representation noise (e.g. 55/100 * 200 = 110.00000000000001) before Math.ceil */
  function cleanFloat(n) {
    return Math.round(n * 1e6) / 1e6;
  }

  function lookupGrade(pct) {
    return GRADE_SCALE.find(r => pct >= r.min) || GRADE_SCALE[GRADE_SCALE.length - 1];
  }

  function getSchemeBundle(scheme) {
    return scheme === '2022' ? (root.RVCE_DATA_2022 || null) : (root.RVCE_DATA_2025 || null);
  }

  function getAllCoursesMap(scheme) {
    const b = getSchemeBundle(scheme);
    return b ? b.courses : {};
  }

  function getBranchMeta(scheme, branchCode) {
    const b = getSchemeBundle(scheme);
    if (!b || !b.branches) return null;
    return b.branches[branchCode] || Object.values(b.branches)[0] || null;
  }

  function getAvailableSemesters(scheme, branchCode, entryType, state) {
    const br = getBranchMeta(scheme, branchCode);
    const out = new Set();
    if (scheme === '2025' && entryType !== 'lateral') {
      out.add(1); out.add(2);
    }
    if (br && br.semesters) {
      Object.keys(br.semesters).forEach(k => out.add(Number(k)));
    }
    if (state && state.customCoursesByCtx) {
      Object.keys(state.customCoursesByCtx).forEach(k => {
        const parts = k.split('__');
        if (parts[0] === scheme && parts[1] === branchCode && Number(parts[2])) {
          out.add(Number(parts[2]));
        }
      });
    }
    if (state && state.extraSemesters && state.extraSemesters[`${scheme}__${branchCode}`]) {
      state.extraSemesters[`${scheme}__${branchCode}`].forEach(s => out.add(Number(s)));
    }
    const list = Array.from(out).filter(s => entryType === 'lateral' ? s >= 3 : s >= 1).sort((a, b) => a - b);
    return list.length ? list : [3, 4];
  }

  function contextKey(scheme, branchCode, semNum, cycleOrder) {
    const sem = Number(semNum);
    const cyc = (scheme === '2025' && sem <= 2) ? `__${cycleOrder || 'chem_first'}` : '';
    return `${scheme}__${branchCode}__S${sem}${cyc}`;
  }

  function getDefaultCycleOrder(scheme, branchCode) {
    const br = getBranchMeta(scheme, branchCode);
    /* In 2025 Yr-1 syllabus: CS stream starts Chem in Sem I; EC/ME/CV start Phys in Sem I */
    return (br && br.stream === 'CS') ? 'chem_first' : 'phys_first';
  }

  function getSemesterTemplate(scheme, branchCode, semNum, cycleOrder) {
    const bundle = getSchemeBundle(scheme);
    if (!bundle) return null;
    const br = getBranchMeta(scheme, branchCode);
    if (!br) return null;
    const sem = Number(semNum);

    if (scheme === '2025' && (sem === 1 || sem === 2) && bundle.y1Cycles) {
      const stream = br.stream || 'CS';
      const cycs = bundle.y1Cycles[stream];
      if (cycs) {
        const ord = cycleOrder || getDefaultCycleOrder(scheme, branchCode);
        const cycKey = sem === 1 ? (ord === 'chem_first' ? 'chem' : 'phys') : (ord === 'chem_first' ? 'phys' : 'chem');
        return { ...(cycs[cycKey] || cycs.chem || cycs.phys), cycleName: cycKey === 'chem' ? 'Chemistry Cycle' : 'Physics Cycle' };
      }
    }
    return (br.semesters && br.semesters[String(sem)]) || null;
  }

  function getShapeSpec(course, scheme) {
    const base = EVAL_SHAPES[course.shape] || EVAL_SHAPES.T100;
    /* Preserve exact PDF caps for T50 (e.g. 2022 NPTEL 0/50, 0/100, 50/50; 2022 UHV 5+5 quizzes; 2025 HS114TC testRawMax 50) */
    if (course.shape === 'T50') {
      const seeMaxT = Number.isFinite(Number(course.seeT)) && Number(course.seeT) > 0 ? Number(course.seeT) : 50;
      const cieMaxT = Number.isFinite(Number(course.cieT)) ? Number(course.cieT) : 50;
      const isZeroCie = cieMaxT === 0;
      const is2022 = scheme === '2022';
      const testRawMax = Number(course.testRawMax) || base.testRawMax || 25;
      return {
        ...base,
        cieMaxT,
        seeMaxT,
        quizMax: isZeroCie ? 0 : (is2022 ? 5 : base.quizMax),
        quizMode: isZeroCie ? 'none' : (is2022 ? 'sum10' : base.quizMode),
        testRawMax: isZeroCie ? 0 : testRawMax,
        testScaledMax: isZeroCie ? 0 : base.testScaledMax,
        elMax: isZeroCie ? 0 : base.elMax,
        cieMinT: isZeroCie ? 0 : Math.ceil(cieMaxT * 0.4),
        seeMinT: isZeroCie ? Math.ceil(seeMaxT * 0.4) : Math.ceil(seeMaxT * 0.35),
        qtMin: isZeroCie ? 0 : base.qtMin,
        qtMax: isZeroCie ? 0 : base.qtMax,
        isZeroCie,
        isNptel: (course.category || '').toUpperCase().includes('NPTEL'),
      };
    }
    if (course.shape === 'PROJ100') {
      const cieMaxL = Number(course.cieL) || base.cieMaxL;
      const seeMaxL = Number(course.seeL) || base.seeMaxL;
      return {
        ...base,
        cieMaxL,
        seeMaxL,
        cieMinL: Math.round(cieMaxL * 0.4),
        seeMinL: Math.ceil(seeMaxL * 0.35),
      };
    }
    if (course.shape === 'AUDIT50' && course.hasAuditEl) {
      return {
        ...base,
        quizMax: 5,
        quizMode: 'sum10',
        testRawMax: 20,
        testScaledMax: 20,
        elMax: 20,
        cieMinT: 20,
        qtMin: 12,
        qtMax: 30,
      };
    }
    if (course.shape === 'TL150' && course.labProfile && LAB_PROFILES[course.labProfile]) {
      return { ...base, tlLabProfile: course.labProfile };
    }
    return base;
  }

  function getLabProfile(course) {
    if (course.shape === 'PROJ100') {
      if (course.labProfile && LAB_PROFILES[course.labProfile]) return LAB_PROFILES[course.labProfile];
      if (Number(course.cieL) === 50) {
        return {
          label: 'Project / Interdisciplinary (/50)',
          cie: [
            { key: 'l1', label: 'Phase I · Review', max: 15 },
            { key: 'l2', label: 'Phase II · Implementation', max: 20 },
            { key: 'l3', label: 'Phase III · Report', max: 15 },
          ],
          see: [
            { key: 's1', label: 'Demo / Execution', max: 25 },
            { key: 's2', label: 'Report & Viva', max: 25 },
          ],
        };
      }
      return LAB_PROFILES.proj100;
    }
    if (course.labProfile && LAB_PROFILES[course.labProfile]) return LAB_PROFILES[course.labProfile];
    return LAB_PROFILES.std_lab;
  }

  function resolveSemesterCourses(scheme, branchCode, semNum, cycleOrder, semEntries, customList, entryType) {
    const bundle = getSchemeBundle(scheme);
    const tpl = getSemesterTemplate(scheme, branchCode, semNum, cycleOrder);
    const coursesMap = bundle ? bundle.courses : {};
    const resolved = [];

    if (tpl && Array.isArray(tpl.slots)) {
      tpl.slots.forEach(slot => {
        const ent = (semEntries && semEntries[slot.id]) || {};
        let code = slot.code;
        let options = null;
        if (slot.byBranch) {
          code = slot.byBranch[branchCode] || slot.defaultCode;
        } else if (slot.options && slot.options.length) {
          options = slot.options.map(oc => coursesMap[oc]).filter(Boolean);
          code = (ent.selectedCode && coursesMap[ent.selectedCode]) ? ent.selectedCode : slot.options[0];
        }
        const meta = coursesMap[code] || {
          code: code || slot.id, title: slot.label || slot.id, credits: 3, shape: 'T100',
          cieT: 100, cieL: 0, seeT: 100, seeL: 0, category: 'Theory', isAudit: false,
        };
        const resolvedCourse = {
          ...meta,
          slotId: slot.id,
          slotLabel: slot.label || null,
          options,
          isCustom: false,
        };
        if (meta.branchElPart2 && Object.prototype.hasOwnProperty.call(meta.branchElPart2, branchCode)) {
          resolvedCourse.elPart2Label = meta.branchElPart2[branchCode] || null;
        }
        if (meta.branchAuditEl && Object.prototype.hasOwnProperty.call(meta.branchAuditEl, branchCode)) {
          resolvedCourse.hasAuditEl = Boolean(meta.branchAuditEl[branchCode]);
        } else if (meta.auditEl) {
          resolvedCourse.hasAuditEl = true;
        }
        resolved.push(resolvedCourse);
      });
    }

    if (Array.isArray(customList)) {
      customList.forEach(cc => {
        if (!cc || !cc.id) return;
        resolved.push({ ...cc, slotId: cc.id, isCustom: true });
      });
    }

    let auditCourse = null;
    if (tpl && tpl.audit && coursesMap[tpl.audit]) {
      const candidate = coursesMap[tpl.audit];
      const isBridge = /bridge/i.test(candidate.title || '') || /^MAT1[34]9/i.test(candidate.code || '');
      if (!isBridge || entryType === 'lateral') {
        auditCourse = { ...candidate, slotId: tpl.audit };
        if (candidate.branchAuditEl && Object.prototype.hasOwnProperty.call(candidate.branchAuditEl, branchCode)) {
          auditCourse.hasAuditEl = Boolean(candidate.branchAuditEl[branchCode]);
        } else if (candidate.auditEl) {
          auditCourse.hasAuditEl = true;
        }
      }
    }

    return {
      courses: resolved,
      auditCourse,
      officialCredits: resolved.reduce((acc, c) => acc + (Number(c.credits) || 0), 0),
      cycleName: tpl ? tpl.cycleName : null,
    };
  }

  function createBlankEntry(course) {
    const prof = getLabProfile(course);
    const labParts = {};
    prof.cie.forEach(p => { labParts[p.key] = null; });
    const labSeeParts = {};
    prof.see.forEach(p => { labSeeParts[p.key] = null; });
    return {
      selectedCode: course.code,
      useDirectCie: false,
      directCieT: null,
      directCieL: null,
      q1: null,
      q2: null,
      reQuiz: null,
      useReQuiz: false,
      t1: null,
      t2: null,
      imp: null,
      useImp: false,
      el1: null,
      el2: null,
      elTotal: null,
      customEl: false,
      labEx: null,
      labTest: null,
      labPbl: null,
      labParts,
      attendance: null,
      splitSee: false,
      seeT: null,
      seeL: null,
      usePaper: false,
      seePaper: { partA: null, u1: null, u2: null, u3: null, u4: null, u5: null, labSeeParts },
      targetGrade: null,
      pdfDates: {},
      pdfMeta: {},
    };
  }

  function mergeEntryWithCourse(course, rawEntry) {
    const blank = createBlankEntry(course);
    if (!rawEntry) return blank;
    const rawPaper = rawEntry.seePaper || {};
    return {
      ...blank,
      ...rawEntry,
      labParts: { ...blank.labParts, ...(rawEntry.labParts || {}) },
      seePaper: {
        ...blank.seePaper,
        ...rawPaper,
        labSeeParts: { ...blank.seePaper.labSeeParts, ...(rawPaper.labSeeParts || {}) },
      },
      pdfDates: { ...(rawEntry.pdfDates || {}) },
      pdfMeta: { ...(rawEntry.pdfMeta || {}) },
    };
  }

  function pickBestK(items, k) {
    const sorted = [...items].sort((a, b) => b.v - a.v);
    const kept = sorted.slice(0, k);
    const dropped = sorted.slice(k);
    return {
      sum: kept.reduce((acc, x) => acc + x.v, 0),
      keptKeys: kept.map(x => x.k),
      droppedKeys: dropped.map(x => x.k),
    };
  }

  function computeRubricState(course, entry, scheme) {
    const spec = getShapeSpec(course, scheme);
    const prof = getLabProfile(course);

    if (!spec.hasTheory) {
      /* Pure Lab or Project */
      const parts = entry.labParts || {};
      const keys = prof.cie;
      let filled = 0, sum = 0, remainingMax = 0;
      keys.forEach(p => {
        const val = clampOrNull(parts[p.key], 0, p.max);
        if (val === null) remainingMax += p.max;
        else { filled++; sum += val; }
      });
      const dl = clampOrNull(entry.directCieL, 0, spec.cieMaxL);
      if (entry.useDirectCie || dl !== null) {
        return {
          mode: dl === null ? 'empty' : 'direct',
          cieT: 0, cieTMaxEntered: 0, maxPossibleCieT: 0,
          cieL: dl ?? 0, cieLEntered: dl !== null, cieLMaxEntered: dl === null ? 0 : spec.cieMaxL,
          maxPossibleCieL: dl ?? spec.cieMaxL,
          cieTMode: 'na', cieLMode: dl !== null ? 'overall' : 'parts',
          elMode: 'na', computedCieLParts: round1(sum), computedElPhases: 0,
          qtSum: 0, maxPossibleQt: 0, qtCompleteness: 'na',
          attendance: clampOrNull(entry.attendance, 0, 100),
          quizSum: 0, testScaled: 0, elSum: 0, droppedQuiz: null, droppedTest: null,
        };
      }
      const mode = filled === 0 ? 'empty' : (filled < keys.length ? 'partial' : 'complete');
      return {
        mode,
        cieT: 0, cieTMaxEntered: 0, maxPossibleCieT: 0,
        cieL: round1(sum), cieLEntered: filled > 0, cieLMaxEntered: round1(spec.cieMaxL - remainingMax),
        maxPossibleCieL: round1(sum + remainingMax),
        cieTMode: 'na', cieLMode: 'parts',
        elMode: 'na', computedCieLParts: round1(sum), computedElPhases: 0,
        qtSum: 0, maxPossibleQt: 0, qtCompleteness: 'na',
        attendance: clampOrNull(entry.attendance, 0, 100),
        quizSum: 0, testScaled: 0, elSum: 0, droppedQuiz: null, droppedTest: null,
      };
    }

    /* Zero-CIE NPTEL courses (e.g. 2022 ME Sem 4 0+100, CS/CD/CY/IS Sem 5 0+50) */
    if (spec.isZeroCie) {
      return {
        mode: 'complete',
        cieT: 0, cieTEntered: true, cieTMaxEntered: 0, maxPossibleCieT: 0,
        cieL: 0, cieLEntered: true, cieLMaxEntered: 0, maxPossibleCieL: 0,
        cieTMode: 'na', cieLMode: 'na', elMode: 'na',
        computedCieTParts: 0, computedCieLParts: 0, computedElPhases: 0,
        qtSum: 0, maxPossibleQt: 0, qtCompleteness: 'na',
        attendance: clampOrNull(entry.attendance, 0, 100),
        quizSum: 0, testScaled: 0, elSum: 0, droppedQuiz: null, droppedTest: null,
      };
    }

    /* Courses with Theory (T100, TL150, TL100_BEST, T50, AUDIT50) */
    const directT = clampOrNull(entry.directCieT, 0, spec.cieMaxT);
    const directL = spec.hasLab ? clampOrNull(entry.directCieL, 0, spec.cieMaxL) : 0;

    if (entry.useDirectCie) {
      const hasT = directT !== null;
      const hasL = spec.hasLab ? directL !== null : true;
      const hasAny = hasT || (spec.hasLab && directL !== null);
      const isPartial = hasAny && (!hasT || !hasL);
      return {
        mode: !hasAny ? 'empty' : (isPartial ? 'partial' : 'direct'),
        cieT: directT ?? 0,
        cieTEntered: hasT,
        cieTMaxEntered: hasT ? spec.cieMaxT : 0,
        maxPossibleCieT: hasT ? directT : spec.cieMaxT,
        cieL: spec.hasLab ? (directL ?? 0) : 0,
        cieLEntered: hasL,
        cieLMaxEntered: spec.hasLab ? (directL === null ? 0 : spec.cieMaxL) : 0,
        maxPossibleCieL: spec.hasLab ? (directL ?? spec.cieMaxL) : 0,
        cieTMode: 'overall', cieLMode: spec.hasLab ? 'overall' : 'na', elMode: 'na',
        computedCieTParts: 0, computedCieLParts: 0, computedElPhases: 0,
        qtSum: 0, maxPossibleQt: 0, qtCompleteness: 'direct',
        attendance: clampOrNull(entry.attendance, 0, 100),
        quizSum: 0, testScaled: 0, elSum: 0, droppedQuiz: null, droppedTest: null,
      };
    }

    /* Theory component-by-component with explicit null awareness */
    const q1 = clampOrNull(entry.q1, 0, spec.quizMax || 10);
    const q2 = clampOrNull(entry.q2, 0, spec.quizMax || 10);
    const rq = entry.useReQuiz ? clampOrNull(entry.reQuiz, 0, spec.quizMax || 10) : null;

    const qEntered = [
      q1 !== null ? { k: 'q1', v: q1 } : null,
      q2 !== null ? { k: 'q2', v: q2 } : null,
      rq !== null ? { k: 'reQuiz', v: rq } : null,
    ].filter(Boolean);

    let quizSum = 0, quizMaxEntered = 0, quizRemainingMax = 0, droppedQuiz = null;
    if (spec.quizMode === 'avg10') {
      if (qEntered.length >= 2) {
        const qKeep = pickBestK(qEntered, 2);
        quizSum = round1(qKeep.sum / 2);
        droppedQuiz = qKeep.droppedKeys[0] || null;
        quizMaxEntered = 10;
        quizRemainingMax = 0;
      } else if (qEntered.length === 1) {
        quizSum = round1(qEntered[0].v / 2);
        droppedQuiz = null;
        quizMaxEntered = 5;
        quizRemainingMax = 5;
      } else {
        quizSum = 0;
        droppedQuiz = null;
        quizMaxEntered = 0;
        quizRemainingMax = 10;
      }
    } else {
      const qKeep = pickBestK(qEntered, 2);
      quizSum = round1(qKeep.sum);
      droppedQuiz = qKeep.droppedKeys[0] || null;
      const slotsCount = Math.min(2, qEntered.length);
      quizMaxEntered = slotsCount * (spec.quizMax || 10);
      quizRemainingMax = (2 - slotsCount) * (spec.quizMax || 10);
    }

    const tMax = spec.testRawMax || 50;
    const scale = spec.testScaledMax / (2 * tMax);
    const t1 = clampOrNull(entry.t1, 0, tMax);
    const t2 = clampOrNull(entry.t2, 0, tMax);
    const imp = entry.useImp ? clampOrNull(entry.imp, 0, tMax) : null;
    const tEntered = [
      t1 !== null ? { k: 't1', v: t1 } : null,
      t2 !== null ? { k: 't2', v: t2 } : null,
      imp !== null ? { k: 'imp', v: imp } : null,
    ].filter(Boolean);

    const tKeep = pickBestK(tEntered, 2);
    const testScaled = round1(tKeep.sum * scale);
    const droppedTest = tKeep.droppedKeys[0] || null;
    const tSlotsCount = Math.min(2, tEntered.length);
    const perTestScaledMax = round1(spec.testScaledMax / 2);
    const testMaxEntered = round1(tSlotsCount * perTestScaledMax);
    const testRemainingMax = round1((2 - tSlotsCount) * perTestScaledMax);
    const testSwapUpside = (tSlotsCount === 2 && !entry.useImp)
      ? round1((tMax - Math.min(t1 ?? tMax, t2 ?? tMax)) * scale)
      : 0;

    /* Experiential Learning — supports Total EL (/40) overriding Phase 1 + Phase 2 */
    let elSum = 0, elMaxEntered = 0, elRemainingMax = 0, elSlotsFilled = 0, elTotalSlots = 0;
    let elMode = 'na', computedElPhases = 0;
    if (spec.elMax > 0) {
      if (spec.elMax === 20) {
        elTotalSlots = 1;
        elMode = 'single';
        const e1 = clampOrNull(entry.el1, 0, 20);
        if (e1 !== null) { elSum = e1; elMaxEntered = 20; elSlotsFilled = 1; computedElPhases = e1; }
        else elRemainingMax = 20;
      } else {
        elTotalSlots = 2;
        const e1 = clampOrNull(entry.el1, 0, 20);
        const e2 = clampOrNull(entry.el2, 0, 20);
        computedElPhases = round1((e1 ?? 0) + (e2 ?? 0));
        const eTot = clampOrNull(entry.elTotal, 0, 40);
        if (eTot !== null) {
          elMode = 'total';
          elSum = eTot;
          elMaxEntered = 40;
          elRemainingMax = 0;
          elSlotsFilled = 2;
        } else {
          elMode = 'phases';
          if (e1 !== null) { elSum += e1; elMaxEntered += 20; elSlotsFilled++; } else elRemainingMax += 20;
          if (e2 !== null) { elSum += e2; elMaxEntered += 20; elSlotsFilled++; } else elRemainingMax += 20;
        }
      }
    }

    /* Lab component of Theory+Lab courses (supports custom profiles like CI115AIA 40+10, CI234AI 20+10+20) */
    let cieL = 0, cieLMaxEntered = 0, cieLRemainingMax = 0, labFilled = 0, labTotalSlots = 0;
    if (spec.hasLab) {
      const labCieDefs = (spec.tlLabProfile && LAB_PROFILES[spec.tlLabProfile] && LAB_PROFILES[spec.tlLabProfile].cie)
        ? LAB_PROFILES[spec.tlLabProfile].cie
        : [
          { key: 'labEx', max: 30 },
          { key: 'labTest', max: 10 },
          { key: 'labPbl', max: 10 },
        ];
      labTotalSlots = labCieDefs.length;
      labCieDefs.forEach(def => {
        const val = clampOrNull(entry[def.key], 0, def.max);
        if (val !== null) { cieL += val; cieLMaxEntered += def.max; labFilled++; }
        else cieLRemainingMax += def.max;
      });
    }

    const computedCieTParts = Math.min(spec.cieMaxT, round1(quizSum + testScaled + elSum));
    const computedCieLParts = round1(cieL);
    const hasElEntered = elSlotsFilled > 0;
    const reqTPartsFilled = qEntered.length + tEntered.length + elSlotsFilled;
    const reqTTotal = 4 + elTotalSlots;

    /* Independent overall overrides: filling directCieT dulls Theory parts; filling directCieL dulls Lab parts */
    const useOverallT = directT !== null;
    const useOverallL = spec.hasLab && directL !== null;

    const finalCieT = useOverallT ? directT : computedCieTParts;
    const finalCieTEntered = useOverallT ? true : (reqTPartsFilled > 0);
    const finalCieTMaxEntered = useOverallT ? spec.cieMaxT : round1(quizMaxEntered + testMaxEntered + elMaxEntered);
    const finalMaxPossibleCieT = useOverallT ? directT : Math.min(spec.cieMaxT, round1(computedCieTParts + quizRemainingMax + testRemainingMax + elRemainingMax));
    const qtSum = round1(quizSum + testScaled);
    const maxPossibleQt = round1(qtSum + quizRemainingMax + testRemainingMax);

    const finalCieL = useOverallL ? directL : computedCieLParts;
    const finalCieLEntered = spec.hasLab ? (useOverallL ? true : labFilled > 0) : true;
    const finalCieLMaxEntered = useOverallL ? spec.cieMaxL : cieLMaxEntered;
    const finalMaxPossibleCieL = useOverallL ? directL : round1(cieL + cieLRemainingMax);

    const anyEntered = finalCieTEntered || (spec.hasLab && finalCieLEntered);
    const theoryDone = useOverallT || reqTPartsFilled >= reqTTotal;
    const labDone = !spec.hasLab || useOverallL || (labTotalSlots > 0 && labFilled >= labTotalSlots);
    const allComplete = theoryDone && labDone;

    return {
      mode: !anyEntered ? 'empty' : (allComplete ? (useOverallT && (!spec.hasLab || useOverallL) ? 'direct' : 'complete') : 'partial'),
      cieT: finalCieT,
      cieTEntered: finalCieTEntered,
      cieTMaxEntered: finalCieTMaxEntered,
      maxPossibleCieT: finalMaxPossibleCieT,
      cieL: finalCieL,
      cieLEntered: finalCieLEntered,
      cieLMaxEntered: finalCieLMaxEntered,
      maxPossibleCieL: finalMaxPossibleCieL,
      cieTMode: useOverallT ? 'overall' : 'parts',
      cieLMode: spec.hasLab ? (useOverallL ? 'overall' : 'parts') : 'na',
      elMode,
      hasElEntered,
      computedCieTParts,
      computedCieLParts,
      computedElPhases,
      qtSum,
      qtComplete: useOverallT || (qEntered.length >= 2 && tEntered.length >= 2),
      maxPossibleQt: useOverallT ? spec.qtMax : maxPossibleQt,
      testSwapUpside: useOverallT ? 0 : testSwapUpside,
      quizSum,
      testScaled,
      elSum,
      droppedQuiz: useOverallT ? null : droppedQuiz,
      droppedTest: useOverallT ? null : droppedTest,
      attendance: clampOrNull(entry.attendance, 0, 100),
    };
  }

  function computeSeeInput(course, entry, scheme) {
    const spec = getShapeSpec(course, scheme);
    if (spec.isAudit) return { seeT: null, seeL: null, seeTotal: null, hasAny: false, complete: true };
    const sp = entry.seePaper || {};

    if (!spec.hasTheory && spec.hasLab) {
      const prof = getLabProfile(course);
      let seeL = clampOrNull(entry.seeL, 0, spec.seeMaxL);
      if (entry.usePaper) {
        const parts = sp.labSeeParts || {};
        let filled = 0, sum = 0;
        prof.see.forEach(p => {
          const val = clampOrNull(parts[p.key], 0, p.max);
          if (val !== null) { filled++; sum += val; }
        });
        seeL = filled > 0 ? round1(sum) : null;
      }
      return { seeT: null, seeL, seeTotal: seeL, hasAny: seeL !== null, complete: seeL !== null };
    }

    /* Courses with Theory SEE — 2022 uses Part A 20 + 5×16 = 80; 2025 uses Part A 10 + 5×18 = 90 */
    let seeT = clampOrNull(entry.seeT, 0, spec.seeMaxT);
    if (entry.usePaper && spec.seeMaxT === 100) {
      const is2022 = scheme === '2022';
      const uMax = is2022 ? 16 : 18;
      const keys = [
        { k: 'partA', max: is2022 ? 20 : 10 }, { k: 'u1', max: uMax }, { k: 'u2', max: uMax },
        { k: 'u3', max: uMax }, { k: 'u4', max: uMax }, { k: 'u5', max: uMax },
      ];
      let filled = 0, sum = 0;
      keys.forEach(item => {
        const v = clampOrNull(sp[item.k], 0, item.max);
        if (v !== null) { filled++; sum += v; }
      });
      seeT = filled > 0 ? Math.min(100, round1(sum)) : null;
    }

    if (!spec.hasLab) {
      return { seeT, seeL: null, seeTotal: seeT, hasAny: seeT !== null, complete: seeT !== null };
    }

    /* Theory + Lab (TL150 or TL100_BEST): paper split on 100T automatically uses split mode */
    const isSplitMode = Boolean(entry.splitSee || (entry.usePaper && spec.seeMaxT === 100));
    const seeL = isSplitMode ? clampOrNull(entry.seeL, 0, spec.seeMaxL) : null;
    if (isSplitMode) {
      const both = seeT !== null && seeL !== null;
      return {
        seeT, seeL,
        seeTotal: both ? round1(seeT + seeL) : (seeT !== null ? seeT : seeL),
        hasAny: seeT !== null || seeL !== null,
        complete: both,
        isCombined: false,
      };
    }
    /* Combined SEE input stored in seeT up to (seeMaxT + seeMaxL) */
    const maxComb = spec.seeMaxT + spec.seeMaxL;
    const comb = clampOrNull(entry.seeT, 0, maxComb);
    return {
      seeT: comb,
      seeL: null,
      seeTotal: comb,
      hasAny: comb !== null,
      complete: comb !== null,
      isCombined: true,
    };
  }

  function evaluateCourse(course, rawEntry, scheme) {
    const entry = mergeEntryWithCourse(course, rawEntry);
    const spec = getShapeSpec(course, scheme);
    const rc = computeRubricState(course, entry, scheme);
    const sc = computeSeeInput(course, entry, scheme);

    if (spec.isAudit) {
      const cieVal = rc.cieTEntered ? rc.cieT : null;
      let attStatus = null;
      if (rc.attendance !== null) {
        if (rc.attendance < 75) attStatus = 'nsar';
        else if (rc.attendance < 85) attStatus = 'condonation';
        else attStatus = 'ok';
      }
      const auditDxReasons = [];
      if (attStatus === 'nsar') auditDxReasons.push(`Attendance ${rc.attendance}% < 75% (NSAR)`);
      if (rc.cieTEntered) {
        if (rc.mode === 'direct' && cieVal < spec.cieMinT) {
          auditDxReasons.push(`Audit CIE ${cieVal} < ${spec.cieMinT}/${spec.cieMaxT}`);
        } else if (rc.maxPossibleCieT < spec.cieMinT) {
          auditDxReasons.push(`Audit CIE max ${rc.maxPossibleCieT} < ${spec.cieMinT}/${spec.cieMaxT}`);
        }
      }

      let status = 'UNENTERED', displayGrade = '—', tone = 'muted';
      if (auditDxReasons.length > 0) {
        status = 'NP'; displayGrade = 'NP'; tone = 'danger';
      } else if (rc.mode === 'empty') {
        status = 'UNENTERED';
      } else if (rc.mode === 'partial' && cieVal < spec.cieMinT) {
        status = 'CIE_PARTIAL'; displayGrade = 'In prog'; tone = 'warn';
      } else {
        status = 'PP'; displayGrade = 'PP'; tone = 'ok';
      }
      return {
        course, entry, spec, rc, sc,
        cieTotal: cieVal, cieMax: spec.cieMaxT, seeTotal: null, seeMax: 0, maxTotal: spec.cieMaxT,
        status, displayGrade, gp: null, pct: cieVal !== null ? round1((cieVal / spec.cieMaxT) * 100) : null,
        tone, attStatus, isDX: status === 'NP', isAudit: true,
        dxReasons: auditDxReasons, seeFailReasons: [], matrix: [],
        effectiveGp: null, projectionKind: 'none',
      };
    }

    const cieMax = spec.cieMaxT + spec.cieMaxL;
    const seeMax = spec.seeMaxT + spec.seeMaxL;
    const maxTotal = cieMax + seeMax;
    const hasCie = rc.mode !== 'empty';
    const cieTotal = hasCie ? round1(rc.cieT + rc.cieL) : null;
    const cieMaxEntered = round1((rc.cieTMaxEntered || 0) + (rc.cieLMaxEntered || 0));

    /* Attendance check */
    let attStatus = null;
    if (rc.attendance !== null) {
      if (rc.attendance < 75) attStatus = 'nsar';
      else if (rc.attendance < 85) attStatus = 'condonation';
      else attStatus = 'ok';
    }

    /* Confirmed DX checks (never fire DX on unentered slots while maxPossible still passes) */
    const dxReasons = [];
    if (attStatus === 'nsar') dxReasons.push(`Attendance ${rc.attendance}% < 75% (NSAR)`);
    if (spec.hasTheory && rc.cieTEntered) {
      if (rc.mode === 'direct' && rc.cieT < spec.cieMinT) {
        dxReasons.push(`Theory CIE ${rc.cieT} < ${spec.cieMinT}/${spec.cieMaxT}`);
      } else if (rc.maxPossibleCieT < spec.cieMinT) {
        dxReasons.push(`Theory CIE max possible ${rc.maxPossibleCieT} < ${spec.cieMinT}/${spec.cieMaxT}`);
      } else if (scheme === '2025' && !entry.useDirectCie && rc.maxPossibleQt < spec.qtMin) {
        dxReasons.push(`Quiz+Test max ${rc.maxPossibleQt} < ${spec.qtMin}/${spec.qtMax}`);
      }
    }
    if (spec.hasLab && rc.cieLEntered) {
      if (rc.mode === 'direct' && rc.cieL < spec.cieMinL) {
        dxReasons.push(`Lab CIE ${rc.cieL} < ${spec.cieMinL}/${spec.cieMaxL}`);
      } else if (rc.maxPossibleCieL < spec.cieMinL) {
        dxReasons.push(`Lab CIE max possible ${rc.maxPossibleCieL} < ${spec.cieMinL}/${spec.cieMaxL}`);
      }
    }
    /* Combined >= 40% CIE on 150-pt TL150 / 100-pt TL100_BEST */
    if (hasCie && spec.hasTheory && spec.hasLab && (rc.maxPossibleCieT + rc.maxPossibleCieL) < Math.ceil(cieMax * 0.4)) {
      dxReasons.push(`Combined CIE cannot reach ${Math.ceil(cieMax * 0.4)}/${cieMax}`);
    }

    const isDX = dxReasons.length > 0;
    const qtRequired = scheme === '2025' && !entry.useDirectCie && rc.cieTMode !== 'overall' && !spec.isZeroCie && spec.hasTheory && spec.qtMin > 0;
    const qtGateMet = !qtRequired || rc.qtSum >= spec.qtMin;
    const isCieQualifiedNow = hasCie && !isDX
      && (!spec.hasTheory || rc.cieT >= spec.cieMinT)
      && (!spec.hasLab || rc.cieL >= spec.cieMinL)
      && (cieTotal >= Math.ceil(cieMax * 0.4))
      && qtGateMet;
    const qtGatePending = Boolean(hasCie && !isDX && qtRequired && rc.cieT >= spec.cieMinT && !qtGateMet);
    const qtShortfall = qtGatePending ? round1(spec.qtMin - rc.qtSum) : 0;

    /* Build Target SEE Matrix using currently entered CIE (+ potential if still partial) */
    const baseCieForMatrix = cieTotal ?? 0;
    const maxCiePotential = round1((rc.maxPossibleCieT || 0) + (rc.maxPossibleCieL || 0));
    const matrix = TARGET_GRADES.map(g => {
      const reqAggregate = cleanFloat((g.min * maxTotal) / 100);
      if (!hasCie || isDX) {
        return { grade: g.grade, gp: g.gp, minPct: g.min, reqSee: null, maxSee: seeMax, reachable: false, reachableWithPotential: false, unit: 'SEE' };
      }

      if (spec.hasTheory && spec.hasLab && entry.splitSee) {
        const knownSeeL = sc.seeL ?? spec.seeMinL;
        const reqSeeT = Math.max(spec.seeMinT, Math.ceil(cleanFloat(reqAggregate - baseCieForMatrix - knownSeeL)));
        const labFail = sc.seeL !== null && sc.seeL < spec.seeMinL;
        const reachable = !labFail && reqSeeT <= spec.seeMaxT;
        const maxLabPotential = sc.seeL ?? spec.seeMaxL;
        const minSeeWithPotential = Math.max(spec.seeMinT, Math.ceil(cleanFloat(reqAggregate - maxCiePotential - maxLabPotential)));
        const reachableWithPotential = !labFail && cleanFloat(maxCiePotential + spec.seeMaxT + maxLabPotential) >= reqAggregate;
        const minExtraCie = Math.max(0, Math.ceil(cleanFloat(reqAggregate - baseCieForMatrix - spec.seeMaxT - maxLabPotential)));
        return {
          grade: g.grade, gp: g.gp, minPct: g.min, reqSee: reqSeeT, maxSee: spec.seeMaxT,
          reachable, reachableWithPotential, minSeeWithPotential, minExtraCie,
          assumingLabMin: sc.seeL === null, assumedLabSee: knownSeeL, unit: 'Th SEE',
        };
      }

      const minSeeFloor = spec.seeMinT + spec.seeMinL;
      const reqSee = Math.max(minSeeFloor, Math.ceil(cleanFloat(reqAggregate - baseCieForMatrix)));
      const minSeeWithPotential = Math.max(minSeeFloor, Math.ceil(cleanFloat(reqAggregate - maxCiePotential)));
      const reachableWithPotential = cleanFloat(maxCiePotential + seeMax) >= reqAggregate;
      const minExtraCie = Math.max(0, Math.ceil(cleanFloat(reqAggregate - baseCieForMatrix - seeMax)));
      return {
        grade: g.grade, gp: g.gp, minPct: g.min, reqSee, maxSee: seeMax,
        reachable: reqSee <= seeMax, reachableWithPotential, minSeeWithPotential, minExtraCie,
        splitNote: (spec.hasTheory && spec.hasLab) ? `Th ≥${spec.seeMinT} + Lab ≥${spec.seeMinL}` : null,
        unit: (spec.hasTheory && spec.hasLab) ? 'SEE' : (spec.hasLab ? 'Lab SEE' : 'SEE'),
      };
    });

    /* Check ACTUAL SEE outcome when user entered SEE */
    const seeFailReasons = [];
    let actualGrade = null, actualGp = null, actualPct = null, isXEligible = false;
    let combinedSeeSplitWarning = false, xAssumesAttendance = false;
    if (sc.complete) {
      if (spec.hasTheory && spec.hasLab && !sc.isCombined) {
        if (sc.seeT < spec.seeMinT) seeFailReasons.push(`Theory SEE ${sc.seeT} < ${spec.seeMinT}/${spec.seeMaxT}`);
        if (sc.seeL < spec.seeMinL) seeFailReasons.push(`Lab SEE ${sc.seeL} < ${spec.seeMinL}/${spec.seeMaxL}`);
      } else if (spec.hasTheory && spec.hasLab && sc.isCombined) {
        if (sc.seeTotal < spec.seeMinT + spec.seeMinL) {
          seeFailReasons.push(`SEE ${sc.seeTotal} < ${spec.seeMinT + spec.seeMinL}/${seeMax}`);
        } else if (hasCie && !isDX) {
          combinedSeeSplitWarning = true;
        }
      } else if (spec.hasTheory) {
        if (sc.seeT < spec.seeMinT) seeFailReasons.push(`SEE ${sc.seeT} < ${spec.seeMinT}/${spec.seeMaxT}`);
      } else if (spec.hasLab) {
        if (sc.seeL < spec.seeMinL) seeFailReasons.push(`Lab SEE ${sc.seeL} < ${spec.seeMinL}/${spec.seeMaxL}`);
      }

      if (hasCie) {
        /* RVCE strict cutoffs: scaled CIE/SEE keep 0.1 resolution without auto-rounding 89.5% -> 90% */
        const agg = round1(cieTotal + sc.seeTotal);
        actualPct = round1((agg * 100) / maxTotal);
        const ciePct = cleanFloat((cieTotal * 100) / cieMax);
        isXEligible = !isDX && seeFailReasons.length > 0 && ciePct >= 90 && (rc.attendance === null || rc.attendance >= 85);
        xAssumesAttendance = Boolean(isXEligible && rc.attendance === null);
        if (isDX) {
          actualGrade = 'DX'; actualGp = 0;
        } else if (seeFailReasons.length > 0 || actualPct < 40) {
          if (seeFailReasons.length === 0 && actualPct < 40) {
            seeFailReasons.push(`Total ${actualPct}% < 40%`);
          }
          combinedSeeSplitWarning = false;
          actualGrade = isXEligible ? 'X*' : 'F'; actualGp = 0;
        } else {
          const gObj = lookupGrade(actualPct);
          actualGrade = gObj.grade; actualGp = gObj.gp;
        }
      }
    }

    let status = 'UNENTERED', displayGrade = '—', gp = null, tone = 'muted';
    if (isDX) {
      status = 'DX'; displayGrade = 'DX'; gp = 0; tone = 'danger';
    } else if (sc.complete && hasCie) {
      status = actualGp > 0 ? 'ACTUAL' : (isXEligible ? 'X' : 'F');
      displayGrade = actualGrade; gp = actualGp;
      tone = actualGp > 0 ? lookupGrade(actualPct).tone : 'danger';
    } else if (hasCie && !isCieQualifiedNow) {
      status = 'CIE_PARTIAL';
      displayGrade = `${cieTotal}/${cieMaxEntered || cieMax}`;
      tone = 'warn';
    } else if (hasCie) {
      status = 'CIE_READY';
      displayGrade = `${cieTotal}/${cieMax}`;
      tone = 'info';
    } else if (sc.complete && !hasCie) {
      status = 'SEE_ONLY';
      displayGrade = 'Add CIE';
      tone = 'warn';
    }

    /* Effective contribution for SGPA/CGPA (actual SEE > chosen target chip) */
    let effectiveGp = null, effectiveGrade = null, projectionKind = 'none', targetWarning = null;
    if (status === 'DX' || status === 'F' || status === 'X') {
      effectiveGp = 0; effectiveGrade = displayGrade; projectionKind = 'actual';
    } else if (status === 'ACTUAL') {
      effectiveGp = gp; effectiveGrade = displayGrade; projectionKind = 'actual';
    } else if (entry.targetGrade) {
      const wanted = TARGET_GRADES.find(g => g.grade === entry.targetGrade);
      if (wanted) {
        if (!hasCie) {
          effectiveGp = wanted.gp; effectiveGrade = wanted.grade; projectionKind = 'target';
        } else {
          const slot = matrix.find(m => m.grade === wanted.grade);
          if (slot && (slot.reachable || (rc.mode === 'partial' && slot.reachableWithPotential))) {
            effectiveGp = wanted.gp; effectiveGrade = wanted.grade; projectionKind = 'target';
          } else {
            const bestReachable = matrix.find(m => m.reachable || (rc.mode === 'partial' && m.reachableWithPotential));
            if (bestReachable) {
              effectiveGp = bestReachable.gp; effectiveGrade = bestReachable.grade; projectionKind = 'target';
              targetWarning = `${wanted.grade} unreachable at CIE ${cieTotal}; max ${bestReachable.grade}`;
            } else if (rc.mode === 'partial') {
              effectiveGp = wanted.gp; effectiveGrade = wanted.grade; projectionKind = 'target';
            }
          }
        }
      }
    }

    /* Best target chip to highlight */
    const activeTargetRow = entry.targetGrade ? matrix.find(m => m.grade === entry.targetGrade) : null;

    return {
      course, entry, spec, rc, sc,
      cieTotal, cieMax, cieMaxEntered,
      seeTotal: sc.seeTotal, seeMax, maxTotal,
      status, displayGrade, gp, pct: actualPct, tone,
      attStatus, isDX, isCieQualifiedNow, isXEligible, xAssumesAttendance,
      qtGatePending, qtShortfall, combinedSeeSplitWarning, isAudit: false,
      dxReasons, seeFailReasons, matrix, activeTargetRow,
      effectiveGp, effectiveGrade, projectionKind, targetWarning,
    };
  }

  function calculateSemesterSummary(evaluations) {
    let totalCredits = 0;
    let actualCredits = 0, actualPoints = 0;
    let projectedCredits = 0, projectedPoints = 0;
    let cieReadyCredits = 0, dxCount = 0, condonationCount = 0, failCount = 0, pendingXCount = 0, unenteredCount = 0;

    evaluations.forEach(ev => {
      if (ev.isAudit) return;
      const cr = Number(ev.course.credits) || 0;
      totalCredits += cr;
      if (ev.attStatus === 'condonation') condonationCount++;
      if (ev.isDX) dxCount++;
      if (ev.status === 'X') pendingXCount++;
      if (ev.status === 'F' || ev.status === 'X') failCount++;
      if (ev.status === 'UNENTERED' && ev.projectionKind === 'none') unenteredCount++;
      if (ev.isCieQualifiedNow) cieReadyCredits += cr;

      if (ev.projectionKind === 'actual') {
        if (ev.status !== 'X') {
          actualCredits += cr;
          actualPoints += cr * ev.effectiveGp;
        }
        projectedCredits += cr;
        projectedPoints += cr * ev.effectiveGp;
      } else if (ev.projectionKind === 'target') {
        projectedCredits += cr;
        projectedPoints += cr * ev.effectiveGp;
      }
    });

    const actualSgpa = actualCredits > 0 ? actualPoints / actualCredits : null;
    const projectedSgpa = projectedCredits > 0 ? projectedPoints / projectedCredits : null;

    return {
      totalCredits,
      actualCredits,
      actualPoints,
      actualSgpa,
      projectedCredits,
      projectedPoints,
      projectedSgpa,
      pendingXCount,
      isFullSemesterCovered: projectedCredits === totalCredits && totalCredits > 0,
      cieReadyCredits,
      dxCount,
      condonationCount,
      failCount,
      unenteredCount,
    };
  }

  function calculateCgpaSummary(state, activeSemSummary) {
    const isLat = state.entryType === 'lateral';
    const degreeTotalCredits = isLat ? 120 : 160;
    const curSemNum = Number(state.sem) || (isLat ? 3 : 1);
    const hasPriorSems = isLat ? curSemNum > 3 : curSemNum > 1;

    /* Aggregate other semesters saved in state.semesters that match current scheme+branch and are NOT activeSem */
    let otherSavedCr = 0, otherSavedPoints = 0;
    const activeCtx = contextKey(state.scheme, state.branch, state.sem, state.cycleOrder);
    const activeSemData = state.semesters && state.semesters[activeCtx];
    const activeSummary = activeSemSummary;

    const availSems = getAvailableSemesters(state.scheme, state.branch, state.entryType, state);
    availSems.forEach(s => {
      if (Number(s) === Number(state.sem)) return;
      const ck = contextKey(state.scheme, state.branch, s, state.cycleOrder);
      const sd = state.semesters && state.semesters[ck];
      const customs = (state.customCoursesByCtx && state.customCoursesByCtx[ck]) || [];
      if (!sd && !customs.length) return;
      const res = resolveSemesterCourses(state.scheme, state.branch, s, state.cycleOrder, (sd && sd.entries) || {}, customs, state.entryType);
      const evals = res.courses.map(c => evaluateCourse(c, sd && sd.entries && sd.entries[c.slotId], state.scheme));
      const sum = calculateSemesterSummary(evals);
      if (sum.projectedCredits > 0) {
        otherSavedCr += sum.projectedCredits;
        otherSavedPoints += sum.projectedPoints;
      }
    });

    const curCr = activeSummary ? activeSummary.projectedCredits : 0;
    const curPts = activeSummary ? activeSummary.projectedPoints : 0;
    const curFullCr = activeSummary ? Math.max(curCr, activeSummary.totalCredits || 0) : 0;
    const maxPriorCredits = hasPriorSems ? Math.max(0, degreeTotalCredits - otherSavedCr - curFullCr) : 0;

    /* Combine Prior CGPA + current semester projection without exceeding degreeTotalCredits or allowing prior on first sem */
    const rawPriorCr = hasPriorSems ? (clampOrNull(state.priorCredits, 0, maxPriorCredits) ?? 0) : 0;
    const priorCgpa = hasPriorSems ? (clampOrNull(state.priorCgpa, 0, 10) ?? 0) : 0;
    const priorConfigured = hasPriorSems && rawPriorCr > 0 && priorCgpa > 0;
    const priorCr = priorConfigured ? rawPriorCr : 0;
    const priorPoints = priorCr * priorCgpa;

    const totalTrackedCr = priorCr + otherSavedCr + curCr;
    const cgpa = totalTrackedCr > 0 ? ((priorPoints + otherSavedPoints + curPts) / totalTrackedCr) : null;

    return {
      isLateral: isLat,
      hasPriorSems,
      maxPriorCredits,
      degreeTotalCredits,
      priorCredits: priorCr,
      rawPriorCredits: rawPriorCr,
      priorConfigured,
      priorCgpa,
      otherSavedCredits: otherSavedCr,
      currentCredits: curCr,
      totalTrackedCredits: totalTrackedCr,
      cgpa,
      rawActiveEntryCount: activeSemData ? Object.keys(activeSemData.entries || {}).length : 0,
    };
  }

  function makeSampleEntriesForCourses(courses, auditCourse, scheme) {
    const entries = {};
    const templates = [
      { q1: 9, q2: 8, t1: 42, t2: 44, el1: 17, el2: 18, labEx: 27, labTest: 9, labPbl: 9, attendance: 92, targetGrade: 'O' },
      { q1: 8, q2: 8, t1: 38, t2: 41, el1: 16, el2: 17, labEx: 26, labTest: 8, labPbl: 8, attendance: 89, targetGrade: 'A+' },
      { q1: 7, q2: 8, t1: 36, t2: 39, el1: 15, el2: 16, labEx: 25, labTest: 8, labPbl: 8, attendance: 86, targetGrade: 'A' },
    ];
    courses.forEach((c, idx) => {
      const tpl = templates[idx % templates.length];
      const spec = getShapeSpec(c, scheme);
      const ent = createBlankEntry(c);
      if (spec.hasTheory) {
        if (spec.isNptel) {
          if (spec.isZeroCie) { ent.targetGrade = 'A+'; }
          else { ent.directCieT = 41; ent.targetGrade = 'A+'; }
        } else if (c.shape === 'TL100_BEST') {
          ent.q1 = 8; ent.q2 = 9; ent.t1 = 21; ent.t2 = 22; ent.el1 = 17;
          ent.labEx = 26; ent.labTest = 9; ent.labPbl = 9;
          ent.targetGrade = 'A+';
        } else if (spec.cieMaxT === 50) {
          const qVal = spec.quizMax === 5 ? 4 : 8;
          ent.q1 = qVal; ent.q2 = qVal; ent.t1 = 20; ent.t2 = 21; ent.el1 = 16;
          ent.targetGrade = 'A+';
        } else {
          ent.q1 = tpl.q1; ent.q2 = tpl.q2; ent.t1 = tpl.t1; ent.t2 = tpl.t2; ent.el1 = tpl.el1; ent.el2 = tpl.el2;
          if (spec.hasLab) { ent.labEx = tpl.labEx; ent.labTest = tpl.labTest; ent.labPbl = tpl.labPbl; }
          ent.targetGrade = tpl.targetGrade;
        }
      } else if (spec.hasLab) {
        const prof = getLabProfile(c);
        prof.cie.forEach(p => { ent.labParts[p.key] = Math.round(p.max * 0.88); });
        ent.targetGrade = 'O';
      }
      ent.attendance = tpl.attendance;
      entries[c.slotId] = ent;
    });
    if (auditCourse) {
      const aEnt = createBlankEntry(auditCourse);
      if (auditCourse.hasAuditEl) {
        aEnt.q1 = 4; aEnt.q2 = 4; aEnt.t1 = 15; aEnt.t2 = 16; aEnt.el1 = 16;
      } else {
        aEnt.q1 = 8; aEnt.q2 = 8; aEnt.t1 = 22; aEnt.t2 = 24;
      }
      aEnt.attendance = 90;
      entries[auditCourse.slotId] = aEnt;
    }
    return entries;
  }

  function findEasiestClutch(evaluations) {
    const totalCr = evaluations.reduce((a, e) => a + (e.isAudit ? 0 : (Number(e.course.credits) || 0)), 0);
    if (totalCr <= 0) return null;
    let best = null;
    evaluations.forEach(ev => {
      if (ev.isAudit || ev.isDX || ev.rc.mode === 'empty' || ev.status === 'ACTUAL') return;
      const cr = Number(ev.course.credits) || 0;
      if (cr <= 0) return;
      if (ev.effectiveGp === null || ev.effectiveGp === undefined) return;
      const curGp = ev.effectiveGp;
      const candidates = ev.matrix.filter(m => m.reachable && m.gp > curGp);
      if (!candidates.length) return;
      // Pick the smallest jump above current grade (most realistic next tier)
      const nextTier = candidates[candidates.length - 1];
      const curReq = ev.activeTargetRow && ev.activeTargetRow.reachable ? ev.activeTargetRow.reqSee : (ev.spec.seeMinT + ev.spec.seeMinL);
      const extraSee = Math.max(1, nextTier.reqSee - curReq);
      const sgpaGain = (cr * (nextTier.gp - curGp)) / totalCr;
      const score = (sgpaGain * 100) / extraSee;
      if (!best || score > best.score) {
        best = {
          slotId: ev.course.slotId,
          code: ev.course.code,
          title: ev.course.title,
          credits: cr,
          fromGrade: ev.effectiveGrade || '—',
          toGrade: nextTier.grade,
          reqSee: nextTier.reqSee,
          maxSee: nextTier.maxSee,
          unit: nextTier.unit,
          sgpaGain: Math.round(sgpaGain * 100) / 100,
          score,
        };
      }
    });
    return best;
  }

  function defaultState() {
    return {
      version: 5,
      scheme: '2025',
      branch: 'CS',
      entryType: 'regular',
      sem: 3,
      cycleOrder: 'chem_first',
      priorCredits: 0,
      priorCgpa: 0,
      theme: 'dark',
      seed: 'blue',
      bgMode: 'origami',
      tickSound: false,
      hue: 255,
      mode: 'sgpa',
      semesters: {},
      customCoursesByCtx: {},
      extraSemesters: {},
    };
  }

  function migrateV4ToV5(v4) {
    const next = defaultState();
    next.theme = v4.theme === 'light' ? 'light' : 'dark';
    next.hue = Number.isFinite(Number(v4.hue)) ? Number(v4.hue) : 255;
    next.branch = 'CS';
    next.scheme = '2025';
    next.sem = v4.activeSem === 'sem4' ? 4 : 3;
    next.priorCredits = Number.isFinite(Number(v4.priorCredits)) ? Number(v4.priorCredits) : 40;
    next.priorCgpa = Number.isFinite(Number(v4.priorCgpa)) ? Number(v4.priorCgpa) : 0;

    /* Only migrate v4 entries if user imported a PDF or explicitly edited marks */
    const sems = v4.semesters || {};
    ['sem3', 'sem4'].forEach(sk => {
      const oldSem = sems[sk];
      if (!oldSem || !oldSem.entries) return;
      const semNum = sk === 'sem4' ? 4 : 3;
      const ck = contextKey('2025', 'CS', semNum);
      const migratedEntries = {};
      Object.entries(oldSem.entries).forEach(([id, ent]) => {
        if (!ent) return;
        const hasImported = ent.pdfDates && Object.keys(ent.pdfDates).length > 0;
        if (!hasImported) return;
        const r = ent.rubric || {};
        migratedEntries[id] = {
          selectedCode: ent.selectedCode || id,
          useDirectCie: !r.useRubric && Number.isFinite(ent.cieT),
          directCieT: !r.useRubric ? numOrNull(ent.cieT) : null,
          directCieL: !r.useRubric ? numOrNull(ent.cieL) : null,
          q1: numOrNull(r.q1), q2: numOrNull(r.q2), reQuiz: numOrNull(r.reQuiz), useReQuiz: !!r.useReQuiz,
          t1: numOrNull(r.t1), t2: numOrNull(r.t2), imp: numOrNull(r.imp), useImp: !!r.useImp,
          el1: numOrNull(r.el1), el2: numOrNull(r.el2),
          labEx: numOrNull(r.labEx), labTest: numOrNull(r.labTest), labPbl: numOrNull(r.labPbl),
          labParts: r.labParts || {},
          attendance: numOrNull(r.attendance),
          splitSee: false,
          seeT: null, seeL: null,
          pdfDates: ent.pdfDates || {},
        };
      });
      if (Object.keys(migratedEntries).length > 0) {
        next.semesters[ck] = { entries: migratedEntries };
      }
    });
    return next;
  }


  /* Given a desired SGPA (e.g. 9.0), find the lowest-effort reachable grade mix
     across all credit-bearing courses (respecting locked actual SEE or DX courses). */
  function solveTargetSgpa(evaluations, goalSgpa) {
    const goal = Number(goalSgpa);
    const creditEvals = (evaluations || []).filter(e => !e.isAudit && (e.course.credits || 0) > 0);
    if (!creditEvals.length || !Number.isFinite(goal)) {
      return { achievable: false, projectedSgpa: null, maxPossibleSgpa: null, avgSeePct: null, plan: {} };
    }

    const totalCr = creditEvals.reduce((s, e) => s + (e.course.credits || 0), 0);
    const items = creditEvals.map(ev => {
      const cr = ev.course.credits || 0;
      const locked = ev.isDX || ev.status === 'ACTUAL' || ev.status === 'F' || ev.status === 'X';
      if (locked) {
        const gp = ev.gp !== null && ev.gp !== undefined ? ev.gp : 0;
        return { ev, cr, locked: true, options: [{ grade: ev.displayGrade, gp, reqSee: null, maxSee: ev.seeMax, effort: 0 }], idx: 0 };
      }
      const hasCie = ev.rc && ev.rc.mode !== 'empty';
      // Matrix is ordered O (10) down to P (4); reverse so idx 0 is lowest reachable grade
      const rev = [...ev.matrix].reverse().filter(m => !hasCie || m.reachable || (ev.rc.mode === 'partial' && m.reachableWithPotential));
      if (!rev.length) {
        return { ev, cr, locked: true, options: [{ grade: 'F', gp: 0, reqSee: null, maxSee: ev.seeMax, effort: 1 }], idx: 0 };
      }
      const options = rev.map(m => {
        const req = m.reachable ? m.reqSee : (Number.isFinite(m.minSeeWithPotential) ? m.minSeeWithPotential : null);
        const max = m.maxSee || ev.seeMax || 100;
        const effort = hasCie && Number.isFinite(req) ? (req / max) : (m.gp / 10);
        return { grade: m.grade, gp: m.gp, reqSee: req, maxSee: max, unit: m.unit, effort };
      });
      return { ev, cr, locked: false, options, idx: 0 };
    });

    const maxWeighted = items.reduce((s, it) => s + it.cr * it.options[it.options.length - 1].gp, 0);
    const maxPossibleSgpa = Math.round((maxWeighted / totalCr) * 100) / 100;

    let curWeighted = items.reduce((s, it) => s + it.cr * it.options[it.idx].gp, 0);
    const targetWeighted = goal * totalCr - 1e-6;

    // Greedy minimum-effort hill climb: each step bumps the course with lowest SEE effort per weighted GP gained
    let guard = 0;
    while (curWeighted < targetWeighted && guard < 200) {
      guard++;
      let bestItem = null;
      let bestScore = Infinity;
      for (const it of items) {
        if (it.locked || it.idx >= it.options.length - 1) continue;
        const cur = it.options[it.idx];
        const nxt = it.options[it.idx + 1];
        const gpGain = (nxt.gp - cur.gp) * it.cr;
        if (gpGain <= 0) continue;
        // Prefer lower absolute SEE% required, breaking ties by larger credit impact
        const score = (nxt.effort * 100) - (gpGain * 1.2);
        if (score < bestScore) {
          bestScore = score;
          bestItem = it;
        }
      }
      if (!bestItem) break;
      const before = bestItem.options[bestItem.idx].gp;
      bestItem.idx++;
      curWeighted += bestItem.cr * (bestItem.options[bestItem.idx].gp - before);
    }

    const projectedSgpa = Math.round((curWeighted / totalCr) * 100) / 100;
    const plan = {};
    let seePctSum = 0, seePctCount = 0;
    items.forEach(it => {
      if (it.locked) return;
      const pick = it.options[it.idx];
      plan[it.ev.course.slotId] = {
        code: it.ev.course.code,
        grade: pick.grade,
        gp: pick.gp,
        reqSee: pick.reqSee,
        maxSee: pick.maxSee,
        unit: pick.unit,
      };
      if (Number.isFinite(pick.reqSee) && pick.maxSee > 0) {
        seePctSum += (pick.reqSee / pick.maxSee) * 100;
        seePctCount++;
      }
    });

    return {
      achievable: projectedSgpa + 0.005 >= goal,
      projectedSgpa,
      maxPossibleSgpa,
      avgSeePct: seePctCount > 0 ? Math.round(seePctSum / seePctCount) : null,
      plan,
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const isPlain = v => Boolean(v && typeof v === 'object' && !Array.isArray(v));
        if (isPlain(parsed)) {
          const def = defaultState();
          const out = { ...def, ...parsed };
          if (!isPlain(out.semesters)) out.semesters = {};
          if (!isPlain(out.customCoursesByCtx)) out.customCoursesByCtx = {};
          if (!isPlain(out.extraSemesters)) out.extraSemesters = {};
          return out;
        }
      }
      for (const lk of LEGACY_KEYS) {
        const oldRaw = localStorage.getItem(lk);
        if (oldRaw) {
          const oldObj = JSON.parse(oldRaw);
          const migrated = migrateV4ToV5(oldObj);
          saveState(migrated);
          return migrated;
        }
      }
    } catch (e) {}
    return defaultState();
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (e) {
      return false;
    }
  }

  root.RVCE_GRADING = {
    STORAGE_KEY,
    GRADE_SCALE,
    TARGET_GRADES,
    LAB_PROFILES,
    EVAL_SHAPES,
    numOrNull,
    clampOrNull,
    round1,
    lookupGrade,
    getSchemeBundle,
    getAllCoursesMap,
    getBranchMeta,
    getAvailableSemesters,
    getDefaultCycleOrder,
    contextKey,
    getSemesterTemplate,
    getShapeSpec,
    getLabProfile,
    resolveSemesterCourses,
    createBlankEntry,
    mergeEntryWithCourse,
    evaluateCourse,
    calculateSemesterSummary,
    calculateCgpaSummary,
    findEasiestClutch,
    solveTargetSgpa,
    makeSampleEntriesForCourses,
    defaultState,
    loadState,
    saveState,
  };
})(typeof window !== 'undefined' ? window : globalThis);
