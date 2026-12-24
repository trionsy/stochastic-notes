/* 选择题专项页：PPT 随堂选择题按题型分组，选项可点、对答案、逐项讲解（数据来自 data/choice_bank_data.js） */
(() => {
  const DATA = window.CHOICE_BANK;
  if (!DATA || !Array.isArray(DATA.questions) || !DATA.questions.length) {
    document.body.insertAdjacentHTML('afterbegin',
      '<div style="padding:40px;font-family:sans-serif">选择题数据 data/choice_bank_data.js 未能加载。</div>');
    return;
  }
  const TYPES = DATA.types || [];
  const QS = DATA.questions;
  const CRIB = DATA.cribs || {};
  const TYPE_BY_ID = {};
  TYPES.forEach(t => { TYPE_BY_ID[t.id] = t; });
  const THEME_KEY = 'stochastic_notes_theme';

  // ---------- math rendering（与 types.js 同一套规则） ----------
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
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
        i += 2; continue;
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
      const body = parts.length > 1 ? '\\begin{gathered}' + parts.join(' \\\\ ') + '\\end{gathered}' : src;
      try {
        return katex.renderToString(body, { throwOnError: true, displayMode: true, strict: false, trust: true });
      } catch (e) {
        return katex.renderToString(src, { throwOnError: false, displayMode: true, strict: false, trust: true });
      }
    } catch (e) {
      return '<span class="qz-math-err">' + escapeHtml(tex) + '</span>';
    }
  }

  // ---------- 吸顶栏高度 / 长框滚动（与 types.js 一致） ----------
  function stickyHeight() {
    let h = 0;
    const tb = document.querySelector('.qz-topbar');
    const nav = document.getElementById('chNavBar');
    if (tb && getComputedStyle(tb).display !== 'none') h += tb.offsetHeight;
    if (nav && getComputedStyle(nav).position === 'sticky') h += nav.offsetHeight;
    return h;
  }
  function fitCard(card) {
    card.style.maxHeight = Math.max(280, window.innerHeight - stickyHeight() - 14) + 'px';
  }
  function fitOpenCards() { document.querySelectorAll('.ch-q.sol-open').forEach(fitCard); }
  window.addEventListener('resize', fitOpenCards);

  // ---------- 状态 ----------
  let qtypeFilter = 'all';       // all | 单选 | 多选 | wrong
  const picked = {};             // qid -> Set(letters)
  const judged = {};             // qid -> true（已对过答案）
  const openPanel = {};          // qid -> true（解析展开）

  // ---------- PPT 原图灯箱（已抽到 pptviewer.js，挂 window.PPTViewer） ----------
  // choice.js 不再自己实现灯箱，统一调用 PPTViewer.open(q.id)

  // ---------- 顶部题型 chips（跳转到对应题型） ----------
  function buildTypeChips() {
    const nav = document.getElementById('chTypeChips');
    const all = `<button class="qz-chip active" data-goto="all">📋 全部（${QS.length}）</button>`;
    nav.innerHTML = all + TYPES.filter(t => t.count > 0).map(t =>
      `<button class="qz-chip" data-goto="${escapeHtml(t.id)}">${escapeHtml(t.icon || '')} ${escapeHtml(t.name)}（${t.count}）</button>`).join('');
    nav.addEventListener('click', (e) => {
      const btn = e.target.closest('.qz-chip');
      if (!btn) return;
      nav.querySelectorAll('.qz-chip').forEach(c => c.classList.toggle('active', c === btn));
      if (btn.dataset.goto === 'all') window.scrollTo({ top: 0, behavior: 'smooth' });
      else {
        const sec = document.getElementById('sec-' + btn.dataset.goto);
        if (sec) {
          const absTop = sec.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({ top: Math.max(0, absTop - stickyHeight() - 10), behavior: 'smooth' });
        }
      }
    });
  }

  // ---------- 题目过滤 ----------
  function visible(q) {
    if (qtypeFilter === 'all') return true;
    if (qtypeFilter === 'wrong') return !!q.wrongInClass;
    return q.qtype === qtypeFilter;
  }
  function updateCount() {
    const shown = QS.filter(visible).length;
    const usedTypes = TYPES.filter(t => t.count > 0).length;
    document.getElementById('chCount').textContent =
      qtypeFilter === 'all' ? `共 ${QS.length} 道选择题 · ${usedTypes} 个题型` : `筛选后 ${shown} / ${QS.length} 道`;
    document.querySelectorAll('[data-choice-total]').forEach(el => { el.textContent = String(DATA.meta ? DATA.meta.total : QS.length); });
    document.querySelectorAll('[data-choice-typecount]').forEach(el => { el.textContent = String(usedTypes); });
  }

  // ---------- 题型小结（这类选择题怎么考 / 怎么记） ----------
  function buildCrib(t) {
    const c = CRIB[t.id];
    if (!c) return '';
    const formulas = (c.formulas || []).map(f => `
      <div class="ty-formula">
        <div class="ty-formula-head"><span class="ty-formula-name">${renderMath(f.name)}</span></div>
        <div class="ty-formula-tex">${renderTex(f.tex)}</div>
        ${f.use ? `<div class="ty-formula-use"><span class="ty-mini-tag">用在哪</span>${renderMath(f.use)}</div>` : ''}
      </div>`).join('');
    return `
      <div class="ch-crib">
        <div class="ch-crib-title">📌 这类选择题怎么考、怎么记</div>
        ${(c.points || []).length ? `<ul class="ch-crib-points">${c.points.map(p => `<li>${renderMath(p)}</li>`).join('')}</ul>` : ''}
        ${formulas ? `<div class="ty-formula-grid ch-crib-formulas">${formulas}</div>` : ''}
        ${c.memory ? `<div class="ch-crib-memory"><b>🧠 怎么记住：</b>${renderMath(c.memory)}</div>` : ''}
        ${(c.pitfalls || []).length ? `<ul class="ch-crib-pits">${c.pitfalls.map(p => `<li>${renderMath(p)}</li>`).join('')}</ul>` : ''}
      </div>`;
  }

  // ---------- 单题卡片 ----------
  function buildQuestion(q) {
    const type = TYPE_BY_ID[q.type] || {};
    const opts = (q.options || []).map(o => `
      <button class="ch-opt" type="button" data-k="${escapeHtml(o.k)}">
        <span class="ch-opt-k">${escapeHtml(o.k)}</span>
        <span class="ch-opt-t">${renderMath(o.tex)}</span>
      </button>`).join('');
    const notes = (q.optionNotes || []).map(n => `
      <li class="ch-note ${n.ok ? 'ok' : 'no'}">
        <span class="ch-note-k">${escapeHtml(n.k)}</span>
        <span class="ch-note-flag">${n.ok ? '✓ 对' : '✗ 错'}</span>
        <span class="ch-note-why">${renderMath(n.why)}</span>
      </li>`).join('');
    const pageText = String(q.page || '').replace(/^P/, '');
    const lessonBadge = q.img
      ? `<span class="qz-badge lesson ch-ppt-trigger" title="点我看这道题的 PPT 原图">第${escapeHtml(q.lesson)}讲 · PPT P${escapeHtml(pageText)}</span>`
      : `<span class="qz-badge lesson">第${escapeHtml(q.lesson)}讲 · PPT P${escapeHtml(pageText)}</span>`;
    const pptBtn = q.img
      ? `<button class="qz-toggle ch-ppt" type="button">📷 看课件原题页</button>`
      : '';
    return `
      <article class="qz-card ch-q" id="q-${escapeHtml(q.id)}" data-id="${escapeHtml(q.id)}" data-type="${escapeHtml(q.type)}" data-qtype="${escapeHtml(q.qtype)}">
        <div class="qz-card-head">
          <div class="qz-card-head-top">
            <span class="qz-qid">${escapeHtml(q.id)}</span>
            <span class="qz-badge type">${escapeHtml((type.icon || '') + ' ' + (type.name || q.type))}</span>
            <span class="ch-badge-qtype ${q.qtype === '多选' ? 'multi' : 'single'}">${escapeHtml(q.qtype)}</span>
            ${lessonBadge}
            ${q.wrongInClass ? '<span class="ch-badge-wrong">★ 课堂错题</span>' : ''}
          </div>
          <div class="qz-card-stem">${renderMath(q.stem)}</div>
        </div>
        <div class="ch-opts">${opts}</div>
        <div class="qz-steps-nav ch-actions">
          ${pptBtn}
          <button class="qz-toggle ch-judge" type="button">✓ 对答案</button>
          <button class="qz-toggle ch-show" type="button" data-panel="solution">📖 看逐项讲解</button>
          <button class="qz-toggle ch-reset" type="button">↺ 重选</button>
        </div>
        <div class="ch-result" hidden></div>
        <div class="qz-panel solution" data-panel="solution">
          <div class="qz-panel-inner">
            <div class="ch-answer-line">正确答案：${(q.answer || []).map(k => `<span class="ch-ans-chip">${escapeHtml(k)}</span>`).join('')}
              ${q.classNote ? `<span class="ch-class-note">（${renderMath(q.classNote)}）</span>` : ''}</div>
            <div class="qz-panel-label">逐项分析（每个选项为什么对 / 为什么错）</div>
            <ul class="ch-notes">${notes}</ul>
            <div class="qz-panel-label">知识点讲解</div>
            <div class="ch-knowledge">${renderMath(q.knowledge)}</div>
            <div class="ch-memory"><span class="ty-mini-tag">怎么记住</span>${renderMath(q.memory)}</div>
            ${q.pitfall ? `<div class="ch-pit"><span class="ty-mini-tag tag-pit">易错</span>${renderMath(q.pitfall)}</div>` : ''}
          </div>
        </div>
      </article>`;
  }

  // ---------- 渲染 ----------
  function render() {
    const el = document.getElementById('chContent');
    const groups = TYPES
      .map(t => ({ t, qs: QS.filter(q => q.type === t.id && visible(q)) }))
      .filter(g => g.qs.length);
    if (!groups.length) {
      el.innerHTML = '<div class="qz-empty">这个筛选下没有选择题，换个筛选试试。</div>';
      updateCount();
      return;
    }
    const keepOpen = Object.keys(openPanel).filter(id => openPanel[id]);
    el.innerHTML = `<div class="ch-overview">
      共 <b>${QS.length}</b> 道随堂选择题（单选 ${QS.filter(q => q.qtype === '单选').length} · 多选 ${QS.filter(q => q.qtype === '多选').length}），
      来自第 ${[...new Set(QS.map(q => q.lesson))].join('、')} 讲的 PPT。先读每类开头的「怎么考、怎么记」，再点选项自测。</div>`
      + groups.map(({ t, qs }) => `
        <section class="ty-sec ch-sec" id="sec-${escapeHtml(t.id)}">
          <div class="ty-sec-head">
            <span class="ty-head-icon">${escapeHtml(t.icon || '')}</span>
            <h3>${escapeHtml(t.id)} · ${escapeHtml(t.name)}</h3>
            <span class="ty-sec-note">${qs.length} 道 · ${escapeHtml(t.lectures || '')}</span>
          </div>
          ${buildCrib(t)}
          <div class="ty-examples">${qs.map(buildQuestion).join('')}</div>
        </section>`).join('');
    bindCards();
    // 切筛选时把已选/已对答案/已展开的状态恢复回来
    keepOpen.forEach(id => {
      const card = document.getElementById('q-' + id);
      if (card && card.__setOpen) card.__setOpen(true, false);
    });
    document.querySelectorAll('.ch-q').forEach(card => {
      const q = QS.find(x => x.id === card.dataset.id);
      if (q && (picked[q.id] || judged[q.id])) syncOpts(card, q, !!judged[q.id]);
      if (q && judged[q.id]) {
        const result = card.querySelector('.ch-result');
        const set = picked[q.id] || new Set();
        const ok = set.size === q.answer.length && q.answer.every(k => set.has(k));
        result.hidden = false;
        result.className = 'ch-result ' + (ok ? 'good' : 'bad');
        result.innerHTML = ok
          ? `✅ 选对了：<b>${[...set].sort().join('')}</b>`
          : `❌ 你选的是 <b>${[...set].sort().join('')}</b>，正确答案是 <b>${[...q.answer].sort().join('')}</b>。`;
      }
    });
    fitOpenCards();
    updateCount();
  }

  function bindCards() {
    document.querySelectorAll('.ch-q').forEach(card => {
      const q = QS.find(x => x.id === card.dataset.id);
      if (!q) return;
      const panel = card.querySelector('.qz-panel.solution');
      const showBtn = card.querySelector('.ch-show');
      const judgeBtn = card.querySelector('.ch-judge');
      const resetBtn = card.querySelector('.ch-reset');
      const pptBtn = card.querySelector('.ch-ppt');
      const pptTrigger = card.querySelector('.ch-ppt-trigger');
      const result = card.querySelector('.ch-result');
      const ansSet = new Set(q.answer || []);

      // PPT 原图按钮（卡片操作栏 + 讲次徽章）
      const openPpt = () => { if (window.PPTViewer) window.PPTViewer.open(q.id); };
      if (pptBtn) pptBtn.addEventListener('click', openPpt);
      if (pptTrigger) pptTrigger.addEventListener('click', openPpt);

      card.querySelectorAll('.ch-opt').forEach(btn => {
        btn.addEventListener('click', () => {
          const k = btn.dataset.k;
          if (!picked[q.id]) picked[q.id] = new Set();
          const set = picked[q.id];
          if (q.qtype === '多选') {
            if (set.has(k)) set.delete(k); else set.add(k);
          } else {
            set.clear(); set.add(k);
          }
          syncOpts(card, q);
          result.hidden = true;
          judged[q.id] = false;
        });
      });

      function setOpen(open, scroll) {
        panel.classList.toggle('open', open);
        showBtn.classList.toggle('open', open);
        showBtn.textContent = open ? '📕 收起讲解' : '📖 看逐项讲解';
        card.classList.toggle('sol-open', open);
        openPanel[q.id] = open;
        if (!open) { card.style.maxHeight = ''; return; }
        requestAnimationFrame(() => {
          fitCard(card);
          if (scroll) {
            const absTop = card.getBoundingClientRect().top + window.scrollY;
            window.scrollTo({ top: Math.max(0, absTop - stickyHeight() - 8), behavior: 'smooth' });
          }
        });
      }
      card.__setOpen = setOpen;

      showBtn.addEventListener('click', () => setOpen(!panel.classList.contains('open'), true));

      judgeBtn.addEventListener('click', () => {
        const set = picked[q.id] || new Set();
        if (!set.size) {
          result.hidden = false;
          result.className = 'ch-result neutral';
          result.innerHTML = '还没选呢——先点上面 A/B/C/D 里的选项（多选可以点多个），再来对答案。';
          return;
        }
        judged[q.id] = true;
        const ok = set.size === ansSet.size && [...ansSet].every(k => set.has(k));
        const mine = [...set].sort().join('');
        const right = [...ansSet].sort().join('');
        result.hidden = false;
        result.className = 'ch-result ' + (ok ? 'good' : 'bad');
        result.innerHTML = ok
          ? `✅ 选对了！你的答案 <b>${mine}</b> 就是正确答案。下面把每个选项的道理再顺一遍，考场才稳。`
          : `❌ 再想想：你选的是 <b>${mine}</b>，正确答案是 <b>${right}</b>。看下面逐项分析，找出是哪个选项把你带偏了。`;
        syncOpts(card, q, true);
        setOpen(true, false);
      });

      resetBtn.addEventListener('click', () => {
        picked[q.id] = new Set();
        judged[q.id] = false;
        result.hidden = true;
        syncOpts(card, q);
      });
    });
  }

  function syncOpts(card, q, reveal) {
    const ans = new Set(q.answer || []);
    const set = picked[q.id] || new Set();
    card.querySelectorAll('.ch-opt').forEach(btn => {
      const k = btn.dataset.k;
      btn.classList.toggle('selected', set.has(k));
      btn.classList.remove('is-right', 'is-wrong');
      if (reveal) {
        if (ans.has(k)) btn.classList.add('is-right');
        else if (set.has(k)) btn.classList.add('is-wrong');
      }
    });
  }

  // ---------- 顶部栏收起 ----------
  function initNavCollapse() {
    const bar = document.getElementById('chNavBar');
    const btn = document.getElementById('chNavToggle');
    if (!bar || !btn) return;
    const KEY = 'stochastic_notes_choice_nav_collapsed';
    const apply = (collapsed, save) => {
      document.documentElement.classList.toggle('tynav-collapsed', collapsed);
      btn.textContent = collapsed ? '▼ 展开题型栏' : '▲ 收起顶部栏';
      btn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      btn.title = collapsed ? '展开顶部导航和筛选栏' : '收起顶部导航和筛选栏，把屏幕留给题目';
      if (save) { try { localStorage.setItem(KEY, collapsed ? '1' : '0'); } catch (e) { /* ignore */ } }
      requestAnimationFrame(() => {
        fitOpenCards();
        const card = document.querySelector('.ch-q.sol-open');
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

  // ---------- 初始化 ----------
  function init() {
    document.querySelectorAll('[data-choice-total]').forEach(el => { el.textContent = String(DATA.meta ? DATA.meta.total : QS.length); });
    buildTypeChips();
    const fchips = document.getElementById('chFilterChips');
    fchips.addEventListener('click', (e) => {
      const btn = e.target.closest('.qz-chip');
      if (!btn) return;
      if (btn.dataset.act === 'expand' || btn.dataset.act === 'collapse') {
        const open = btn.dataset.act === 'expand';
        document.querySelectorAll('.ch-q').forEach(card => { if (card.__setOpen) card.__setOpen(open, false); });
        return;
      }
      fchips.querySelectorAll('.qz-chip[data-qtype]').forEach(c => c.classList.toggle('active', c === btn));
      qtypeFilter = btn.dataset.qtype || 'all';
      render();
    });
    render();
    initNavCollapse();

    // theme（与刷题页共用同一个 key）
    const themeBtn = document.getElementById('chThemeBtn');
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
