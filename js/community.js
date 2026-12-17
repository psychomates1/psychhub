import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';
const cfg=window.PSYCHHUB_SUPABASE, $=id=>document.getElementById(id);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const postList=$('community-post-list'),eventList=$('community-event-list'),status=$('community-status'),form=$('community-post-form'),auth=$('community-auth-note');
if(!cfg?.url||!cfg?.publishableKey){postList.textContent='Community is not configured yet.';}
else{
 const sb=createClient(cfg.url,cfg.publishableKey);let session=null;
 const say=(m,bad=false)=>{status.textContent=m;status.classList.toggle('error',bad);};
 async function loadPosts(){
  postList.innerHTML='<p>Loading discussions…</p>';
  const {data,error}=await sb.from('community_posts').select('id,title,body,post_type,created_at').eq('status','published').order('created_at',{ascending:false}).limit(60);
  if(error){postList.textContent='Could not load discussions. Check the community_posts SELECT policy. '+error.message;return;}
  if(!data?.length){postList.innerHTML='<p class="community-empty">No approved discussions yet. Start a useful conversation.</p>';return;}
  postList.innerHTML=data.map(p=>`<article class="community-post"><div class="community-post-meta">${esc((p.post_type||'discussion').toUpperCase())} · ${new Date(p.created_at).toLocaleString()}</div><h3>${esc(p.title)}</h3><p>${esc(p.body)}</p><small>Student contributor · identity is not publicly displayed</small><div class="community-post-actions">${session?`<button type="button" class="community-report-btn" data-report-id="${esc(p.id)}">REPORT</button>`:''}</div></article>`).join('');
  postList.querySelectorAll('[data-report-id]').forEach(btn=>btn.addEventListener('click',async()=>{
    if(!session){say('Sign in before reporting content.',true);return;}
    const reason=prompt('Why are you reporting this post? (e.g. harassment, personal information, spam, unsafe content)');
    if(!reason||!reason.trim())return;
    btn.disabled=true;
    const {error}=await sb.from('content_reports').insert({target_type:'community_post',target_id:btn.dataset.reportId,reporter_id:session.user.id,reason:reason.trim().slice(0,300),status:'pending'});
    btn.disabled=false;
    say(error?'Report could not be submitted: '+error.message:'Report submitted privately to the moderation team.',!!error);
  }));
 }
 async function loadEvents(){
  eventList.innerHTML='<p>Loading events…</p>';
  const {data,error}=await sb.from('events').select('id,title,description,location,starts_at,ends_at,status').eq('status','published').order('starts_at',{ascending:true}).limit(40);
  if(error){eventList.textContent='Could not load events. Check the events SELECT policy. '+error.message;return;}
  if(!data?.length){eventList.innerHTML='<p class="community-empty">No upcoming events have been published.</p>';return;}
  eventList.innerHTML=data.map(e=>`<article class="community-event"><div class="community-post-meta">${e.starts_at?new Date(e.starts_at).toLocaleString():'DATE TO BE ANNOUNCED'}</div><h3>${esc(e.title)}</h3><p>${esc(e.description||'')}</p><small>${esc(e.location||'Location to be announced')}</small></article>`).join('');
 }
 async function sync(){const {data}=await sb.auth.getSession();session=data.session;form.hidden=!session;auth.textContent=session?'Signed in. Posts are sent to moderation before publication.':'Sign in with your student account to submit a post. Your identity is not displayed publicly.';}
 await sync();
 sb.auth.onAuthStateChange(async()=>{await sync();await loadPosts();});
 form.addEventListener('submit',async e=>{
  e.preventDefault();if(!session){say('Please sign in first.',true);return;}
  const btn=$('community-post-submit');btn.disabled=true;
  try{
   const title=$('community-post-title').value.trim(),body=$('community-post-body').value.trim(),post_type=$('community-post-type').value;
   if(title.length<5||body.length<15)throw new Error('Title must be at least 5 characters and message at least 15.');
   const {error}=await sb.from('community_posts').insert({title,body,post_type,author_id:session.user.id,status:'pending'});
   if(error)throw error;form.reset();say('Submitted for moderation. It will appear after approval.');
  }catch(err){say(err.message||String(err),true);}finally{btn.disabled=false;}
 });
 $('community-refresh').addEventListener('click',()=>{loadPosts();loadEvents();});
 await Promise.all([loadPosts(),loadEvents()]);
}
