function tCulture(el,cb){
  el.innerHTML=`<div class="capsule">
    <h3>רגע של תרבות · <span lang="es" class="es">Las fiestas del año</span></h3>
    <p class="muted">כמה תאריכים שכל ספרדי מכיר:</p>
    <div class="tbl"><table><thead><tr><th>תאריך</th><th>בספרדית</th><th>מה עושים</th></tr></thead><tbody>
      <tr><td>31.12</td><td lang="es">Nochevieja</td><td>בחצות אוכלים 12 ענבים, אחד בכל צלצול</td></tr>
      <tr><td>6.1</td><td lang="es">Día de Reyes</td><td>שלושת המלכים מביאים מתנות לילדים</td></tr>
      <tr><td>מרץ–אפריל</td><td lang="es">Semana Santa</td><td>תהלוכות ברחובות, וחופשה לכולם</td></tr>
      <tr><td>7.7</td><td lang="es">San Fermín</td><td>פמפלונה: ריצה עם השוורים ומסיבה של שבוע</td></tr>
      <tr><td>אוגוסט</td><td lang="es">las vacaciones</td><td>חצי מדינה בחופשה, הרבה חנויות סגורות</td></tr></tbody></table></div>
    <p class="note">ובחצי הדרומי של העולם הכול הפוך: בארגנטינה ובצ'ילה חג המולד בקיץ, וחופשת הקיץ בינואר.</p>
  </div><div class="ract"><button class="btn pri wide" type="button" data-n>הבנתי</button></div>`;
  el.querySelector('[data-n]').onclick=()=>cb(true);
}
