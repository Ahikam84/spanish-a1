function tCulture(el,cb){
  el.innerHTML=`<div class="capsule">
    <h3>רגע של תרבות · <span lang="es" class="es">El horario español</span></h3>
    <p class="muted">בספרד היום "זז" כשעתיים מאוחר יותר מאשר בישראל. הארוחה הגדולה היא בצהריים, וארוחת הערב מאוחרת וקלה יותר.</p>
    <div class="tbl"><table><thead><tr><th>ארוחה</th><th>בספרדית</th><th>שעה</th></tr></thead><tbody>
      <tr><td>ארוחת בוקר קלה</td><td lang="es">el desayuno</td><td>7:00–9:00</td></tr>
      <tr><td>הפסקת קפה</td><td lang="es">el almuerzo</td><td>11:00</td></tr>
      <tr><td>ארוחת הצהריים, הגדולה</td><td lang="es">la comida</td><td>14:00–15:30</td></tr>
      <tr><td>משהו קטן אחר הצהריים</td><td lang="es">la merienda</td><td>18:00</td></tr>
      <tr><td>ארוחת הערב</td><td lang="es">la cena</td><td>21:00–22:30</td></tr></tbody></table></div>
    <p class="note">הרבה חנויות קטנות נסגרות בצהריים ונפתחות שוב אחרי חמש. ה-<span lang="es" class="es">siesta</span> פחות נפוצה ממה שחושבים, אבל ההפסקה הארוכה בצהריים קיימת. באמריקה הלטינית השעות קרובות יותר לשלנו.</p>
  </div><div class="ract"><button class="btn pri wide" type="button" data-n>הבנתי</button></div>`;
  el.querySelector('[data-n]').onclick=()=>cb(true);
}
