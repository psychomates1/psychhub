// PSYCHHUB report moderation extension. Load this after the existing admin.html scripts.
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';
const cfg=window.PSYCHHUB_SUPABASE;
if(!cfg?.url||!cfg?.publishableKey) throw new Error('Supabase configuration is missing.');
const sb=createClient(cfg.url,cfg.publishableKey);
const anchor=document.getElementById('community-event-form')?.closest('.panel');
if(anchor&&!document.getElementById('report-moderation-panel')){
 const panel=document.createElement('section');panel.className='panel';panel.id='report-moderation-panel';
 panel.innerHTML='<div class="eyebrow">SAFETY / REPORT QUEUE</div><h2>Reported content</h2><p class="muted">Reports are private. Review context before taking action.</p><div id="report-queue" class="muted">Checking moderator access…</div>';
 anchor.parentNode.insertBefore(panel,anchor);
}
const box=document.getElementById('report-queue');
if(!box)return;
let session=null;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function load(){
 const {data,error}=await sb.from('content_reports').select('id,target_type,target_id,reason,details,created_at').eq('status','pending').order('created_at',{ascending:true}).limit(100);
 if(error){box.textContent='Could not load reports: '+error.message;return;}
 if(!data?.length){box.textContent='No pending reports.';return;}
 box.innerHTML=data.map(r=>`<article class="item"><div><strong>${esc(r.target_type)} · ${esc(r.reason)}</strong><small>${new Date(r.created_at).toLocaleString()} · ${esc(r.target_id)}</small>${r.details?`<p class="muted">${esc(r.details)}</p>`:''}</div><div class="row"><button type="button" data-dismiss="${esc(r.id)}">DISMISS</button><button type="button" data-remove="${esc(r.id)}">HIDE CONTENT</button></div></article>`).join('');
 box.querySelectorAll('[data-dismiss]').forEach(b=>b.addEventListener('click',()=>resolve(b.dataset.dismiss,false)));
 box.querySelectorAll('[data-remove]').forEach(b=>b.addEventListener('click',()=>resolve(b.dataset.remove,true)));
}
async function resolve(id,hide){
 const report=(await sb.from('content_reports').select('id,target_type,target_id').eq('id',id).single());
 if(report.error){box.textContent=report.error.message;return;}
 const r=report.data;
 if(hide){
  let result;
  if(r.target_type==='community_post')result=await sb.from('community_posts').update({status:'hidden',updated_at:new Date().toISOString()}).eq('id',r.target_id);
  else if(r.target_type==='resource')result=await sb.from('resources').update({status:'archived',updated_at:new Date().toISOString()}).eq('id',r.target_id);
  else if(r.target_type==='event')result=await sb.from('events').update({status:'cancelled'}).eq('id',r.target_id);
  if(result?.error){box.textContent='Could not hide content: '+result.error.message;return;}
 }
 const {error}=await sb.from('content_reports').update({status:hide?'resolved':'dismissed',reviewed_by:session.user.id,reviewed_at:new Date().toISOString()}).eq('id',id);
 if(error){box.textContent='Content action completed, but report status update failed: '+error.message;return;}
 await load();
}
async function check(){
 const {data}=await sb.auth.getSession();session=data.session;
 if(!session){box.textContent='Sign in to the Admin Desk.';return;}
 const {data:role,error}=await sb.from('user_roles').select('role').eq('user_id',session.user.id).maybeSingle();
 if(error||role?.role!=='admin'){box.textContent='Admin role required.';return;}
 await load();
}
await check();
sb.auth.onAuthStateChange(()=>check());
