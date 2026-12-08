/* ---------- unit 6: lesson extras ---------- */
function tCulture(el,cb){
  el.innerHTML=`<div class="capsule">
    <h3>רגע של תרבות · <span lang="es" class="es">El menú del día y las tapas</span></h3>
    <p class="muted">בצהרי ימי חול כמעט כל מסעדה בספרד מציעה <span lang="es" class="es">menú del día</span>: ארוחה מלאה במחיר קבוע, בדרך כלל 12–16 יורו.</p>
    <div class="tbl"><table><thead><tr><th>מה כלול</th><th>בספרדית</th><th>לדוגמה</th></tr></thead><tbody>
      <tr><td>מנה ראשונה</td><td lang="es">de primero</td><td lang="es">ensalada, sopa, gazpacho</td></tr>
      <tr><td>מנה עיקרית</td><td lang="es">de segundo</td><td lang="es">pollo, pescado, carne</td></tr>
      <tr><td>קינוח או קפה</td><td lang="es">de postre</td><td lang="es">fruta, flan, café</td></tr>
      <tr><td>לחם ושתייה</td><td lang="es">pan y bebida</td><td lang="es">agua, vino, cerveza</td></tr></tbody></table></div>
    <p class="note">בערב יוצאים ל-<span lang="es" class="es">tapas</span>: עוברים מבר לבר, ובכל אחד שותים משהו קטן ואוכלים מנה קטנה. בגרנדה ובלאון ה-<span lang="es" class="es">tapa</span> מגיעה חינם עם המשקה. טיפ למלצר לא חובה: משאירים את העודף או בערך 5%.</p>
  </div><div class="ract"><button class="btn pri wide" type="button" data-n>הבנתי</button></div>`;
  el.querySelector('[data-n]').onclick=()=>cb(true);
}
function exTasks(li){
  const ex=PRACTICE[li].map(itemTask);
  return li===1 ? ex.concat([{stage:'תרבות',run:tCulture}],CQ.map(itemTask)) : ex;
}

