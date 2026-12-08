/* ---------- unit 9: lesson extras ---------- */
function tCulture(el,cb){
  el.innerHTML=`<div class="capsule">
    <h3>רגע של תרבות · <span lang="es" class="es">Las fiestas del año</span></h3>
    <p class="muted">כמה תאריכים שכל ספרדי מכיר:</p>
    <div class="tbl"><table><thead><tr><th>תאריך</th><th>בספרדית</th><th>מה עושים</th></tr></thead><tbody>
      <tr><td>31.12</td><td lang="es">Nochevieja</td><td>בחצות אוכלים 12 ענבים, אחד בכל צלצול</td></tr>
      <tr><td>6.1</td><td lang="es">Día de Reyes</td><td>שלושת המלכים מביאים מתנות לילדים</td></tr>
      <tr><td>מרץ–אפריל</td><td lang="es">Semana Santa</td><td>תהלוכות ברחובות, וחופשה לכולם</td></tr>
      <tr><td>7.7</td><td lang="es">San Fermín</td><td>פמפלונה: ריצה עם השוורים ומסיבה של שבוע</td></tr>
      <tr><td>אוגוסט</td><td lang="es">las vacaciones</td><td>חצי מדינה בחופשה, הרבה חנויות סגורות</td></tr></tbody></table></div>
    <p class="note">ובחצי הדרומי של העולם הכול הפוך: בארגנטינה ובצ'ילה חג המולד בקיץ, וחופשת הקיץ בינואר.</p>
  </div><div class="ract"><button class="btn pri wide" type="button" data-n>הבנתי</button></div>`;
  el.querySelector('[data-n]').onclick=()=>cb(true);
}
function exTasks(li){
  const ex=PRACTICE[li].map(itemTask);
  return li===2 ? ex.concat([{stage:'תרבות',run:tCulture}],CQ.map(itemTask)) : ex;
}

