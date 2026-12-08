/* ---------- unit 11: lesson extras ---------- */
function tCulture(el,cb){
  el.innerHTML=`<div class="capsule">
    <h3>רגע של תרבות · <span lang="es" class="es">De viaje por España</span></h3>
    <p class="muted">כמה דברים שכדאי לדעת לפני נסיעה לספרד:</p>
    <div class="tbl"><table><thead><tr><th>מה</th><th>בספרדית</th><th>מה כדאי לדעת</th></tr></thead><tbody>
      <tr><td>רכבת מהירה</td><td lang="es">el AVE</td><td>מדריד–ברצלונה בשעתיים וחצי. קונים כרטיס מראש באתר של Renfe</td></tr>
      <tr><td>בית מרקחת תורן</td><td lang="es">la farmacia de guardia</td><td>שלט עם צלב ירוק. בלילה תמיד יש אחד פתוח בעיר</td></tr>
      <tr><td>מספר חירום</td><td lang="es">el 112</td><td>משטרה, אמבולנס וכיבוי אש, כמו בכל אירופה</td></tr>
      <tr><td>כרטיס למטרו</td><td lang="es">la tarjeta de transporte</td><td>טוענים עליו נסיעות, כמו רב-קו</td></tr></tbody></table></div>
    <p class="note">בבתי המרקחת בספרד הרוקחים נותנים עצות על תרופות פשוטות, ואפשר לשאול אותם לפני שהולכים לרופא: <span lang="es" class="es">¿Qué me recomienda para el dolor de garganta?</span></p>
  </div><div class="ract"><button class="btn pri wide" type="button" data-n>הבנתי</button></div>`;
  el.querySelector('[data-n]').onclick=()=>cb(true);
}
function exTasks(li){
  const ex=PRACTICE[li].map(itemTask);
  return li===2 ? ex.concat([{stage:'תרבות',run:tCulture}],CQ.map(itemTask)) : ex;
}

