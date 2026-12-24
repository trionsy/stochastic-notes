/* 按题型刷题页：速查 → 典型例题 → 全部同类题（数据来自 data/types_data.js + 两个题库） */
(() => {
  const DATA = window.TYPES_DATA;
  const EX = (window.EXAM_BANK || {}).questions || [];
  const SL = (window.SLIDE_BANK || {}).questions || [];
  if (!DATA || !Array.isArray(DATA.types) || !DATA.types.length) {
    document.body.insertAdjacentHTML('afterbegin',
      '<div style="padding:40px;font-family:sans-serif">题型数据 data/types_data.js 未能加载。</div>');
    return;
  }
  const TYPES = DATA.types;
  const BY = {};
  EX.forEach(q => { BY['exam:' + q.id] = q; });
  SL.forEach(q => { BY['slide:' + q.id] = q; });
  const LIST = { T1: [], T2: [], T3: [], T4: [], T5: [], T6: [], T7: [], T8: [] };
  EX.forEach(q => { if (q.type && LIST[q.type]) LIST[q.type].push('exam:' + q.id); });
  SL.forEach(q => { if (q.type && LIST[q.type]) LIST[q.type].push('slide:' + q.id); });

  const THEME_KEY = 'stochastic_notes_theme';

  // ---------- math rendering (与 quiz.js 同一套规则) ----------
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  // 题目的来源页：A 线往年题 = PDF 原页；B 线/选择题 = 课件原页
  function sourceInfo(id) {
    if (window.QIMG && window.QIMG.pdfQuestions && window.QIMG.pdfQuestions[id]) {
      return { pdf: true, text: '📄 看原题 PDF 页' };
    }
    if (window.QIMG && window.QIMG.questions && window.QIMG.questions[id]) {
      return { pdf: false, text: '📷 看课件原题页' };
    }
    return null;
  }
  function sourceBadge(id) {
    const s = window.QIMG && window.QIMG.sources && window.QIMG.sources[id];
    return s ? `<span class="qz-badge qz-src">${escapeHtml(s)}</span>` : '';
  }
  function renderMath(text) {
    if (text == null) return '';
    const src = String(text);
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
      let p = escapeHtml(t.s);
      p = p.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
      p = p.replace(/\n/g, '<br/>');
      return p;
    }).join('');
  }
  // 把顶层 \qquad 分隔的多条公式拆成多行（gathered），避免长公式被横向裁掉
  function splitTopQquad(tex) {
    const src = String(tex || '');
    const parts = [];
    let depth = 0, start = 0, i = 0;
    const ENV = /^\\begin\{|^\\end\{/;
    while (i < src.length) {
      const ch = src[i];
      if (ch === '{') depth++;
      else if (ch === '}') depth--;
      else if (ch === '\\') {
        if (src.startsWith('\\qquad', i)) {
          if (depth === 0) { parts.push(src.slice(start, i)); i += 6; start = i; continue; }
          i += 6; continue;
        }
        if (ENV.test(src.slice(i))) { const m = /^\\(begin|end)\{([^}]*)\}/.exec(src.slice(i)); if (m) { i += m[0].length; continue; } }
        i += 2; continue; // skip escaped char, e.g. \{
      }
      i++;
    }
    parts.push(src.slice(start));
    return parts.map(s => s.trim()).filter(Boolean);
  }
  function renderTex(tex) {
    let src = String(tex || '');
    try {
      const parts = splitTopQquad(src);
      let body = parts.length > 1 ? '\\begin{gathered}' + parts.join(' \\\\ ') + '\\end{gathered}' : src;
      try {
        return katex.renderToString(body, { throwOnError: true, displayMode: true, strict: false, trust: true });
      } catch (e) {
        return katex.renderToString(src, { throwOnError: false, displayMode: true, strict: false, trust: true });
      }
    } catch (e) {
      return '<span class="qz-math-err">' + escapeHtml(tex) + '</span>';
    }
  }

  // ---------- 长解答滚动框：题目固定在卡片顶部，答案在框内滑动 ----------
  // 当前吸顶栏（顶部站点栏 + 题型切换栏）占掉的高度
  function stickyHeight() {
    let h = 0;
    const tb = document.querySelector('.qz-topbar');
    const nav = document.getElementById('tyNavBar');
    if (tb && getComputedStyle(tb).display !== 'none') h += tb.offsetHeight;
    if (nav) {
      const cs = getComputedStyle(nav);
      if (cs.position === 'sticky') h += nav.offsetHeight;
    }
    return h;
  }
  // 让展开的卡片正好占满吸顶栏以下的屏幕高度（多出来的内容在框内滚动）
  function fitCard(card) {
    const avail = window.innerHeight - stickyHeight() - 14;
    card.style.maxHeight = Math.max(280, avail) + 'px';
  }
  function fitOpenCards() {
    document.querySelectorAll('.ty-example.sol-open').forEach(fitCard);
  }
  window.addEventListener('resize', fitOpenCards);

  // ---------- nav ----------
  let current = 'all';
  function buildNav() {
    const nav = document.getElementById('tyNav');
    nav.innerHTML = '<button class="qz-chip active" data-type="all">📋 全部题型总览</button>' +
      TYPES.map(t => `<button class="qz-chip" data-type="${escapeHtml(t.id)}">${escapeHtml(t.icon || '')} ${escapeHtml(t.name)} (${t.total})</button>`).join('');
    nav.addEventListener('click', e => {
      const btn = e.target.closest('.qz-chip');
      if (!btn) return;
      select(btn.dataset.type, true);
    });
  }
  function select(id, pushHash) {
    current = (id === 'all' || TYPES.some(t => t.id === id)) ? id : 'all';
    document.querySelectorAll('#tyNav .qz-chip').forEach(c => c.classList.toggle('active', c.dataset.type === current));
    if (pushHash) {
      try { history.replaceState(null, '', current === 'all' ? location.pathname + location.search : '#' + current); } catch (e) { /* file:// */ }
    }
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ---------- overview ----------
  function renderOverview() {
    const el = document.getElementById('tyContent');
    el.innerHTML = `
      <div class="ty-overview-intro">
        共 <b>${DATA.meta.total}</b> 道题（往年真题 ${DATA.meta.examTotal} 道 + 课件题库 ${DATA.meta.slideTotal} 道）整理成 <b>${TYPES.length}</b> 个题型。
        建议顺序：<b>① 看速查</b> → <b>② 做典型例题</b> → <b>③ 到全部题库刷同类题</b>。点下面任意一张卡片进入该题型。
      </div>
      <div class="ty-overview">
        ${TYPES.map(t => `
          <button class="ty-type-card" data-goto="${escapeHtml(t.id)}">
            <div class="ty-type-card-top">
              <span class="ty-type-icon">${escapeHtml(t.icon || '')}</span>
              <span class="ty-type-name">${escapeHtml(t.name)}</span>
              <span class="ty-type-id">${escapeHtml(t.id)}</span>
            </div>
            <div class="ty-type-lec">${escapeHtml(t.lectures)}</div>
            <div class="ty-type-tag">${renderMath(t.tagline)}</div>
            <div class="ty-type-counts">
              <span>📗 A 线真题 <b>${t.examCount}</b></span>
              <span>🎓 B 线课件 <b>${t.slideCount}</b></span>
              <span>⭐ 典型 <b>${(t.typical || []).length}</b></span>
            </div>
            <div class="ty-type-go">进入这个题型 →</div>
          </button>`).join('')}
      </div>`;
    el.querySelectorAll('[data-goto]').forEach(b => b.addEventListener('click', () => select(b.dataset.goto, true)));
    document.getElementById('tyCount').textContent = `共 ${DATA.meta.total} 题 · ${TYPES.length} 个题型`;
  }

  // ---------- detail ----------
  function buildExample(tp, tid) {
    const q = BY[tp.bank + ':' + tp.id];
    if (!q) return '';
    const srcLabel = tp.bank === 'exam' ? '📗 A 线真题' : `🎓 B 线课件 · 第${q.lesson}讲`;
    const lessonLabel = tp.bank === 'slide' ? `第${q.lesson}讲` : (q.chapter || '');
    return `
      <article class="qz-card ty-example" id="ex-${escapeHtml(tp.bank)}-${escapeHtml(q.id)}">
        <div class="qz-card-head">
          <div class="qz-card-head-top">
            <span class="qz-qid">${escapeHtml(q.id)}</span>
            <span class="qz-badge topic">${renderMath(q.topic)}</span>
            <span class="qz-badge src ${tp.bank === 'exam' ? 'src-exam' : 'src-slide'}">${srcLabel}</span>
            ${lessonLabel ? `<span class="qz-badge lesson">${escapeHtml(lessonLabel)}</span>` : ''}
            ${sourceBadge(q.id)}
          </div>
          <div class="ty-why">✦ 为什么先做它：${renderMath(tp.why || '')}</div>
          <div class="qz-card-stem">${renderMath(q.stem)}</div>
        </div>
        <div class="qz-steps-nav">
          ${sourceInfo(q.id) ? `<button class="qz-toggle ty-ppt-btn" type="button">${sourceInfo(q.id).text}</button>` : ''}
          <button class="qz-toggle" data-panel="hint">💡 看思路提示</button>
          <button class="qz-toggle" data-panel="solution">📝 展开完整分步解答</button>
        </div>
        <div class="qz-panel hint" data-panel="hint">
          <div class="qz-panel-inner"><div class="qz-panel-label">一句话看懂题意 / 解题思路</div>${renderMath(q.hint)}</div>
        </div>
        <div class="qz-panel solution" data-panel="solution">
          <div class="ty-sol-bar">
            <span>↕ 解答较长：在框内上下滑动，题目固定在上方</span>
            <button class="ty-sol-close" type="button">收起解答 ▲</button>
          </div>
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
      </article>`;
  }

  function renderDetail(t) {
    const el = document.getElementById('tyContent');
    const c = t.cheat || {};
    const idx = TYPES.indexOf(t);
    const prev = idx > 0 ? TYPES[idx - 1] : null;
    const next = idx < TYPES.length - 1 ? TYPES[idx + 1] : null;
    const ids = LIST[t.id] || [];
    const examIds = ids.filter(k => k.startsWith('exam:')).map(k => k.slice(5));
    const slideIds = ids.filter(k => k.startsWith('slide:')).map(k => k.slice(6));

    el.innerHTML = `
      <div class="ty-head">
        <div class="ty-head-row">
          <span class="ty-head-icon">${escapeHtml(t.icon || '')}</span>
          <h2>${escapeHtml(t.id)} · ${escapeHtml(t.name)}</h2>
          <span class="qz-badge lesson">${escapeHtml(t.lectures)}</span>
        </div>
        <p class="ty-tagline">${renderMath(t.tagline)}</p>
        <div class="ty-stat-chips">
          <span class="ty-stat">📗 A 线真题 <b>${t.examCount}</b> 道</span>
          <span class="ty-stat">🎓 B 线课件题 <b>${t.slideCount}</b> 道</span>
          <span class="ty-stat">⭐ 典型例题 <b>${(t.typical || []).length}</b> 道</span>
        </div>
      </div>

      <section class="ty-sec">
        <div class="ty-sec-head"><span class="ty-sec-num">1</span><h3>⚡ 知识点与公式速查</h3><span class="ty-sec-note">考前扫一遍；做题卡住回来找公式</span></div>
        <div class="ty-sub">核心公式（每条：长什么样 · 看到什么题眼用它 · 坑在哪）</div>
        <div class="ty-formula-grid">
          ${(c.formulas || []).map((f, i) => `
            <div class="ty-formula">
              <div class="ty-formula-head"><span class="ty-formula-idx">${i + 1}</span><span class="ty-formula-name">${renderMath(f.name)}</span></div>
              <div class="ty-formula-tex">${renderTex(f.tex)}</div>
              <div class="ty-formula-use"><span class="ty-mini-tag">用在哪</span>${renderMath(f.use)}</div>
              ${f.pitfall ? `<div class="ty-formula-pit"><span class="ty-mini-tag tag-pit">易错</span>${renderMath(f.pitfall)}</div>` : ''}
            </div>`).join('')}
        </div>

        <div class="ty-sub">必记概念（做题要先判断的事）</div>
        <div class="ty-points">
          ${(c.points || []).map(p => `<div class="ty-point"><b>${renderMath(p.h)}</b><div>${renderMath(p.b)}</div></div>`).join('')}
        </div>

        <div class="ty-sub">做题套路（照着走）</div>
        <div class="ty-routine">${renderMath(c.routine)}</div>

        <div class="ty-sub">⚠ 易错点（考试最容易丢分的地方）</div>
        <ul class="ty-pitfalls">${(c.pitfalls || []).map(p => `<li>${renderMath(p)}</li>`).join('')}</ul>
      </section>

      <section class="ty-sec">
        <div class="ty-sec-head"><span class="ty-sec-num">2</span><h3>⭐ 典型例题（先自己动笔，再点开看）</h3><span class="ty-sec-note">${(t.typical || []).length} 道，覆盖这一类的核心考法</span></div>
        <div class="ty-examples">${(t.typical || []).map(tp => buildExample(tp)).join('')}</div>
      </section>

      <section class="ty-sec">
        <div class="ty-sec-head"><span class="ty-sec-num">3</span><h3>📚 全部同类题（${t.total} 道）</h3><span class="ty-sec-note">练手时去这里，带掌握度记录</span></div>
        <div class="ty-all-box">
          <div class="ty-all-desc">这类型题在两个题库里一共 <b>${t.total}</b> 道：A 线真题 <b>${t.examCount}</b> 道 · B 线课件题 <b>${t.slideCount}</b> 道。点按钮进入对应题库，页面会自动筛出这个题型。</div>
          <div class="ty-all-links">
            ${t.examCount ? `<a class="qz-btn qz-btn-primary" href="quiz.html?type=${escapeHtml(t.id)}">📗 刷 A 线真题（${t.examCount} 道）→</a>` : ''}
            ${t.slideCount ? `<a class="qz-btn qz-btn-primary" href="quiz2.html?type=${escapeHtml(t.id)}">🎓 刷 B 线课件题（${t.slideCount} 道）→</a>` : ''}
            <a class="qz-btn" href="quiz.html?type=all">🧠 往年题库（全部 50 道）</a>
            <a class="qz-btn" href="quiz2.html?type=all">🎓 课件题库（全部 128 道）</a>
          </div>
          ${examIds.length ? `<div class="ty-id-list"><span class="ty-id-label">A 线题号：</span>${examIds.map(i => `<span class="ty-id-chip">${escapeHtml(i)}</span>`).join('')}</div>` : ''}
          ${slideIds.length ? `<div class="ty-id-list"><span class="ty-id-label">B 线题号：</span>${slideIds.map(i => `<span class="ty-id-chip">${escapeHtml(i)}</span>`).join('')}</div>` : ''}
        </div>
      </section>

      <div class="ty-next">
        ${prev ? `<button class="qz-btn" data-goto="${escapeHtml(prev.id)}">← ${escapeHtml(prev.icon || '')} ${escapeHtml(prev.name)}</button>` : '<span></span>'}
        ${next ? `<button class="qz-btn" data-goto="${escapeHtml(next.id)}">${escapeHtml(next.icon || '')} ${escapeHtml(next.name)} →</button>` : '<span></span>'}
      </div>`;

    el.querySelectorAll('[data-goto]').forEach(b => b.addEventListener('click', () => select(b.dataset.goto, true)));
    el.querySelectorAll('.ty-example').forEach(card => {
      // bind PPT viewer button
      const pptBtn = card.querySelector('.ty-ppt-btn');
      if (pptBtn) {
        const qid = card.querySelector('.qz-qid');
        if (qid) {
          pptBtn.addEventListener('click', () => {
            if (window.PPTViewer) window.PPTViewer.open(qid.textContent.trim());
          });
        }
      }
      const solBtn = card.querySelector('.qz-toggle[data-panel="solution"]');
      const solPanel = card.querySelector('.qz-panel[data-panel="solution"]');
      const setSol = (open, scroll) => {
        solPanel.classList.toggle('open', open);
        if (solBtn) {
          solBtn.classList.toggle('open', open);
          solBtn.textContent = open ? '📥 收起完整分步解答' : '📝 展开完整分步解答';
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
      };
      card.querySelectorAll('.qz-toggle').forEach(btn => {
        btn.addEventListener('click', () => {
          const name = btn.dataset.panel;
          const panel = card.querySelector(`.qz-panel[data-panel="${name}"]`);
          const willOpen = !panel.classList.contains('open');
          if (name === 'solution') { setSol(willOpen, willOpen); return; }
          panel.classList.toggle('open', willOpen);
          btn.classList.toggle('open', willOpen);
          if (willOpen && panel.scrollIntoView) {
            setTimeout(() => panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
          }
        });
      });
      const closeBtn = card.querySelector('.ty-sol-close');
      if (closeBtn) closeBtn.addEventListener('click', () => {
        setSol(false, false);
        const absTop = card.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: Math.max(0, absTop - stickyHeight() - 12), behavior: 'smooth' });
      });
    });
    document.getElementById('tyCount').textContent = `${t.id} ${t.name} · 共 ${t.total} 题`;
  }

  function render() {
    if (current === 'all') { renderOverview(); return; }
    const t = TYPES.find(x => x.id === current);
    if (!t) { renderOverview(); return; }
    renderDetail(t);
  }

  // ---------- 顶部导航一键收起 ----------
  function initNavCollapse() {
    const bar = document.getElementById('tyNavBar');
    const btn = document.getElementById('tyNavToggle');
    if (!bar || !btn) return;
    const KEY = 'stochastic_notes_tynav_collapsed';
    const apply = (collapsed, save) => {
      document.documentElement.classList.toggle('tynav-collapsed', collapsed);
      btn.textContent = collapsed ? '▼ 展开题型栏' : '▲ 收起顶部栏';
      btn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      btn.title = collapsed ? '展开顶部导航和题型切换栏' : '收起顶部导航和题型切换栏，把屏幕留给正文';
      if (save) { try { localStorage.setItem(KEY, collapsed ? '1' : '0'); } catch (e) { /* ignore */ } }
      requestAnimationFrame(() => {
        fitOpenCards();
        // 吸顶栏高度变了：若展开的例题卡片正好在屏幕上，就把它重新对齐到吸顶栏下方
        const card = document.querySelector('.ty-example.sol-open');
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
    btn.addEventListener('click', () => apply(!document.documentElement.classList.contains('tynav-collapsed'), true));
  }

  // ---------- init ----------
  function init() {
    const totalEl = document.querySelector('[data-types-total]');
    if (totalEl) totalEl.textContent = String(DATA.meta.total);
    buildNav();
    initNavCollapse();
    let hash = '';
    try { hash = decodeURIComponent(location.hash.replace(/^#/, '')); } catch (e) { hash = ''; }
    current = TYPES.some(t => t.id === hash) ? hash : 'all';
    document.querySelectorAll('#tyNav .qz-chip').forEach(c => c.classList.toggle('active', c.dataset.type === current));
    render();

    // theme（与刷题页共用同一个 key）
    const themeBtn = document.getElementById('tyThemeBtn');
    const applyTheme = (t) => {
      document.documentElement.setAttribute('data-theme', t);
      if (themeBtn) themeBtn.textContent = t === 'dark' ? '☀️' : '🌙';
    };
    let savedTheme = 'light';
    try { savedTheme = localStorage.getItem(THEME_KEY) || 'light'; } catch (e) { /* ignore */ }
    applyTheme(savedTheme);
    if (themeBtn) themeBtn.addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = cur === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* ignore */ }
    });
  }
  init();
})();
