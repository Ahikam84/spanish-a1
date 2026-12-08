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
