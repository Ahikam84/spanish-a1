window.A1_SUPABASE={"url": "https://tpxxxfohkyrcdjyffldd.supabase.co", "anonKey": "sb_publishable_3_2Zj7-RjkWMaS9XzpXNKw_ECRGAmgm"};
/* Sign in with Google and keep the course progress in the cloud (Supabase, its own project, separate from VocApp).
   The pages keep working from localStorage; this file copies that progress to the account and back.
   Merging never loses work: finished steps, study days and learned words are combined from both sides.
   build-course.py puts the project's public URL and anon key in front of this file as A1_SUPABASE. */
(function(){
  const COURSE='spanish-a1', TABLE='course_progress';
  const SYNCED=/^u\d\d:(done2|srs|days|cando|personal|pos|essay|form)$|^a1:name$/;
  const cfg=window.A1_SUPABASE||{};
  const sb=window.supabase&&cfg.url?window.supabase.createClient(cfg.url,cfg.anonKey,{auth:{flowType:'implicit',detectSessionInUrl:true,persistSession:true}}):null;
  const listeners=new Set();
  let state={ready:false,user:null,syncing:false,lastSync:0,error:''};
  const set=p=>{ state=Object.assign({},state,p); listeners.forEach(f=>{ try{ f(state); }catch(e){} }); };

  /* ---- reading and merging progress ---- */
  function readLocal(){ const o={}; try{ for(let i=0;i<localStorage.length;i++){ const k=localStorage.key(i); if(SYNCED.test(k)){ try{ o[k]=JSON.parse(localStorage.getItem(k)); }catch(e){ o[k]=localStorage.getItem(k); } } } }catch(e){} return o; }
  const uniq=(a,b)=>{ const seen=new Set(), out=[]; [].concat(a||[],b||[]).forEach(x=>{ const k=typeof x==='object'?JSON.stringify(x):String(x); if(!seen.has(k)){ seen.add(k); out.push(x); } }); return out; };
  function mergeSrs(a,b){ const o=Object.assign({},b||{}); Object.entries(a||{}).forEach(([id,x])=>{ const y=o[id];
      o[id]=!y?x:((x.box||0)>(y.box||0)||((x.box||0)===(y.box||0)&&(x.due||0)>=(y.due||0)))?x:y; }); return o; }
  function merge(local,remote){
    const out={}, keys=new Set([...Object.keys(local),...Object.keys(remote||{})]);
    keys.forEach(k=>{ const a=local[k], b=(remote||{})[k], kind=k.split(':')[1];
      if(a===undefined){ out[k]=b; return; } if(b===undefined){ out[k]=a; return; }
      if(['done2','days','cando','personal'].includes(kind)) out[k]=uniq(a,b);
      else if(kind==='srs') out[k]=mergeSrs(a,b);
      else out[k]=(a===''||a==null||(typeof a==='object'&&!Object.keys(a).length))?b:a;   // pos, essay, form, name: this device first
    });
    // a step that is finished on either side needs no "continue from here"
    Object.keys(out).filter(k=>/:pos$/.test(k)&&out[k]).forEach(k=>{ const done=out[k.replace(/pos$/,'done2')]||[]; const p=Object.assign({},out[k]); done.forEach(id=>delete p[id]); out[k]=p; });
    return out;
  }
  function writeLocal(data){ let changed=false; Object.entries(data).forEach(([k,v])=>{ const s=typeof v==='string'&&k==='a1:name'?v:JSON.stringify(v);
      try{ if(localStorage.getItem(k)!==s){ localStorage.setItem(k,s); changed=true; } }catch(e){} }); return changed; }

  /* ---- talking to the account ---- */
  async function syncNow(){
    if(!sb||!state.user||state.syncing) return false;
    set({syncing:true,error:''});
    try{
      const {data:row,error}=await sb.from(TABLE).select('data').eq('course',COURSE).maybeSingle();
      if(error) throw error;
      const local=readLocal(), merged=merge(local,row&&row.data);
      const changed=writeLocal(merged);
      const {error:e2}=await sb.from(TABLE).upsert({user_id:state.user.id,course:COURSE,data:merged,updated_at:new Date().toISOString()},{onConflict:'user_id,course'});
      if(e2) throw e2;
      set({syncing:false,lastSync:Date.now()});
      return changed;
    }catch(e){
      const missing=/course_progress|PGRST205|schema cache/.test(String(e&&(e.message||e.code)));
      set({syncing:false,error:missing?'not-ready':String(e&&e.message||e)});
      return false;
    }
  }
  async function signIn(){
    if(!sb) return;
    const {error}=await sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname}});
    if(error) set({error:error.message});
  }
  async function signOut(){ if(!sb) return; await syncNow(); await sb.auth.signOut(); set({user:null,lastSync:0}); }

  /* Start the course again: the account's copy is emptied first (merging would otherwise bring the progress back),
     then this browser's. The name and each unit's voice and subtitle settings stay. */
  async function resetProgress(){
    let name=''; try{ name=localStorage.getItem('a1:name')||''; }catch(e){}
    if(sb&&state.user){
      set({syncing:true,error:''});
      const {error}=await sb.from(TABLE).upsert({user_id:state.user.id,course:COURSE,data:name?{'a1:name':name}:{},updated_at:new Date().toISOString()},{onConflict:'user_id,course'});
      if(error){ set({syncing:false,error:String(error.message||error)}); throw error; }
      set({syncing:false,lastSync:Date.now()});
    }
    try{ Object.keys(localStorage).filter(k=>/^u\d\d:/.test(k)&&!/:(voice|subs)$/.test(k)).forEach(k=>localStorage.removeItem(k)); }catch(e){}
  }

  async function init(){
    if(!sb){ set({ready:true,error:'disabled'}); return; }
    // coming back from Google: Supabase reads the token from the address, then we tidy the address
    const fromRedirect=/access_token=|error_description=/.test(location.hash);
    const failure=fromRedirect&&new URLSearchParams(location.hash.slice(1)).get('error_description');
    const {data}=await sb.auth.getSession();
    if(fromRedirect) history.replaceState(null,'',location.pathname+location.search);
    set({ready:true,user:data&&data.session?data.session.user:null,error:failure?failure.replace(/\+/g,' '):''});
    sb.auth.onAuthStateChange((ev,session)=>{ set({user:session?session.user:null}); });
  }

  const ready=init();
  window.A1Sync={
    ready, syncNow, signIn, signOut, resetProgress,
    get state(){ return state; },
    on(f){ listeners.add(f); return ()=>listeners.delete(f); },
    enabled:!!sb
  };
  // leaving a page (or switching away) saves to the account
  document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='hidden') syncNow(); });
})();
