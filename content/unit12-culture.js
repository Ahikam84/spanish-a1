function tCulture(el,cb){
  el.innerHTML=`<div class="capsule">
    <h3>לקראת המבחן · <span lang="es" class="es">El examen DELE A1</span></h3>
    <p class="muted">DELE הוא מבחן רשמי של מכון סרוונטס, והתעודה תקפה לכל החיים. מבחן A1 נמשך כשלוש שעות, והוא בנוי מארבעה חלקים:</p>
    <div class="tbl"><table><thead><tr><th>חלק</th><th>בספרדית</th><th>מה עושים</th></tr></thead><tbody>
      <tr><td>הבנת הנקרא</td><td lang="es">Comprensión de lectura</td><td>מיילים, מודעות ושלטים קצרים</td></tr>
      <tr><td>הבנת הנשמע</td><td lang="es">Comprensión auditiva</td><td>שיחות והודעות קצרות, כל אחת פעמיים</td></tr>
      <tr><td>הבעה בכתב</td><td lang="es">Expresión escrita</td><td>טופס, ומייל קצר של 20–30 מילים</td></tr>
      <tr><td>הבעה בעל פה</td><td lang="es">Expresión oral</td><td>הצגה עצמית, נושא קצר ושיחה עם הבוחן</td></tr></tbody></table></div>
    <p class="note">כדי לעבור צריך 60 נקודות מתוך 100, ולפחות 30 בכל צמד: קריאה וכתיבה, שמיעה ודיבור. משימות הסיכום של היחידה הזו בנויות באותו סדר.</p>
  </div><div class="ract"><button class="btn pri wide" type="button" data-n>הבנתי</button></div>`;
  el.querySelector('[data-n]').onclick=()=>cb(true);
}
/* reading task: the e-mail, then its questions */
function tRead(el,cb){
  el.innerHTML=`<div class="rq"><div class="big he">מייל מלוסיה</div>
    <p class="muted c">קראו את המייל. אפשר ללחוץ על מילה כדי לראות מה היא אומרת.</p>
    <div class="dlg">${READ.map(t=>`<p><span lang="es">${esWords(t)}</span></p>`).join('')}</div></div>
    <div class="ract"><button class="btn pri wide" type="button" data-n>לשאלות</button></div>`;
  el.querySelector('[data-n]').onclick=()=>cb(true);
}
function tReadQ(el,it,cb){
  tItem(el,it,cb);
  const rq=el.querySelector('.rq'); const d=document.createElement('details'); d.className='more';
  d.innerHTML=`<summary>המייל</summary><div class="dlg">${READ.map(t=>`<p lang="es">${esc(t)}</p>`).join('')}</div>`; rq.appendChild(d);
}
/* writing, task 1 of the DELE A1: fill in a registration form */
const FORM=[
 ['nombre','Nombre','שם פרטי','Dana'],
 ['apellidos','Apellidos','שמות משפחה','Levi Cohen'],
 ['nacionalidad','Nacionalidad','לאום','israelí'],
 ['edad','Edad','גיל','30'],
 ['profesion','Profesión','מקצוע','ingeniera'],
 ['ciudad','Ciudad','עיר מגורים','Haifa'],
 ['correo','Correo electrónico','מייל','dana@correo.com'],
 ['idiomas','Idiomas que hablas','שפות שאתם מדברים','hebreo, inglés y un poco de español'],
 ['porque','¿Por qué estudias español?','למה אתם לומדים ספרדית?','Porque me encanta viajar y quiero vivir en España.']];
function tForm(el,cb){
  const saved=store.get('form',{});
  el.innerHTML=`<div class="rq" style="justify-items:stretch;text-align:start">
    <div class="big he" style="text-align:center">טופס הרשמה</div>
    <p class="muted">כמו במשימה הראשונה בחלק הכתיבה של המבחן: אתם נרשמים לקורס קיץ בספרדית בסלמנקה. מלאו את הטופס בספרדית, על עצמכם.</p>
    <div class="dlg" style="display:grid;gap:10px"><b lang="es" style="color:var(--ink)">Curso de verano · Salamanca · Formulario de inscripción</b>
    ${FORM.map(([k,es,he,ph])=>`<label style="display:grid;gap:4px"><span><span lang="es">${es}</span> <small class="muted" dir="rtl">· ${he}</small></span><input type="text" lang="es" dir="ltr" data-k="${k}" placeholder="${esc(ph)}" value="${esc(saved[k]||'')}"></label>`).join('')}</div>
    <div class="issues"></div></div>
    <div class="ract"><button class="btn pri" type="button" data-check>בדיקה</button><button class="btn" type="button" data-n>המשך</button></div>`;
  const ins=[...el.querySelectorAll('input[data-k]')];
  ins.forEach(i=>i.oninput=()=>{ const v={}; ins.forEach(x=>v[x.dataset.k]=x.value); store.set('form',v); });
  el.querySelector('[data-check]').onclick=()=>{
    const v={}; ins.forEach(x=>v[x.dataset.k]=x.value.trim()); const out=[];
    FORM.forEach(([k,es])=>{ if(!v[k]) out.push(`חסר: <span lang="es">${es}</span>`); });
    if(v.nacionalidad&&/^[A-ZÁÉÍÓÚÑ]/.test(v.nacionalidad)) out.push(`לאומים כותבים באות קטנה: <span lang="es">${esc(v.nacionalidad.toLowerCase())}</span>`);
    if(v.idiomas&&/(^|[\s,])(Hebreo|Inglés|Español|Árabe|Ruso|Francés)/.test(v.idiomas)) out.push('גם שפות כותבים באות קטנה: <span lang="es">hebreo, inglés</span>');
    if(v.edad&&!/^\d{1,3}( años)?$/i.test(v.edad)&&!/años/i.test(v.edad)) out.push('בגיל כותבים מספר, למשל <span lang="es">30</span>');
    if(v.correo&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.correo)) out.push('המייל לא נראה תקין. @ = <span lang="es">arroba</span>');
    if(v.porque){ const n=(v.porque.match(/\p{L}+/gu)||[]).length; if(n<5) out.push('בשאלה האחרונה כתבו משפט שלם, לפחות 5 מילים'); if(/^por qué/i.test(v.porque)) out.push('בתשובה: <span lang="es">porque</span>, במילה אחת'); }
    el.querySelector('.issues').innerHTML=out.length?out.map(o=>`<div class="issue"><span class="why">${o}</span></div>`).join(''):`<div class="issue good">הטופס מלא ונראה תקין.</div>`;
    const b=el.querySelector('[data-n]'); if(!out.length){ b.classList.add('pri'); el.querySelector('[data-check]').classList.remove('pri'); }
  };
  el.querySelector('[data-n]').onclick=()=>cb(true);
}
