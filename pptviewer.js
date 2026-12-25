/* PPT 原图共用阅读器（IIFE，挂 window.PPTViewer） */
(() => {
  const QIMG = window.QIMG;
  if (!QIMG) return; // 数据未加载时不初始化

  let viewerEl = null;
  let viewerLastFocus = null;
  let viewerBodyOverflow = '';
  let viewerCurrentQ = null;  // {lecture, page, idx}
  let viewerCurrentIndex = 0;
  let viewerCurrentDeck = null;
  let viewerMode = 'ppt'; // 'ppt' 课件原页 / 'pdf' 往年题库 PDF 原页

  function ensureViewer() {
    if (viewerEl) return viewerEl;
    viewerEl = document.createElement('div');
    viewerEl.className = 'ch-viewer';
    viewerEl.setAttribute('role', 'dialog');
    viewerEl.setAttribute('aria-modal', 'true');
    viewerEl.innerHTML = `
      <div class="ch-viewer-backdrop"></div>
      <div class="ch-viewer-dialog">
        <div class="ch-viewer-bar">
          <div class="ch-viewer-title"></div>
          <div class="ch-viewer-actions">
            <a class="ch-viewer-open" target="_blank" rel="noopener">↗ 新窗口打开</a>
            <button class="ch-viewer-close" type="button">✕ 关闭</button>
          </div>
        </div>
        <div class="ch-viewer-body">
          <button class="ch-viewer-nav ch-viewer-prev" type="button" aria-label="上一页">‹</button>
          <img alt="PPT 原图" />
          <button class="ch-viewer-nav ch-viewer-next" type="button" aria-label="下一页">›</button>
          <div class="ch-viewer-status"></div>
        </div>
        <div class="ch-viewer-footer">
          <div class="ch-viewer-page"></div>
        </div>
      </div>`;
    document.body.appendChild(viewerEl);

    const backdrop = viewerEl.querySelector('.ch-viewer-backdrop');
    const closeBtn = viewerEl.querySelector('.ch-viewer-close');
    const prevBtn = viewerEl.querySelector('.ch-viewer-prev');
    const nextBtn = viewerEl.querySelector('.ch-viewer-next');
    backdrop.addEventListener('click', closeViewer);
    closeBtn.addEventListener('click', () => closeViewer());
    prevBtn.addEventListener('click', () => navigateViewer(-1));
    nextBtn.addEventListener('click', () => navigateViewer(1));
    return viewerEl;
  }

  function getDeckSrc(file) {
    // STANDALONE_MODE 时把 .jpg 换成 .webp
    if (window.STANDALONE_MODE && file.endsWith('.jpg')) {
      return file.replace(/\.jpg$/, '.webp');
    }
    return file;
  }

  function getPageSrc(lecture, page) {
    // 优先使用高清原页（QIMG.pages），键名是 L02_P4 这种两位讲次
    const key = 'L' + String(lecture).padStart(2, '0') + '_' + page;
    if (QIMG.pages && QIMG.pages[key]) {
      return QIMG.pages[key];
    }
    return null;
  }

  function updateViewerImage() {
    if (!viewerCurrentQ || !viewerCurrentDeck) return;
    const v = viewerEl;
    const deck = viewerCurrentDeck;
    const entry = deck[viewerCurrentIndex];
    if (!entry) return;
    const imgEl = v.querySelector('img');
    const status = v.querySelector('.ch-viewer-status');
    const openLink = v.querySelector('.ch-viewer-open');
    const title = v.querySelector('.ch-viewer-title');
    const pageInfo = v.querySelector('.ch-viewer-page');
    const prevBtn = v.querySelector('.ch-viewer-prev');
    const nextBtn = v.querySelector('.ch-viewer-next');

    // 优先使用高清原页，否则用 deck 里的 src
    let src;
    if (viewerMode === 'pdf') {
      src = entry.src;
    } else {
      src = getPageSrc(viewerCurrentQ.lecture, entry.page);
      if (!src) {
        src = getDeckSrc(entry.src);
      }
    }

    const isOriginal = entry.page === viewerCurrentQ.page;
    if (viewerMode === 'pdf') {
      title.textContent = `原题 · 习题解答 PDF · 第 ${viewerCurrentIndex + 1} 页`;
    } else {
      const tag = viewerCurrentQ.verdict === 'DERIVED' ? ' · 对应方法页（非同题原页）' : (isOriginal ? ' · 原题页' : '');
      title.textContent = `第 ${viewerCurrentQ.lecture} 讲 · PPT ${entry.page}${tag}`;
    }
    pageInfo.textContent = `第 ${viewerCurrentIndex + 1} / ${deck.length} 页`;
    openLink.href = src;
    imgEl.removeAttribute('src');
    status.textContent = '加载中…';
    status.classList.remove('err');
    imgEl.onload = () => { status.textContent = ''; };
    imgEl.onerror = () => {
      status.textContent = '这一页图加载失败，点「新窗口打开」试试';
      status.classList.add('err');
    };
    imgEl.src = src;

    // 更新按钮状态
    prevBtn.disabled = viewerCurrentIndex === 0;
    nextBtn.disabled = viewerCurrentIndex === deck.length - 1;
  }

  function navigateViewer(delta) {
    if (!viewerCurrentQ || !viewerCurrentDeck) return;
    const deck = viewerCurrentDeck;
    const newIndex = viewerCurrentIndex + delta;
    if (newIndex < 0 || newIndex >= deck.length) return;
    viewerCurrentIndex = newIndex;
    updateViewerImage();
  }

  function openViewer(qid) {
    const pq = QIMG.pdfQuestions && QIMG.pdfQuestions[qid];
    if (pq) {
      // A 线往年题：来源是《习题解答》PDF 原页，可在整本 PDF 内翻页
      const pages = QIMG.pdfPages || [];
      if (!pages.length) return;
      const idx = Math.max(0, Math.min(pages.length - 1, (pq.page || 1) - 1));
      const v = ensureViewer();
      viewerLastFocus = document.activeElement;
      viewerMode = 'pdf';
      viewerCurrentQ = { lecture: 0, page: 'P' + (idx + 1), idx };
      viewerCurrentDeck = pages.map((f, i) => ({ page: 'P' + (i + 1), src: f }));
      viewerCurrentIndex = idx;
      updateViewerImage();
      viewerBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      v.classList.add('open');
      setTimeout(() => v.querySelector('.ch-viewer-close').focus(), 0);
      return;
    }
    if (!QIMG.questions || !QIMG.questions[qid]) return; // 没有映射时直接返回
    const qInfo = QIMG.questions[qid];
    const lecture = qInfo.lecture;
    const page = qInfo.page;
    const idx = qInfo.idx;
    // 每道题限定在自己那一份 deck 里翻页（老数据没有 deckKey 时退回整讲）
    const deck = QIMG.decks[qInfo.deckKey] || QIMG.decks[String(lecture)];
    if (!deck) return;

    const v = ensureViewer();
    viewerLastFocus = document.activeElement;
    viewerMode = 'ppt';
    viewerCurrentQ = { lecture, page, idx, verdict: qInfo.verdict || 'PASS' };
    viewerCurrentDeck = deck;
    viewerCurrentIndex = idx;
    updateViewerImage();
    viewerBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    v.classList.add('open');
    setTimeout(() => v.querySelector('.ch-viewer-close').focus(), 0);
  }

  function closeViewer() {
    if (!viewerEl || !viewerEl.classList.contains('open')) return;
    viewerEl.classList.remove('open');
    document.body.style.overflow = viewerBodyOverflow;
    viewerBodyOverflow = '';
    viewerCurrentQ = null;
    viewerCurrentDeck = null;
    viewerCurrentIndex = 0;
    if (viewerLastFocus && typeof viewerLastFocus.focus === 'function') {
      try { viewerLastFocus.focus(); } catch (e) { /* ignore */ }
    }
    viewerLastFocus = null;
  }

  // Esc 关闭 + 左右箭头翻页
  document.addEventListener('keydown', (e) => {
    if (!viewerEl || !viewerEl.classList.contains('open')) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeViewer();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      navigateViewer(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      navigateViewer(1);
    }
  });

  // 暴露全局 API
  window.PPTViewer = {
    open: openViewer,
    close: closeViewer
  };
})();
