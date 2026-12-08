/* ---------- unit 5: lesson extras ---------- */
function tCulture(el,cb){
  el.innerHTML=`<div class="capsule">
    <h3>רגע של תרבות · <span lang="es" class="es">El horario español</span></h3>
    <p class="muted">בספרד היום "זז" כשעתיים מאוחר יותר מאשר בישראל. הארוחה הגדולה היא בצהריים, וארוחת הערב מאוחרת וקלה יותר.</p>
    <div class="tbl"><table><thead><tr><th>ארוחה</th><th>בספרדית</th><th>שעה</th></tr></thead><tbody>
      <tr><td>ארוחת בוקר קלה</td><td lang="es">el desayuno</td><td>7:00–9:00</td></tr>
      <tr><td>הפסקת קפה</td><td lang="es">el almuerzo</td><td>11:00</td></tr>
      <tr><td>ארוחת הצהריים, הגדולה</td><td lang="es">la comida</td><td>14:00–15:30</td></tr>
      <tr><td>משהו קטן אחר הצהריים</td><td lang="es">la merienda</td><td>18:00</td></tr>
      <tr><td>ארוחת הערב</td><td lang="es">la cena</td><td>21:00–22:30</td></tr></tbody></table></div>
    <p class="note">הרבה חנויות קטנות נסגרות בצהריים ונפתחות שוב אחרי חמש. ה-<span lang="es" class="es">siesta</span> פחות נפוצה ממה שחושבים, אבל ההפסקה הארוכה בצהריים קיימת. באמריקה הלטינית השעות קרובות יותר לשלנו.</p>
  </div><div class="ract"><button class="btn pri wide" type="button" data-n>הבנתי</button></div>`;
  el.querySelector('[data-n]').onclick=()=>cb(true);
}
function exTasks(li){
  const ex=PRACTICE[li].map(itemTask);
  return li===1 ? ex.concat([{stage:'תרבות',run:tCulture}],CQ.map(itemTask)) : ex;
}

/* ---------- unit 5: wrap-up ---------- */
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
  el.innerHTML=`<div class="rq"><div class="big he">היום של קרלוס</div>
    <p class="muted c">קרלוס מספר לנועה על היום שלו. האזינו, ואחר כך ענו על כמה שאלות. כדאי לשים לב לשעות.</p>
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
    <div class="big he" style="text-align:center">היום שלי</div>
    <p class="muted">זה הטקסט של עומר, ויש בו כמה טעויות נפוצות. תקנו אותו, או מחקו וכתבו על היום שלכם: מתי אתם קמים, מה אתם עושים, ומה אתם עושים בסוף השבוע.</p>
    <textarea lang="es" spellcheck="false" aria-label="הטקסט שלך"></textarea>${keyBar()}
    <div class="chips"></div>
    <div class="issues"></div></div>
    <div class="ract"><button class="btn pri" type="button" data-check>בדיקה</button><button class="btn" type="button" data-n>המשך</button></div>`;
  const ta=el.querySelector('textarea'); ta.value=store.get('essay',SAMPLE);
  const cov=()=>{ const t=ta.value; el.querySelector('.chips').innerHTML=[['שעה',/a las? (una|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce)|\d{1,2}[:.]\d\d/i],['פועל חוזר',/\bme (levanto|ducho|acuesto|despierto|visto)/i],['ארוחות',/desayun|como|comemos|ceno|cena/i],['סדר',/primero|después|luego|antes de/i],['תדירות',/siempre|normalmente|a menudo|a veces|nunca|todos los días/i],['ימים',/lunes|martes|miércoles|jueves|viernes|sábado|domingo|fin de semana/i]].map(([l,r])=>`<span class="chip ${r.test(t)?'on':''}">${l}</span>`).join(''); };
  ta.oninput=()=>{ store.set('essay',ta.value); cov(); }; cov();
  const N='dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce', D='lunes|martes|miércoles|jueves|viernes|sábado|domingo';
  el.querySelector('[data-check]').onclick=()=>{
    const t=ta.value, out=[]; let m; const add=(bad,fix,why)=>out.push({bad,fix,why});
    let r=/(?<![\p{L}])(?<!me\s)(levanto|ducho|acuesto|despierto|visto)(?![\p{L}])/giu; while((m=r.exec(t))) add(m[1],'me '+m[1],'פועל חוזר: me לפני הפועל.');
    r=new RegExp('\\ba la ('+N+')\\b','gi'); while((m=r.exec(t))) add(m[0],'a las '+m[1],'משתיים ומעלה: a las.');
    r=/\ba las una\b/gi; while((m=r.exec(t))) add(m[0],'a la una','עם אחת: a la una.');
    r=new RegExp('\\bes las ('+N+')\\b','gi'); while((m=r.exec(t))) add(m[0],'son las '+m[1],'משתיים ומעלה: son las.');
    r=/\bson las? una\b/gi; while((m=r.exec(t))) add(m[0],'es la una','עם אחת: es la una.');
    r=new RegExp('(?<![\\p{L}])en ('+D+')(?![\\p{L}])','giu'); while((m=r.exec(t))) add(m[0],'el '+m[1].toLowerCase()+' / los '+m[1].toLowerCase()+(/s$/.test(m[1])?'':'s'),'לפני יום בשבוע: el (פעם אחת) או los (כל שבוע), לא en.');
    r=new RegExp('(?<![\\p{L}])(Lunes|Martes|Miércoles|Jueves|Viernes|Sábado|Domingo)(?![\\p{L}])','gu'); while((m=r.exec(t))){ const before=t.slice(0,m.index).trimEnd(); if(before && !/[.!?¡¿]$/.test(before)) add(m[1],m[1].toLowerCase(),'ימי השבוע כותבים באות קטנה.'); }
    r=/\bno nunca\b/gi; while((m=r.exec(t))) add(m[0],'nunca','nunca בתחילת המשפט, בלי no.');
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
  openFocus(esc(s.t),{name:'השעון והימים',html:INTROS[0]()}); logToday();
  let okN=0,n=0;
  const T=[{stage:'האזנה · היום של קרלוס',run:tDialog}].concat(
    LQ.map(it=>({stage:'האזנה · שאלות',item:true,grp:'L',run:(el,cb)=>tListenQ(el,it,cb)})),
    [silent(()=>{},{cp:true,grp:'L'})],
    [{stage:'כתיבה · היום שלי',run:tEssay}],
    PROMPTS.map(p=>({stage:'דיבור · ענו בקול',run:(el,cb)=>tAsk(el,p,cb)})),
    [{stage:'משחק תפקידים · קובעים להיפגש',run:(el,cb)=>{ el.innerHTML=`<p class="muted c" style="margin-bottom:14px">כך ייראה התרגול עם שותף השיחה: חבר ספרדי רוצה לקבוע איתכם ושואל על השעות שלכם.</p><div class="chat">${CHAT.map(([w,t,h])=>`<div class="bub ${w}"><span lang="es">${esWords(t)}</span>${h?`<small>${esc(h)}</small>`:''}</div>`).join('')}</div><div class="ract"><button class="btn pri wide" type="button" data-n>סיום</button></div>`; el.querySelector('[data-n]').onclick=()=>cb(true); }}]);
  run(T,{onAnswer:(t,ok)=>{ if(t.item&&!t.retry){ n++; if(ok) okN++; } },done:()=>{ stopDialog(); markDone('wrap'); endScreen({title:'משימות הסיכום הושלמו',stats:[[`${okN}/${n}`,'תשובות נכונות בהאזנה'],[PROMPTS.length,'שאלות שעניתם']],next:SESSIONS.find(x=>!done.has(x.id))}); }});
}
