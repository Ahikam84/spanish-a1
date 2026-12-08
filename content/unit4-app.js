/* ---------- unit 4: lesson extras ---------- */
function tCulture(el,cb){
  el.innerHTML=`<div class="capsule">
    <h3>רגע של תרבות · <span lang="es" class="es">Vivir en un piso</span></h3>
    <p class="muted">בערים בספרד רוב האנשים גרים בדירות, <span lang="es" class="es">pisos</span>, בבניינים של כמה קומות. בהרבה בניינים ישנים יש <span lang="es" class="es">portero</span>, שומר בכניסה, ואין מעלית. כתובת נכתבת כך:</p>
    <div class="tbl"><table><thead><tr><th>רחוב</th><th>מספר</th><th>קומה</th><th>דלת</th></tr></thead><tbody>
      <tr><td lang="es">Calle Mayor</td><td lang="es">12</td><td lang="es">3º</td><td lang="es">B</td></tr></tbody></table></div>
    <p class="note"><span lang="es" class="es">3º</span> = <span lang="es" class="es">tercero</span>, הקומה השלישית. מתחת לקומה הראשונה יש <span lang="es" class="es">la planta baja</span>, קומת הקרקע, ולכן הקומה "הראשונה" בספרד היא השנייה אצלנו. במקסיקו ובארגנטינה אומרים <span lang="es" class="es">departamento</span> במקום <span lang="es" class="es">piso</span>.</p>
  </div><div class="ract"><button class="btn pri wide" type="button" data-n>הבנתי</button></div>`;
  el.querySelector('[data-n]').onclick=()=>cb(true);
}
function exTasks(li){
  if(li===0) return PRACTICE[0].map(itemTask).concat([{stage:'תרבות',run:tCulture}],CQ.map(itemTask));
  return PRACTICE[li].map(itemTask);
}

/* ---------- unit 4: wrap-up ---------- */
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
  el.innerHTML=`<div class="rq"><div class="big he">הבית של נועה</div>
    <p class="muted c">נועה מספרת לקרלוס על הדירה והשכונה שלה. האזינו, ואחר כך ענו על כמה שאלות.</p>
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
    <div class="big he" style="text-align:center">הבית שלי</div>
    <p class="muted">זה הטקסט של דנה, ויש בו כמה טעויות נפוצות. תקנו אותו, או מחקו וכתבו על הבית והשכונה שלכם: איפה אתם גרים, מה יש בבית, ומה יש ליד.</p>
    <textarea lang="es" spellcheck="false" aria-label="הטקסט שלך"></textarea>${keyBar()}
    <div class="chips"></div>
    <div class="issues"></div></div>
    <div class="ract"><button class="btn pri" type="button" data-check>בדיקה</button><button class="btn" type="button" data-n>המשך</button></div>`;
  const ta=el.querySelector('textarea'); ta.value=store.get('essay',SAMPLE);
  const cov=()=>{ const t=ta.value; el.querySelector('.chips').innerHTML=[['הבית',/piso|casa|apartamento|departamento/i],['חדרים',/habitaci|salón|cocina|baño|dormitorio/i],['hay',/\bhay\b/i],['está',/\bestán?\b/i],['מילת מקום',/cerca|lejos|al lado|enfrente|delante|detrás|entre/i],['השכונה',/barrio|calle|plaza|supermercado|farmacia|parque/i]].map(([l,r])=>`<span class="chip ${r.test(t)?'on':''}">${l}</span>`).join(''); };
  ta.oninput=()=>{ store.set('essay',ta.value); cov(); }; cov();
  el.querySelector('[data-check]').onclick=()=>{
    const t=ta.value, out=[]; let m; const add=(bad,fix,why)=>out.push({bad,fix,why});
    let r=/\bhay\s+(el|la|los|las)\s+([a-záéíóúñ]+)/gi; while((m=r.exec(t))) add(m[0],'hay '+({el:'un',la:'una',los:'unos',las:'unas'})[m[1].toLowerCase()]+' '+m[2],'אחרי hay לא אומרים el/la. על דבר מסוים אומרים está.');
    r=/\b(está|están)\s+(un|una|unos|unas)\s+([a-záéíóúñ]+)/gi; while((m=r.exec(t))) add(m[0],'hay '+m[2]+' '+m[3],'על משהו כללי (un, una) אומרים hay.');
    r=/\bde\s+el\b/gi; while((m=r.exec(t))) add(m[0],'del','de + el מתחברים ל-del.');
    r=/\ba\s+el\b/gi; while((m=r.exec(t))) add(m[0],'al','a + el מתחברים ל-al.');
    r=/\b(es|son)\s+(en|cerca|lejos|al lado|enfrente|delante|detrás)\b/gi; while((m=r.exec(t))) add(m[0],(m[1].toLowerCase()==='son'?'están ':'está ')+m[2],'מיקום אומרים עם estar: está en…, está cerca.');
    r=/\bno hay\s+(un|una)\s+/gi; while((m=r.exec(t))) add(m[0].trim(),'no hay','אחרי no hay בדרך כלל בלי un/una.');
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
  openFocus(esc(s.t),{name:'מילות מקום',html:INTROS[2]()}); logToday();
  let okN=0,n=0;
  const T=[{stage:'האזנה · הבית של נועה',run:tDialog}].concat(
    LQ.map(it=>({stage:'האזנה · שאלות',item:true,grp:'L',run:(el,cb)=>tListenQ(el,it,cb)})),
    [silent(()=>{},{cp:true,grp:'L'})],
    [{stage:'כתיבה · הבית שלי',run:tEssay}],
    PROMPTS.map(p=>({stage:'דיבור · ענו בקול',run:(el,cb)=>tAsk(el,p,cb)})),
    [{stage:'משחק תפקידים · ברחוב',run:(el,cb)=>{ el.innerHTML=`<p class="muted c" style="margin-bottom:14px">כך ייראה התרגול עם שותף השיחה: הוא תייר שמחפש בנק, ואתם מסבירים לו את הדרך.</p><div class="chat">${CHAT.map(([w,t,h])=>`<div class="bub ${w}"><span lang="es">${esWords(t)}</span>${h?`<small>${esc(h)}</small>`:''}</div>`).join('')}</div><div class="ract"><button class="btn pri wide" type="button" data-n>סיום</button></div>`; el.querySelector('[data-n]').onclick=()=>cb(true); }}]);
  run(T,{onAnswer:(t,ok)=>{ if(t.item&&!t.retry){ n++; if(ok) okN++; } },done:()=>{ stopDialog(); markDone('wrap'); endScreen({title:'משימות הסיכום הושלמו',stats:[[`${okN}/${n}`,'תשובות נכונות בהאזנה'],[PROMPTS.length,'שאלות שעניתם']],next:SESSIONS.find(x=>!done.has(x.id))}); }});
}
