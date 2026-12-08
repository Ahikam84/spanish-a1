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
