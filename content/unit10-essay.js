function tEssay(el,cb){
  el.innerHTML=`<div class="rq" style="justify-items:stretch;text-align:start">
    <div class="big he" style="text-align:center">התוכניות שלי</div>
    <p class="muted">זה הטקסט של עומר, ויש בו כמה טעויות נפוצות. תקנו אותו, או מחקו וכתבו על עצמכם: מה אתם הולכים לעשות בסוף השבוע, ותזמינו חבר/ה לבוא איתכם.</p>
    <textarea lang="es" spellcheck="false" aria-label="הטקסט שלך"></textarea>${keyBar()}
    <div class="chips"></div>
    <div class="issues"></div></div>
    <div class="ract"><button class="btn pri" type="button" data-check>בדיקה</button><button class="btn" type="button" data-n>המשך</button></div>`;
  const ta=el.querySelector('textarea'); ta.value=store.get('essay',SAMPLE);
  const cov=()=>{ const t=ta.value; el.querySelector('.chips').innerHTML=[['ir a',/(?<!\p{L})(voy|vas|va|vamos|van) a \p{L}+(ar|er|ir)(?!\p{L})/iu],['מתי',/esta (tarde|noche)|este fin de semana|mañana|el (lunes|martes|miércoles|jueves|viernes|sábado|domingo)|próxim/i],['מזמינים',/quieres|te apetece|por qué no|quedamos|te invito/i],['עונים',/vale|claro|genial|lo siento|no puedo|buena idea/i],['tener que',/(tengo|tienes|tiene|tenemos|tienen) que/i],['poder',/(puedo|puedes|puede|podemos|pueden)(?!\p{L})/iu]].map(([l,r])=>`<span class="chip ${r.test(t)?'on':''}">${l}</span>`).join(''); };
  ta.oninput=()=>{ store.set('essay',ta.value); cov(); }; cov();
  const PEOPLE='abuel\\p{L}*|padres|madre|padre|herman\\p{L}*|amig\\p{L}*|hij\\p{L}*|prim\\p{L}*|tí[oa]s?|novi[oa]s?';
  el.querySelector('[data-check]').onclick=()=>{
    const t=ta.value, out=[]; let m; const add=(bad,fix,why)=>out.push({bad,fix,why});
    const W=(s,f)=>new RegExp('(?<!\\p{L})'+s+'(?!\\p{L})',f||'giu');
    let r=W('(voy|vas|va|vamos|vais|van) (\\p{L}+(ar|er|ir))'); while((m=r.exec(t))) add(m[0],m[1]+' a '+m[2],'עתיד קרוב: ir + a + פועל.');
    r=W('(tengo|tienes|tiene|tenemos|tienen) (\\p{L}+(ar|er|ir))'); while((m=r.exec(t))) add(m[0],m[1]+' que '+m[2],'"צריך ל…" = tener que + פועל.');
    r=W('no pudo'); while((m=r.exec(t))) add(m[0],'no puedo','"אני לא יכול/ה" = no puedo (pudo זה עבר).');
    r=W('(visitar|visito|visitas|visita|visitamos|ver|veo|llamar|llamo|invitar|invito) ((mis|mi|tu|tus|su|sus) ('+PEOPLE+'))'); while((m=r.exec(t))) add(m[0],m[1]+' a '+m[2],'לפני אדם: '+m[1]+' a.');
    r=W('(quieres|quiere|quiero|puedes|puede|puedo|tengo que|vas a|voy a|vamos a) a (\\p{L}+(ar|er|ir))'); while((m=r.exec(t))) add(m[0],m[1]+' '+m[2],'כאן בלי a נוסף.');
    r=W('a (cine|parque|museo|concierto|teatro|bar|gimnasio|centro)'); while((m=r.exec(t))) add(m[0],'al '+m[1],'a + el = al.');
    r=W('(después|antes) de el'); while((m=r.exec(t))) add(m[0],m[1]+' del','de + el = del.');
    const n=t.split(/[.!?]+/).filter(s=>s.trim().length>2).length;
    el.querySelector('.issues').innerHTML=out.length?out.map(o=>`<div class="issue"><span class="fix"><s>${esc(o.bad)}</s>&nbsp;→&nbsp;<ins>${esc(o.fix)}</ins></span><span class="why">${esc(o.why)}</span></div>`).join('')
      :`<div class="issue good">לא נמצאו טעויות מהרשימה הנפוצה. ${n} משפטים.</div>`;
    const b=el.querySelector('[data-n]'); if(!out.length){ b.classList.add('pri'); el.querySelector('[data-check]').classList.remove('pri'); }
  };
  el.querySelector('[data-n]').onclick=()=>cb(true);
}
