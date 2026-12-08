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
