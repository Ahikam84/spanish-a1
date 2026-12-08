/* ---------- unit 12: lesson extras ---------- */
function tCulture(el,cb){
  el.innerHTML=`<div class="capsule">
    <h3>לקראת המבחן · <span lang="es" class="es">El examen DELE A1</span></h3>
    <p class="muted">DELE הוא מבחן רשמי של מכון סרוונטס, והתעודה תקפה לכל החיים. מבחן A1 נמשך כשלוש שעות, והוא בנוי מארבעה חלקים:</p>
    <div class="tbl"><table><thead><tr><th>חלק</th><th>בספרדית</th><th>מה עושים</th></tr></thead><tbody>
      <tr><td>הבנת הנקרא</td><td lang="es">Comprensión de lectura</td><td>מיילים, מודעות ושלטים קצרים</td></tr>
      <tr><td>הבנת הנשמע</td><td lang="es">Comprensión auditiva</td><td>שיחות והודעות קצרות, כל אחת פעמיים</td></tr>
      <tr><td>הבעה בכתב</td><td lang="es">Expresión escrita</td><td>טופס, ומייל קצר של 20–30 מילים</td></tr>
      <tr><td>הבעה בעל פה</td><td lang="es">Expresión oral</td><td>הצגה עצמית, נושא קצר ושיחה עם הבוחן</td></tr></tbody></table></div>
    <p class="note">כדי לעבור צריך 60 נקודות מתוך 100, ולפחות 30 בכל צמד: קריאה וכתיבה, שמיעה ודיבור. משימות הסיכום של היחידה הזו בנויות באותו סדר.</p>
  </div><div class="ract"><button class="btn pri wide" type="button" data-n>הבנתי</button></div>`;
  el.querySelector('[data-n]').onclick=()=>cb(true);
}
/* reading task: the e-mail, then its questions */
function tRead(el,cb){
  el.innerHTML=`<div class="rq"><div class="big he">מייל מלוסיה</div>
    <p class="muted c">קראו את המייל. אפשר ללחוץ על מילה כדי לראות מה היא אומרת.</p>
    <div class="dlg">${READ.map(t=>`<p><span lang="es">${esWords(t)}</span></p>`).join('')}</div></div>
    <div class="ract"><button class="btn pri wide" type="button" data-n>לשאלות</button></div>`;
  el.querySelector('[data-n]').onclick=()=>cb(true);
}
function tReadQ(el,it,cb){
  tItem(el,it,cb);
  const rq=el.querySelector('.rq'); const d=document.createElement('details'); d.className='more';
  d.innerHTML=`<summary>המייל</summary><div class="dlg">${READ.map(t=>`<p lang="es">${esc(t)}</p>`).join('')}</div>`; rq.appendChild(d);
}
/* writing, task 1 of the DELE A1: fill in a registration form */
const FORM=[
 ['nombre','Nombre','שם פרטי','Dana'],
 ['apellidos','Apellidos','שמות משפחה','Levi Cohen'],
 ['nacionalidad','Nacionalidad','לאום','israelí'],
 ['edad','Edad','גיל','30'],
 ['profesion','Profesión','מקצוע','ingeniera'],
 ['ciudad','Ciudad','עיר מגורים','Haifa'],
 ['correo','Correo electrónico','מייל','dana@correo.com'],
 ['idiomas','Idiomas que hablas','שפות שאתם מדברים','hebreo, inglés y un poco de español'],
 ['porque','¿Por qué estudias español?','למה אתם לומדים ספרדית?','Porque me encanta viajar y quiero vivir en España.']];
