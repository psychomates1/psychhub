(() => {
 const intro=document.getElementById('intro');
 const skip=document.getElementById('skip-intro');
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const seen=sessionStorage.getItem('psychhub-intro-seen');
 function closeIntro(){intro.classList.add('done');sessionStorage.setItem('psychhub-intro-seen','1');}
 if(seen||reduce){intro.classList.add('done');} else {setTimeout(closeIntro,2400);}
 skip.addEventListener('click',closeIntro);
 const glow=document.querySelector('.cursor-glow');
 if(!reduce && window.matchMedia('(pointer:fine)').matches){
   window.addEventListener('pointermove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px';},{passive:true});
 }
 const views=[...document.querySelectorAll('[data-view]')], nav=[...document.querySelectorAll('[data-nav]')];
 const mobile=document.getElementById('mobile-menu'), menuBtn=document.getElementById('menu-btn');
 function route(){
  let name=(location.hash.replace(/^#\/?/,'').split('/')[0]||'home');
  if(!['home','library','syllabus','blog','about'].includes(name))name='home';
  views.forEach(v=>v.hidden=v.dataset.view!==name);
  nav.forEach(a=>a.classList.toggle('active',a.dataset.nav===name));
  mobile.hidden=true;menuBtn.setAttribute('aria-expanded','false');
  window.scrollTo({top:0,behavior:reduce?'auto':'smooth'});
  document.body.classList.toggle('inner-page',name!=='home');
 }
 window.addEventListener('hashchange',route);route();
 menuBtn.addEventListener('click',()=>{const open=mobile.hidden;mobile.hidden=!open;menuBtn.setAttribute('aria-expanded',String(open));});
 mobile.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{mobile.hidden=true;menuBtn.setAttribute('aria-expanded','false');}));
 const q=document.getElementById('resource-search'), type=document.getElementById('resource-type'), sem=document.getElementById('resource-sem');
 const rows=[...document.querySelectorAll('.archive-row')], empty=document.getElementById('archive-empty');
 function filter(){let count=0;const term=q.value.trim().toLowerCase();rows.forEach(r=>{const ok=r.dataset.title.toLowerCase().includes(term)&&(type.value==='all'||r.dataset.type===type.value)&&(sem.value==='all'||r.dataset.sem===sem.value);r.hidden=!ok;if(ok)count++;});empty.hidden=count>0;}
 [q,type,sem].forEach(el=>el.addEventListener('input',filter));
 document.getElementById('reset-search').addEventListener('click',()=>{q.value='';type.value='all';sem.value='all';filter();q.focus();});
 const toast=document.getElementById('toast');
 document.querySelectorAll('.sem-select:disabled').forEach(b=>b.addEventListener('click',()=>showToast('This semester has not yet been transcribed and approved.')));
 function showToast(msg){toast.textContent=msg;toast.classList.add('show');clearTimeout(showToast.t);showToast.t=setTimeout(()=>toast.classList.remove('show'),2500);}

 // Complete eight-semester curriculum navigation. Course titles and source pages follow the supplied PDF.
 const curriculum=window.PSYCHHUB_CURRICULUM||{};
 const roman=['I','II','III','IV','V','VI','VII','VIII'];
 const semBtns=[...document.querySelectorAll('.semester-tabs .sem-select')];
 const list=document.getElementById('semester-course-list');
 const detail=document.getElementById('semester-course-detail');
 function selectSemester(n){
  semBtns.forEach(b=>{const on=Number(b.dataset.sem)===n;b.classList.toggle('active',on);b.setAttribute('aria-selected',String(on));});
  document.getElementById('semester-kicker').textContent=`CHAPTER ${String(n).padStart(2,'0')} / ACADEMIC SESSION 2026–27`;
  document.getElementById('semester-heading').innerHTML=`Semester <em>${roman[n-1]}.</em>`;
  document.getElementById('semester-meta').innerHTML='22 CREDITS<br>SOURCE: PROVIDED PDF';
  const courses=curriculum[n]||[];
  list.innerHTML=courses.map((c,i)=>`<button class="all-course-row" data-course-index="${i}"><span class="course-serial">${String(i+1).padStart(2,'0')}</span><span class="course-name">${c[0]}<small>${c[1]}</small></span><span class="course-page">PDF P. ${c[2]}</span><b>↗</b></button>`).join('');
  detail.innerHTML='<span class="micro-label">SEMESTER '+roman[n-1]+' / COURSE FILES</span><h3>Select a subject.</h3><p>Open a course to view the unit-wise content transcribed from its cited syllabus pages. Where the PDF omits a code or course detail, the gap is labelled.</p>';
  list.querySelectorAll('.all-course-row').forEach(btn=>btn.addEventListener('click',()=>{
   const c=courses[Number(btn.dataset.courseIndex)];
   list.querySelectorAll('.all-course-row').forEach(x=>x.classList.toggle('selected',x===btn));
   detail.innerHTML=`<div class="course-unit-top"><div><span class="micro-label">COURSE FILE / ${c[1]}</span><h3>${c[0]}</h3></div><span class="unit-count">PDF PAGE ${c[2]}</span></div><p class="course-source-copy">Open the original syllabus at this course's source page to read the exact unit-wise topics, course outcomes and reference books supplied by the department. This avoids paraphrase errors and preserves the source wording. Where a course code or detail is absent in the PDF, it is marked as unavailable rather than invented.</p><a class="source-page-chip source-pdf-link" href="./assets/bsc-applied-psychology-syllabus-2026-27.pdf#page=${c[2]}" target="_blank" rel="noopener">OPEN ORIGINAL PDF AT PAGE ${c[2]} ↗</a>`;
  }));
 }
 semBtns.forEach(b=>b.addEventListener('click',()=>selectSemester(Number(b.dataset.sem))));
 if(list)selectSemester(1);

 // Blog article preview: clearly labeled editorial examples, not institutional notices.
 const blogPosts={
  overthinking:{tag:'STUDENT LIFE · FIELD NOTE 001',title:'Why does the brain remember every awkward thing you’ve ever said?',body:`<p>It is 2:17 a.m. Your brain has decided that now is the perfect time to replay a sentence you said years ago. No invitation. No unsubscribe button.</p><h3>The negativity bias angle</h3><p>People often give more attention and weight to negative or threatening information than to equally intense positive information. Remembering a social mistake can feel useful because the mind treats it as information about what to avoid next time.</p><h3>Memory is not a security camera</h3><p>Remembering is reconstructive. Each retrieval can be influenced by your current mood, later information and the meaning you give the event. A vivid memory is not automatically an accurate one.</p><h3>Try this</h3><p>Ask: “What would I tell a friend who made this same mistake?” Then separate what actually happened from the story your mind is adding. If the event needs repair, take a proportionate action. If not, let the replay end without turning it into a personality diagnosis.</p>`},
  influence:{tag:'SOCIAL PSYCHOLOGY · FIELD NOTE 002',title:'Are you actually choosing your opinions?',body:`<p>Humans are social learners. We watch other people to understand what is normal, safe, admired or expected. That can be useful; it can also make a popular opinion feel like a personally researched conclusion.</p><h3>Conformity and social influence</h3><p>Normative influence happens when people adjust behaviour to gain acceptance or avoid rejection. Informational influence happens when people use others as a source of information, especially in uncertain situations.</p><h3>A useful pause</h3><p>Before adopting a strong group opinion, ask what evidence would change your mind, whether you would hold the same view in a different group, and whether you can explain the strongest counterargument fairly.</p>`},
  study:{tag:'LEARNING SCIENCE · FIELD NOTE 003',title:'Highlighting an entire page is not a study strategy.',body:`<p>Highlighting can help identify key material, but highlighting alone often creates a comforting feeling of progress without requiring much retrieval.</p><h3>Try active recall</h3><p>Close the book and write what you remember. Then compare your answer with the source and correct the gaps. The effort of retrieving information helps reveal what you know and what still needs work.</p><h3>Space it out</h3><p>Instead of one long rereading session, revisit material across separate study sessions. Mix short review with practice questions and explain concepts in your own words.</p><p>In short: make your brain do a little work before giving it the answer key.</p>`}
 };
 const article=document.getElementById('blog-article'), articleContent=document.getElementById('blog-article-content');
 document.querySelectorAll('[data-blog-open]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const post=blogPosts[a.dataset.blogOpen];articleContent.innerHTML=`<span class="micro-label">${post.tag}</span><h2>${post.title}</h2>${post.body}`;document.querySelector('.blog-grid').hidden=true;document.querySelector('.blog-intro-strip').hidden=true;article.hidden=false;window.scrollTo({top:0,behavior:reduce?'auto':'smooth'});}));
 document.getElementById('blog-back').addEventListener('click',()=>{article.hidden=true;document.querySelector('.blog-grid').hidden=false;document.querySelector('.blog-intro-strip').hidden=false;});

 // Cinematic editorial reveals: progressive enhancement, with reduced-motion respected.
 if(!reduce && 'IntersectionObserver' in window){
  const revealTargets=[...document.querySelectorAll('.manifesto-content,.manifesto-aside,.portal-card,.field-image,.field-text,.blog-card,.archive-row,.source-warning,.curriculum-stats,.principles>div')];
  revealTargets.forEach(el=>el.setAttribute('data-reveal',''));
  document.documentElement.classList.add('reveal-ready');
  const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
   if(entry.isIntersecting){entry.target.classList.add('revealed');revealObserver.unobserve(entry.target);}
  }),{threshold:.12,rootMargin:'0px 0px -35px 0px'});
  revealTargets.forEach(el=>revealObserver.observe(el));
 }
 // Give the opening frame a little more time to breathe, but never trap the visitor.
 // The intro still auto-dismisses and the visible skip control remains available.

 // Progressive enhancement: content remains readable if JS or motion fails.
})();