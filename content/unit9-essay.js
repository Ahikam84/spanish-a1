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
