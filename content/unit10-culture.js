function tCulture(el,cb){
  el.innerHTML=`<div class="capsule">
    <h3>רגע של תרבות · <span lang="es" class="es">Quedar con amigos</span></h3>
    <p class="muted">איך קובעים ויוצאים עם חברים בספרד:</p>
    <div class="tbl"><table><thead><tr><th>מה אומרים</th><th>בספרדית</th><th>מה זה אומר</th></tr></thead><tbody>
      <tr><td>"אני מזמין/ה"</td><td lang="es">Te invito.</td><td>אני משלם/ת. בפעם הבאה תורך</td></tr>
      <tr><td>כל אחד משלם חצי</td><td lang="es">pagamos a medias</td><td>כשנפגשים שניים</td></tr>
      <tr><td>כל אחד שם בקופה</td><td lang="es">pagar a escote</td><td>בקבוצה גדולה</td></tr>
      <tr><td>"נשתה משהו?"</td><td lang="es">¿Tomamos algo?</td><td>ההזמנה הכי נפוצה: קפה, בירה או מיץ</td></tr></tbody></table></div>
    <p class="note">ארוחת ערב עם חברים מתחילה ב-21:00 או 22:00, ומסיבה לא מתחילה לפני חצות. לפגישה של עבודה מגיעים בזמן, אבל ליציאה עם חברים זה בסדר להגיע 10–15 דקות אחרי השעה.</p>
  </div><div class="ract"><button class="btn pri wide" type="button" data-n>הבנתי</button></div>`;
  el.querySelector('[data-n]').onclick=()=>cb(true);
}