/* ---------- unit 6: wrap-up ---------- */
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
  el.innerHTML=`<div class="rq"><div class="big he">ארוחת צהריים בבר</div>
    <p class="muted c">נועה וקרלוס מזמינים ארוחה עסקית. האזינו, ואחר כך ענו על כמה שאלות. כדאי לשים לב מי מזמין מה.</p>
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
    <div class="big he" style="text-align:center">מה אני אוכל</div>
    <p class="muted">זה הטקסט של עומר, ויש בו כמה טעויות נפוצות. תקנו אותו, או מחקו וכתבו על עצמכם: מה אתם אוכלים ושותים, מה אתם מעדיפים, ומה אתם מזמינים במסעדה.</p>
    <textarea lang="es" spellcheck="false" aria-label="הטקסט שלך"></textarea>${keyBar()}
    <div class="chips"></div>
    <div class="issues"></div></div>
    <div class="ract"><button class="btn pri" type="button" data-check>בדיקה</button><button class="btn" type="button" data-n>המשך</button></div>`;
  const ta=el.querySelector('textarea'); ta.value=store.get('essay',SAMPLE);
  const cov=()=>{ const t=ta.value; el.querySelector('.chips').innerHTML=[['אוכל',/pan|queso|huevo|fruta|manzana|naranja|verdura|ensalada|tomate|carne|pollo|pescado|arroz|patata|bocadillo|sopa/i],['שתייה',/agua|café|té\b|leche|zumo|cerveza|vino/i],['ארוחות',/desayun|comida|como\b|comer|ceno|cena/i],['querer / preferir',/quier|prefier|queremos|preferimos/i],['רעב וצמא',/tengo (mucha )?(hambre|sed)/i],['עם ובלי',/(?<!\p{L})(con|sin)(?!\p{L})/iu]].map(([l,r])=>`<span class="chip ${r.test(t)?'on':''}">${l}</span>`).join(''); };
  ta.oninput=()=>{ store.set('essay',ta.value); cov(); }; cov();
  /* nouns whose article learners often get wrong */
  const MASC='pan|queso|huevo|tomate|pollo|pescado|arroz|bocadillo|café|té|zumo|vino|postre|menú', FEM='leche|carne|fruta|manzana|naranja|ensalada|cerveza|sopa|cuenta|comida|carta|tapa|mesa';
  el.querySelector('[data-check]').onclick=()=>{
    const t=ta.value, out=[]; let m; const add=(bad,fix,why)=>out.push({bad,fix,why});
    const W=(s,f)=>new RegExp('(?<!\\p{L})'+s+'(?!\\p{L})',f||'giu');
    let r=W('(estoy|soy) (mucha |mucho )?(hambre|sed)'); while((m=r.exec(t))) add(m[0],'tengo '+(m[2]?'mucha ':'')+m[3],'רעב וצמא עם tener: tengo hambre, tengo sed.');
    r=W('quero|queres|quere|queren'); while((m=r.exec(t))) add(m[0],m[0].replace(/que/i,'quie'),'querer: e→ie, quiero, quieres, quiere.');
    r=W('prefero|preferes|prefere|preferen'); while((m=r.exec(t))) add(m[0],m[0].replace(/fer/i,'fier'),'preferir: e→ie, prefiero, prefieres, prefiere.');
    r=W('(la|una) ('+MASC+')'); while((m=r.exec(t))) add(m[0],(m[1].toLowerCase()==='la'?'el ':'un ')+m[2],m[2]+' הוא זכר.');
    r=W('(el|un) ('+FEM+')'); while((m=r.exec(t))) add(m[0],(m[1].toLowerCase()==='el'?'la ':'una ')+m[2],m[2]+' היא נקבה.');
    r=W('la agua'); while((m=r.exec(t))) add(m[0],'el agua','agua היא נקבה, אבל לפני a מוטעמת אומרים el agua.');
    r=W('mucho (agua|leche|carne|fruta|cerveza|hambre|sed)'); while((m=r.exec(t))) add(m[0],'mucha '+m[1],m[1]+' היא נקבה: mucha.');
    r=W('vino rojo'); while((m=r.exec(t))) add(m[0],'vino tinto','יין אדום = vino tinto.');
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
  openFocus(esc(s.t),{name:'התפריט',html:INTROS[1]()}); logToday();
  let okN=0,n=0;
  const T=[{stage:'האזנה · ארוחת צהריים בבר',run:tDialog}].concat(
    LQ.map(it=>({stage:'האזנה · שאלות',item:true,grp:'L',run:(el,cb)=>tListenQ(el,it,cb)})),
    [silent(()=>{},{cp:true,grp:'L'})],
    [{stage:'כתיבה · מה אני אוכל',run:tEssay}],
    PROMPTS.map(p=>({stage:'דיבור · ענו בקול',run:(el,cb)=>tAsk(el,p,cb)})),
    [{stage:'משחק תפקידים · במסעדה',run:(el,cb)=>{ el.innerHTML=`<p class="muted c" style="margin-bottom:14px">כך ייראה התרגול עם שותף השיחה: הוא המלצר, ואתם מזמינים ארוחה ומבקשים את החשבון.</p><div class="chat">${CHAT.map(([w,t,h])=>`<div class="bub ${w}"><span lang="es">${esWords(t)}</span>${h?`<small>${esc(h)}</small>`:''}</div>`).join('')}</div><div class="ract"><button class="btn pri wide" type="button" data-n>סיום</button></div>`; el.querySelector('[data-n]').onclick=()=>cb(true); }}]);
  run(T,{onAnswer:(t,ok)=>{ if(t.item&&!t.retry){ n++; if(ok) okN++; } },done:()=>{ stopDialog(); markDone('wrap'); endScreen({title:'משימות הסיכום הושלמו',stats:[[`${okN}/${n}`,'תשובות נכונות בהאזנה'],[PROMPTS.length,'שאלות שעניתם']],next:SESSIONS.find(x=>!done.has(x.id))}); }});
}
