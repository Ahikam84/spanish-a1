/* ---------- unit 7: lesson extras ---------- */
function tCulture(el,cb){
  el.innerHTML=`<div class="capsule">
    <h3>רגע של תרבות · <span lang="es" class="es">De compras en España</span></h3>
    <p class="muted">כמה דברים שכדאי לדעת לפני שקונים בספרד:</p>
    <div class="tbl"><table><thead><tr><th>מה</th><th>בספרדית</th><th>מתי ואיך</th></tr></thead><tbody>
      <tr><td>מבצעי סוף עונה</td><td lang="es">las rebajas</td><td>מ-7 בינואר ומתחילת יולי</td></tr>
      <tr><td>שוק פשפשים במדריד</td><td lang="es">El Rastro</td><td>בימי ראשון בבוקר</td></tr>
      <tr><td>חנויות קטנות</td><td lang="es">el comercio</td><td>לרוב סגורות בין 14:00 ל-17:00</td></tr>
      <tr><td>ביום ראשון</td><td lang="es">el domingo</td><td>רוב החנויות סגורות</td></tr></tbody></table></div>
    <p class="note">בחנויות המחיר קבוע ולא מתמקחים. המידות כמו באירופה: מידה 38 בבגדים לנשים, ובנעליים <span lang="es" class="es">el número 40</span>. וכשהמוכר/ת שואל/ת <span lang="es" class="es">¿Le envuelvo para regalo?</span>, זו הצעה לעטוף כמתנה.</p>
  </div><div class="ract"><button class="btn pri wide" type="button" data-n>הבנתי</button></div>`;
  el.querySelector('[data-n]').onclick=()=>cb(true);
}
function exTasks(li){
  const ex=PRACTICE[li].map(itemTask);
  return li===1 ? ex.concat([{stage:'תרבות',run:tCulture}],CQ.map(itemTask)) : ex;
}