/* ---------- unit 9: wrap-up ---------- */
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
  el.innerHTML=`<div class="rq"><div class="big he">טיסה לבואנוס איירס</div>
    <p class="muted c">קרלוס מספר לנועה על הנסיעה שלו לארגנטינה. האזינו, ואחר כך ענו על כמה שאלות. כדאי לשים לב לתאריכים.</p>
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
    <div class="big he" style="text-align:center">מזג האוויר אצלי</div>
    <p class="muted">זה הטקסט של עומר, ויש בו כמה טעויות נפוצות. תקנו אותו, או מחקו וכתבו על עצמכם: מה מזג האוויר היום, איך הוא בכל עונה, ומתי יום ההולדת שלכם.</p>
    <textarea lang="es" spellcheck="false" aria-label="הטקסט שלך"></textarea>${keyBar()}
    <div class="chips"></div>
    <div class="issues"></div></div>
    <div class="ract"><button class="btn pri" type="button" data-check>בדיקה</button><button class="btn" type="button" data-n>המשך</button></div>`;
  const ta=el.querySelector('textarea'); ta.value=store.get('essay',SAMPLE);
  const MON='enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|setiembre|octubre|noviembre|diciembre';
  const cov=()=>{ const t=ta.value; el.querySelector('.chips').innerHTML=[['hace',/hace (mucho )?(calor|frío|sol|viento|fresco|buen|mal)/i],['גשם ושלג',/llueve|nieva|lluvia|nieve|nublado/i],['עונות',/primavera|verano|otoño|invierno/i],['חודשים',new RegExp(MON,'i')],['תאריך',new RegExp('\\b(el )?\\d{1,2}|(uno|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce|trece|catorce|quince|veinte|treinta)\\w* de ('+MON+')','i')],['מעלות',/grados/i]].map(([l,r])=>`<span class="chip ${r.test(t)?'on':''}">${l}</span>`).join(''); };
  ta.oninput=()=>{ store.set('essay',ta.value); cov(); }; cov();
  el.querySelector('[data-check]').onclick=()=>{
    const t=ta.value, out=[]; let m; const add=(bad,fix,why)=>out.push({bad,fix,why});
    const W=(s,f)=>new RegExp('(?<!\\p{L})'+s+'(?!\\p{L})',f||'giu');
    let r=W('hace muy (calor|frío|sol|viento|fresco)'); while((m=r.exec(t))) add(m[0],'hace mucho '+m[1],'hace + שם עצם: mucho, לא muy.');
    r=W('hace nublado'); while((m=r.exec(t))) add(m[0],'está nublado','מעונן עם estar: está nublado.');
    r=/(^|[.!?¡¿,]\s*|(?<!\p{L})(?:hoy|aquí|ahora|invierno|verano|otoño|primavera) )(está|es) (mucho )?(frío|calor)(?!\p{L})/giu; while((m=r.exec(t))) add(m[2]+' '+(m[3]||'')+m[4],'hace '+(m[3]||'')+m[4],'על מזג האוויר: hace '+m[4]+'.');
    r=W('(bueno|malo) tiempo'); while((m=r.exec(t))) add(m[0],m[1].slice(0,-1)+' tiempo','לפני שם עצם בזכר: '+m[1].slice(0,-1)+'.');
    r=W('llove|lluve'); while((m=r.exec(t))) add(m[0],'llueve','llover: o→ue, llueve.');
    r=W('neva'); while((m=r.exec(t))) add(m[0],'nieva','nevar: e→ie, nieva.');
    r=new RegExp('(?<!\\p{L})en (\\d{1,2}|uno|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce|trece|catorce|quince|\\p{L}*veinti\\p{L}*|veinte|treinta) de','giu'); while((m=r.exec(t))) add(m[0],'el '+m[1]+' de','עם תאריך מלא: el, לא en.');
    r=new RegExp('(?<!\\p{L})('+MON.split('|').map(x=>x[0].toUpperCase()+x.slice(1)).join('|')+')(?!\\p{L})','gu'); while((m=r.exec(t))){ const before=t.slice(0,m.index).trimEnd(); if(before && !/[.!?¡¿]$/.test(before)) add(m[1],m[1].toLowerCase(),'חודשים כותבים באות קטנה.'); }
    r=W('(estoy|estamos|está|están) en vacaciones'); while((m=r.exec(t))) add(m[0],m[1]+' de vacaciones','estar de vacaciones.');
    r=W('el ano'); while((m=r.exec(t))) add(m[0],'el año','año עם ñ.');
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
  openFocus(esc(s.t),{name:'מזג האוויר',html:INTROS[0]()}); logToday();
  let okN=0,n=0;
  const T=[{stage:'האזנה · טיסה לבואנוס איירס',run:tDialog}].concat(
    LQ.map(it=>({stage:'האזנה · שאלות',item:true,grp:'L',run:(el,cb)=>tListenQ(el,it,cb)})),
    [silent(()=>{},{cp:true,grp:'L'})],
    [{stage:'כתיבה · מזג האוויר אצלי',run:tEssay}],
    PROMPTS.map(p=>({stage:'דיבור · ענו בקול',run:(el,cb)=>tAsk(el,p,cb)})),
    [{stage:'משחק תפקידים · שיחת טלפון',run:(el,cb)=>{ el.innerHTML=`<p class="muted c" style="margin-bottom:14px">כך ייראה התרגול עם שותף השיחה: חבר מספרד מתקשר, שואל על מזג האוויר אצלכם וקובע מתי הוא בא.</p><div class="chat">${CHAT.map(([w,t,h])=>`<div class="bub ${w}"><span lang="es">${esWords(t)}</span>${h?`<small>${esc(h)}</small>`:''}</div>`).join('')}</div><div class="ract"><button class="btn pri wide" type="button" data-n>סיום</button></div>`; el.querySelector('[data-n]').onclick=()=>cb(true); }}]);
  run(T,{onAnswer:(t,ok)=>{ if(t.item&&!t.retry){ n++; if(ok) okN++; } },done:()=>{ stopDialog(); markDone('wrap'); endScreen({title:'משימות הסיכום הושלמו',stats:[[`${okN}/${n}`,'תשובות נכונות בהאזנה'],[PROMPTS.length,'שאלות שעניתם']],next:SESSIONS.find(x=>!done.has(x.id))}); }});
}