function tForm(el,cb){
  const saved=store.get('form',{});
  el.innerHTML=`<div class="rq" style="justify-items:stretch;text-align:start">
    <div class="big he" style="text-align:center">טופס הרשמה</div>
    <p class="muted">כמו במשימה הראשונה בחלק הכתיבה של המבחן: אתם נרשמים לקורס קיץ בספרדית בסלמנקה. מלאו את הטופס בספרדית, על עצמכם.</p>
    <div class="dlg" style="display:grid;gap:10px"><b lang="es" style="color:var(--ink)">Curso de verano · Salamanca · Formulario de inscripción</b>
    ${FORM.map(([k,es,he,ph])=>`<label style="display:grid;gap:4px"><span><span lang="es">${es}</span> <small class="muted" dir="rtl">· ${he}</small></span><input type="text" lang="es" dir="ltr" data-k="${k}" placeholder="${esc(ph)}" value="${esc(saved[k]||'')}"></label>`).join('')}</div>
    <div class="issues"></div></div>
    <div class="ract"><button class="btn pri" type="button" data-check>בדיקה</button><button class="btn" type="button" data-n>המשך</button></div>`;
  const ins=[...el.querySelectorAll('input[data-k]')];
  ins.forEach(i=>i.oninput=()=>{ const v={}; ins.forEach(x=>v[x.dataset.k]=x.value); store.set('form',v); });
  el.querySelector('[data-check]').onclick=()=>{
    const v={}; ins.forEach(x=>v[x.dataset.k]=x.value.trim()); const out=[];
    FORM.forEach(([k,es])=>{ if(!v[k]) out.push(`חסר: <span lang="es">${es}</span>`); });
    if(v.nacionalidad&&/^[A-ZÁÉÍÓÚÑ]/.test(v.nacionalidad)) out.push(`לאומים כותבים באות קטנה: <span lang="es">${esc(v.nacionalidad.toLowerCase())}</span>`);
    if(v.idiomas&&/(^|[\s,])(Hebreo|Inglés|Español|Árabe|Ruso|Francés)/.test(v.idiomas)) out.push('גם שפות כותבים באות קטנה: <span lang="es">hebreo, inglés</span>');
    if(v.edad&&!/^\d{1,3}( años)?$/i.test(v.edad)&&!/años/i.test(v.edad)) out.push('בגיל כותבים מספר, למשל <span lang="es">30</span>');
    if(v.correo&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.correo)) out.push('המייל לא נראה תקין. @ = <span lang="es">arroba</span>');
    if(v.porque){ const n=(v.porque.match(/\p{L}+/gu)||[]).length; if(n<5) out.push('בשאלה האחרונה כתבו משפט שלם, לפחות 5 מילים'); if(/^por qué/i.test(v.porque)) out.push('בתשובה: <span lang="es">porque</span>, במילה אחת'); }
    el.querySelector('.issues').innerHTML=out.length?out.map(o=>`<div class="issue"><span class="why">${o}</span></div>`).join(''):`<div class="issue good">הטופס מלא ונראה תקין.</div>`;
    const b=el.querySelector('[data-n]'); if(!out.length){ b.classList.add('pri'); el.querySelector('[data-check]').classList.remove('pri'); }
  };
  el.querySelector('[data-n]').onclick=()=>cb(true);
}
function exTasks(li){
  const ex=PRACTICE[li].map(itemTask);
  return li===2 ? ex.concat([{stage:'תרבות',run:tCulture}],CQ.map(itemTask)) : ex;
}

