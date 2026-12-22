(() => {
  const DATA = window.COURSE_DATA;
  if (!DATA) {
    document.body.innerHTML = '<div style="padding:40px;font-family:sans-serif">数据文件 data/course_data.js 未能加载。</div>';
    return;
  }

  const STORAGE_KEY = 'stochastic_notes_state_v1';
  const defaultState = {
    theme: 'light',
    view: 'notes',
    lessonNum: 1,
    masteredLessons: {},
    personalNotes: {},
    quizSelections: {},
    quizSubmitted: {},
    fcStatus: {},
    formulaLessonFilter: 'all',
    slideLessonFilter: 1,
  };

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      return { ...defaultState, ...JSON.parse(raw) };
    } catch {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }

  // Toast helper
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  // =========================================================
  // Bulletproof Markdown + KaTeX + Slide-Pill Renderer
  // =========================================================
  function renderKatex(tex, displayMode) {
    const clean = tex.trim().replace(/\\\|/g, '|');
    try {
      return katex.renderToString(clean, {
        displayMode,
        throwOnError: false,
        strict: false,
        trust: true,
      });
    } catch {
      return `<code>${escapeHtml(tex)}</code>`;
    }
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderRichMarkdown(mdText) {
    if (!mdText) return '';
    const mathTokens = [];
    const slideTokens = [];

    // 1. Protect fenced code blocks first if any
    let src = mdText;

    // 2. Replace inline slide image paths like `slides/lesson_03/d0_21_P43.jpg`
    src = src.replace(/`?(slides\/lesson_\d+\/[^\s`)\],;，。；]+\.(?:jpg|webp))`?/g, (match, path) => {
      const m = path.match(/_(P\d+)\.(?:jpg|webp)$/i);
      const label = m ? m[1] : 'PPT';
      const idx = slideTokens.length;
      slideTokens.push({ path, label });
      return `@@SLIDEPILL_${idx}@@`;
    });

    // 3. Protect display math $$...$$ (including multi-line)
    src = src.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => {
      const idx = mathTokens.length;
      mathTokens.push({ tex, display: true });
      return `\n\n@@MATH_${idx}@@\n\n`;
    });

    // 4. Protect inline math $...$ (avoiding escaped \$ and pure currency)
    src = src.replace(/(?<!\\)\$(?!\$)((?:[^$\\]|\\.)+?)(?<!\\)\$/g, (_, tex) => {
      const idx = mathTokens.length;
      mathTokens.push({ tex, display: false });
      return `@@MATH_${idx}@@`;
    });

    // 5. Parse Markdown
    marked.setOptions({ gfm: true, breaks: false });
    let html = marked.parse(src);

    // 6. Wrap tables for horizontal scrolling
    html = html.replace(/<table>/g, '<div class="table-wrap"><table>').replace(/<\/table>/g, '</table></div>');

    // 7. Restore math tokens with KaTeX HTML
    html = html.replace(/<p>@@MATH_(\d+)@@<\/p>/g, (_, i) => {
      const tok = mathTokens[Number(i)];
      return `<div class="math-display-wrap">${renderKatex(tok.tex, true)}</div>`;
    });
    html = html.replace(/@@MATH_(\d+)@@/g, (_, i) => {
      const tok = mathTokens[Number(i)];
      if (tok.display) {
        return `<div class="math-display-wrap">${renderKatex(tok.tex, true)}</div>`;
      }
      return renderKatex(tok.tex, false);
    });

    // 8. Restore clickable slide pills
    html = html.replace(/@@SLIDEPILL_(\d+)@@/g, (_, i) => {
      const tok = slideTokens[Number(i)];
      return `<button type="button" class="slide-pill" data-slide="${escapeHtml(tok.path)}" title="查看原版 PPT (${escapeHtml(tok.path)})">📄 ${escapeHtml(tok.label)}</button>`;
    });

    return html;
  }

  function renderInlineMathText(text) {
    if (!text) return '';
    // Normalize literal <br> tags from extracted markdown tables before escaping
    let s = escapeHtml(String(text).replace(/<br\s*\/?>/gi, '\n'));
    const tokens = [];
    s = s.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => {
      const idx = tokens.length;
      tokens.push({ tex: decodeEntities(tex), display: true });
      return `@@IM_${idx}@@`;
    });
    s = s.replace(/(?<!\\)\$(?!\$)((?:[^$\\]|\\.)+?)(?<!\\)\$/g, (_, tex) => {
      const idx = tokens.length;
      tokens.push({ tex: decodeEntities(tex), display: false });
      return `@@IM_${idx}@@`;
    });
    s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/\n/g, '<br>');
    s = s.replace(/@@IM_(\d+)@@/g, (_, i) => {
      const tok = tokens[Number(i)];
      return tok.display
        ? `<div class="math-display-wrap">${renderKatex(tok.tex, true)}</div>`
        : renderKatex(tok.tex, false);
    });
    return s;
  }

  function decodeEntities(str) {
    return str.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"');
  }

  const EMBEDDED_SLIDES = window.EMBEDDED_SLIDES || null;
  const NO_SLIDE_IMAGES = Boolean(window.NO_SLIDE_IMAGES);
  const STANDALONE_MODE = Boolean(window.STANDALONE_MODE);

  if (STANDALONE_MODE) {
    document.documentElement.classList.add('standalone-mode');
  }

  function resolveSlideSrc(relPath) {
    if (EMBEDDED_SLIDES && EMBEDDED_SLIDES[relPath]) {
      return EMBEDDED_SLIDES[relPath];
    }
    return relPath;
  }

  // =========================================================
  // Slide Index Lookup & Lightbox
  // =========================================================
  const allSlidesFlat = [];
  const slideLookup = new Map();
  DATA.lessons.forEach((l) => {
    l.slides.forEach((s) => {
      const entry = { ...s, lessonNum: l.num, lessonTitle: l.shortTitle };
      slideLookup.set(s.relPath, { entry, list: l.slides, lesson: l });
      allSlidesFlat.push(entry);
    });
  });

  let lbState = { slides: [], index: 0, lessonNum: 1 };

  function openLightboxByPath(relPath) {
    const found = slideLookup.get(relPath);
    if (!found) {
      showToast('未找到对应原版 PPT 信息');
      return;
    }
    if (NO_SLIDE_IMAGES) {
      showToast(`第 ${found.lesson.num} 讲 ${found.entry.label}：${found.entry.summary}`);
      return;
    }
    const idx = found.list.findIndex((s) => s.relPath === relPath);
    openLightbox(found.lesson.num, found.list, Math.max(0, idx));
  }

  function openLightbox(lessonNum, slidesList, idx) {
    if (NO_SLIDE_IMAGES) {
      const s = slidesList[idx];
      if (s) showToast(`第 ${lessonNum} 讲 ${s.label}：${s.summary}`);
      return;
    }
    lbState = { slides: slidesList, index: idx, lessonNum };
    updateLightboxUI();
    document.getElementById('lightboxModal').classList.add('open');
    document.getElementById('lightboxModal').setAttribute('aria-hidden', 'false');
  }

  function closeLightbox() {
    document.getElementById('lightboxModal').classList.remove('open');
    document.getElementById('lightboxModal').setAttribute('aria-hidden', 'true');
  }

  function updateLightboxUI() {
    const s = lbState.slides[lbState.index];
    if (!s) return;
    const src = resolveSlideSrc(s.relPath);
    document.getElementById('lbLessonTag').textContent = `第 ${lbState.lessonNum} 讲 · ${s.label}`;
    document.getElementById('lbCaption').innerHTML = renderInlineMathText(s.summary || s.relPath);
    document.getElementById('lbCounter').textContent = `${lbState.index + 1} / ${lbState.slides.length}`;
    document.getElementById('lbImage').src = src;
    const rawLink = document.getElementById('lbOpenRaw');
    if (EMBEDDED_SLIDES) {
      rawLink.style.display = 'none';
    } else {
      rawLink.style.display = '';
      rawLink.href = src;
    }
  }

  function stepLightbox(delta) {
    if (!lbState.slides.length) return;
    lbState.index = (lbState.index + delta + lbState.slides.length) % lbState.slides.length;
    updateLightboxUI();
  }

  // =========================================================
  // Sidebar & Progress
  // =========================================================
  function renderSidebar() {
    const container = document.getElementById('lessonNavList');
    let html = '';
    let lastGroup = '';

    DATA.lessons.forEach((l) => {
      if (l.chapterGroup !== lastGroup) {
        html += `<div class="nav-group-label">${escapeHtml(l.chapterGroup)}</div>`;
        lastGroup = l.chapterGroup;
      }
      const isActive = state.view === 'notes' && state.lessonNum === l.num;
      const isMastered = Boolean(state.masteredLessons[l.num]);
      html += `
        <button class="lesson-nav-item ${isActive ? 'active' : ''} ${isMastered ? 'mastered' : ''}" data-lesson="${l.num}">
          <span class="lesson-num-dot">${isMastered ? '✓' : l.num}</span>
          <div class="lesson-nav-body">
            <div class="lesson-nav-title">${escapeHtml(l.shortTitle)}</div>
            <div class="lesson-nav-meta">
              <span>${l.slideCount} 页</span>
              <span>${l.formulas.length} 公式</span>
              ${l.quizCount ? `<span>${l.quizCount} 真题</span>` : ''}
            </div>
          </div>
        </button>
      `;
    });

    container.innerHTML = html;
    container.querySelectorAll('.lesson-nav-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.lessonNum = Number(btn.dataset.lesson);
        switchView('notes');
        closeMobileSidebar();
      });
    });

    const masteredCount = Object.values(state.masteredLessons).filter(Boolean).length;
    document.getElementById('progressText').textContent = `${masteredCount} / ${DATA.lessons.length} 讲`;
    document.getElementById('progressBar').style.width = `${Math.round((masteredCount / DATA.lessons.length) * 100)}%`;
  }

  // =========================================================
  // View 1: Lecture Notes
  // =========================================================
  function renderLecture(num) {
    const lesson = DATA.lessons.find((l) => l.num === num) || DATA.lessons[0];
    state.lessonNum = lesson.num;
    saveState();

    const isMastered = Boolean(state.masteredLessons[lesson.num]);
    const prevLesson = DATA.lessons.find((l) => l.num === lesson.num - 1);
    const nextLesson = DATA.lessons.find((l) => l.num === lesson.num + 1);

    const slideStripHtml = NO_SLIDE_IMAGES
      ? ''
      : lesson.slides
          .map(
            (s, idx) => `
      <div class="slide-thumb-mini ${s.isQuiz ? 'is-quiz' : ''}" data-lb-idx="${idx}" title="${escapeHtml(s.summary.replace(/\$/g, ''))}">
        <img src="${escapeHtml(resolveSlideSrc(s.relPath))}" loading="lazy" alt="${escapeHtml(s.label)}" />
        <div class="slide-thumb-caption">${s.isQuiz ? '🎯 ' : ''}${escapeHtml(s.label)} · ${renderInlineMathText(s.summary)}</div>
      </div>`
          )
          .join('');

    const articleEl = document.getElementById('lectureArticle');
    articleEl.innerHTML = `
      <div class="lecture-hero">
        <div class="hero-top-row">
          <span class="chapter-pill">${escapeHtml(lesson.chapterGroup)}</span>
          <div class="hero-actions">
            <button id="toggleMasteryBtn" class="btn-mastery ${isMastered ? 'is-mastered' : ''}">
              ${isMastered ? '✅ 本讲已掌握' : '○ 标记本讲已掌握'}
            </button>
            <a href="${escapeHtml(lesson.pdfPath)}" target="_blank" rel="noopener" class="btn-outline btn-sm pdf-only">📑 原版 PDF</a>
          </div>
        </div>
        <h1 class="lecture-title">${escapeHtml(lesson.fullTitle)}</h1>
        <div class="lecture-meta-row">
          <span>📅 ${escapeHtml(lesson.date)}</span>
          <span>🖼️ ${lesson.slideCount} 页课件</span>
          <span>∑ ${lesson.formulas.length} 条公式</span>
          ${lesson.quizCount ? `<span>🎯 ${lesson.quizCount} 道随堂真题</span>` : ''}
        </div>
        <div class="tag-row">
          ${lesson.tags.map((t) => `<span class="tag-chip"># ${escapeHtml(t)}</span>`).join('')}
        </div>
      </div>

      ${
        NO_SLIDE_IMAGES
          ? ''
          : `<div class="slide-strip-card">
        <div class="slide-strip-header">
          <span class="slide-strip-title">🎞️ 本讲原版雨课堂 PPT 速览（点击任意缩略图高清放大）</span>
          <button id="stripViewAllBtn" class="btn-outline btn-sm">进入图库 (${lesson.slideCount} 页)</button>
        </div>
        <div class="slide-strip-track" id="slideStripTrack">
          ${slideStripHtml}
        </div>
      </div>`
      }

      <div class="prose" id="lectureProse">
        ${renderRichMarkdown(lesson.markdown)}
      </div>

      <div class="personal-note-card">
        <div class="personal-note-header">
          <h3>✍️ 我的本讲补充笔记（自动本地保存）</h3>
          <span class="save-hint" id="noteSaveHint"></span>
        </div>
        <textarea id="personalNoteInput" class="personal-note-textarea" placeholder="记录老师课上强调的重点、自己的理解、易错步骤或作业心得...">${escapeHtml(state.personalNotes[lesson.num] || '')}</textarea>
      </div>

      <div class="lecture-pager">
        ${
          prevLesson
            ? `<button class="pager-btn prev" data-goto="${prevLesson.num}"><span class="pager-label">← 上一讲</span><span class="pager-title">${escapeHtml(prevLesson.shortTitle)}</span></button>`
            : '<div></div>'
        }
        ${
          nextLesson
            ? `<button class="pager-btn next" data-goto="${nextLesson.num}"><span class="pager-label">下一讲 →</span><span class="pager-title">${escapeHtml(nextLesson.shortTitle)}</span></button>`
            : '<div></div>'
        }
      </div>
    `;

    // Bind mastery toggle
    document.getElementById('toggleMasteryBtn').addEventListener('click', () => {
      state.masteredLessons[lesson.num] = !state.masteredLessons[lesson.num];
      saveState();
      renderSidebar();
      renderLecture(lesson.num);
      showToast(state.masteredLessons[lesson.num] ? `已标记「第 ${lesson.num} 讲」为掌握` : `已取消「第 ${lesson.num} 讲」掌握标记`);
    });

    // Bind slide strip clicks
    document.getElementById('slideStripTrack')?.querySelectorAll('.slide-thumb-mini').forEach((el) => {
      el.addEventListener('click', () => {
        openLightbox(lesson.num, lesson.slides, Number(el.dataset.lbIdx));
      });
    });

    document.getElementById('stripViewAllBtn')?.addEventListener('click', () => {
      state.slideLessonFilter = lesson.num;
      switchView('slides');
    });

    // Bind personal note auto-save
    const textarea = document.getElementById('personalNoteInput');
    const hint = document.getElementById('noteSaveHint');
    textarea.addEventListener('input', () => {
      state.personalNotes[lesson.num] = textarea.value;
      saveState();
      hint.textContent = '已自动保存 ✓';
    });

    // Bind pager buttons
    articleEl.querySelectorAll('.pager-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        renderLecture(Number(btn.dataset.goto));
        renderSidebar();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    // Update TOC
    buildTOC(lesson);
    document.getElementById('tocPdfLink').href = lesson.pdfPath;
    document.getElementById('tocOpenSlidesBtn').onclick = () => openLightbox(lesson.num, lesson.slides, 0);
  }

  function buildTOC(lesson) {
    const prose = document.getElementById('lectureProse');
    const headings = prose.querySelectorAll('h2, h3');
    const tocList = document.getElementById('tocList');
    const links = [];

    headings.forEach((h, idx) => {
      const id = `sec-${lesson.num}-${idx}`;
      h.id = id;
      const cls = h.tagName === 'H3' ? 'toc-link toc-h3' : 'toc-link';
      const clone = h.cloneNode(true);
      clone.querySelectorAll('.slide-pill').forEach((el) => el.remove());
      links.push(`<a href="#${id}" class="${cls}">${clone.innerHTML}</a>`);
    });

    tocList.innerHTML = links.join('') || '<span style="font-size:12px;color:var(--ink-muted)">无子标题</span>';
  }

  // =========================================================
  // View 2: Core Formula Bank
  // =========================================================
  function initFormulasView() {
    const chipsEl = document.getElementById('formulaLessonChips');
    let chipsHtml = `<button class="chip ${state.formulaLessonFilter === 'all' ? 'active' : ''}" data-fl="all">全部 (${DATA.formulas.length})</button>`;
    DATA.lessons.forEach((l) => {
      chipsHtml += `<button class="chip ${String(state.formulaLessonFilter) === String(l.num) ? 'active' : ''}" data-fl="${l.num}">第${l.num}讲 (${l.formulas.length})</button>`;
    });
    chipsEl.innerHTML = chipsHtml;

    chipsEl.querySelectorAll('.chip').forEach((c) => {
      c.addEventListener('click', () => {
        state.formulaLessonFilter = c.dataset.fl;
        chipsEl.querySelectorAll('.chip').forEach((x) => x.classList.remove('active'));
        c.classList.add('active');
        renderFormulaCards();
      });
    });

    document.getElementById('formulaSearchInput').addEventListener('input', renderFormulaCards);
    document.getElementById('formulaRecallToggle').addEventListener('change', (e) => {
      document.getElementById('formulaGrid').classList.toggle('recall-mode', e.target.checked);
      document.querySelectorAll('.formula-math-box.revealed').forEach((b) => b.classList.remove('revealed'));
    });

    renderFormulaCards();
  }

  function renderFormulaCards() {
    const q = document.getElementById('formulaSearchInput').value.trim().toLowerCase();
    const filter = state.formulaLessonFilter;
    const grid = document.getElementById('formulaGrid');

    const items = DATA.formulas.filter((f) => {
      if (filter !== 'all' && String(f.lessonNum) !== String(filter)) return false;
      if (q && !`${f.name} ${f.note} ${f.latex}`.toLowerCase().includes(q)) return false;
      return true;
    });

    if (!items.length) {
      grid.innerHTML = '<div class="search-empty" style="grid-column:1/-1">没有匹配的公式，试试清空筛选条件。</div>';
      return;
    }

    grid.innerHTML = items
      .map((f) => {
        const m = f.slidePath.match(/_(P\d+)\.(?:jpg|webp)$/i);
        const pLabel = m ? m[1] : 'PPT';
        return `
        <div class="formula-card">
          <div class="formula-card-top">
            <span class="formula-name">${renderInlineMathText(f.name)}</span>
            <span class="formula-lesson-tag">第 ${f.lessonNum} 讲</span>
          </div>
          <div class="formula-math-box" title="点击切换清晰/遮罩">
            <div class="formula-math-inner">${renderInlineMathText(f.latex)}</div>
          </div>
          <div class="formula-note">${renderInlineMathText(f.note)}</div>
          <div class="formula-footer">
            <button type="button" class="btn-outline btn-sm goto-lesson-mini" data-lesson="${f.lessonNum}">📖 回到第 ${f.lessonNum} 讲</button>
            ${f.slidePath ? `<button type="button" class="slide-pill" data-slide="${escapeHtml(f.slidePath)}">📄 ${escapeHtml(pLabel)}</button>` : ''}
          </div>
        </div>
      `;
      })
      .join('');

    grid.querySelectorAll('.formula-math-box').forEach((box) => {
      box.addEventListener('click', () => box.classList.toggle('revealed'));
    });
    grid.querySelectorAll('.goto-lesson-mini').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.lessonNum = Number(btn.dataset.lesson);
        switchView('notes');
      });
    });
  }

  // =========================================================
  // View 3: Rain Classroom Quiz Bank
  // =========================================================
  let quizFilter = 'all';

  function initQuizzesView() {
    const chipsEl = document.getElementById('quizFilterChips');
    chipsEl.querySelectorAll('.chip').forEach((c) => {
      c.addEventListener('click', () => {
        quizFilter = c.dataset.qfilter;
        chipsEl.querySelectorAll('.chip').forEach((x) => x.classList.remove('active'));
        c.classList.add('active');
        renderQuizzes();
      });
    });

    document.getElementById('resetQuizBtn').addEventListener('click', () => {
      state.quizSelections = {};
      state.quizSubmitted = {};
      saveState();
      renderQuizzes();
      showToast('已重置全部自测作答记录');
    });

    renderQuizzes();
  }

  function renderQuizzes() {
    const listEl = document.getElementById('quizList');
    const items = DATA.quizzes.filter((q) => {
      if (quizFilter === 'missed') return q.isMissed;
      if (quizFilter === 'single') return q.type === '单选';
      if (quizFilter === 'multi') return q.type === '多选';
      if (quizFilter.startsWith('lesson-')) return q.lessonNum === Number(quizFilter.split('-')[1]);
      return true;
    });

    listEl.innerHTML = items
      .map((q) => {
        const selected = state.quizSelections[q.id] || [];
        const submitted = Boolean(state.quizSubmitted[q.id]);
        const userAnsStr = [...selected].sort().join('');
        const isUserCorrect = submitted && userAnsStr === q.correctAnswer;

        const optionsHtml = q.options
          .map((opt) => {
            const isSel = selected.includes(opt.key);
            const isCorrectKey = q.correctAnswer.includes(opt.key);
            let cls = 'quiz-option';
            if (!submitted && isSel) cls += ' selected';
            if (submitted) {
              if (isCorrectKey) cls += ' opt-correct';
              else if (isSel && !isCorrectKey) cls += ' opt-wrong';
            }
            return `
            <button type="button" class="${cls}" data-qid="${q.id}" data-key="${opt.key}" ${submitted ? 'disabled' : ''}>
              <span class="opt-key">${opt.key}</span>
              <span>${renderInlineMathText(opt.text)}</span>
            </button>
          `;
          })
          .join('');

        return `
        <div class="quiz-card ${q.isMissed ? 'is-missed' : ''}" id="${q.id}">
          <div class="quiz-header">
            <div class="quiz-badges">
              <span class="q-badge q-badge-lesson">第 ${q.lessonNum} 讲 · ${escapeHtml(q.label)}</span>
              <span class="q-badge q-badge-type">${escapeHtml(q.type)}</span>
              <span class="q-badge q-badge-type">${escapeHtml(q.topic)}</span>
              ${
                q.isMissed
                  ? `<span class="q-badge q-badge-miss">⚠️ 课堂错题（原答 ${q.myAnswer} / 正解 ${q.correctAnswer}）</span>`
                  : `<span class="q-badge q-badge-ok">✓ 课堂答对（${q.myAnswer} · ${q.timeSpent}）</span>`
              }
            </div>
            <button type="button" class="slide-pill" data-slide="${escapeHtml(q.slidePath)}">📄 查看原题 PPT</button>
          </div>
          <div class="quiz-stem">${renderInlineMathText(q.stem)}</div>
          <div class="quiz-options">${optionsHtml}</div>
          <div class="quiz-actions">
            <div>
              ${
                !submitted
                  ? `<button type="button" class="btn-primary btn-sm submit-quiz-btn" data-qid="${q.id}">提交核对答案</button>
                     <button type="button" class="btn-outline btn-sm reveal-quiz-btn" data-qid="${q.id}">直接看解析</button>`
                  : `<span style="font-size:13.5px;font-weight:700;color:${isUserCorrect ? 'var(--emerald)' : 'var(--danger)'}">
                       ${userAnsStr ? (isUserCorrect ? '🎉 回答正确！' : `✗ 你的选择：${userAnsStr}，正确答案：${q.correctAnswer}`) : `正确答案：${q.correctAnswer}`}
                     </span>
                     <button type="button" class="btn-outline btn-sm retry-quiz-btn" data-qid="${q.id}" style="margin-left:8px">重做本题</button>`
              }
            </div>
            <button type="button" class="btn-outline btn-sm goto-lesson-quiz" data-lesson="${q.lessonNum}">📖 复习第 ${q.lessonNum} 讲笔记</button>
          </div>
          ${
            submitted
              ? `<div class="quiz-explanation ${q.isMissed ? 'exp-warn' : ''}">${renderInlineMathText(q.explanation)}</div>`
              : ''
          }
        </div>
      `;
      })
      .join('');

    listEl.querySelectorAll('.quiz-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qid = btn.dataset.qid;
        const key = btn.dataset.key;
        const quiz = DATA.quizzes.find((x) => x.id === qid);
        let cur = state.quizSelections[qid] || [];
        if (quiz.type === '单选') {
          cur = [key];
        } else {
          cur = cur.includes(key) ? cur.filter((k) => k !== key) : [...cur, key];
        }
        state.quizSelections[qid] = cur;
        saveState();
        renderQuizzes();
      });
    });

    listEl.querySelectorAll('.submit-quiz-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qid = btn.dataset.qid;
        if (!(state.quizSelections[qid] || []).length) {
          showToast('请先选择至少一个选项');
          return;
        }
        state.quizSubmitted[qid] = true;
        saveState();
        renderQuizzes();
      });
    });

    listEl.querySelectorAll('.reveal-quiz-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.quizSubmitted[btn.dataset.qid] = true;
        saveState();
        renderQuizzes();
      });
    });

    listEl.querySelectorAll('.retry-quiz-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        delete state.quizSelections[btn.dataset.qid];
        delete state.quizSubmitted[btn.dataset.qid];
        saveState();
        renderQuizzes();
      });
    });

    listEl.querySelectorAll('.goto-lesson-quiz').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.lessonNum = Number(btn.dataset.lesson);
        switchView('notes');
      });
    });
  }

  // =========================================================
  // View 4: Interactive Flashcards
  // =========================================================
  let fcDeck = [...DATA.flashcards];
  let fcFilter = 'all';
  let fcIndex = 0;
  let fcFlipped = false;

  function initFlashcardsView() {
    document.getElementById('fcFilterChips').querySelectorAll('.chip').forEach((c) => {
      c.addEventListener('click', () => {
        fcFilter = c.dataset.fcfilter;
        document.getElementById('fcFilterChips').querySelectorAll('.chip').forEach((x) => x.classList.remove('active'));
        c.classList.add('active');
        fcIndex = 0;
        fcFlipped = false;
        renderFlashcards();
      });
    });

    document.getElementById('shuffleCardsBtn').addEventListener('click', () => {
      for (let i = fcDeck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [fcDeck[i], fcDeck[j]] = [fcDeck[j], fcDeck[i]];
      }
      fcIndex = 0;
      fcFlipped = false;
      renderFlashcards();
      showToast('已随机打乱抽认卡顺序');
    });

    document.getElementById('resetCardsBtn').addEventListener('click', () => {
      state.fcStatus = {};
      saveState();
      fcIndex = 0;
      fcFlipped = false;
      renderFlashcards();
      showToast('已重置抽认卡掌握状态');
    });

    renderFlashcards();
  }

  function getFilteredCards() {
    return fcDeck.filter((c) => {
      const st = state.fcStatus[c.id] || 'review';
      if (fcFilter === 'mastered') return st === 'mastered';
      if (fcFilter === 'review') return st !== 'mastered';
      return true;
    });
  }

  function renderFlashcards() {
    const stage = document.getElementById('flashcardStage');
    const cards = getFilteredCards();
    const masteredTotal = DATA.flashcards.filter((c) => state.fcStatus[c.id] === 'mastered').length;

    if (!cards.length) {
      stage.innerHTML = `<div class="lecture-hero" style="text-align:center"><h3>🎉 当前分组已全部清空！</h3><p style="color:var(--ink-muted)">你已掌握 ${masteredTotal} / ${DATA.flashcards.length} 张概念卡，可切换回「全部卡片」继续抽查。</p></div>`;
      return;
    }

    if (fcIndex >= cards.length) fcIndex = 0;
    const card = cards[fcIndex];
    const isMastered = state.fcStatus[card.id] === 'mastered';

    stage.innerHTML = `
      <div class="fc-progress-row">
        <span>当前卡片：<strong>${fcIndex + 1} / ${cards.length}</strong></span>
        <span>总体掌握：<strong>${masteredTotal} / ${DATA.flashcards.length}</strong></span>
      </div>
      <div class="fc-card-wrap">
        <div class="fc-card ${fcFlipped ? 'flipped' : ''}" id="activeFlashcard">
          <div class="fc-face fc-front">
            <div class="fc-face-top">
              <span class="q-badge q-badge-lesson">第 ${card.lessonNum} 讲 · ${escapeHtml(card.tag)}</span>
              <span>${isMastered ? '✅ 已掌握' : '📌 待巩固'}</span>
            </div>
            <div class="fc-body">${renderInlineMathText(card.front)}</div>
            <div class="fc-hint">点击卡片或按 Space 查看标准答案与公式</div>
          </div>
          <div class="fc-face fc-back">
            <div class="fc-face-top">
              <span class="q-badge q-badge-lesson">标准解析 · 第 ${card.lessonNum} 讲</span>
              <button type="button" class="btn-outline btn-sm fc-goto-btn" data-lesson="${card.lessonNum}">查看本讲</button>
            </div>
            <div class="fc-body">${renderInlineMathText(card.back)}</div>
            <div class="fc-hint">点击可翻回正面</div>
          </div>
        </div>
      </div>
      <div class="fc-controls">
        <button id="fcPrevBtn" class="btn-outline">← 上一张</button>
        <div class="fc-rate-group">
          <button id="fcMarkReview" class="btn-outline">📌 仍需复习</button>
          <button id="fcMarkMastered" class="btn-primary">✅ 已掌握</button>
        </div>
        <button id="fcNextBtn" class="btn-outline">下一张 →</button>
      </div>
    `;

    document.getElementById('activeFlashcard').addEventListener('click', (e) => {
      if (e.target.closest('.fc-goto-btn')) return;
      fcFlipped = !fcFlipped;
      document.getElementById('activeFlashcard').classList.toggle('flipped', fcFlipped);
    });

    stage.querySelector('.fc-goto-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      state.lessonNum = Number(e.currentTarget.dataset.lesson);
      switchView('notes');
    });

    document.getElementById('fcPrevBtn').addEventListener('click', () => {
      fcIndex = (fcIndex - 1 + cards.length) % cards.length;
      fcFlipped = false;
      renderFlashcards();
    });
    document.getElementById('fcNextBtn').addEventListener('click', () => {
      fcIndex = (fcIndex + 1) % cards.length;
      fcFlipped = false;
      renderFlashcards();
    });
    document.getElementById('fcMarkMastered').addEventListener('click', () => {
      state.fcStatus[card.id] = 'mastered';
      saveState();
      fcFlipped = false;
      fcIndex = (fcIndex + 1) % Math.max(1, getFilteredCards().length);
      renderFlashcards();
    });
    document.getElementById('fcMarkReview').addEventListener('click', () => {
      state.fcStatus[card.id] = 'review';
      saveState();
      fcFlipped = false;
      fcIndex = (fcIndex + 1) % Math.max(1, getFilteredCards().length);
      renderFlashcards();
    });
  }

  // =========================================================
  // View 5: Original Slide Gallery
  // =========================================================
  function initSlidesView() {
    const chipsEl = document.getElementById('slideLessonChips');
    chipsEl.innerHTML = DATA.lessons
      .map(
        (l) =>
          `<button class="chip ${state.slideLessonFilter === l.num ? 'active' : ''}" data-sl="${l.num}">第${l.num}讲 (${l.slideCount})</button>`
      )
      .join('');

    chipsEl.querySelectorAll('.chip').forEach((c) => {
      c.addEventListener('click', () => {
        state.slideLessonFilter = Number(c.dataset.sl);
        saveState();
        chipsEl.querySelectorAll('.chip').forEach((x) => x.classList.remove('active'));
        c.classList.add('active');
        renderSlideGallery();
      });
    });

    document.getElementById('slideSearchInput').addEventListener('input', renderSlideGallery);
    renderSlideGallery();
  }

  function renderSlideGallery() {
    const lesson = DATA.lessons.find((l) => l.num === state.slideLessonFilter) || DATA.lessons[0];
    document.getElementById('slidesPdfLink').href = lesson.pdfPath;
    document.getElementById('slideLessonChips').querySelectorAll('.chip').forEach((c) => {
      c.classList.toggle('active', Number(c.dataset.sl) === lesson.num);
    });

    const q = document.getElementById('slideSearchInput').value.trim().toLowerCase();
    const list = lesson.slides.filter(
      (s) => !q || `${s.label} ${s.summary}`.toLowerCase().includes(q)
    );

    const grid = document.getElementById('slideGalleryGrid');
    if (!list.length) {
      grid.innerHTML = '<div class="search-empty" style="grid-column:1/-1">没有匹配的幻灯片。</div>';
      return;
    }

    if (NO_SLIDE_IMAGES) {
      grid.innerHTML = list
        .map(
          (s) => `
        <div class="slide-text-card ${s.isQuiz ? 'is-quiz' : ''}">
          <div class="slide-text-top">
            <span>#${s.seq} · ${escapeHtml(s.label)}</span>
            ${s.isQuiz ? '<span>🎯 随堂真题</span>' : ''}
          </div>
          <div style="font-size:13.5px;color:var(--ink)">${renderInlineMathText(s.summary)}</div>
        </div>
      `
        )
        .join('');
      return;
    }

    grid.innerHTML = list
      .map(
        (s) => `
      <div class="gallery-card" data-slide="${escapeHtml(s.relPath)}">
        <div class="gallery-thumb-wrap">
          <img src="${escapeHtml(resolveSlideSrc(s.relPath))}" loading="lazy" alt="${escapeHtml(s.label)}" />
          <span class="gallery-label-badge">#${s.seq} · ${escapeHtml(s.label)}</span>
          ${s.isQuiz ? '<span class="gallery-quiz-badge">🎯 随堂真题</span>' : ''}
        </div>
        <div class="gallery-info">${renderInlineMathText(s.summary)}</div>
      </div>
    `
      )
      .join('');
  }

  // =========================================================
  // Global Search (Ctrl + K)
  // =========================================================
  function openSearchModal() {
    const m = document.getElementById('searchModal');
    m.classList.add('open');
    m.setAttribute('aria-hidden', 'false');
    const inp = document.getElementById('globalSearchInput');
    inp.value = '';
    inp.focus();
    renderGlobalSearch('');
  }

  function closeSearchModal() {
    const m = document.getElementById('searchModal');
    m.classList.remove('open');
    m.setAttribute('aria-hidden', 'true');
  }

  function renderGlobalSearch(query) {
    const resEl = document.getElementById('globalSearchResults');
    const q = query.trim().toLowerCase();
    if (!q) {
      resEl.innerHTML = `<div class="search-empty">键入关键词以搜索全部 ${DATA.course.totalLessons} 讲笔记、${DATA.formulas.length} 条公式、${DATA.quizzes.length} 道真题、${DATA.flashcards.length} 张抽认卡和 ${DATA.course.totalSlides} 页原版课件。</div>`;
      return;
    }

    const hits = [];

    // Search formulas
    DATA.formulas.forEach((f) => {
      if (`${f.name} ${f.note} ${f.latex}`.toLowerCase().includes(q)) {
        hits.push({
          type: '公式',
          title: `${f.name}（第 ${f.lessonNum} 讲）`,
          snippet: f.note || f.latex,
          action: () => {
            switchView('formulas');
            document.getElementById('formulaSearchInput').value = query;
            state.formulaLessonFilter = 'all';
            renderFormulaCards();
          },
        });
      }
    });

    // Search quizzes
    DATA.quizzes.forEach((qz) => {
      if (`${qz.topic} ${qz.stem} ${qz.label} ${qz.explanation}`.toLowerCase().includes(q)) {
        hits.push({
          type: qz.isMissed ? '错题' : '真题',
          title: `第 ${qz.lessonNum} 讲 ${qz.label} · ${qz.topic}`,
          snippet: qz.stem,
          action: () => {
            switchView('quizzes');
            setTimeout(() => document.getElementById(qz.id)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 60);
          },
        });
      }
    });

    // Search lessons prose
    DATA.lessons.forEach((l) => {
      const idx = l.markdown.toLowerCase().indexOf(q);
      if (idx !== -1 || l.fullTitle.toLowerCase().includes(q)) {
        const start = Math.max(0, idx - 25);
        const snippet = idx !== -1 ? l.markdown.slice(start, start + 110).replace(/\s+/g, ' ') : l.summary;
        hits.push({
          type: '讲义',
          title: l.fullTitle,
          snippet,
          action: () => {
            state.lessonNum = l.num;
            switchView('notes');
          },
        });
      }
    });

    // Search slides
    allSlidesFlat.forEach((s) => {
      if (`${s.label} ${s.summary}`.toLowerCase().includes(q)) {
        hits.push({
          type: 'PPT',
          title: `第 ${s.lessonNum} 讲 ${s.label}`,
          snippet: s.summary,
          action: () => openLightboxByPath(s.relPath),
        });
      }
    });

    const sliced = hits.slice(0, 24);
    if (!sliced.length) {
      resEl.innerHTML = `<div class="search-empty">未找到包含「${escapeHtml(query)}」的内容。</div>`;
      return;
    }

    resEl.innerHTML = sliced
      .map(
        (h, i) => `
      <button type="button" class="search-hit" data-hit="${i}">
        <div class="search-hit-top">
          <span class="hit-type-tag">${escapeHtml(h.type)}</span>
          <span>${escapeHtml(h.title)}</span>
        </div>
        <div class="search-hit-snippet">${escapeHtml(h.snippet)}</div>
      </button>
    `
      )
      .join('');

    resEl.querySelectorAll('.search-hit').forEach((btn) => {
      btn.addEventListener('click', () => {
        closeSearchModal();
        sliced[Number(btn.dataset.hit)].action();
      });
    });
  }

  // =========================================================
  // View Switching, Theme, Mobile Drawer & Events
  // =========================================================
  function switchView(viewName) {
    state.view = viewName;
    saveState();

    document.querySelectorAll('.mode-tab').forEach((t) => {
      t.classList.toggle('active', t.dataset.view === viewName);
    });
    document.querySelectorAll('.view-panel').forEach((p) => {
      p.classList.toggle('active', p.id === `view-${viewName}`);
    });

    if (viewName === 'notes') renderLecture(state.lessonNum);
    if (viewName === 'slides') renderSlideGallery();
    renderSidebar();
    window.scrollTo({ top: 0 });
  }

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    document.getElementById('themeIcon').textContent = theme === 'dark' ? '☀️' : '🌙';
    saveState();
  }

  function openMobileSidebar() {
    document.getElementById('sidebar').classList.add('open');
    document.getElementById('sidebarBackdrop').classList.add('open');
  }
  function closeMobileSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarBackdrop').classList.remove('open');
  }

  function exportPersonalBackup() {
    const payload = {
      exportedAt: new Date().toISOString(),
      course: DATA.course.name,
      masteredLessons: state.masteredLessons,
      personalNotes: state.personalNotes,
      fcStatus: state.fcStatus,
      quizSelections: state.quizSelections,
      quizSubmitted: state.quizSubmitted,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `随机过程复习进度_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('已导出个人复习进度与补充笔记 JSON');
  }

  // Global delegated click handler for any slide pill or gallery card
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-slide]');
    if (trigger) {
      openLightboxByPath(trigger.dataset.slide);
    }
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    const isInput = ['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName);

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearchModal();
      return;
    }

    if (e.key === 'Escape') {
      closeSearchModal();
      closeLightbox();
      closeMobileSidebar();
      return;
    }

    if (document.getElementById('lightboxModal').classList.contains('open')) {
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
      return;
    }

    if (!isInput && state.view === 'flashcards') {
      if (e.code === 'Space') {
        e.preventDefault();
        fcFlipped = !fcFlipped;
        document.getElementById('activeFlashcard')?.classList.toggle('flipped', fcFlipped);
      } else if (e.key === 'ArrowRight') {
        document.getElementById('fcNextBtn')?.click();
      } else if (e.key === 'ArrowLeft') {
        document.getElementById('fcPrevBtn')?.click();
      }
    }
  });

  // Bootstrap
  function init() {
    applyTheme(state.theme);

    document.getElementById('badgeFormulas').textContent = DATA.formulas.length;
    document.getElementById('badgeQuizzes').textContent = DATA.quizzes.length;
    document.getElementById('badgeFlashcards').textContent = DATA.flashcards.length;
    document.getElementById('badgeSlides').textContent = DATA.course.totalSlides;
    document.getElementById('statQuizScore').textContent = DATA.course.classroomScore.replace(/\s+/g, '');
    const formulaDesc = document.getElementById('formulaPanelDesc');
    if (formulaDesc) {
      formulaDesc.textContent = `汇总全部 ${DATA.course.totalLessons} 讲 ${DATA.formulas.length} 条必背公式，支持按讲次筛选、关键词搜索与「考前遮罩背诵模式」。`;
    }
    const fcDesc = document.getElementById('fcPanelDesc');
    if (fcDesc) {
      fcDesc.innerHTML = `精选 ${DATA.flashcards.length} 张高频考点卡片（定义、定理、经典反例与易错区分）。支持快捷键：<code>Space</code> 翻面，<code>← / →</code> 切换。`;
    }
    const fcAllChip = document.getElementById('fcAllChip');
    if (fcAllChip) fcAllChip.textContent = `全部卡片 (${DATA.flashcards.length})`;
    const slidesTitle = document.getElementById('slidesPanelTitle');
    if (slidesTitle) slidesTitle.textContent = `🖼️ 原始雨课堂课件图库（共 ${DATA.course.totalSlides} 页）`;

    document.querySelectorAll('.mode-tab').forEach((tab) => {
      tab.addEventListener('click', () => { if (tab.dataset.view) switchView(tab.dataset.view); });
    });

    document.getElementById('brandHome').addEventListener('click', () => switchView('notes'));
    document.getElementById('themeToggleBtn').addEventListener('click', () => {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    });
    document.getElementById('exportProgressBtn').addEventListener('click', exportPersonalBackup);
    document.getElementById('mobileMenuBtn').addEventListener('click', openMobileSidebar);
    document.getElementById('sidebarBackdrop').addEventListener('click', closeMobileSidebar);

    document.getElementById('jumpMistakeBtn').addEventListener('click', () => {
      quizFilter = 'missed';
      document.getElementById('quizFilterChips').querySelectorAll('.chip').forEach((c) => {
        c.classList.toggle('active', c.dataset.qfilter === 'missed');
      });
      switchView('quizzes');
      renderQuizzes();
      closeMobileSidebar();
    });

    // Search bindings
    document.getElementById('openSearchBtn').addEventListener('click', openSearchModal);
    document.getElementById('closeSearchBtn').addEventListener('click', closeSearchModal);
    document.getElementById('searchModal').addEventListener('click', (e) => {
      if (e.target.id === 'searchModal') closeSearchModal();
    });
    document.getElementById('globalSearchInput').addEventListener('input', (e) => {
      renderGlobalSearch(e.target.value);
    });

    // Lightbox bindings + mobile swipe gestures
    document.getElementById('lbCloseBtn').addEventListener('click', closeLightbox);
    document.getElementById('lbPrevBtn').addEventListener('click', () => stepLightbox(-1));
    document.getElementById('lbNextBtn').addEventListener('click', () => stepLightbox(1));
    document.getElementById('lightboxModal').addEventListener('click', (e) => {
      if (e.target.id === 'lightboxModal' || e.target.classList.contains('lightbox-body')) {
        closeLightbox();
      }
    });

    let touchStartX = 0;
    let touchStartY = 0;
    document.getElementById('lightboxModal').addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].clientX;
      touchStartY = e.changedTouches[0].clientY;
    }, { passive: true });
    document.getElementById('lightboxModal').addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
        stepLightbox(dx < 0 ? 1 : -1);
      }
    }, { passive: true });

    document.getElementById('flashcardStage').addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].clientX;
      touchStartY = e.changedTouches[0].clientY;
    }, { passive: true });
    document.getElementById('flashcardStage').addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) document.getElementById('fcNextBtn')?.click();
        else document.getElementById('fcPrevBtn')?.click();
      }
    }, { passive: true });

    // Deep-link support: ?lesson=N&view=slides|notes|formulas|quizzes|flashcards
    // Used by the standalone quiz page (quiz.html) to jump back to a lesson/PPT.
    try {
      const params = new URLSearchParams(window.location.search);
      const dv = params.get('view');
      if (dv && ['notes', 'formulas', 'quizzes', 'flashcards', 'slides'].includes(dv)) state.view = dv;
      const dl = params.get('lesson');
      if (dl) {
        const n = Number(dl);
        const exists = DATA.lessons && DATA.lessons.some((l) => l.num === n);
        if (exists) state.lessonNum = n;
        if (state.view === 'slides') state.slideLessonFilter = n;
      }
    } catch { /* ignore malformed query */ }

    initFormulasView();
    initQuizzesView();
    initFlashcardsView();
    initSlidesView();
    switchView(state.view);
  }

  init();
})();
