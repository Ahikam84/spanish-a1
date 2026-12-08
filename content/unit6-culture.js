function tCulture(el,cb){
  el.innerHTML=`<div class="capsule">
    <h3>רגע של תרבות · <span lang="es" class="es">El menú del día y las tapas</span></h3>
    <p class="muted">בצהרי ימי חול כמעט כל מסעדה בספרד מציעה <span lang="es" class="es">menú del día</span>: ארוחה מלאה במחיר קבוע, בדרך כלל 12–16 יורו.</p>
    <div class="tbl"><table><thead><tr><th>מה כלול</th><th>בספרדית</th><th>לדוגמה</th></tr></thead><tbody>
      <tr><td>מנה ראשונה</td><td lang="es">de primero</td><td lang="es">ensalada, sopa, gazpacho</td></tr>
      <tr><td>מנה עיקרית</td><td lang="es">de segundo</td><td lang="es">pollo, pescado, carne</td></tr>
      <tr><td>קינוח או קפה</td><td lang="es">de postre</td><td lang="es">fruta, flan, café</td></tr>
      <tr><td>לחם ושתייה</td><td lang="es">pan y bebida</td><td lang="es">agua, vino, cerveza</td></tr></tbody></table></div>
    <p class="note">בערב יוצאים ל-<span lang="es" class="es">tapas</span>: עוברים מבר לבר, ובכל אחד שותים משהו קטן ואוכלים מנה קטנה. בגרנדה ובלאון ה-<span lang="es" class="es">tapa</span> מגיעה חינם עם המשקה. טיפ למלצר לא חובה: משאירים את העודף או בערך 5%.</p>
  </div><div class="ract"><button class="btn pri wide" type="button" data-n>הבנתי</button></div>`;
  el.querySelector('[data-n]').onclick=()=>cb(true);
}
