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
