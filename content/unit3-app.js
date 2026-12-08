/* ---------- unit 3: lesson extras ---------- */
function tCulture(el,cb){
  el.innerHTML=`<div class="capsule">
    <h3>רגע של תרבות · <span lang="es" class="es">Dos apellidos</span></h3>
    <p class="muted">בספרד וברוב אמריקה הלטינית יש לכל אחד שני שמות משפחה: הראשון הוא שם המשפחה הראשון של האב, והשני הוא שם המשפחה הראשון של האם. כשאישה מתחתנת, היא שומרת על שמות המשפחה שלה.</p>
    <div class="tbl"><table><thead><tr><th></th><th>שם פרטי</th><th>שם משפחה 1</th><th>שם משפחה 2</th></tr></thead><tbody>
      <tr><td>האב</td><td lang="es">Juan</td><td lang="es"><b>García</b></td><td lang="es">López</td></tr>
      <tr><td>האם</td><td lang="es">Ana</td><td lang="es"><b>Márquez</b></td><td lang="es">Ruiz</td></tr>
      <tr><td>הבן</td><td lang="es">Pablo</td><td lang="es"><b>García</b></td><td lang="es"><b>Márquez</b></td></tr></tbody></table></div>
    <p class="note">כך גם הסופר <span lang="es" class="es">Gabriel García Márquez</span>: <span lang="es" class="es">García</span> מאביו, <span lang="es" class="es">Márquez</span> מאמו. בספרד מותר היום לבחור גם את הסדר ההפוך.</p>
  </div><div class="ract"><button class="btn pri wide" type="button" data-n>הבנתי</button></div>`;
  el.querySelector('[data-n]').onclick=()=>cb(true);
}
function exTasks(li){
  if(li===0) return PRACTICE[0].map(itemTask).concat([{stage:'תרבות',run:tCulture}],CQ.map(itemTask));
  return PRACTICE[li].map(itemTask);
}

