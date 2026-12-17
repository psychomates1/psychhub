/* PSYCHHUB Reading Room — responsive in-site reader with PDF controls, bookmarks and local progress. */
(() => {
  'use strict';
  const shelf = document.getElementById('book-library');
  if (!shelf) return;
  const modal = document.createElement('section');
  modal.className = 'reader-modal'; modal.id = 'psychhub-reader'; modal.hidden = true;
  modal.setAttribute('role','dialog'); modal.setAttribute('aria-modal','true'); modal.setAttribute('aria-labelledby','reader-title');
  modal.innerHTML = `
    <div class="reader-panel" role="document">
      <header class="reader-header"><div class="reader-heading"><span class="micro-label">PSYCHHUB / READING ROOM</span><h2 id="reader-title">Reader</h2><p id="reader-source-note" aria-live="polite">Preparing reading view…</p></div>
      <div class="reader-actions"><button type="button" class="reader-action" id="reader-open-source">OPEN SOURCE ↗</button><button type="button" class="reader-action" id="reader-fullscreen">FULL SCREEN</button><button type="button" class="reader-close" id="reader-close" aria-label="Close reader">×</button></div></header>
      <nav class="reader-toolbar" id="reader-pdf-tools" aria-label="PDF reading controls" hidden>
        <button type="button" class="reader-action" id="reader-prev">← PREVIOUS</button><label>PAGE <input id="reader-page" type="number" min="1" value="1" inputmode="numeric" aria-label="PDF page number"></label><button type="button" class="reader-action" id="reader-next">NEXT →</button>
        <span class="reader-toolbar-spacer"></span><button type="button" class="reader-action" id="reader-zoom-out" aria-label="Zoom out">−</button><span id="reader-zoom-label">100%</span><button type="button" class="reader-action" id="reader-zoom-in" aria-label="Zoom in">+</button><button type="button" class="reader-action" id="reader-bookmark">☆ SAVE PAGE</button><button type="button" class="reader-action" id="reader-resume">RESUME</button>
      </nav>
      <div class="reader-notice" id="reader-notice" role="status">Some publishers block embedded viewing. Use Open Source if the page cannot load.</div>
      <div class="reader-frame-wrap"><iframe id="reader-frame" title="Book or document reading view" loading="eager" referrerpolicy="strict-origin-when-cross-origin" allow="fullscreen"></iframe></div>
    </div>`;
  document.body.append(modal);
  const panel=modal.querySelector('.reader-panel'), frame=modal.querySelector('#reader-frame'), title=modal.querySelector('#reader-title'), note=modal.querySelector('#reader-source-note'), notice=modal.querySelector('#reader-notice'), sourceButton=modal.querySelector('#reader-open-source'), closeButton=modal.querySelector('#reader-close'), tools=modal.querySelector('#reader-pdf-tools'), pageInput=modal.querySelector('#reader-page'), zoomLabel=modal.querySelector('#reader-zoom-label');
  let previousFocus=null, sourceUrl='', pdf=false, page=1, zoom=100;
  const keyFor=url=>'psychhub-reading:'+url;
  function isPdf(url){return /\.pdf(?:$|[?#])/i.test(url);}
  function stored(){try{return JSON.parse(localStorage.getItem(keyFor(sourceUrl))||'{}')}catch{return {};}}
  function save(data){try{localStorage.setItem(keyFor(sourceUrl),JSON.stringify({...stored(),...data,updatedAt:Date.now()}));}catch{notice.textContent='Reading progress could not be saved in this browser.';}}
  function renderPdf(){const u=new URL(sourceUrl);u.hash=`page=${page}&zoom=${zoom}`;frame.src=u.href;pageInput.value=String(page);zoomLabel.textContent=zoom+'%';save({page,zoom});}
  function openReader(url,heading){let parsed;try{parsed=new URL(url,location.href)}catch{return;}if(!['http:','https:'].includes(parsed.protocol))return;
    sourceUrl=parsed.href;pdf=isPdf(sourceUrl);previousFocus=document.activeElement;title.textContent=heading||'Reading room';const progress=stored();page=pdf?Math.max(1,Number(progress.page)||1):1;zoom=pdf?Math.min(200,Math.max(50,Number(progress.zoom)||100)):100;
    note.textContent=pdf?'PDF document · reading progress saved on this device':'Publisher or library page · embedded view';tools.hidden=!pdf;
    notice.textContent=pdf?'Use page and zoom controls here. Use Ctrl+F (or browser Find) to search text when supported by your PDF viewer. Progress and saved page are stored only in this browser.':'This title is provided by its publisher or library. Some websites block embedded viewing; if the pane is blank, use Open Source.';
    frame.title=`${heading||'Document'} reading view`;modal.hidden=false;document.body.classList.add('reader-open');closeButton.focus();if(pdf)renderPdf();else frame.src=sourceUrl;
  }
  function closeReader(){if(modal.hidden)return;modal.hidden=true;frame.src='about:blank';document.body.classList.remove('reader-open');if(previousFocus?.focus)previousFocus.focus();}
  document.addEventListener('click',event=>{const link=event.target.closest('a');if(!link)return;const href=link.getAttribute('href')||'';const card=link.closest('#book-library .book-card');const isPdfLink=/\.pdf(?:$|[?#])/i.test(href)&&(link.classList.contains('source-pdf-link')||link.closest('.archive-row')||link.closest('[data-view]')||link.closest('#book-library'));if(!card&&!isPdfLink)return;event.preventDefault();openReader(link.href,card?.querySelector('h3')?.textContent.trim()||link.textContent.trim()||'Document');});
  closeButton.addEventListener('click',closeReader);modal.addEventListener('click',e=>{if(e.target===modal)closeReader()});sourceButton.addEventListener('click',()=>{if(sourceUrl)window.open(sourceUrl,'_blank','noopener,noreferrer')});
  modal.querySelector('#reader-fullscreen').addEventListener('click',async()=>{try{if(!document.fullscreenElement)await panel.requestFullscreen();else await document.exitFullscreen()}catch{notice.textContent='Fullscreen is unavailable in this browser.'}});
  modal.querySelector('#reader-prev').addEventListener('click',()=>{page=Math.max(1,page-1);renderPdf()});modal.querySelector('#reader-next').addEventListener('click',()=>{page=Math.max(1,page+1);renderPdf()});pageInput.addEventListener('change',()=>{page=Math.max(1,Math.floor(Number(pageInput.value)||1));renderPdf()});
  modal.querySelector('#reader-zoom-out').addEventListener('click',()=>{zoom=Math.max(50,zoom-10);renderPdf()});modal.querySelector('#reader-zoom-in').addEventListener('click',()=>{zoom=Math.min(200,zoom+10);renderPdf()});
  modal.querySelector('#reader-bookmark').addEventListener('click',()=>{save({bookmark:page});notice.textContent=`Page ${page} saved as your bookmark on this device.`});modal.querySelector('#reader-resume').addEventListener('click',()=>{const p=stored();if(p.bookmark){page=Math.max(1,Number(p.bookmark));renderPdf();notice.textContent=`Resumed from saved page ${page}.`}else notice.textContent='No saved bookmark for this document yet.'});
  document.addEventListener('keydown',e=>{if(modal.hidden)return;if(e.key==='Escape'){e.preventDefault();closeReader();return;}if(e.key==='Tab'){const els=[...modal.querySelectorAll('button:not([disabled]),input:not([disabled]),a[href],iframe')].filter(x=>x.offsetParent!==null);if(!els.length)return;const first=els[0],last=els[els.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}});
})();
