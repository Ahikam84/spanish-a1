/* ---------- unit 8: lesson extras ---------- */
function tCulture(el,cb){
  el.innerHTML=`<div class="capsule">
    <h3>רגע של תרבות · <span lang="es" class="es">El ocio en España</span></h3>
    <p class="muted">בספרד הזמן הפנוי קורה בעיקר בחוץ: ברחוב, בכיכר ובבר, עם חברים ומשפחה.</p>
    <div class="tbl"><table><thead><tr><th>מה</th><th>בספרדית</th><th>מה עושים</th></tr></thead><tbody>
      <tr><td>טיול ערב ברחוב</td><td lang="es">el paseo</td><td>מסתובבים במרכז העיר, לרוב לפני ארוחת הערב</td></tr>
      <tr><td>הכדורגל</td><td lang="es">El Clásico</td><td>ריאל מדריד מול ברצלונה, כל המדינה צופה</td></tr>
      <tr><td>חגיגות העיר</td><td lang="es">las fiestas</td><td>לכל עיר וכפר יש שבוע של מוזיקה, ריקודים ואוכל</td></tr>
      <tr><td>אחר הצהריים של ראשון</td><td lang="es">el vermut</td><td>משקה ונשנוש עם חברים לפני הצהריים</td></tr></tbody></table></div>
    <p class="note">כששואלים ספרדי <span lang="es" class="es">¿De qué equipo eres?</span>, שואלים איזו קבוצה הוא אוהד. זו שאלה רצינית!</p>
  </div><div class="ract"><button class="btn pri wide" type="button" data-n>הבנתי</button></div>`;
  el.querySelector('[data-n]').onclick=()=>cb(true);
}
function exTasks(li){
  const ex=PRACTICE[li].map(itemTask);
  return li===2 ? ex.concat([{stage:'תרבות',run:tCulture}],CQ.map(itemTask)) : ex;
}

