/* Hardened 100% Client-Side RVCE Progress Report PDF Parser & Merge Planner */
(function (root) {
  'use strict';

  const SLOT_DEFS = [
    { key: 'ignore',      label: 'Skip column',             short: 'Skip',     max: 0 },
    { key: 'q1',          label: 'Quiz 1 (/10)',            short: 'Quiz 1',   max: 10 },
    { key: 'q2',          label: 'Quiz 2 (/10)',            short: 'Quiz 2',   max: 10 },
    { key: 'reQuiz',      label: 'Re-Quiz (/10)',           short: 'Re-Quiz',  max: 10 },
    { key: 't1',          label: 'Test 1 / CIE 1',          short: 'Test 1',   max: 50 },
    { key: 't2',          label: 'Test 2 / CIE 2',          short: 'Test 2',   max: 50 },
    { key: 'imp',         label: 'Improvement / CIE 3',     short: 'Imp Test', max: 50 },
    { key: 'el1',         label: 'Experiential EL 1 (/20)', short: 'EL 1',     max: 20 },
    { key: 'el2',         label: 'Experiential EL 2 (/20)', short: 'EL 2',     max: 20 },
    { key: 'elTotal',     label: 'Total EL (/40)',          short: 'EL Total', max: 40 },
    { key: 'labEx',       label: 'Lab Record / Conduction', short: 'Lab Rec',  max: 30 },
    { key: 'labTest',     label: 'Lab Test (/10)',          short: 'Lab Test', max: 10 },
    { key: 'labPbl',      label: 'Lab PBL / EL (/10)',      short: 'Lab PBL',  max: 10 },
    { key: 'attendance',  label: 'Attendance % (/100)',     short: 'Attn %',   max: 100 },
    { key: 'directCieT',  label: 'Direct Theory CIE',       short: 'Th CIE',   max: 100 },
    { key: 'directCieL',  label: 'Direct Lab CIE (/50)',    short: 'Lab CIE',  max: 50 },
    { key: 'seeT',        label: 'Theory SEE',              short: 'Th SEE',   max: 100 },
    { key: 'seeL',        label: 'Lab SEE (/50)',           short: 'Lab SEE',  max: 50 },
  ];

  const COURSE_ALIASES = {
    'MAT139BT': ['MAT149BT', 'MAT149AT', 'MA149AT'],
    'MAT149AT': ['MAT139BT', 'MAT149BT', 'MA149AT'],
    'CS149BT':  ['CS139AT', 'CS139DT'],
    'CS139AT':  ['CS149BT'],
    'CV242TA':  ['CV232TA'],
    'ME242TB':  ['ME232TB'],
    'ME232TB':  ['ME242TB'],
    'BT242TD':  ['BT232TD'],
    'CS248ATA': ['CS248TAA'],
    'CS248ATB': ['CS248TAB'],
    'CI248ATB': ['CI248TAB', 'CS248TAC', 'CS248ATC'],
    'CS248ATD': ['CS248TAD'],
    'CS355TBF': ['CS248TAE', 'CS248ATE'],
    'CS365TDB': ['CS248TAF'],
    'CD374TFA': ['CD248TAA'],
    'CI248ATA': ['CI248TAA'],
    'CI248ATC': ['CI248TAC'],
    'CD355TBC': ['CD248TAC'],
    'CY248ATA': ['CY248TAA'],
    'CY248ATB': ['CY248TAB'],
    'CI238DL':  ['CS238DL'],
    'CY238DL':  ['CS238DL'],
    'ET238DL':  ['ET248DL'],
    'AS238DL':  ['AS248DL'],
    'CH238DL':  ['CH248DL'],
    'CV238DL':  ['CV248DL'],
    'CD363AI':  ['CD344AI'],
    'CV233AI':  ['CV247AI'],
    'ET355TBA': ['ET346TAC'],
    'ET355TBB': ['ET346TAD'],
    'AS255TBD': ['AS246TAE'],
    'CH246TBA': ['CH246TAA'],
    'CH246TBB': ['CH246TAB'],
    'CH255TBD': ['CH246TAC'],
    'CH365TDB': ['CH246TAD'],
    'HS248LA':  ['HS238LA'],
    'HS248LB':  ['HS238LB'],
    'HS248LC':  ['HS238LC'],
    'HS248LD':  ['HS238LD'],
    'HS248LE':  ['HS238LE'],
    'HS248LF':  ['HS238LF'],
    'HS248LG':  ['HS238LG'],
    'HS248LH':  ['HS238LH'],
    'CI114TA':  ['CI124TA'],
    'CI124TA':  ['CI114TA'],
    'CI115AIA': ['AI115AIA', 'AI125AIA'],
    'CI125AIA': ['AI125AIA', 'AI115AIA'],
    'IS115AID': ['CS115AID', 'CS125AID'],
    'IS125AID': ['CS125AID', 'CS115AID'],
  };

  function roundHalf(n) {
    return Math.round(n * 2) / 2;
  }

  function normCode(raw) {
    return String(raw || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  }

  function parseDateMs(str) {
    const m = String(str || '').match(/(\d{1,2})[-/](\d{1,2})[-/](\d{2,4})/);
    if (!m) return 0;
    const d = Number(m[1]), mo = Number(m[2]) - 1;
    const y = Number(m[3].length === 2 ? `20${m[3]}` : m[3]);
    return Date.UTC(y, mo, d) || 0;
  }

  function parseNumCell(str) {
    if (!str) return null;
    const cleaned = String(str).replace(/%/g, '').trim();
    if (/^(AB|ABS|ABSENT|NE|NA|N\/A|-|--)$/i.test(cleaned)) return null;
    const m = cleaned.match(/^\d+(?:\.\d+)?$/);
    return m ? Number(m[0]) : null;
  }

  function guessAssessmentSlot(label) {
    const s = String(label || '').toUpperCase().replace(/[_-]+/g, ' ').trim();
    if (/ATTN|ATTENDANCE/.test(s)) return 'attendance';
    if (/LAB\s*SEE|PRACTICAL\s*SEE/.test(s)) return 'seeL';
    if (/THEORY\s*SEE|\bSEE\b/.test(s)) return 'seeT';
    if (/LAB\s*CIE|PRACTICAL\s*CIE/.test(s)) return 'directCieL';
    if (/LAB\s*TEST/.test(s)) return 'labTest';
    if (/LAB\s*(EL|PBL)|\bPBL\b/.test(s)) return 'labPbl';
    if (/THEORY\s*CIE|CIE\s*TOTAL|TOTAL\s*CIE|^CIE$/.test(s)) return 'directCieT';
    if (/RE\s*QUIZ|MAKEUP\s*QUIZ|QUIZ\s*3|\bQ\s*3\b/.test(s)) return 'reQuiz';
    if (/QUIZ\s*(2|II)\b|\bQ\s*2\b/.test(s)) return 'q2';
    if (/QUIZ\s*(1|I)\b|\bQ\s*1\b|\bQUIZ\b/.test(s)) return 'q1';
    if (/IMP|RETEST|MAKEUP\s*TEST|(TEST|CIE|IA)\s*(3|III)\b|\bT\s*3\b/.test(s)) return 'imp';
    if (/(TEST|CIE|IA)\s*(2|II)\b|\bT\s*2\b/.test(s)) return 't2';
    if (/(TEST|CIE|IA)\s*(1|I)\b|\bT\s*1\b|\bTEST\b/.test(s)) return 't1';
    if (/EL\s*TOTAL|TOTAL\s*EL|OVERALL\s*EL|^EL$/.test(s)) return 'elTotal';
    if (/EL\s*(2|II)|PHASE\s*(2|II)|MATLAB/.test(s)) return 'el2';
    if (/EL\s*(1|I)|PHASE\s*(1|I)/.test(s)) return 'el1';
    if (/LAB|RECORD/.test(s)) return 'labEx';
    return 'ignore';
  }

  function mergeHorizontalTokens(items, yTol, xGap) {
    const yt = yTol ?? 3.5;
    const xg = xGap ?? 5;
    const sorted = [...items].sort((a, b) => a.y - b.y || a.x - b.x);
    const out = [];
    sorted.forEach(tok => {
      const last = out[out.length - 1];
      if (last && Math.abs(tok.y - last.y) <= yt && (tok.x - last.x2) <= xg && (tok.x - last.x2) >= -6 && !headersConflict(last.str, tok.str)) {
        last.str = `${last.str} ${tok.str}`.replace(/\s+/g, ' ').trim();
        last.x2 = Math.max(last.x2, tok.x2);
        last.w = last.x2 - last.x;
        last.xc = (last.x + last.x2) / 2;
        last.y = (last.y + tok.y) / 2;
      } else {
        out.push({ ...tok });
      }
    });
    return out;
  }

  /* Prevent mutually incompatible header tokens (e.g. "Max Marks" & "Marks Obtained") from stacking together */
  function headersConflict(labelA, labelB) {
    const a = String(labelA).toLowerCase(), b = String(labelB).toLowerCase();
    const isMaxA = /\bmax\b/.test(a) && !/\b(obt(?:ained)?|scored|awarded|secured)\b/.test(a);
    const isMaxB = /\bmax\b/.test(b) && !/\b(obt(?:ained)?|scored|awarded|secured)\b/.test(b);
    const isObtA = /\b(obt(?:ained)?|scored|awarded|secured)\b/.test(a);
    const isObtB = /\b(obt(?:ained)?|scored|awarded|secured)\b/.test(b);
    if ((isMaxA && isObtB) || (isMaxB && isObtA)) return true;
    if ((/\bheld\b/.test(a) && /\battended\b/.test(b)) || (/\battended\b/.test(a) && /\bheld\b/.test(b))) return true;
    return false;
  }

  function stackHeaderTokens(tokens) {
    const sorted = [...tokens].sort((a, b) => a.x - b.x || a.y - b.y);
    const cols = [];
    sorted.forEach(tok => {
      const match = cols.find(c => {
        const ov = Math.min(c.x2, tok.x2) - Math.max(c.x, tok.x);
        const minW = Math.max(1, Math.min(c.w, tok.w));
        const sameX = Math.abs(tok.xc - c.xc) <= 12 || (ov / minW) >= 0.45;
        if (!sameX) return false;
        if (!c.items.every(prev => Math.abs(prev.y - tok.y) > 2.2)) return false;
        const curLbl = c.items.map(i => i.str).join(' ');
        return !headersConflict(curLbl, tok.str);
      });
      if (match) {
        match.items.push(tok);
        match.x = Math.min(match.x, tok.x);
        match.x2 = Math.max(match.x2, tok.x2);
        match.w = match.x2 - match.x;
        match.xc = (match.x + match.x2) / 2;
      } else {
        cols.push({ x: tok.x, x2: tok.x2, w: tok.w, xc: tok.xc, items: [tok] });
      }
    });
    cols.sort((a, b) => a.xc - b.xc);
    cols.forEach(c => {
      c.items.sort((a, b) => a.y - b.y);
      c.label = c.items.map(i => i.str).join(' ').replace(/\s+/g, ' ').trim();
    });
    return cols;
  }

  function classifyLeafRole(col) {
    const l = col.label || '';
    if (/sl\.?\s*no/i.test(l)) return 'slno';
    if (/course\s*code|^code$/i.test(l)) return 'code';
    if (/course\s*title|subject|course\s*name/i.test(l)) return 'title';
    if (/\bheld\b/i.test(l)) return 'held';
    if (/\battended\b/i.test(l)) return 'attended';
    if (/%|pct|attn/i.test(l)) return 'attPct';
    if (/date|as\s*on/i.test(l)) return 'date';
    /* Strictly guard Max headers from ever being mistaken for Marks Obtained */
    if (/\bmax\b/i.test(l) && !/\b(obt(?:ained)?|scored|awarded|secured)\b/i.test(l)) return 'max';
    if (col.directGroup || /\b(obt(?:ained)?|scored|awarded|secured)\b/i.test(l) || /^(marks|score|total)$/i.test(l)) return 'obtained';
    return 'other';
  }

  function parseReportPage(rawItems, pageW, pageH) {
    const tokens = rawItems
      .filter(it => it.str && it.str.trim())
      .map(it => {
        const x = it.transform[4], y = pageH - it.transform[5];
        const w = Math.max(2, it.width || it.str.length * 4.5);
        return { str: it.str.trim(), x, y, w, x2: x + w, xc: x + w / 2 };
      });
    if (!tokens.length) return { tokenCount: 0, usn: null, columns: [], rows: [], attZeroSkipped: 0 };

    const merged = mergeHorizontalTokens(tokens);
    const fullTopText = merged.slice(0, 75).map(t => t.str).join(' ');
    const usnMatch = fullTopText.match(/\b(?:RVCE|1RV)\d{2}[A-Z]{2,4}\d{2,4}\b/i);
    const usn = usnMatch ? usnMatch[0].toUpperCase() : null;

    const anchorTok = merged.find(t => /COURSE\s*CODE/i.test(t.str))
      || merged.find(t => /\bSL\.?\s*NO\b/i.test(t.str))
      || merged.find(t => /COURSE\s*TITLE/i.test(t.str));
    if (!anchorTok) return { tokenCount: tokens.length, usn, columns: [], rows: [], attZeroSkipped: 0 };

    const codeRegex = /^[A-Z]{2,4}\d{2,4}[A-Z0-9]{0,5}$/;
    const firstRowTok = merged.find(t => t.y > anchorTok.y + 8 && codeRegex.test(t.str.replace(/\s+/g, '')) && t.x < pageW * 0.45);
    const dataStartY = firstRowTok ? firstRowTok.y - 10 : anchorTok.y + 28;
    const headerAnchorToks = merged.filter(t =>
      t.y >= anchorTok.y - 26 && t.y <= anchorTok.y + 10
      && /^(SL\.?\s*NO|COURSE|QUIZ|TEST|CIE|IA|RE-?QUIZ|MAKEUP|IMP|IMPROVEMENT|RETEST|EXPERIENTIAL|\bEL\b|\bLAB\b|THEORY|\bSEE\b|ATTENDANCE|ATTN)\b/i.test(t.str)
    );
    const headerTopY = (headerAnchorToks.length ? Math.min(...headerAnchorToks.map(t => t.y)) : anchorTok.y - 16) - 3;

    const hdrTokens = merged.filter(t => t.y >= headerTopY && t.y < dataStartY && t.w < pageW * 0.72);
    const isGroupTok = t => /^(QUIZ|TEST|CIE|IA|RE-?QUIZ|MAKEUP|IMP|IMPROVEMENT|RETEST|EXPERIENTIAL|\bEL\b|\bLAB\b|THEORY|\bSEE\b|ATTENDANCE|ATTN)\b/i.test(t.str)
      && !/\b(max|obtained|held|attended|date)\b|%/i.test(t.str);

    const groupToks = hdrTokens.filter(isGroupTok).sort((a, b) => a.xc - b.xc);
    const leafTokens = hdrTokens.filter(t => !isGroupTok(t));
    const leafCols = stackHeaderTokens(leafTokens);

    const hasSubAssess = leafCols.some(c => /\b(max|obtained|scored|marks|awarded)\b/i.test(c.label));
    if (!hasSubAssess && groupToks.length > 0) {
      groupToks.forEach(gt => {
        if (!/ATTENDANCE|ATTN/i.test(gt.str)) {
          leafCols.push({ x: gt.x, x2: gt.x2, w: gt.w, xc: gt.xc, label: gt.str, directGroup: gt.str });
        }
      });
      leafCols.sort((a, b) => a.xc - b.xc);
    }
    if (!leafCols.length) return { tokenCount: tokens.length, usn, columns: [], rows: [], attZeroSkipped: 0 };

    leafCols.forEach(c => { c.role = classifyLeafRole(c); });

    const assessSlots = [];
    const assessLeafs = leafCols.filter(c => c.role === 'max' || c.role === 'obtained');
    for (let i = 0; i < assessLeafs.length; i++) {
      const cur = assessLeafs[i], nxt = assessLeafs[i + 1];
      /* Pair adjacent Max -> Obtained only within reasonable horizontal span */
      if (cur.role === 'max' && nxt && nxt.role === 'obtained' && (nxt.xc - cur.xc) <= 95) {
        assessSlots.push({ maxCol: cur, obtCol: nxt, xc: (cur.xc + nxt.xc) / 2 });
        i++;
      } else if (cur.role === 'obtained') {
        assessSlots.push({ maxCol: null, obtCol: cur, xc: cur.xc });
      }
      /* Note: orphan Max without an Obtained column is intentionally skipped rather than misread */
    }

    const assessGroups = groupToks.filter(g => !/ATTENDANCE|ATTN/i.test(g.str));
    const columns = [];
    assessSlots.forEach((slot, idx) => {
      let gLabel = slot.obtCol.directGroup || '';
      if (!gLabel && assessGroups.length === assessSlots.length) gLabel = assessGroups[idx].str;
      else if (!gLabel && assessGroups.length > 0) {
        gLabel = [...assessGroups].sort((a, b) => Math.abs(a.xc - slot.xc) - Math.abs(b.xc - slot.xc))[0].str;
      }
      const label = gLabel || slot.obtCol.label || `Assessment ${idx + 1}`;
      const colId = `col_${idx}_${label.replace(/\W+/g, '_')}`;
      slot.colId = colId;
      columns.push({ id: colId, label, kind: 'assessment', guessedSlot: guessAssessmentSlot(label) });
    });

    const hasAtt = leafCols.some(c => ['held', 'attended', 'attPct'].includes(c.role));
    if (hasAtt) {
      const attGrp = groupToks.find(g => /ATTENDANCE|ATTN/i.test(g.str));
      columns.push({ id: 'col_att', label: attGrp ? attGrp.str : 'ATTENDANCE', kind: 'attendance', guessedSlot: 'attendance' });
    }

    const bounds = leafCols.map((c, idx) => ({
      col: c,
      left: idx === 0 ? 0 : (leafCols[idx - 1].x2 + c.x) / 2,
      right: idx === leafCols.length - 1 ? pageW : (c.x2 + leafCols[idx + 1].x) / 2,
    }));

    const footerTok = merged.find(t => t.y > dataStartY && /^(guide\s*lines|guidelines|acknowledgement|cut\s*here|counselor|head\s*of)/i.test(t.str));
    const footerY = footerTok ? footerTok.y - 4 : pageH;
    const codeColBound = bounds.find(b => b.col.role === 'code');

    const anchors = merged.filter(t => {
      if (t.y < dataStartY || t.y >= footerY) return false;
      const clean = t.str.replace(/\s+/g, '');
      if (!codeRegex.test(clean)) return false;
      return codeColBound ? (t.xc >= codeColBound.left - 12 && t.xc <= codeColBound.right + 12) : t.x < pageW * 0.35;
    }).sort((a, b) => a.y - b.y);

    let attZeroSkipped = 0;
    const rows = anchors.map((anc, idx) => {
      const yTop = idx === 0 ? dataStartY - 3 : (anchors[idx - 1].y + anc.y) / 2;
      const yBot = idx === anchors.length - 1 ? footerY : (anc.y + anchors[idx + 1].y) / 2;
      const cellToks = merged.filter(t => t.y >= yTop && t.y < yBot);
      const byCol = new Map();
      cellToks.forEach(t => {
        const b = bounds.find(x => t.xc >= x.left && t.xc <= x.right)
          || [...bounds].sort((a, c) => Math.abs(t.xc - a.col.xc) - Math.abs(t.xc - c.col.xc))[0];
        if (!byCol.has(b.col)) byCol.set(b.col, []);
        byCol.get(b.col).push(t);
      });
      const getStr = role => {
        const col = leafCols.find(c => c.role === role);
        if (!col || !byCol.has(col)) return '';
        return byCol.get(col).sort((a, b) => a.y - b.y || a.x - b.x).map(t => t.str).join(' ').trim();
      };
      const getNum = col => {
        if (!col || !byCol.has(col)) return null;
        return parseNumCell(byCol.get(col).map(t => t.str).join(' '));
      };

      const values = {};
      assessSlots.forEach(sl => {
        const obt = getNum(sl.obtCol);
        const max = sl.maxCol ? getNum(sl.maxCol) : null;
        if (obt !== null) values[sl.colId] = { obtained: obt, max };
      });

      if (hasAtt) {
        const held = getNum(leafCols.find(c => c.role === 'held'));
        const attended = getNum(leafCols.find(c => c.role === 'attended'));
        const pct = getNum(leafCols.find(c => c.role === 'attPct'));
        const asOnDate = getStr('date');
        let attVal = null;
        if (held !== null && held === 0 && (attended === null || attended === 0)) {
          attZeroSkipped++;
        } else if (held !== null && held > 0 && attended !== null) {
          attVal = Math.round((attended / held) * 100);
        } else if (pct !== null) {
          if (pct === 0 && (held === null || held === 0)) attZeroSkipped++;
          else attVal = Math.round(pct);
        }
        if (attVal !== null) values.col_att = { obtained: Math.max(0, Math.min(100, attVal)), max: 100, asOnDate };
      }

      return { code: normCode(anc.str), title: getStr('title'), values };
    });

    return { tokenCount: tokens.length, usn, columns, rows, attZeroSkipped };
  }

  async function ensureLocalPdfJs() {
    if (root.pdfjsLib) {
      if (!root.pdfjsLib.GlobalWorkerOptions.workerSrc) {
        root.pdfjsLib.GlobalWorkerOptions.workerSrc = 'vendor/pdf.worker.min.js';
      }
      return root.pdfjsLib;
    }
    throw new Error('Local PDF engine (vendor/pdf.min.js) not loaded.');
  }

  async function parseProgressReportFile(file) {
    const lib = await ensureLocalPdfJs();
    const data = new Uint8Array(await file.arrayBuffer());
    let doc;
    try {
      doc = await lib.getDocument({ data, disableWorker: root.location.protocol === 'file:' }).promise;
    } catch {
      doc = await lib.getDocument({ data, disableWorker: true }).promise;
    }

    const columns = [], rows = [], fileAlerts = [];
    let usn = null, latestDateMs = 0, totalTextItems = 0, attZeroSkipped = 0;

    for (let p = 1; p <= doc.numPages; p++) {
      const page = await doc.getPage(p);
      const vp = page.getViewport({ scale: 1 });
      const tc = await page.getTextContent();
      const parsed = parseReportPage(tc.items, vp.width, vp.height);
      totalTextItems += parsed.tokenCount;
      attZeroSkipped += parsed.attZeroSkipped;
      if (!usn && parsed.usn) usn = parsed.usn;
      parsed.columns.forEach(c => { if (!columns.some(x => x.id === c.id)) columns.push(c); });
      parsed.rows.forEach(r => {
        const dt = parseDateMs(r.values?.col_att?.asOnDate);
        if (dt > latestDateMs) latestDateMs = dt;
      });
      rows.push(...parsed.rows);
    }

    const validMarksCount = rows.reduce((acc, r) => acc + Object.keys(r.values).filter(k => k !== 'col_att').length, 0);
    if (totalTextItems === 0) {
      fileAlerts.push({ level: 'error', code: 'SCANNED_PDF', text: `${file.name}: No selectable text found (scanned/photo PDF). Enter marks manually.` });
    } else if (!rows.length) {
      fileAlerts.push({ level: 'warn', code: 'NO_TABLE', text: `${file.name}: No RVCE progress table headers / course codes detected.` });
    } else if (validMarksCount === 0 && !columns.some(c => c.kind === 'attendance')) {
      fileAlerts.push({ level: 'warn', code: 'ALL_BLANK', text: `${file.name}: Found ${rows.length} courses, but every assessment cell is blank.` });
    } else if (validMarksCount === 0) {
      fileAlerts.push({ level: 'warn', code: 'ALL_BLANK', text: `${file.name}: Found ${rows.length} courses with blank quiz/test marks (attendance only).` });
    }
    if (attZeroSkipped > 0) {
      fileAlerts.push({ level: 'info', code: 'ZERO_ATTN', text: `${file.name}: Skipped ${attZeroSkipped} attendance cells showing 0/0 (not yet recorded).` });
    }

    return {
      id: `${file.name}_${file.size}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      name: file.name,
      usn,
      latestDateMs,
      columns,
      rows,
      attZeroSkipped,
      alerts: fileAlerts,
    };
  }

  function expandCodeSetForCourse(course) {
    const out = new Set([normCode(course.code)]);
    const parts = String(course.code || '').split('/').map(normCode).filter(Boolean);
    parts.forEach(p => {
      out.add(p);
      (COURSE_ALIASES[p] || []).forEach(a => out.add(normCode(a)));
    });
    if (Array.isArray(course.options)) {
      course.options.forEach(opt => {
        const oc = normCode(opt.code);
        out.add(oc);
        (COURSE_ALIASES[oc] || []).forEach(a => out.add(normCode(a)));
      });
    }
    return out;
  }

  function matchCourseInContext(rowCode, rowTitle, contextCourses, auditCourse) {
    const cNorm = normCode(rowCode);
    const candidates = [...contextCourses, ...(auditCourse ? [auditCourse] : [])];

    /* 1. Direct or alias code match (including option pools like Basket/AE/PE) */
    for (const c of candidates) {
      const codes = expandCodeSetForCourse(c);
      if (codes.has(cNorm)) {
        const exactOption = Array.isArray(c.options)
          ? c.options.find(o => {
              const on = normCode(o.code);
              if (on === cNorm) return true;
              const aliases = COURSE_ALIASES[on] || [];
              if (aliases.some(a => normCode(a) === cNorm)) return true;
              return Object.entries(COURSE_ALIASES).some(([k, list]) => normCode(k) === cNorm && list.some(a => normCode(a) === on));
            })
          : null;
        return { course: c, matchedOptionCode: exactOption ? exactOption.code : null, via: 'code' };
      }
    }

    /* 2. Fuzzy title similarity fallback (>= 0.65 token overlap) */
    const cleanWords = s => new Set(
      String(s || '').toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/)
        .filter(w => w.length > 2 && !['and', 'for', 'the', 'of', 'in', 'with', 'to', 'lab', 'course', 'engineering', 'bridge'].includes(w))
    );
    const wRow = cleanWords(rowTitle);
    if (wRow.size > 0) {
      let best = null, bestScore = 0;
      for (const c of candidates) {
        const titles = [c.title, ...(Array.isArray(c.options) ? c.options.map(o => `${o.title}|${o.code}`) : [])];
        for (const tStr of titles) {
          const [tit, optCode] = tStr.split('|');
          const wCourse = cleanWords(tit);
          if (!wCourse.size) continue;
          let hits = 0;
          wRow.forEach(w => { if (wCourse.has(w)) hits++; });
          const score = hits / Math.max(wRow.size, wCourse.size);
          if (score > bestScore && score >= 0.65) {
            bestScore = score;
            best = { course: c, matchedOptionCode: optCode || null, via: 'title' };
          }
        }
      }
      if (best) return best;
    }
    return null;
  }

  function detectBestCatalogContext(files, activeState) {
    const G = root.RVCE_GRADING;
    const allRows = files.flatMap(f => f.rows);
    if (!allRows.length) return null;

    const usn = files.find(f => f.usn)?.usn || '';
    const usnMatch = usn.match(/(\d{2})([A-Z]{2,4})\d+/);
    const usnSchemeHint = usnMatch ? (Number(usnMatch[1]) >= 25 ? '2025' : '2022') : null;
    const rawBranchHint = usnMatch ? usnMatch[2] : null;
    const usnBranchHint = (rawBranchHint && rawBranchHint.length === 3 && rawBranchHint.startsWith('B'))
      ? rawBranchHint.slice(1)
      : rawBranchHint;

    const looksLateral = allRows.some(r => /^MAT1[34]9|^CS1[34]9/i.test(normCode(r.code)))
      || /BCS8\d\d|BEC8\d\d|BME8\d\d|BCI8\d\d|BCD8\d\d|BCY8\d\d/i.test(usn);
    const hintEntry = looksLateral ? 'lateral' : (activeState.entryType || 'regular');

    let best = null;
    ['2025', '2022'].forEach(scheme => {
      const bundle = G.getSchemeBundle(scheme);
      if (!bundle) return;
      Object.values(bundle.branches).forEach(br => {
        const sems = scheme === '2025' ? [1, 2, 3, 4] : Object.keys(br.semesters).map(Number);
        sems.forEach(sem => {
          const cycles = (scheme === '2025' && sem <= 2) ? ['chem_first', 'phys_first'] : [activeState.cycleOrder || 'chem_first'];
          cycles.forEach(cyc => {
            const res = G.resolveSemesterCourses(scheme, br.code, sem, cyc, {}, [], hintEntry);
            if (!res.courses.length) return;
            const matchedCodes = new Set();
            allRows.forEach(r => {
              if (matchCourseInContext(r.code, r.title, res.courses, res.auditCourse)) matchedCodes.add(normCode(r.code));
            });
            const matches = matchedCodes.size;
            let rank = matches * 10;
            if (scheme === usnSchemeHint) rank += 2;
            if (br.code === usnBranchHint) rank += 3;
            if (scheme === activeState.scheme && br.code === activeState.branch && Number(sem) === Number(activeState.sem)) rank += 1;
            if (!best || rank > best.rank) {
              const uniquePdfCodes = new Set(allRows.map(r => normCode(r.code))).size;
              best = { scheme, branch: br.code, branchName: br.name, branchShort: br.short, sem, cycleOrder: cyc, matches, totalPdfRows: uniquePdfCodes, rank };
            }
          });
        });
      });
    });
    return best;
  }

  function getSlotTargetMax(course, slotKey, G) {
    if (slotKey === 'attendance') return 100;
    const spec = G.getShapeSpec(course);
    if (slotKey === 'q1' || slotKey === 'q2' || slotKey === 'reQuiz') return spec.quizMax || 10;
    if (slotKey === 't1' || slotKey === 't2' || slotKey === 'imp') return spec.testRawMax || 50;
    if (slotKey === 'el1' || slotKey === 'el2') return 20;
    if (slotKey === 'elTotal') return spec.elMax || 40;
    if (slotKey === 'labEx') return 30;
    if (slotKey === 'labTest' || slotKey === 'labPbl') return 10;
    if (slotKey === 'directCieT') return spec.cieMaxT || 100;
    if (slotKey === 'directCieL') return spec.cieMaxL || 50;
    if (slotKey === 'seeT') return spec.seeMaxT || 100;
    if (slotKey === 'seeL') return spec.seeMaxL || 50;
    return 100;
  }

  function buildImportPlan(session, state) {
    const G = root.RVCE_GRADING;
    const files = [...session.files].sort((a, b) => (a.latestDateMs || 0) - (b.latestDateMs || 0));
    if (!files.length) return null;

    const ck = G.contextKey(state.scheme, state.branch, state.sem, state.cycleOrder);
    const semData = (state.semesters && state.semesters[ck]) || { entries: {} };
    const customs = (state.customCoursesByCtx && state.customCoursesByCtx[ck]) || [];
    const looksLateral = files.some(f => f.rows.some(r => /^MAT1[34]9|^CS1[34]9/i.test(normCode(r.code))));
    const effEntryType = (session && session.entryType) || (looksLateral ? 'lateral' : state.entryType);
    const resolved = G.resolveSemesterCourses(state.scheme, state.branch, state.sem, state.cycleOrder, semData.entries, customs, effEntryType);

    const activeOverlapCount = new Set();
    files.forEach(f => f.rows.forEach(r => {
      if (matchCourseInContext(r.code, r.title, resolved.courses, resolved.auditCourse)) activeOverlapCount.add(r.code);
    }));

    const bestDetected = detectBestCatalogContext(files, state);
    let mismatchSuggestion = null;
    if (bestDetected && bestDetected.matches >= 2 && bestDetected.matches > activeOverlapCount.size
      && (bestDetected.scheme !== state.scheme || bestDetected.branch !== state.branch || Number(bestDetected.sem) !== Number(state.sem))) {
      mismatchSuggestion = bestDetected;
    }

    const colKeyOf = col => `${col.id}__${col.label.trim().toUpperCase()}`;
    const columnsOut = [];
    const seenColKeys = new Set();
    files.forEach(file => {
      file.columns.forEach(col => {
        const key = col.label.trim().toUpperCase();
        if (seenColKeys.has(key)) return;
        seenColKeys.add(key);
        const dest = Object.prototype.hasOwnProperty.call(session.overrides, key) ? session.overrides[key] : col.guessedSlot;
        columnsOut.push({ key, label: col.label, kind: col.kind, guessedSlot: col.guessedSlot, dest });
      });
    });

    const courseChanges = new Map();
    const unmatchedRows = [];
    const alerts = [];
    files.forEach(f => alerts.push(...(f.alerts || [])));
    const scaleWarnings = new Set();
    const outOfRangeWarnings = new Set();
    const dateConflicts = [];
    const lowAttnNotices = [];

    files.forEach(file => {
      file.rows.forEach(row => {
        const match = matchCourseInContext(row.code, row.title, resolved.courses, resolved.auditCourse);
        if (!match) {
          if (!unmatchedRows.some(u => u.code === row.code)) unmatchedRows.push({ code: row.code, title: row.title });
          return;
        }
        const c = match.course;
        if (!courseChanges.has(c.slotId)) {
          courseChanges.set(c.slotId, {
            slotId: c.slotId,
            course: c,
            rawCode: row.code,
            switchOptionCode: match.matchedOptionCode,
            slots: {},
          });
        }
        const rec = courseChanges.get(c.slotId);
        if (!rec.switchOptionCode && match.matchedOptionCode) rec.switchOptionCode = match.matchedOptionCode;

        file.columns.forEach(col => {
          const valObj = row.values[col.id];
          if (!valObj || valObj.obtained === null) return;
          const mapKey = col.label.trim().toUpperCase();
          const dest = Object.prototype.hasOwnProperty.call(session.overrides, mapKey) ? session.overrides[mapKey] : col.guessedSlot;
          if (!dest || dest === 'ignore') return;

          const spec = G.getShapeSpec(c);
          if (spec.isAudit && !['q1', 'q2', 't1', 't2', 'attendance'].includes(dest)) return;
          if (!spec.hasTheory && !['attendance', 'labEx', 'labTest', 'labPbl', 'directCieL', 'seeL'].includes(dest)) return;

          const targetMax = getSlotTargetMax(c, dest, G);
          const pdfMax = (valObj.max && valObj.max > 0) ? valObj.max : targetMax;
          const scaled = pdfMax !== targetMax;

          let newVal;
          if (dest === 'attendance') {
            newVal = Math.max(0, Math.min(100, Math.round(valObj.obtained)));
          } else {
            if (valObj.obtained > pdfMax) {
              outOfRangeWarnings.add(`${c.code} (${dest}): ${valObj.obtained} > max ${pdfMax}`);
            }
            const rawComputed = scaled ? (valObj.obtained / pdfMax) * targetMax : valObj.obtained;
            newVal = Math.max(0, Math.min(targetMax, roundHalf(rawComputed)));
            if (scaled) {
              scaleWarnings.add(`${c.code} ${dest}: PDF /${pdfMax} scaled to rubric /${targetMax}`);
            }
          }

          const curEntry = semData.entries[c.slotId] || {};
          const oldVal = curEntry[dest] !== undefined ? curEntry[dest] : null;

          if (rec.slots[dest] && rec.slots[dest].newVal !== newVal) {
            dateConflicts.push(`${c.code} ${dest}: ${rec.slots[dest].fileName} (${rec.slots[dest].newVal}) overridden by newer ${file.name} (${newVal})`);
          }
          rec.slots[dest] = {
            oldVal, newVal, rawVal: valObj.obtained, pdfMax, targetMax, scaled,
            fileName: file.name, dateMs: file.latestDateMs || 0, asOnDate: valObj.asOnDate || null,
          };
        });
      });
    });

    if (scaleWarnings.size) {
      alerts.push({ level: 'warn', code: 'SCALE_MISMATCH', text: `Scaled differing Max Marks: ${Array.from(scaleWarnings).slice(0, 3).join('; ')}${scaleWarnings.size > 3 ? ` (+${scaleWarnings.size - 3} more)` : ''}.` });
    }
    if (outOfRangeWarnings.size) {
      alerts.push({ level: 'error', code: 'OUT_OF_RANGE', text: `Clamped values exceeding PDF max: ${Array.from(outOfRangeWarnings).join(', ')}.` });
    }
    if (dateConflicts.length) {
      alerts.push({ level: 'info', code: 'DATE_MERGE', text: `Merged ${dateConflicts.length} overlapping mark(s) by latest date.` });
    }
    courseChanges.forEach(rec => {
      const attSlot = rec.slots.attendance;
      if (!attSlot) return;
      if (attSlot.newVal < 75) lowAttnNotices.push(`${rec.course.code}: ${attSlot.newVal}% (<75% NSAR risk)`);
      else if (attSlot.newVal < 85) lowAttnNotices.push(`${rec.course.code}: ${attSlot.newVal}% (75–84% condonation)`);
    });
    if (lowAttnNotices.length) {
      const shown = lowAttnNotices.slice(0, 4).join(', ');
      const extra = lowAttnNotices.length > 4 ? ` (+${lowAttnNotices.length - 4} more)` : '';
      alerts.push({ level: 'warn', code: 'LOW_ATTN', text: `Attendance watch: ${shown}${extra}.` });
    }
    if (unmatchedRows.length && courseChanges.size > 0) {
      alerts.push({ level: 'info', code: 'UNMATCHED', text: `${unmatchedRows.length} extra PDF course(s) not in ${state.branch} Sem ${state.sem}: ${unmatchedRows.map(u => u.code).slice(0, 4).join(', ')}.` });
    }

    const activeCols = columnsOut.filter(c => c.dest && c.dest !== 'ignore');
    const destCounts = {};
    activeCols.forEach(c => { destCounts[c.dest] = (destCounts[c.dest] || 0) + 1; });
    const dupDests = Object.keys(destCounts).filter(k => destCounts[k] > 1);
    if (dupDests.length) {
      alerts.push({ level: 'warn', code: 'DUP_DEST', text: `Multiple PDF columns are mapped to the same field (${dupDests.join(', ')}). Reassign or skip one in the table header.` });
    }
    return {
      usn: files.find(f => f.usn)?.usn || null,
      columns: columnsOut,
      activeCols,
      rows: Array.from(courseChanges.values()),
      unmatchedRows,
      mismatchSuggestion,
      alerts,
    };
  }

  root.RVCE_PDF_IMPORTER = {
    SLOT_DEFS,
    normCode,
    parseProgressReportFile,
    buildImportPlan,
    detectBestCatalogContext,
  };
})(typeof window !== 'undefined' ? window : globalThis);