/* ---------- unit 3: wrap-up ---------- */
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
  el.innerHTML=`<div class="rq"><div class="big he">המשפחה של קרלוס</div>
    <p class="muted c">קרלוס מספר לנועה על המשפחה שלו. האזינו, ואחר כך ענו על כמה שאלות.</p>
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
const FEM='madre|hermana|abuela|tía|prima|hija|novia|mujer|amiga|mejor amiga';
const MASC='padre|hermano|abuelo|tío|primo|hijo|novio|marido|amigo|mejor amigo';
const ADJ='alt|baj|delgad|gordit|guap|rubi|moren|pelirroj|simpátic|antipátic|divertid|aburrid|seri|perezos|tímid|abiert';
function tEssay(el,cb){
  el.innerHTML=`<div class="rq" style="justify-items:stretch;text-align:start">
    <div class="big he" style="text-align:center">מי במשפחה?</div>
    <p class="muted">זה הטקסט של אבי, ויש בו כמה טעויות נפוצות. תקנו אותו, או מחקו וכתבו על המשפחה שלכם: מי במשפחה, איך הם נראים ואיך הם באופי.</p>
    <textarea lang="es" spellcheck="false" aria-label="הטקסט שלך"></textarea>${keyBar()}
    <div class="chips"></div>
    <div class="issues"></div></div>
    <div class="ract"><button class="btn pri" type="button" data-check>בדיקה</button><button class="btn" type="button" data-n>המשך</button></div>`;
  const ta=el.querySelector('textarea'); ta.value=store.get('essay',SAMPLE);
  const cov=()=>{ const t=ta.value; el.querySelector('.chips').innerHTML=[['בני משפחה',/padre|madre|herman|abuel|prim[oa]|tí[oa]/i],['שייכות',/\b(mis?|tus?|sus?)\b/i],['מראה',/alt[oa]|baj[oa]|delgad|rubi|moren|pelirroj|guap/i],['שיער ועיניים',/pelo|ojos/i],['אופי',/simpátic|divertid|trabajador|tímid|inteligente|amable|alegre|seri[oa]|abiert/i]].map(([l,r])=>`<span class="chip ${r.test(t)?'on':''}">${l}</span>`).join(''); };
  ta.oninput=()=>{ store.set('essay',ta.value); cov(); }; cov();
  el.querySelector('[data-check]').onclick=()=>{
    const t=ta.value, out=[]; let m; const add=(bad,fix,why)=>out.push({bad,fix,why});
    const Q='(?:muy\\s+|bastante\\s+|un poco\\s+)?';
    let r=/\b(mi|tu|su)\s+(padres|hermanos|hermanas|abuelos|abuelas|tíos|tías|primos|primas|hijos|hijas|amigos|amigas)\b/gi; while((m=r.exec(t))) add(m[0],m[1]+'s '+m[2],'לפני רבים: mis, tus, sus.');
    r=/\b(es|son)\s+((?:los\s+)?ojos|(?:el\s+)?pelo)\b/gi; while((m=r.exec(t))) add(m[0],(m[1].toLowerCase()==='son'?'tienen ':'tiene ')+(/ojos/i.test(m[2])?'los ojos':'el pelo'),'שיער ועיניים מתארים עם tener.');
    r=new RegExp('\\b(?:'+FEM+')\\s+es\\s+'+Q+'((?:'+ADJ+')o)(?![\\p{L}])','giu'); while((m=r.exec(t))) add(m[1],m[1].slice(0,-1)+'a','תואר לאישה בנקבה: ‎-a.');
    r=new RegExp('\\b(?:'+MASC+')\\s+es\\s+'+Q+'((?:'+ADJ+')a)(?![\\p{L}])','giu'); while((m=r.exec(t))) add(m[1],m[1].slice(0,-1)+'o','תואר לגבר בזכר: ‎-o.');
    r=new RegExp('\\bson\\s+'+Q+'((?:'+ADJ+')[oa])(?![\\p{L}])','giu'); while((m=r.exec(t))) add(m[1],m[1]+'s','ברבים מוסיפים s לתואר.');
    r=/\b(soy|eres|es|somos|son)\s+(\d+|[a-záéíóú]+(\s+y\s+[a-z]+)?)\s+años/gi; while((m=r.exec(t))) add(m[0],m[0].replace(/^\w+/,'tiene'),'גיל אומרים עם tener.');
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
  openFocus(esc(s.t),{name:'עץ המשפחה',html:INTROS[0]()}); logToday();
  let okN=0,n=0;
  const T=[{stage:'האזנה · המשפחה של קרלוס',run:tDialog}].concat(
    LQ.map(it=>({stage:'האזנה · שאלות',item:true,grp:'L',run:(el,cb)=>tListenQ(el,it,cb)})),
    [silent(()=>{},{cp:true,grp:'L'})],
    [{stage:'כתיבה · מי במשפחה?',run:tEssay}],
    PROMPTS.map(p=>({stage:'דיבור · ענו בקול',run:(el,cb)=>tAsk(el,p,cb)})),
    [{stage:'משחק תפקידים · תמונה משפחתית',run:(el,cb)=>{ el.innerHTML=`<p class="muted c" style="margin-bottom:14px">כך ייראה התרגול עם שותף השיחה: אתם מראים לו תמונה של המשפחה שלכם, והוא שואל.</p><div class="chat">${CHAT.map(([w,t,h])=>`<div class="bub ${w}"><span lang="es">${esWords(t)}</span>${h?`<small>${esc(h)}</small>`:''}</div>`).join('')}</div><div class="ract"><button class="btn pri wide" type="button" data-n>סיום</button></div>`; el.querySelector('[data-n]').onclick=()=>cb(true); }}]);
  run(T,{onAnswer:(t,ok)=>{ if(t.item&&!t.retry){ n++; if(ok) okN++; } },done:()=>{ stopDialog(); markDone('wrap'); endScreen({title:'משימות הסיכום הושלמו',stats:[[`${okN}/${n}`,'תשובות נכונות בהאזנה'],[PROMPTS.length,'שאלות שעניתם']],next:SESSIONS.find(x=>!done.has(x.id))}); }});
}
