import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';
const cfg=window.PSYCHHUB_SUPABASE;
const list=document.getElementById('live-resource-list');
const authMessage=document.getElementById('student-auth-message');
const authArea=document.getElementById('student-auth-area');
const submissionForm=document.getElementById('student-submission-form');
const dashboard=document.getElementById('student-dashboard');
const profileForm=document.getElementById('student-profile-form');
const historyBox=document.getElementById('student-submission-history');
let client=null, session=null, allResources=[], recoveryMode=false;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const categoryName={notes:'Unit-wise notes',previous_paper:'Previous-year paper',prediction_paper:'Sample / prediction paper',research:'Research paper',other:'Other'};
function say(el,msg,error=false){if(el){el.textContent=msg;el.style.color=error?'#ffb6a9':'#9bd7bb';}}
function buildRecoveryUI(){
  if(!authArea || document.getElementById('student-forgot-password')) return;
  const forgot=document.createElement('button');
  forgot.type='button';forgot.id='student-forgot-password';forgot.textContent='FORGOT PASSWORD?';
  forgot.className='student-auth-secondary';
  const reset=document.createElement('form');
  reset.id='student-password-reset-form';reset.className='student-form';reset.hidden=true;
  reset.innerHTML='<label>New password<input id="student-new-password" type="password" minlength="8" autocomplete="new-password" required></label><button type="submit">UPDATE PASSWORD</button>';
  authArea.append(forgot,reset);
  forgot.addEventListener('click',async()=>{
    const email=document.getElementById('student-email').value.trim();
    if(!email){say(authMessage,'Enter your account email first.',true);return;}
    forgot.disabled=true;
    const {error}=await client.auth.resetPasswordForEmail(email,{redirectTo:location.origin+location.pathname});
    forgot.disabled=false;
    say(authMessage,error?'Could not send reset email: '+error.message:'If an account exists for that email, a password-reset link has been sent. Check your inbox and spam folder.',!!error);
  });
  reset.addEventListener('submit',async e=>{
    e.preventDefault();
    const password=document.getElementById('student-new-password').value;
    if(password.length<8){say(authMessage,'Use at least 8 characters for the new password.',true);return;}
    const {error}=await client.auth.updateUser({password});
    if(error){say(authMessage,'Could not update password: '+error.message,true);return;}
    recoveryMode=false;reset.hidden=true;reset.reset();say(authMessage,'Password updated. You are signed in.');
    syncAuth();
  });
}
if(!cfg?.url||!cfg?.publishableKey||cfg.publishableKey.includes('PASTE_')){
  list.innerHTML='<p class="live-empty">The catalogue is not configured yet. The site owner must add the Supabase publishable key in supabase-config.js.</p>';
  authArea.hidden=true;
}else{
  client=createClient(cfg.url,cfg.publishableKey);
  buildRecoveryUI();
  await loadResources();
  const {data}=await client.auth.getSession();session=data.session;syncAuth();
  client.auth.onAuthStateChange((event,next)=>{
    session=next;
    if(event==='PASSWORD_RECOVERY'){
      recoveryMode=true;
      const reset=document.getElementById('student-password-reset-form');
      if(reset){reset.hidden=false;authArea.hidden=false;submissionForm.hidden=true;dashboard.hidden=true;}
      say(authMessage,'Choose a new password to finish resetting your account.');
      return;
    }
    syncAuth();
  });
}
async function loadResources(){
  list.innerHTML='<p>Loading published resources…</p>';
  const {data,error}=await client.from('resources').select('id,title,description,category,semester,subject,author,file_path,external_url,created_at').eq('status','published').order('created_at',{ascending:false}).limit(250);
  if(error){list.innerHTML='<p class="live-empty">Could not load resources. Check the public SELECT policy for published rows. Details: '+esc(error.message)+'</p>';return;}
  allResources=data||[];renderResources();
}
function renderResources(){
  const cat=document.getElementById('live-category').value,sem=document.getElementById('live-semester').value,q=document.getElementById('live-search').value.trim().toLowerCase();
  const rows=allResources.filter(r=>(cat==='all'||r.category===cat)&&(sem==='all'||String(r.semester||'')===sem)&&(!q||[r.title,r.subject,r.description,r.author].join(' ').toLowerCase().includes(q)));
  if(!rows.length){list.innerHTML='<p class="live-empty">No published resources match these filters yet.</p>';return;}
  list.innerHTML=rows.map(r=>`<article class="live-resource-card"><div><h4>${esc(r.title)}</h4><small>${esc(categoryName[r.category]||r.category)}${r.semester?' · Semester '+esc(r.semester):''}${r.subject?' · '+esc(r.subject):''}${r.author?' · '+esc(r.author):''}</small>${r.description?`<p>${esc(r.description)}</p>`:''}</div><a href="#" data-resource-open="${esc(r.id)}">OPEN RESOURCE ↗</a></article>`).join('');
  list.querySelectorAll('[data-resource-open]').forEach(a=>a.addEventListener('click',async e=>{
    e.preventDefault();const r=rows.find(x=>x.id===a.dataset.resourceOpen);
    if(r.external_url){window.open(r.external_url,'_blank','noopener,noreferrer');return;}
    if(!r.file_path){say(authMessage,'This resource has no file attached.',true);return;}
    const {data,error}=await client.storage.from('study-resources').createSignedUrl(r.file_path,300);
    if(error){say(authMessage,'Could not create a file link: '+error.message,true);return;}
    window.open(data.signedUrl,'_blank','noopener,noreferrer');
  }));
}
['live-category','live-semester','live-search'].forEach(id=>document.getElementById(id).addEventListener('input',renderResources));
document.getElementById('resource-refresh').addEventListener('click',loadResources);
function syncAuth(){
  const signed=!!session&&!recoveryMode;
  authArea.hidden=signed;submissionForm.hidden=!signed;dashboard.hidden=!signed;
  if(signed){
    document.getElementById('student-session-label').textContent='Signed in as '+(session.user.email||'student account')+'. Your upload will remain private until approved.';
    document.getElementById('student-account-email').textContent=session.user.email||'Student account';
    loadStudentDashboard();
  }else if(!recoveryMode){
    historyBox.innerHTML='<p class="live-empty">Sign in to view your submissions.</p>';
  }
}
async function loadStudentDashboard(){
  if(!session)return;const uid=session.user.id;
  const {data:profile,error:profileError}=await client.from('profiles').select('display_name').eq('id',uid).maybeSingle();
  if(profileError)say(document.getElementById('profile-message'),'Profile could not be loaded: '+profileError.message,true);
  else document.getElementById('student-display-name').value=profile?.display_name||session.user.user_metadata?.display_name||'';
  const {data:items,error}=await client.from('resource_submissions').select('id,title,category,semester,status,reviewer_note,created_at,reviewed_at').eq('submitted_by',uid).order('created_at',{ascending:false}).limit(50);
  if(error){historyBox.innerHTML='<p class="live-empty">Could not load your submissions. Check the own-submission SELECT policy. '+esc(error.message)+'</p>';return;}
  if(!items?.length){historyBox.innerHTML='<p class="live-empty">You have not submitted any resources yet.</p>';return;}
  historyBox.innerHTML=items.map(item=>`<article class="submission-history-item"><strong>${esc(item.title)}</strong><small>${esc(categoryName[item.category]||item.category)}${item.semester?' · Semester '+esc(item.semester):''} · ${new Date(item.created_at).toLocaleDateString()}</small><span class="submission-status">${esc(String(item.status||'pending').toUpperCase())}</span>${item.reviewer_note?`<p>${esc(item.reviewer_note)}</p>`:''}</article>`).join('');
}
profileForm.addEventListener('submit',async e=>{
  e.preventDefault();if(!session)return;const btn=document.getElementById('profile-save');btn.disabled=true;
  const display_name=document.getElementById('student-display-name').value.trim()||null;
  const {error}=await client.from('profiles').upsert({id:session.user.id,display_name,updated_at:new Date().toISOString()},{onConflict:'id'});
  say(document.getElementById('profile-message'),error?'Could not save profile: '+error.message:'Profile saved.',!!error);btn.disabled=false;
});
document.getElementById('submission-history-refresh').addEventListener('click',loadStudentDashboard);
document.getElementById('student-login-form').addEventListener('submit',async e=>{
  e.preventDefault();const {data,error}=await client.auth.signInWithPassword({email:document.getElementById('student-email').value.trim(),password:document.getElementById('student-password').value});
  if(error){say(authMessage,error.message,true);return;}session=data.session;syncAuth();say(authMessage,'Signed in.');
});
document.getElementById('student-signup').addEventListener('click',async()=>{
  const email=document.getElementById('student-email').value.trim(),password=document.getElementById('student-password').value;
  if(!email||password.length<8){say(authMessage,'Enter an email and a password of at least 8 characters.',true);return;}
  const {data,error}=await client.auth.signUp({email,password});
  if(error){say(authMessage,error.message,true);return;}
  if(data.session){session=data.session;syncAuth();say(authMessage,'Account created and signed in.');}
  else say(authMessage,'Account created. Check your email to confirm, then sign in.');
});
document.getElementById('student-logout').addEventListener('click',async()=>{await client.auth.signOut();session=null;syncAuth();say(authMessage,'Signed out.');});
submissionForm.addEventListener('submit',async e=>{
  e.preventDefault();if(!session){say(authMessage,'Sign in before submitting.',true);return;}
  const btn=document.getElementById('submission-send'),file=document.getElementById('submission-file').files[0];btn.disabled=true;let path=null;
  try{
    if(!file)throw new Error('Choose a file.');if(file.size>20*1024*1024)throw new Error('Maximum file size is 20 MB.');
    const ext=(file.name.split('.').pop()||'file').toLowerCase();if(!['pdf','doc','docx','ppt','pptx'].includes(ext))throw new Error('Only PDF, DOC, DOCX, PPT and PPTX files are accepted.');
    const safe=file.name.normalize('NFKD').replace(/[^a-zA-Z0-9._-]/g,'_');path=`${session.user.id}/${crypto.randomUUID()}-${safe}`;
    const {error:up}=await client.storage.from('student-uploads').upload(path,file,{upsert:false,contentType:file.type||'application/octet-stream'});if(up)throw up;
    const sem=document.getElementById('submission-semester').value;
    const record={title:document.getElementById('submission-title').value.trim(),description:document.getElementById('submission-description').value.trim()||null,category:document.getElementById('submission-category').value,semester:sem?Number(sem):null,subject:document.getElementById('submission-subject').value.trim()||null,file_path:path,submitted_by:session.user.id,status:'pending'};
    const {error:ins}=await client.from('resource_submissions').insert(record);if(ins){await client.storage.from('student-uploads').remove([path]);throw ins;}
    submissionForm.reset();say(authMessage,'Submitted. Your file is private and will appear in the public catalogue only after approval.');await loadStudentDashboard();
  }catch(err){say(authMessage,err.message||String(err),true);}finally{btn.disabled=false;}
});