/* ---------- unit 11: wrap-up ---------- */
let dlgRun=0;
async function playDialog(box){
  const me=++dlgRun;
  for(let i=0;i<DIALOG.length;i++){
    if(me!==dlgRun) return;
    if(box) box.querySelectorAll('p').forEach((p,k)=>p.classList.toggle('on',k===i));
    await speak(DIALOG[i][1],{rate:.88,queue:true});
  }
  if(box) box.querySelectorAll('p').forEach(p=>p.classList.remove('on'));
}
const stopDialog=()=>{ dlgRun++; try{speechSynthesis.cancel()}catch(e){} if(curAudio) curAudio.pause(); };
function tDialog(el,cb){
  el.innerHTML=`<div class="rq"><div class="big he">חולה בסביליה</div>
    <p class="muted c">נועה בטיול בסביליה, והיא לא מרגישה טוב. האזינו, ואחר כך ענו על כמה שאלות.</p>
    <div class="row c"><button class="btn pri" type="button" data-play>השמעה</button><button class="btn" type="button" data-text>הצג טקסט</button></div>
    <div class="dlg" hidden>${DIALOG.map(([w,t])=>`<p><b>${w==='N'?'Noa':'Carlos'}:</b> <span lang="es">${esWords(t)}</span></p>`).join('')}</div></div>
    <div class="ract"><button class="btn wide" type="button" data-n>לשאלות</button></div>`;
  const box=el.querySelector('.dlg');
  el.querySelector('[data-play]').onclick=()=>playDialog(box);
  el.querySelector('[data-text]').onclick=e=>{ box.hidden=!box.hidden; e.target.textContent=box.hidden?'הצג טקסט':'הסתר טקסט'; };
  el.querySelector('[data-n]').onclick=()=>{ stopDialog(); cb(true); };
}
/* a comprehension question with a "listen again" link under it */
function tListenQ(el,it,cb){
  tItem(el,it,ok=>{ stopDialog(); cb(ok); });
  const rq=el.querySelector('.rq'); const b=document.createElement('button');
  b.className='btn link small'; b.type='button'; b.textContent='האזינו שוב'; b.onclick=()=>playDialog(null); rq.appendChild(b);
}
function tEssay(el,cb){
  el.innerHTML=`<div class="rq" style="justify-items:stretch;text-align:start">
    <div class="big he" style="text-align:center">איך אני מרגיש/ה</div>
    <p class="muted">זה הטקסט של עומר, ויש בו כמה טעויות נפוצות. תקנו אותו, או מחקו וכתבו על עצמכם: איך אתם מרגישים היום ולמה, ואיך אתם נוסעים לעבודה או בטיול.</p>
    <textarea lang="es" spellcheck="false" aria-label="הטקסט שלך"></textarea>${keyBar()}
    <div class="chips"></div>
    <div class="issues"></div></div>
    <div class="ract"><button class="btn pri" type="button" data-check>בדיקה</button><button class="btn" type="button" data-n>המשך</button></div>`;
  const ta=el.querySelector('textarea'); ta.value=store.get('essay',SAMPLE);
  const ADJ='cansad\\p{L}*|enferm\\p{L}*|content\\p{L}*|nervios\\p{L}*|enfadad\\p{L}*|aburrid\\p{L}*|ocupad\\p{L}*|preocupad\\p{L}*|triste';
  const cov=()=>{ const t=ta.value; el.querySelector('.chips').innerHTML=[['הגוף',/cabeza|brazo|mano|pierna|pie|espalda|estómago|garganta|dientes/i],['duele',/duelen?/i],['estar + מצב',new RegExp('(estoy|estás|está|estamos|están) (muy |un poco )?('+ADJ+')','iu')],['tener',/(tengo|tienes|tiene) (mucho |mucha )?(sueño|frío|calor|fiebre|hambre|sed)/i],['תחבורה',/en (avión|tren|autobús|metro|coche|taxi)|a pie/i],['porque / pero',/(?<!\p{L})(porque|pero)(?!\p{L})/iu]].map(([l,r])=>`<span class="chip ${r.test(t)?'on':''}">${l}</span>`).join(''); };
  ta.oninput=()=>{ store.set('essay',ta.value); cov(); }; cov();
  el.querySelector('[data-check]').onclick=()=>{
    const t=ta.value, out=[]; let m; const add=(bad,fix,why)=>out.push({bad,fix,why});
    const W=(s,f)=>new RegExp('(?<!\\p{L})'+s+'(?!\\p{L})',f||'giu');
    let r=W('(me|te|le|nos|les) duelen ((el|la|mi|tu|su) \\p{L}+)'); while((m=r.exec(t))) add(m[0],m[1]+' duele '+m[2],'דבר אחד: duele.');
    r=W('(me|te|le|nos|les) duele ((los|las|mis|tus|sus) \\p{L}+)'); while((m=r.exec(t))) add(m[0],m[1]+' duelen '+m[2],'כמה דברים: duelen.');
    const EST={soy:'estoy',eres:'estás',somos:'estamos'}, TEN={estoy:'tengo',estás:'tienes',estamos:'tenemos'}, EST2={tengo:'estoy',tienes:'estás',tenemos:'estamos'};
    r=W('(soy|eres|somos) (muy |un poco )?('+ADJ+')'); while((m=r.exec(t))) add(m[0],EST[m[1].toLowerCase()]+' '+(m[2]||'')+m[3],'מצב ותחושה עם estar.');
    r=W('(estoy|estás|estamos) (mucho |muy )?(frío|calor|sueño|fiebre|hambre|sed)'); while((m=r.exec(t))) add(m[0],TEN[m[1].toLowerCase()]+' '+(m[2]?'mucho ':'')+m[3],'על אדם: tener '+m[3]+'.');
    r=W('(tengo|tienes|tenemos) (muy )?(enferm\\p{L}*|cansad\\p{L}*)'); while((m=r.exec(t))) add(m[0],EST2[m[1].toLowerCase()]+' '+(m[2]||'')+m[3],'מצב עם estar.');
    r=W('en pie'); while((m=r.exec(t))) add(m[0],'a pie','"ברגל" = a pie.');
    r=W('el mano'); while((m=r.exec(t))) add(m[0],'la mano','la mano היא נקבה.');
    r=W('(voy|vas|va|vamos|van) con (el )?(avión|tren|autobús|metro|coche|taxi)'); while((m=r.exec(t))) add(m[0],m[1]+' en '+m[3],'כלי תחבורה עם en.');
    r=W('por qué (no )?(trabajo|tengo|estoy|llueve|hace|me)'); while((m=r.exec(t))){ const before=t.slice(Math.max(0,m.index-2),m.index); if(!/¿\s*$/.test(before)) add(m[0].split(' ').slice(0,2).join(' '),'porque','בתשובה: porque, במילה אחת.'); }
    const n=t.split(/[.!?]+/).filter(s=>s.trim().length>2).length;
    el.querySelector('.issues').innerHTML=out.length?out.map(o=>`<div class="issue"><span class="fix"><s>${esc(o.bad)}</s>&nbsp;→&nbsp;<ins>${esc(o.fix)}</ins></span><span class="why">${esc(o.why)}</span></div>`).join('')
      :`<div class="issue good">לא נמצאו טעויות מהרשימה הנפוצה. ${n} משפטים.</div>`;
    const b=el.querySelector('[data-n]'); if(!out.length){ b.classList.add('pri'); el.querySelector('[data-check]').classList.remove('pri'); }
  };
  el.querySelector('[data-n]').onclick=()=>cb(true);
}
function tAsk(el,[q,a],cb){
  el.innerHTML=`<div class="rq">${spkBtn(q,'xl')}<div class="big" lang="es" dir="ltr">${esc(q)}</div>
    <p class="muted c">ענו בקול על השאלה, על עצמכם</p><div class="sample" hidden><small>תשובה לדוגמה</small><span lang="es" dir="ltr">${esc(a)}</span></div></div>
    <div class="ract"><button class="btn pri wide" type="button" data-n>עניתי</button></div>`;
  speak(q);
  const b=el.querySelector('[data-n]'), s=el.querySelector('.sample');
  b.onclick=()=>{ if(s.hidden){ s.hidden=false; speak(a); b.textContent='הבא'; } else cb(true); };
}
function startWrap(s){
  openFocus(esc(s.t),{name:'estar · tener',html:INTROS[1]()}); logToday();
  let okN=0,n=0;
  const T=[{stage:'האזנה · חולה בסביליה',run:tDialog}].concat(
    LQ.map(it=>({stage:'האזנה · שאלות',item:true,grp:'L',run:(el,cb)=>tListenQ(el,it,cb)})),
    [silent(()=>{},{cp:true,grp:'L'})],
    [{stage:'כתיבה · איך אני מרגיש/ה',run:tEssay}],
    PROMPTS.map(p=>({stage:'דיבור · ענו בקול',run:(el,cb)=>tAsk(el,p,cb)})),
    [{stage:'משחק תפקידים · בקבלה של המלון',run:(el,cb)=>{ el.innerHTML=`<p class="muted c" style="margin-bottom:14px">כך ייראה התרגול עם שותף השיחה: הוא פקיד הקבלה, ואתם נרשמים למלון.</p><div class="chat">${CHAT.map(([w,t,h])=>`<div class="bub ${w}"><span lang="es">${esWords(t)}</span>${h?`<small>${esc(h)}</small>`:''}</div>`).join('')}</div><div class="ract"><button class="btn pri wide" type="button" data-n>סיום</button></div>`; el.querySelector('[data-n]').onclick=()=>cb(true); }}]);
  run(T,{onAnswer:(t,ok)=>{ if(t.item&&!t.retry){ n++; if(ok) okN++; } },done:()=>{ stopDialog(); markDone('wrap'); endScreen({title:'משימות הסיכום הושלמו',stats:[[`${okN}/${n}`,'תשובות נכונות בהאזנה'],[PROMPTS.length,'שאלות שעניתם']],next:SESSIONS.find(x=>!done.has(x.id))}); }});
}
