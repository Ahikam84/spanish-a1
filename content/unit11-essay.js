function tEssay(el,cb){
  el.innerHTML=`<div class="rq" style="justify-items:stretch;text-align:start">
    <div class="big he" style="text-align:center">איך אני מרגיש/ה</div>
    <p class="muted">זה הטקסט של עומר, ויש בו כמה טעויות נפוצות. תקנו אותו, או מחקו וכתבו על עצמכם: איך אתם מרגישים היום ולמה, ואיך אתם נוסעים לעבודה או בטיול.</p>
    <textarea lang="es" spellcheck="false" aria-label="הטקסט שלך"></textarea>${keyBar()}
    <div class="chips"></div>
    <div class="issues"></div></div>
    <div class="ract"><button class="btn pri" type="button" data-check>בדיקה</button><button class="btn" type="button" data-n>המשך</button></div>`;
  const ta=el.querySelector('textarea'); ta.value=store.get('essay',SAMPLE);
  const ADJ='cansad\\p{L}*|enferm\\p{L}*|content\\p{L}*|nervios\\p{L}*|enfadad\\p{L}*|aburrid\\p{L}*|ocupad\\p{L}*|preocupad\\p{L}*|triste';
  const cov=()=>{ const t=ta.value; el.querySelector('.chips').innerHTML=[['הגוף',/cabeza|brazo|mano|pierna|pie|espalda|estómago|garganta|dientes/i],['duele',/duelen?/i],['estar + מצב',new RegExp('(estoy|estás|está|estamos|están) (muy |un poco )?('+ADJ+')','iu')],['tener',/(tengo|tienes|tiene) (mucho |mucha )?(sueño|frío|calor|fiebre|hambre|sed)/i],['תחבורה',/en (avión|tren|autobús|metro|coche|taxi)|a pie/i],['porque / pero',/(?<!\p{L})(porque|pero)(?!\p{L})/iu]].map(([l,r])=>`<span class="chip ${r.test(t)?'on':''}">${l}</span>`).join(''); };
  ta.oninput=()=>{ store.set('essay',ta.value); cov(); }; cov();
  el.querySelector('[data-check]').onclick=()=>{
    const t=ta.value, out=[]; let m; const add=(bad,fix,why)=>out.push({bad,fix,why});
    const W=(s,f)=>new RegExp('(?<!\\p{L})'+s+'(?!\\p{L})',f||'giu');
    let r=W('(me|te|le|nos|les) duelen ((el|la|mi|tu|su) \\p{L}+)'); while((m=r.exec(t))) add(m[0],m[1]+' duele '+m[2],'דבר אחד: duele.');
    r=W('(me|te|le|nos|les) duele ((los|las|mis|tus|sus) \\p{L}+)'); while((m=r.exec(t))) add(m[0],m[1]+' duelen '+m[2],'כמה דברים: duelen.');
    const EST={soy:'estoy',eres:'estás',somos:'estamos'}, TEN={estoy:'tengo',estás:'tienes',estamos:'tenemos'}, EST2={tengo:'estoy',tienes:'estás',tenemos:'estamos'};
    r=W('(soy|eres|somos) (muy |un poco )?('+ADJ+')'); while((m=r.exec(t))) add(m[0],EST[m[1].toLowerCase()]+' '+(m[2]||'')+m[3],'מצב ותחושה עם estar.');
    r=W('(estoy|estás|estamos) (mucho |muy )?(frío|calor|sueño|fiebre|hambre|sed)'); while((m=r.exec(t))) add(m[0],TEN[m[1].toLowerCase()]+' '+(m[2]?'mucho ':'')+m[3],'על אדם: tener '+m[3]+'.');
    r=W('(tengo|tienes|tenemos) (muy )?(enferm\\p{L}*|cansad\\p{L}*)'); while((m=r.exec(t))) add(m[0],EST2[m[1].toLowerCase()]+' '+(m[2]||'')+m[3],'מצב עם estar.');
    r=W('en pie'); while((m=r.exec(t))) add(m[0],'a pie','"ברגל" = a pie.');
    r=W('el mano'); while((m=r.exec(t))) add(m[0],'la mano','la mano היא נקבה.');
    r=W('(voy|vas|va|vamos|van) con (el )?(avión|tren|autobús|metro|coche|taxi)'); while((m=r.exec(t))) add(m[0],m[1]+' en '+m[3],'כלי תחבורה עם en.');
    r=W('por qué (no )?(trabajo|tengo|estoy|llueve|hace|me)'); while((m=r.exec(t))){ const before=t.slice(Math.max(0,m.index-2),m.index); if(!/¿\s*$/.test(before)) add(m[0].split(' ').slice(0,2).join(' '),'porque','בתשובה: porque, במילה אחת.'); }
    const n=t.split(/[.!?]+/).filter(s=>s.trim().length>2).length;
    el.querySelector('.issues').innerHTML=out.length?out.map(o=>`<div class="issue"><span class="fix"><s>${esc(o.bad)}</s>&nbsp;→&nbsp;<ins>${esc(o.fix)}</ins></span><span class="why">${esc(o.why)}</span></div>`).join('')
      :`<div class="issue good">לא נמצאו טעויות מהרשימה הנפוצה. ${n} משפטים.</div>`;
    const b=el.querySelector('[data-n]'); if(!out.length){ b.classList.add('pri'); el.querySelector('[data-check]').classList.remove('pri'); }
  };
  el.querySelector('[data-n]').onclick=()=>cb(true);
}
