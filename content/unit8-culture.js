function tCulture(el,cb){
  el.innerHTML=`<div class="capsule">
    <h3>רגע של תרבות · <span lang="es" class="es">El ocio en España</span></h3>
    <p class="muted">בספרד הזמן הפנוי קורה בעיקר בחוץ: ברחוב, בכיכר ובבר, עם חברים ומשפחה.</p>
    <div class="tbl"><table><thead><tr><th>מה</th><th>בספרדית</th><th>מה עושים</th></tr></thead><tbody>
      <tr><td>טיול ערב ברחוב</td><td lang="es">el paseo</td><td>מסתובבים במרכז העיר, לרוב לפני ארוחת הערב</td></tr>
      <tr><td>הכדורגל</td><td lang="es">El Clásico</td><td>ריאל מדריד מול ברצלונה, כל המדינה צופה</td></tr>
      <tr><td>חגיגות העיר</td><td lang="es">las fiestas</td><td>לכל עיר וכפר יש שבוע של מוזיקה, ריקודים ואוכל</td></tr>
      <tr><td>אחר הצהריים של ראשון</td><td lang="es">el vermut</td><td>משקה ונשנוש עם חברים לפני הצהריים</td></tr></tbody></table></div>
    <p class="note">כששואלים ספרדי <span lang="es" class="es">¿De qué equipo eres?</span>, שואלים איזו קבוצה הוא אוהד. זו שאלה רצינית!</p>
  </div><div class="ract"><button class="btn pri wide" type="button" data-n>הבנתי</button></div>`;
  el.querySelector('[data-n]').onclick=()=>cb(true);
}