/* ---------- unit 8: wrap-up ---------- */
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
  el.innerHTML=`<div class="rq"><div class="big he">מה עושים בסוף השבוע?</div>
    <p class="muted c">קרלוס ונועה מספרים מה הם אוהבים לעשות. האזינו, ואחר כך ענו על כמה שאלות. כדאי לשים לב מי אוהב מה.</p>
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
    <div class="big he" style="text-align:center">הזמן הפנוי שלי</div>
    <p class="muted">זה הטקסט של עומר, ויש בו כמה טעויות נפוצות. תקנו אותו, או מחקו וכתבו על עצמכם: מה אתם עושים בזמן הפנוי, מה אתם אוהבים ומה לא, ואיזה ספורט אתם עושים.</p>
    <textarea lang="es" spellcheck="false" aria-label="הטקסט שלך"></textarea>${keyBar()}
    <div class="chips"></div>
    <div class="issues"></div></div>
    <div class="ract"><button class="btn pri" type="button" data-check>בדיקה</button><button class="btn" type="button" data-n>המשך</button></div>`;
  const ta=el.querySelector('textarea'); ta.value=store.get('essay',SAMPLE);
  const cov=()=>{ const t=ta.value; el.querySelector('.chips').innerHTML=[['תחביבים',/escuch|ver |veo|cine|bail|cant|cocin|pase|viaj|nad|corr|guitarra|fotos|dibuj|videojuegos|deporte|leer|leo/i],['gusta',/(me|te|le|nos|les) gusta(?!n)/i],['gustan',/(me|te|le|nos|les) gustan/i],['encanta',/encanta/i],['jugar',/jueg|jugamos|jugar/i],['ir',/(?<!\p{L})(voy|vas|va|vamos|van)(?!\p{L})/iu]].map(([l,r])=>`<span class="chip ${r.test(t)?'on':''}">${l}</span>`).join(''); };
  ta.oninput=()=>{ store.set('essay',ta.value); cov(); }; cov();
  const SP='fútbol|tenis|baloncesto|voleibol|golf|pádel';
  el.querySelector('[data-check]').onclick=()=>{
    const t=ta.value, out=[]; let m; const add=(bad,fix,why)=>out.push({bad,fix,why});
    const W=(s,f)=>new RegExp('(?<!\\p{L})'+s+'(?!\\p{L})',f||'giu');
    let r=W('(yo gusto|gusto (el|la|los|las|bailar|cantar|leer|cocinar|correr|nadar|viajar|pasear|jugar|ver))'); while((m=r.exec(t))) add(m[0],'me gusta','"אני אוהב/ת" = me gusta. הדבר הוא שמוצא חן.');
    r=W('(tú gustas|gustas (el|la|los|las))'); while((m=r.exec(t))) add(m[0],'te gusta','"אתה אוהב" = te gusta.');
    r=W('(me|te|le|nos|les) gusta ((los|las|mis|tus|sus) \\p{L}+)'); while((m=r.exec(t))) add(m[0],m[1]+' gustan '+m[2],'עם רבים: gustan.');
    r=W('(me|te|le|nos|les) gustan ((el|la|un|una) \\p{L}+|bailar|cantar|leer|cocinar|correr|nadar|viajar|pasear|jugar|ver)'); while((m=r.exec(t))) add(m[0],m[1]+' gusta '+m[2],'עם יחיד או פועל: gusta.');
    r=W('(encantan?) mucho'); while((m=r.exec(t))) add(m[0],m[1],'me encanta כבר חזק: בלי mucho.');
    r=W('(jugo|jugas|juga|jugan) (al|a la|a los|con)'); while((m=r.exec(t))) add(m[0],m[1].replace(/^jug/i,'jueg')+' '+m[2],'jugar: u→ue, juego, juegas, juega, juegan.');
    r=W('(juego|juegas|juega|jugamos|juegan|jugar) ('+SP+')'); while((m=r.exec(t))) add(m[0],m[1]+' al '+m[2],'jugar a + ספורט: al '+m[2]+'.');
    r=W('jugar (el|la) (piano|guitarra|violín|batería)'); while((m=r.exec(t))) add(m[0],'tocar '+m[1]+' '+m[2],'כלי נגינה: tocar.');
    r=/(^|[.!?¡¿]\s*)(Mi|Tu|Su) (\p{L}+) (no )?(le|les) gust/gu; while((m=r.exec(t))) add(m[2]+' '+m[3]+' '+(m[4]||'')+m[5],'A '+m[2].toLowerCase()+' '+m[3]+' '+(m[4]||'')+m[5],'עם gustar ושם של אדם: A mi hermana le gusta…');
    r=W('yo (también|tampoco)'); while((m=r.exec(t))){ const before=t.slice(Math.max(0,m.index-60),m.index); if(/gust|encant/i.test(before)) add(m[0],'a mí '+m[1],'בתגובה ל-gustar: a mí '+m[1]+'.'); }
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
  openFocus(esc(s.t),{name:'gustar',html:INTROS[1]()}); logToday();
  let okN=0,n=0;
  const T=[{stage:'האזנה · סוף השבוע',run:tDialog}].concat(
    LQ.map(it=>({stage:'האזנה · שאלות',item:true,grp:'L',run:(el,cb)=>tListenQ(el,it,cb)})),
    [silent(()=>{},{cp:true,grp:'L'})],
    [{stage:'כתיבה · הזמן הפנוי שלי',run:tEssay}],
    PROMPTS.map(p=>({stage:'דיבור · ענו בקול',run:(el,cb)=>tAsk(el,p,cb)})),
    [{stage:'משחק תפקידים · חבר חדש',run:(el,cb)=>{ el.innerHTML=`<p class="muted c" style="margin-bottom:14px">כך ייראה התרגול עם שותף השיחה: הוא חבר חדש, ואתם מספרים זה לזה מה אתם אוהבים לעשות.</p><div class="chat">${CHAT.map(([w,t,h])=>`<div class="bub ${w}"><span lang="es">${esWords(t)}</span>${h?`<small>${esc(h)}</small>`:''}</div>`).join('')}</div><div class="ract"><button class="btn pri wide" type="button" data-n>סיום</button></div>`; el.querySelector('[data-n]').onclick=()=>cb(true); }}]);
  run(T,{onAnswer:(t,ok)=>{ if(t.item&&!t.retry){ n++; if(ok) okN++; } },done:()=>{ stopDialog(); markDone('wrap'); endScreen({title:'משימות הסיכום הושלמו',stats:[[`${okN}/${n}`,'תשובות נכונות בהאזנה'],[PROMPTS.length,'שאלות שעניתם']],next:SESSIONS.find(x=>!done.has(x.id))}); }});
}
