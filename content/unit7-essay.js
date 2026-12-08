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
