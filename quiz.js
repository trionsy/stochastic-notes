(() => {
  // 页面级配置（可选）：quiz2.html 用 window.QUIZ_CONFIG 指向第二个题库。
  const CFG = window.QUIZ_CONFIG || {};
  const BANK = window[CFG.bankGlobal || 'EXAM_BANK'];
  if (!BANK || !Array.isArray(BANK.questions)) {
    document.body.innerHTML = '<div style="padding:40px;font-family:sans-serif">题库数据 ' +
      (CFG.dataHint || 'data/exam_bank_data.js') + ' 未能加载。</div>';
    return;
  }
  const QUESTIONS = BANK.questions;

  const STORAGE_KEY = CFG.storageKey || 'stochastic_exam_bank_091226_v1';
  const ORIGINAL_LABEL = CFG.originalLabel || '原题 PDF 解答对照（原表述与公式）';
  const THEME_KEY = 'stochastic_notes_theme';

  // 题型（来自 data/types_data.js；没有该文件时退化为不显示题型筛选）
  const TYPES = (window.TYPES_DATA && window.TYPES_DATA.types) || [];
  const TYPE_BY_ID = {};
  TYPES.forEach(t => { TYPE_BY_ID[t.id] = t; });
  const typeName = (tid) => (TYPE_BY_ID[tid] ? TYPE_BY_ID[tid].name : (tid || ''));

  // ---------- state ----------
  let progress = loadProgress();
  let filters = { status: 'all', type: 'all', chapter: 'all', lesson: 'all', search: '' };
  let openPanels = {}; // qid -> { hint, ppt, solution, original }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const p = raw ? JSON.parse(raw) : {};
      return p && typeof p === 'object' ? p : {};
    } catch { return {}; }
  }
  function saveProgress() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); } catch { /* quota */ }
  }
  function getMark(id) { return progress[id] || {}; }

  // ---------- math rendering (KaTeX) ----------
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  // 题目的来源页：A 线往年题 = PDF 原页；B 线/选择题 = 课件原页
  function sourceInfo(id) {
    if (window.QIMG && window.QIMG.pdfQuestions && window.QIMG.pdfQuestions[id]) {
      return { pdf: true, text: `📄 看原题 PDF 页` };
    }
    if (window.QIMG && window.QIMG.questions && window.QIMG.questions[id]) {
      return { pdf: false, text: `📷 看课件原题页` };
    }
    return null;
  }
  function sourceBadge(id) {
    const s = window.QIMG && window.QIMG.sources && window.QIMG.sources[id];
    return s ? `<span class="qz-badge qz-src" title="这道题在原始材料里的位置">${escapeHtml(s)}</span>` : '';
  }
  // Render text with $...$ and $$...$ math via KaTeX.
  // Process plain text and math segments SEPARATELY so markdown \n-><br> and
  // escaping never touch KaTeX's generated SVG path data (which contains newlines).
  function renderMath(text) {
    if (text == null) return '';
    const src = String(text);
    // Tokenize into plain / math parts ($$ first, then single $).
    const tokens = [];
    const re = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
    let last = 0, m;
    while ((m = re.exec(src)) !== null) {
      if (m.index > last) tokens.push({ math: false, s: src.slice(last, m.index) });
      tokens.push({ math: true, s: m[1] != null ? m[1] : m[2], display: m[1] != null });
      last = m.index + m[0].length;
    }
    if (last < src.length) tokens.push({ math: false, s: src.slice(last) });

    return tokens.map(t => {
      if (t.math) {
        try {
          return katex.renderToString(t.s, { throwOnError: false, displayMode: !!t.display, strict: false, trust: true });
        } catch (e) {
          return '<span class="qz-math-err">' + escapeHtml(t.s) + '</span>';
        }
      }
      // plain text: escape HTML, then markdown bold + line breaks
      let p = escapeHtml(t.s);
      p = p.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
      p = p.replace(/\n/g, '<br/>');
      return p;
    }).join('');
  }

  // ---------- toast ----------
  let toastTimer;
  function toast(msg) {
    const t = document.getElementById('qzToast');
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 1800);
  }

  // ---------- build filter chips ----------
  function buildChips() {
    const chapters = [...new Set(QUESTIONS.map(q => q.chapter))];
    const lessons = [...new Set(QUESTIONS.map(q => q.lesson))].sort((a, b) => a - b);

    const tWrap = document.getElementById('qzTypeChips');
    if (tWrap) {
      const used = TYPES.filter(t => QUESTIONS.some(q => q.type === t.id));
      tWrap.innerHTML = `<button class="qz-chip active" data-type="all">全部题型 (${QUESTIONS.length})</button>` +
        used.map(t => {
          const n = QUESTIONS.filter(q => q.type === t.id).length;
          return `<button class="qz-chip" data-type="${escapeHtml(t.id)}">${t.icon ? t.icon + ' ' : ''}${escapeHtml(t.name)} (${n})</button>`;
        }).join('');
    }

    const chWrap = document.getElementById('qzChapterChips');
    chWrap.innerHTML = '<button class="qz-chip active" data-chapter="all">全部章节</button>' +
      chapters.map(c => `<button class="qz-chip" data-chapter="${escapeHtml(c)}">${escapeHtml(c)}</button>`).join('');

    const lWrap = document.getElementById('qzLessonChips');
    lWrap.innerHTML = '<button class="qz-chip active" data-lesson="all">全部讲次</button>' +
      lessons.map(l => {
        const title = l === 12 ? '第12讲·排队论' : `第${l}讲`;
        const count = QUESTIONS.filter(q => q.lesson === l).length;
        return `<button class="qz-chip" data-lesson="${l}">${title} (${count})</button>`;
      }).join('');
  }

  // ---------- filtering ----------
  function matches(q) {
    if (filters.type !== 'all' && q.type !== filters.type) return false;
    if (filters.chapter !== 'all' && q.chapter !== filters.chapter) return false;
    if (filters.lesson !== 'all' && String(q.lesson) !== String(filters.lesson)) return false;
    const m = getMark(q.id);
    if (filters.status === 'unmastered' && m.mastered) return false;
    if (filters.status === 'review' && !m.review) return false;
    if (filters.status === 'fav' && !m.fav) return false;
    if (filters.search) {
      const hay = [q.id, q.topic, q.chapter, q.type || '', typeName(q.type), q.stem, q.answer, q.knowledge, ...(q.tags || [])].join(' ').toLowerCase();
      if (!hay.includes(filters.search.toLowerCase())) return false;
    }
    return true;
  }

  // ---------- 长解答滚动框：展开分步解答后题目固定在卡片顶部，答案在框内滑动 ----------
  function stickyHeight() {
    let h = 0;
    const tb = document.querySelector('.qz-topbar');
    const ct = document.querySelector('.qz-controls');
    if (tb) h += tb.offsetHeight;
    if (ct) {
      const cs = getComputedStyle(ct);
      if (cs.position === 'sticky') h += ct.offsetHeight;
    }
    return h;
  }
  function fitCard(card) {
    const avail = window.innerHeight - stickyHeight() - 14;
    card.style.maxHeight = Math.max(280, avail) + 'px';
  }
  function fitOpenCards() {
    document.querySelectorAll('.qz-card.sol-open').forEach(fitCard);
  }
  window.addEventListener('resize', fitOpenCards);

  // ---------- 筛选栏一键收起（把屏幕留给题目） ----------
  function initCtrlCollapse() {
    const btn = document.getElementById('qzCtrlToggle');
    if (!btn) return;
    const KEY = 'stochastic_notes_qzctrl_collapsed';
    const apply = (collapsed, save) => {
      document.documentElement.classList.toggle('qzctrl-collapsed', collapsed);
      btn.textContent = collapsed ? '▼ 展开筛选栏' : '▲ 收起筛选栏';
      btn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      btn.title = collapsed ? '展开搜索与筛选栏' : '收起筛选栏，把屏幕留给题目';
      if (save) { try { localStorage.setItem(KEY, collapsed ? '1' : '0'); } catch (e) { /* ignore */ } }
      requestAnimationFrame(() => {
        fitOpenCards();
        // 吸顶栏高度变了：若展开的解答卡片在屏幕上，重新对齐到吸顶栏下方
        const card = document.querySelector('.qz-card.sol-open');
        if (!card) return;
        const r = card.getBoundingClientRect();
        if (r.top < 0 || r.top > window.innerHeight) return;
        const absTop = r.top + window.scrollY;
        window.scrollTo(0, Math.max(0, absTop - stickyHeight() - 8));
      });
    };
    let saved = false;
    try { saved = localStorage.getItem(KEY) === '1'; } catch (e) { saved = false; }
    apply(saved, false);
    btn.addEventListener('click', () => apply(!document.documentElement.classList.contains('qzctrl-collapsed'), true));
  }

  // 打开 / 收起某张卡片的「分步解答」滚动框
  function setSolution(card, btn, open, scroll) {
    const panel = card.querySelector('.qz-panel[data-panel="solution"]');
    if (!panel) return;
    panel.classList.toggle('open', open);
    if (btn) {
      btn.classList.toggle('open', open);
      btn.textContent = open ? '📥 收起完整分步解答' : '📝 展开完整分步解答';
    }
    card.classList.toggle('sol-open', open);
    if (!open) { card.style.maxHeight = ''; return; }
    requestAnimationFrame(() => {
      fitCard(card);
      if (scroll) {
        const absTop = card.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: Math.max(0, absTop - stickyHeight() - 8), behavior: 'smooth' });
      }
    });
  }

  // ---------- render ----------
  function render() {
    const list = document.getElementById('qzList');
    const shown = QUESTIONS.filter(matches);
    document.getElementById('qzResultCount').textContent = `显示 ${shown.length} / ${QUESTIONS.length} 题`;
    document.getElementById('qzEmpty').style.display = shown.length ? 'none' : 'block';
    list.innerHTML = '';
    shown.forEach(q => list.appendChild(buildCard(q)));
    // re-render any open panels' math (KaTeX already rendered in buildCard)
    updateProgressUI();
    fitOpenCards();
  }

  function buildCard(q) {
    const m = getMark(q.id);
    const op = openPanels[q.id] || {};
    const card = document.createElement('article');
    let cls = 'qz-card';
    if (m.mastered) cls += ' status-mastered';
    else if (m.review) cls += ' status-review';
    else if (m.fav) cls += ' status-fav';
    card.className = cls;
    card.id = 'card-' + q.id;
    if (op.solution) card.classList.add('sol-open');

    const lessonLabel = q.lesson === 12 ? '第12讲·排队论' : `第${q.lesson}讲`;
    const jumpUrl = q.lesson === 12
      ? 'index.html?view=slides'
      : `index.html?lesson=${q.lesson}&view=slides`;

    let html = `
      <div class="qz-card-head">
        <div class="qz-card-head-top">
          <span class="qz-qid">${escapeHtml(q.id)}</span>
          <span class="qz-badge topic">${renderMath(q.topic)}</span>
          ${q.type ? `<span class="qz-badge type">${escapeHtml(((TYPE_BY_ID[q.type] || {}).icon || '') + ' ' + typeName(q.type))}</span>` : ''}
          <span class="qz-badge lesson">${lessonLabel}</span>
          ${sourceBadge(q.id)}
          <span class="qz-badge">${escapeHtml(q.chapter)}</span>
          <span class="qz-head-actions">
            <a class="qz-goto" href="${jumpUrl}" target="_blank" rel="noopener" title="跳到复习站对应讲次/PPT">🖼️ 跳转对应 PPT</a>
            <a class="qz-goto" href="index.html?lesson=${q.lesson}&view=notes" target="_blank" rel="noopener" title="回到该讲笔记">📖 本讲笔记</a>
          </span>
        </div>
        <div class="qz-card-stem">${renderMath(q.stem)}</div>
      </div>
      <div class="qz-steps-nav">
        ${sourceInfo(q.id) ? `<button class="qz-toggle qz-ppt-btn" type="button">${sourceInfo(q.id).text}</button>` : ''}
        <button class="qz-toggle ${op.hint ? 'open' : ''}" data-panel="hint">💡 看思路提示</button>
        <button class="qz-toggle ${op.ppt ? 'open' : ''}" data-panel="ppt">🖼️ 看关联 PPT / 公式</button>
        <button class="qz-toggle ${op.solution ? 'open' : ''}" data-panel="solution">${op.solution ? '📥 收起完整分步解答' : '📝 展开完整分步解答'}</button>
        ${q.original ? `<button class="qz-toggle ${op.original ? 'open' : ''}" data-panel="original">📄 原题解答对照</button>` : ''}
      </div>
      <div class="qz-panel hint ${op.hint ? 'open' : ''}" data-panel="hint">
        <div class="qz-panel-inner"><div class="qz-panel-label">一句话看懂题意 / 解题思路</div>${renderMath(q.hint)}</div>
      </div>
      <div class="qz-panel ppt ${op.ppt ? 'open' : ''}" data-panel="ppt">
        <div class="qz-panel-inner">
          <div class="qz-panel-label">关联 PPT 与知识点回顾</div>
          <div>📍 <b>讲次：</b>${renderMath(q.lessonTitle || `第${q.lesson}讲`)}</div>
          <div>📄 <b>PPT 位置：</b>${renderMath(q.pptPage || '见本讲课件')}</div>
          <div>🔑 <b>对应知识点：</b>${renderMath(q.knowledge)}</div>
          <div style="margin-top:8px">
            <a class="qz-goto" href="${jumpUrl}" target="_blank" rel="noopener">🖼️ 打开对应讲次 PPT</a>
            ${q.lesson === 12 ? '<span class="qz-badge" style="margin-left:6px;background:var(--amber-soft);border-color:var(--amber-border);color:var(--amber)">第12讲暂未收录 PPT</span>' : ''}
          </div>
        </div>
      </div>
      <div class="qz-panel solution ${op.solution ? 'open' : ''}" data-panel="solution">
        <div class="qz-panel-inner">
          <div class="qz-panel-label">分步详细解答（零基础版）</div>
          <div class="qz-answer-box"><div class="qz-panel-label">最终答案</div>${renderMath(q.answer)}</div>
          ${(q.steps || []).map((st, i) => `
            <div class="qz-step">
              <div class="qz-step-title">${renderMath(st.t || ('第 ' + (i + 1) + ' 步'))}</div>
              <div class="qz-step-body">${renderMath(st.c)}</div>
              ${st.tip ? `<div class="qz-step-tip">⚠ 易错点：${renderMath(st.tip)}</div>` : ''}
            </div>`).join('')}
        </div>
      </div>
      ${q.original ? `<div class="qz-panel original ${op.original ? 'open' : ''}" data-panel="original">
        <div class="qz-panel-inner">
          <div class="qz-panel-label">${escapeHtml(ORIGINAL_LABEL)}</div>
          <div class="qz-original-box">${renderMath(q.original)}</div>
          <div style="margin-top:8px;font-size:12px;color:var(--ink-muted)">${q.pdfPage ? `PDF 第 ${q.pdfPage} 页 · ` : ''}题号 ${escapeHtml(q.id)}</div>
        </div>
      </div>` : ''}
      <div class="qz-mark-bar">
        <span class="qz-mark-label">我的掌握度：</span>
        <button class="qz-mark ${m.mastered ? 'on' : ''}" data-mark="mastered">✓ 已掌握</button>
        <button class="qz-mark ${m.review ? 'on' : ''}" data-mark="review">↻ 需重刷</button>
        <button class="qz-mark ${m.fav ? 'on' : ''}" data-mark="fav">★ 收藏</button>
      </div>`;
    card.innerHTML = html;

    // bind PPT viewer button
    const pptBtn = card.querySelector('.qz-ppt-btn');
    if (pptBtn) {
      pptBtn.addEventListener('click', () => {
        if (window.PPTViewer) window.PPTViewer.open(q.id);
      });
    }

    // bind panel toggles
    card.querySelectorAll('.qz-toggle').forEach(btn => {
      btn.addEventListener('click', () => {
        const name = btn.dataset.panel;
        const panel = card.querySelector(`.qz-panel[data-panel="${name}"]`);
        const willOpen = !panel.classList.contains('open');
        if (!openPanels[q.id]) openPanels[q.id] = {};
        openPanels[q.id][name] = willOpen;
        if (name === 'solution') { setSolution(card, btn, willOpen, willOpen); return; }
        panel.classList.toggle('open', willOpen);
        btn.classList.toggle('open', willOpen);
      });
    });
    // bind mark buttons
    card.querySelectorAll('.qz-mark').forEach(btn => {
      btn.addEventListener('click', () => {
        const mark = btn.dataset.mark;
        const cur = getMark(q.id);
        cur[mark] = !cur[mark];
        progress[q.id] = cur;
        saveProgress();
        btn.classList.toggle('on', cur[mark]);
        // same question data-mark master/review are mutually exclusive-ish: keep both allowed, per spec
        card.classList.toggle('status-mastered', !!cur.mastered);
        card.classList.toggle('status-review', !cur.mastered && !!cur.review);
        card.classList.toggle('status-fav', !cur.mastered && !cur.review && !!cur.fav);
        updateProgressUI();
        toast(mark === 'mastered' ? (cur.mastered ? '已标记掌握 ✓' : '已取消掌握') :
              mark === 'review' ? (cur.review ? '已加入需重刷 ↻' : '已移出需重刷') :
              (cur.fav ? '已收藏 ★' : '已取消收藏'));
        // if current status filter would hide it, re-render
        if ((filters.status === 'unmastered' && mark === 'mastered' && cur.mastered) ||
            (filters.status === 'review' && mark === 'review' && !cur.review) ||
            (filters.status === 'fav' && mark === 'fav' && !cur.fav)) {
          setTimeout(render, 300);
        }
      });
    });
    return card;
  }

  // ---------- progress UI ----------
  function updateProgressUI() {
    const total = QUESTIONS.length;
    let mastered = 0, review = 0, fav = 0;
    const perLesson = {};
    QUESTIONS.forEach(q => {
      const m = getMark(q.id);
      if (m.mastered) mastered++;
      if (m.review) review++;
      if (m.fav) fav++;
      if (!perLesson[q.lesson]) perLesson[q.lesson] = { total: 0, mastered: 0 };
      perLesson[q.lesson].total++;
      if (m.mastered) perLesson[q.lesson].mastered++;
    });
    document.getElementById('qzProgressText').textContent = `${mastered} / ${total} 已掌握`;
    document.getElementById('qzProgressBar').style.width = (total ? (mastered / total * 100) : 0) + '%';
    document.getElementById('qzStatMastered').textContent = mastered;
    document.getElementById('qzStatReview').textContent = review;
    document.getElementById('qzStatFav').textContent = fav;
    // enrich lesson chips with progress
    document.querySelectorAll('#qzLessonChips .qz-chip[data-lesson]').forEach(chip => {
      const l = chip.dataset.lesson;
      const p = perLesson[l];
      if (p) chip.textContent = (l === '12' ? '第12讲·排队论' : `第${l}讲`) + ` (${p.mastered}/${p.total})`;
    });
  }

  // ---------- events ----------
  function bindChipGroup(id, key) {
    const wrap = document.getElementById(id);
    if (!wrap) return;
    wrap.addEventListener('click', e => {
      const btn = e.target.closest('.qz-chip');
      if (!btn) return;
      const parent = document.getElementById(id);
      parent.querySelectorAll('.qz-chip').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      filters[key] = btn.dataset[key];
      render();
    });
  }

  function init() {
    // 「全部 (N)」与页面上的静态题数改成实际题数
    const allChip = document.querySelector('#qzStatusChips [data-status="all"]');
    if (allChip) allChip.textContent = `全部 (${QUESTIONS.length})`;
    document.querySelectorAll('[data-bank-total]').forEach(el => { el.textContent = String(QUESTIONS.length); });
    buildChips();
    bindChipGroup('qzStatusChips', 'status');
    bindChipGroup('qzTypeChips', 'type');
    bindChipGroup('qzChapterChips', 'chapter');
    bindChipGroup('qzLessonChips', 'lesson');

    // 支持从「按题型刷题」页带 ?type=T3 进来，自动筛该题型
    try {
      const tp = new URLSearchParams(location.search).get('type');
      if (tp && TYPE_BY_ID[tp]) {
        filters.type = tp;
        document.querySelectorAll('#qzTypeChips .qz-chip').forEach(c => { c.classList.toggle('active', c.dataset.type === tp); });
      }
    } catch { /* ignore */ }

    let searchTimer;
    const search = document.getElementById('qzSearch');
    search.addEventListener('input', () => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => { filters.search = search.value.trim(); render(); }, 160);
    });

    document.getElementById('qzRandomBtn').addEventListener('click', () => {
      const pool = QUESTIONS.filter(matches);
      if (!pool.length) { toast('当前没有可抽的题目'); return; }
      const q = pool[Math.floor(Math.random() * pool.length)];
      const el = document.getElementById('card-' + q.id);
      if (el) {
        el.scrollIntoView({ block: 'center' });
        el.style.transition = 'box-shadow .3s';
        el.style.boxShadow = '0 0 0 3px var(--accent)';
        setTimeout(() => { el.style.boxShadow = ''; }, 1400);
        // auto open solution
        const btn = el.querySelector('.qz-toggle[data-panel="solution"]');
        const panel = el.querySelector('.qz-panel[data-panel="solution"]');
        if (btn && panel && !panel.classList.contains('open')) btn.click();
      } else {
        // reset filters so the card shows, then scroll
        filters = { status: 'all', type: 'all', chapter: 'all', lesson: 'all', search: '' };
        search.value = '';
        document.querySelectorAll('.qz-chip').forEach(c => c.classList.toggle('active', c.dataset.status === 'all' || c.dataset.type === 'all' || c.dataset.chapter === 'all' || c.dataset.lesson === 'all'));
        render();
        const el2 = document.getElementById('card-' + q.id);
        if (el2) el2.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });

    document.getElementById('qzResetBtn').addEventListener('click', () => {
      if (confirm('确定清空本机全部刷题进度（掌握度/收藏）吗？此操作不可撤销。')) {
        progress = {}; saveProgress(); render(); toast('进度已重置');
      }
    });

    // theme
    const themeBtn = document.getElementById('qzThemeBtn');
    const applyTheme = (t) => {
      document.documentElement.setAttribute('data-theme', t);
      themeBtn.textContent = t === 'dark' ? '☀️' : '🌙';
    };
    let savedTheme = 'light';
    try { savedTheme = localStorage.getItem(THEME_KEY) || 'light'; } catch {}
    applyTheme(savedTheme);
    themeBtn.addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = cur === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem(THEME_KEY, next); } catch {}
    });

    render();
    initCtrlCollapse();
  }

  init();
})();
