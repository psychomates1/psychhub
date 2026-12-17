/* PSYCHHUB in-site reader. External publishers may prohibit iframe embedding. */
(() => {
  'use strict';
  const shelf = document.getElementById('book-library');
  if (!shelf) return;

  const modal = document.createElement('section');
  modal.className = 'reader-modal';
  modal.id = 'psychhub-reader';
  modal.hidden = true;
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-labelledby', 'reader-title');
  modal.innerHTML = `
    <div class="reader-panel" role="document">
      <header class="reader-header">
        <div class="reader-heading">
          <span class="micro-label">PSYCHHUB / READING ROOM</span>
          <h2 id="reader-title">Reader</h2>
          <p id="reader-source-note" aria-live="polite">Preparing reading view…</p>
        </div>
        <div class="reader-actions">
          <button type="button" class="reader-action" id="reader-prev" title="Previous page">− PAGE</button>
          <button type="button" class="reader-action" id="reader-next" title="Next page">+ PAGE</button>
          <button type="button" class="reader-action" id="reader-zoom-out" title="Zoom out">− ZOOM</button>
          <button type="button" class="reader-action" id="reader-zoom-in" title="Zoom in">+ ZOOM</button>
          <button type="button" class="reader-action" id="reader-bookmark">BOOKMARK</button>
          <button type="button" class="reader-action" id="reader-theme">SEPIA</button>
          <button type="button" class="reader-action" id="reader-open-source">OPEN SOURCE ↗</button>
          <button type="button" class="reader-action" id="reader-fullscreen">FULL SCREEN</button>
          <button type="button" class="reader-close" id="reader-close" aria-label="Close reader">×</button>
        </div>
      </header>
      <div class="reader-progress" id="reader-progress" aria-live="polite">Reading progress is saved on this device when page navigation is used.</div>
      <div class="reader-notice" id="reader-notice" role="status">If the publisher blocks embedding, use Open Source. PSYCHHUB does not copy or host copyrighted books.</div>
      <div class="reader-frame-wrap">
        <iframe id="reader-frame" title="Book or document reading view" loading="eager" referrerpolicy="strict-origin-when-cross-origin" allow="fullscreen"></iframe>
        <div class="reader-fallback" id="reader-fallback" hidden>
          <div class="reader-fallback-card">
            <span class="micro-label">EXTERNAL READING SOURCE</span>
            <h3>This source does not allow in-site viewing.</h3>
            <p>The publisher or library controls whether its page can appear inside another website. Open the original source in a new tab to continue. If a downloadable PDF is available, use that source instead.</p>
            <button type="button" class="reader-action" id="reader-fallback-open">OPEN ORIGINAL SOURCE ↗</button>
          </div>
        </div>
      </div>
    </div>`;
  document.body.append(modal);

  const panel = modal.querySelector('.reader-panel');
  const frame = modal.querySelector('#reader-frame');
  const title = modal.querySelector('#reader-title');
  const note = modal.querySelector('#reader-source-note');
  const notice = modal.querySelector('#reader-notice');
  const sourceButton = modal.querySelector('#reader-open-source');
  const fallback = modal.querySelector('#reader-fallback');
  const fallbackOpen = modal.querySelector('#reader-fallback-open');
  let fallbackTimer = null;
  const closeButton = modal.querySelector('#reader-close');
  let previousFocus = null;
  let sourceUrl = '';
  let pageNumber = 1;
  let zoom = 100;
  let themeIndex = 0;
  const themes = ['#ffffff', '#f2e6cf', '#182321'];
  const themeNames = ['LIGHT', 'SEPIA', 'DARK'];
  const progress = modal.querySelector('#reader-progress');
  const storageKey = url => 'psychhub-reading-' + btoa(unescape(encodeURIComponent(url))).replace(/[^a-z0-9]/gi,'').slice(0,80);

  function isPdf(url) {
    return /\.pdf(?:$|[?#])/i.test(url);
  }

  function openReader(url, heading) {
    let parsed;
    try { parsed = new URL(url, location.href); } catch { return; }
    if (!['http:', 'https:'].includes(parsed.protocol)) return;

    sourceUrl = parsed.href;
    pageNumber = 1; zoom = 100; themeIndex = 0;
    try { const saved = JSON.parse(localStorage.getItem(storageKey(sourceUrl)) || '{}'); pageNumber = Math.max(1, Number(saved.page) || 1); } catch {}
    panel.style.background = themes[themeIndex]; panel.style.color = '#17201e';
    updateReaderControls();
    previousFocus = document.activeElement;
    title.textContent = heading || 'Reading room';
    note.textContent = isPdf(sourceUrl) ? 'PDF document · in-site viewer' : 'Publisher or library page · embedded view';
    notice.textContent = isPdf(sourceUrl)
      ? 'Use the document viewer controls to zoom or navigate pages. If your browser cannot display this PDF, open the source.'
      : 'This title is provided by its publisher or library. Some websites block embedded viewing; if the pane is blank, use Open Source.';
    sourceButton.textContent = 'OPEN SOURCE ↗';
    frame.title = `${heading || 'Document'} reading view`;
    clearTimeout(fallbackTimer);
    fallback.hidden = true;
    frame.src = 'about:blank';
    modal.hidden = false;
    // Cross-origin iframe restrictions prevent reliable detection of a publisher's refusal.
    // Show an honest fallback after a short wait rather than leaving a blank white pane.
    fallbackTimer = setTimeout(() => { if (!modal.hidden && sourceUrl) fallback.hidden = false; }, 6500);
    frame.src = isPdf(sourceUrl) ? sourceUrl.split('#')[0] + '#page=' + pageNumber + '&zoom=' + zoom : sourceUrl;
    document.body.classList.add('reader-open');
    closeButton.focus();
  }

  function updateReaderControls() {
    const page = modal.querySelector('#reader-progress');
    page.textContent = `Page ${pageNumber} · ${zoom}% zoom · progress saved on this device when available`;
    modal.querySelector('#reader-bookmark').textContent = 'BOOKMARK PAGE ' + pageNumber;
    modal.querySelector('#reader-theme').textContent = themeNames[themeIndex];
  }
  function navigatePage(delta) {
    if (!isPdf(sourceUrl)) { notice.textContent = 'Page navigation is available for PDF documents. For publisher pages, use their own reader controls.'; return; }
    pageNumber = Math.max(1, pageNumber + delta);
    try { localStorage.setItem(storageKey(sourceUrl), JSON.stringify({page:pageNumber,updatedAt:Date.now()})); } catch {}
    frame.src = sourceUrl.split('#')[0] + '#page=' + pageNumber + '&zoom=' + zoom;
    updateReaderControls();
  }
  function closeReader() {
    if (modal.hidden) return;
    modal.hidden = true;
    clearTimeout(fallbackTimer);
    fallback.hidden = true;
    frame.src = 'about:blank';
    document.body.classList.remove('reader-open');
    if (previousFocus && typeof previousFocus.focus === 'function') previousFocus.focus();
  }

  // Delegation also covers syllabus links created dynamically when a semester is selected.
  document.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link) return;
    const href = link.getAttribute('href') || '';
    const isBookLink = link.closest('#book-library .book-card');
    const isPdfLink = /\.pdf(?:$|[?#])/i.test(href) && (link.classList.contains('source-pdf-link') || link.closest('.archive-row') || link.closest('[data-view]'));
    if (!isBookLink && !isPdfLink) return;
    event.preventDefault();
    const card = link.closest('.book-card');
    const heading = card?.querySelector('h3')?.textContent.trim() || link.textContent.trim() || 'Document';
    openReader(link.href, heading);
  });

  closeButton.addEventListener('click', closeReader);
  modal.addEventListener('click', event => { if (event.target === modal) closeReader(); });
  function openOriginalSource() {
    if (sourceUrl) window.open(sourceUrl, '_blank', 'noopener,noreferrer');
  }
  sourceButton.addEventListener('click', openOriginalSource);
  modal.querySelector('#reader-prev').addEventListener('click', () => navigatePage(-1));
  modal.querySelector('#reader-next').addEventListener('click', () => navigatePage(1));
  modal.querySelector('#reader-zoom-out').addEventListener('click', () => { zoom = Math.max(50, zoom - 10); if (isPdf(sourceUrl)) frame.src = sourceUrl.split('#')[0] + '#page=' + pageNumber + '&zoom=' + zoom; updateReaderControls(); });
  modal.querySelector('#reader-zoom-in').addEventListener('click', () => { zoom = Math.min(200, zoom + 10); if (isPdf(sourceUrl)) frame.src = sourceUrl.split('#')[0] + '#page=' + pageNumber + '&zoom=' + zoom; updateReaderControls(); });
  modal.querySelector('#reader-bookmark').addEventListener('click', () => { if (!sourceUrl) return; try { localStorage.setItem(storageKey(sourceUrl), JSON.stringify({page:pageNumber,bookmark:pageNumber,updatedAt:Date.now()})); notice.textContent = `Page ${pageNumber} bookmarked on this device.`; } catch { notice.textContent = 'This browser does not allow local bookmarks.'; } });
  modal.querySelector('#reader-theme').addEventListener('click', () => { themeIndex = (themeIndex + 1) % themes.length; panel.style.background = themes[themeIndex]; panel.style.color = themeIndex === 2 ? '#f3eddf' : '#17201e'; updateReaderControls(); });
  fallbackOpen.addEventListener('click', openOriginalSource);
  modal.querySelector('#reader-fullscreen').addEventListener('click', async () => {
    try {
      if (!document.fullscreenElement) await panel.requestFullscreen();
      else await document.exitFullscreen();
    } catch {
      notice.textContent = 'Fullscreen is not available in this browser. You can still use the reader at its current size.';
    }
  });

  document.addEventListener('keydown', event => {
    if (modal.hidden) return;
    if (event.key === 'Escape') { event.preventDefault(); closeReader(); return; }
    if (event.key !== 'Tab') return;
    const focusable = [...modal.querySelectorAll('button:not([disabled]), a[href], iframe')].filter(el => el.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0], last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });
})();