/* ---------- unit 7: wrap-up ---------- */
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
  el.innerHTML=`<div class="rq"><div class="big he">מתנה לאמא</div>
    <p class="muted c">נועה מחפשת מתנה, וקרלוס עוזר לה. האזינו, ואחר כך ענו על כמה שאלות. כדאי לשים לב למחירים.</p>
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
    <div class="big he" style="text-align:center">יוצאים לקניות</div>
    <p class="muted">זה הטקסט של עומר, ויש בו כמה טעויות נפוצות. תקנו אותו, או מחקו וכתבו על עצמכם: מה אתם לובשים היום, מה אתם רוצים לקנות, כמה זה עולה ואיך אתם משלמים.</p>
    <textarea lang="es" spellcheck="false" aria-label="הטקסט שלך"></textarea>${keyBar()}
    <div class="chips"></div>
    <div class="issues"></div></div>
    <div class="ract"><button class="btn pri" type="button" data-check>בדיקה</button><button class="btn" type="button" data-n>המשך</button></div>`;
  const ta=el.querySelector('textarea'); ta.value=store.get('essay',SAMPLE);
  const cov=()=>{ const t=ta.value; el.querySelector('.chips').innerHTML=[['בגדים',/camis|falda|vestido|jersey|chaqueta|abrigo|pantal|vaquero|zapat|bolso|ropa/i],['צבעים',/roj|azul|verde|amarill|negr|blanc|gris|marr/i],['מחיר',/cuest|euro|precio|caro|cara|barat/i],['este / ese',/(?<!\p{L})(este|esta|estos|estas|ese|esa|esos|esas)(?!\p{L})/iu],['queda',/qued/i],['תשלום',/pag|tarjeta|efectivo/i]].map(([l,r])=>`<span class="chip ${r.test(t)?'on':''}">${l}</span>`).join(''); };
  ta.oninput=()=>{ store.set('essay',ta.value); cov(); }; cov();
  /* nouns by gender and number, and the colours that change with them */
  const FS='camisa|camiseta|falda|chaqueta|ropa|tienda|talla', MS='jersey|vestido|abrigo|bolso|precio', MP='zapatos|pantalones|vaqueros', FP='zapatillas|camisas|camisetas|faldas';
  const COL='rojo|roja|rojos|rojas|negro|negra|negros|negras|blanco|blanca|blancos|blancas|amarillo|amarilla|amarillos|amarillas';
  const form=(c,g,pl)=>{ const st=c.replace(/(o|a|os|as)$/,''); return st+(g==='m'?'o':'a')+(pl?'s':''); };
  const pl2=c=>/[aeiouáéó]$/.test(c)?c+'s':c.replace('ó','o')+'es';
  el.querySelector('[data-check]').onclick=()=>{
    const t=ta.value, out=[]; let m; const add=(bad,fix,why)=>out.push({bad,fix,why});
    const W=(s,f)=>new RegExp('(?<!\\p{L})'+s+'(?!\\p{L})',f||'giu');
    for(const [nouns,g,pl,why] of [[FS,'f',0,'נקבה'],[MS,'m',0,'זכר'],[MP,'m',1,'זכר רבים'],[FP,'f',1,'נקבה רבים']]){
      let r=W('('+nouns+') ('+COL+')'); while((m=r.exec(t))){ const fx=form(m[2].toLowerCase(),g,pl); if(fx!==m[2].toLowerCase()) add(m[0],m[1]+' '+fx,m[1]+' '+why+': '+fx+'.'); }
      if(pl){ r=W('('+nouns+') (azul|verde|gris|marrón)'); while((m=r.exec(t))) add(m[0],m[1]+' '+pl2(m[2].toLowerCase()),'ברבים גם הצבע ברבים: '+pl2(m[2].toLowerCase())+'.'); }
    }
    let r=W('(este|ese) ('+FS+')'); while((m=r.exec(t))) add(m[0],m[1].replace(/e$/,'a')+' '+m[2],m[2]+' היא נקבה: '+m[1].replace(/e$/,'a')+'.');
    r=W('(esta|esa) ('+MS+')'); while((m=r.exec(t))) add(m[0],m[1].replace(/a$/,'e')+' '+m[2],m[2]+' הוא זכר: '+m[1].replace(/a$/,'e')+'.');
    r=W('(los|las|estos|estas|esos|esas|unos|unas) ('+MP+'|'+FP+')( \\p{L}+)? cuesta'); while((m=r.exec(t))) add(m[0],m[0].replace(/cuesta$/,'cuestan'),'ברבים: cuestan.');
    r=W('(un|una) (otro|otra)'); while((m=r.exec(t))) add(m[0],m[2],'otro / otra בלי un.');
    r=W('cinco ?cientos'); while((m=r.exec(t))) add(m[0],'quinientos','500 = quinientos.');
    r=W('siete ?cientos'); while((m=r.exec(t))) add(m[0],'setecientos','700 = setecientos.');
    r=W('nueve ?cientos'); while((m=r.exec(t))) add(m[0],'novecientos','900 = novecientos.');
    r=W('un mil'); while((m=r.exec(t))) add(m[0],'mil','mil בלי un.');
    r=W('cien (y )?(uno|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|veinte|treinta|cuarenta|cincuenta|sesenta|setenta|ochenta|noventa)'); while((m=r.exec(t))) add(m[0],'ciento '+m[2],'מ-101: ciento.');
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
  openFocus(esc(s.t),{name:'הצבעים',html:INTROS[0]()}); logToday();
  let okN=0,n=0;
  const T=[{stage:'האזנה · מתנה לאמא',run:tDialog}].concat(
    LQ.map(it=>({stage:'האזנה · שאלות',item:true,grp:'L',run:(el,cb)=>tListenQ(el,it,cb)})),
    [silent(()=>{},{cp:true,grp:'L'})],
    [{stage:'כתיבה · יוצאים לקניות',run:tEssay}],
    PROMPTS.map(p=>({stage:'דיבור · ענו בקול',run:(el,cb)=>tAsk(el,p,cb)})),
    [{stage:'משחק תפקידים · בחנות בגדים',run:(el,cb)=>{ el.innerHTML=`<p class="muted c" style="margin-bottom:14px">כך ייראה התרגול עם שותף השיחה: הוא המוכר, ואתם מחפשים בגד, שואלים על המידה והמחיר ומשלמים.</p><div class="chat">${CHAT.map(([w,t,h])=>`<div class="bub ${w}"><span lang="es">${esWords(t)}</span>${h?`<small>${esc(h)}</small>`:''}</div>`).join('')}</div><div class="ract"><button class="btn pri wide" type="button" data-n>סיום</button></div>`; el.querySelector('[data-n]').onclick=()=>cb(true); }}]);
  run(T,{onAnswer:(t,ok)=>{ if(t.item&&!t.retry){ n++; if(ok) okN++; } },done:()=>{ stopDialog(); markDone('wrap'); endScreen({title:'משימות הסיכום הושלמו',stats:[[`${okN}/${n}`,'תשובות נכונות בהאזנה'],[PROMPTS.length,'שאלות שעניתם']],next:SESSIONS.find(x=>!done.has(x.id))}); }});
}