/* ---------- unit 12: wrap-up ---------- */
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
  el.innerHTML=`<div class="rq"><div class="big he">הודעה מנועה</div>
    <p class="muted c">כמו בחלק הבנת הנשמע במבחן: נועה משאירה לקרלוס הודעה, והוא עונה לה. האזינו פעמיים, ואחר כך ענו על השאלות.</p>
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
    <div class="big he" style="text-align:center">עונים ללוסיה</div>
    <p class="muted">כמו במבחן: כתבו ללוסיה מייל של 30–50 מילים. ספרו מי אתם, מה אתם עושים ביום רגיל, מה אתם אוהבים ומה התוכניות שלכם. זו הטיוטה של עומר, ויש בה כמה טעויות. תקנו אותה, או כתבו מייל משלכם.</p>
    <textarea lang="es" spellcheck="false" aria-label="הטקסט שלך"></textarea>${keyBar()}
    <div class="chips"></div>
    <div class="issues"></div></div>
    <div class="ract"><button class="btn pri" type="button" data-check>בדיקה</button><button class="btn" type="button" data-n>המשך</button></div>`;
  const ta=el.querySelector('textarea'); ta.value=store.get('essay',SAMPLE);
  const MON='enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre', DAY='lunes|martes|miércoles|jueves|viernes|sábado|domingo';
  const words=t=>(t.match(/\p{L}+/gu)||[]).length;
  const cov=()=>{ const t=ta.value; el.querySelector('.chips').innerHTML=[['מי אני',/me llamo|soy de|tengo \S+ años|vivo en/i],['היום שלי',/me levanto|trabaj|estudi|desayun|normalmente/i],['אוהב/ת',/gust|encanta/i],['תוכניות',/(voy|vas|va|vamos|van) a \p{L}+(ar|er|ir)(?!\p{L})/iu],['ברכה וסיום',/(hola|querid)[\s\S]*(beso|abrazo|saludos|hasta)/i],[`${words(t)} מילים`,{test:()=>words(t)>=30&&words(t)<=60}]].map(([l,r])=>`<span class="chip ${r.test(t)?'on':''}">${l}</span>`).join(''); };
  ta.oninput=()=>{ store.set('essay',ta.value); cov(); }; cov();
  el.querySelector('[data-check]').onclick=()=>{
    const t=ta.value, out=[]; let m; const add=(bad,fix,why)=>out.push({bad,fix,why});
    const W=(s,f)=>new RegExp('(?<!\\p{L})'+s+'(?!\\p{L})',f||'giu');
    let r=W('(soy|eres|es|somos|son) (\\d+|\\p{L}+) años'); while((m=r.exec(t))) add(m[0],{soy:'tengo',eres:'tienes',es:'tiene',somos:'tenemos',son:'tienen'}[m[1].toLowerCase()]+' '+m[2]+' años','גיל עם tener (יחידה 2).');
    r=/(?<![\p{L}])(?<!me\s)(levanto|ducho|acuesto|despierto)(?![\p{L}])/giu; while((m=r.exec(t))) add(m[1],'me '+m[1],'פועל חוזר: me לפני הפועל (יחידה 5).');
    r=W('(estoy|está) (mucha )?(hambre|sed)'); while((m=r.exec(t))) add(m[0],'tengo '+(m[2]||'')+m[3],'רעב וצמא עם tener (יחידה 6).');
    r=W('(yo gusto|gusto (el|la|los|las|leer|bailar|viajar|cocinar|correr|nadar))'); while((m=r.exec(t))) add(m[0],'me gusta','"אני אוהב/ת" = me gusta (יחידה 8).');
    r=W('(me|te|le|nos|les) gusta ((los|las|mis|tus) \\p{L}+)'); while((m=r.exec(t))) add(m[0],m[1]+' gustan '+m[2],'עם רבים: gustan (יחידה 8).');
    r=W('hace muy (calor|frío|sol|viento)'); while((m=r.exec(t))) add(m[0],'hace mucho '+m[1],'hace + mucho (יחידה 9).');
    r=W('(voy|vas|va|vamos|van) (\\p{L}+(ar|er|ir))'); while((m=r.exec(t))) add(m[0],m[1]+' a '+m[2],'ir + a + פועל (יחידה 10).');
    r=W('(tengo|tienes|tiene) (\\p{L}+(ar|er|ir))'); while((m=r.exec(t))) add(m[0],m[1]+' que '+m[2],'tener que + פועל (יחידה 10).');
    r=new RegExp('(?<!\\p{L})('+(MON+'|'+DAY).split('|').map(x=>x[0].toUpperCase()+x.slice(1)).join('|')+')(?!\\p{L})','gu'); while((m=r.exec(t))){ const before=t.slice(0,m.index).trimEnd(); if(before && !/[.!?¡¿:]$/.test(before)) add(m[1],m[1].toLowerCase(),'חודשים וימים באות קטנה.'); }
    const n=words(t);
    el.querySelector('.issues').innerHTML=(out.length?out.map(o=>`<div class="issue"><span class="fix"><s>${esc(o.bad)}</s>&nbsp;→&nbsp;<ins>${esc(o.fix)}</ins></span><span class="why">${esc(o.why)}</span></div>`).join('')
      :`<div class="issue good">לא נמצאו טעויות מהרשימה הנפוצה.</div>`)+(n<30?`<div class="issue"><span class="why">במבחן צריך לפחות 30 מילים. כרגע יש ${n}.</span></div>`:'');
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
  openFocus(esc(s.t),{name:'ser · estar · hay',html:INTROS[0]()}); logToday();
  let okN=0,n=0;
  const T=[{stage:'הבנת הנשמע · הודעה מנועה',run:tDialog}].concat(
    LQ.map(it=>({stage:'הבנת הנשמע · שאלות',item:true,grp:'L',run:(el,cb)=>tListenQ(el,it,cb)})),
    [silent(()=>{},{cp:true,grp:'L'})],
    [{stage:'הבנת הנקרא · מייל מלוסיה',run:tRead}],
    RQ.map(it=>({stage:'הבנת הנקרא · שאלות',item:true,grp:'R',run:(el,cb)=>tReadQ(el,it,cb)})),
    [silent(()=>{},{cp:true,grp:'R'})],
    [{stage:'הבעה בכתב · טופס הרשמה',run:tForm}],
    [{stage:'הבעה בכתב · עונים ללוסיה',run:tEssay}],
    PROMPTS.map(p=>({stage:'הבעה בעל פה · ענו בקול',run:(el,cb)=>tAsk(el,p,cb)})),
    [{stage:'הבעה בעל פה · בבית קפה',run:(el,cb)=>{ el.innerHTML=`<p class="muted c" style="margin-bottom:14px">כמו בחלק האחרון של מבחן הדיבור: אתם בבית קפה, מזמינים ומשלמים. כך ייראה התרגול עם שותף השיחה.</p><div class="chat">${CHAT.map(([w,t,h])=>`<div class="bub ${w}"><span lang="es">${esWords(t)}</span>${h?`<small>${esc(h)}</small>`:''}</div>`).join('')}</div><div class="ract"><button class="btn pri wide" type="button" data-n>סיום</button></div>`; el.querySelector('[data-n]').onclick=()=>cb(true); }}]);
  run(T,{onAnswer:(t,ok)=>{ if(t.item&&!t.retry){ n++; if(ok) okN++; } },done:()=>{ stopDialog(); markDone('wrap'); endScreen({title:'המבחן המדומה הושלם',stats:[[`${okN}/${n}`,'נכונות בשמיעה ובקריאה'],[PROMPTS.length,'שאלות שעניתם']],next:SESSIONS.find(x=>!done.has(x.id))}); }});
}
