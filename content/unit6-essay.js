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
