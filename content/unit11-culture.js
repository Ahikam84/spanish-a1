function tCulture(el,cb){
  el.innerHTML=`<div class="capsule">
    <h3>רגע של תרבות · <span lang="es" class="es">De viaje por España</span></h3>
    <p class="muted">כמה דברים שכדאי לדעת לפני נסיעה לספרד:</p>
    <div class="tbl"><table><thead><tr><th>מה</th><th>בספרדית</th><th>מה כדאי לדעת</th></tr></thead><tbody>
      <tr><td>רכבת מהירה</td><td lang="es">el AVE</td><td>מדריד–ברצלונה בשעתיים וחצי. קונים כרטיס מראש באתר של Renfe</td></tr>
      <tr><td>בית מרקחת תורן</td><td lang="es">la farmacia de guardia</td><td>שלט עם צלב ירוק. בלילה תמיד יש אחד פתוח בעיר</td></tr>
      <tr><td>מספר חירום</td><td lang="es">el 112</td><td>משטרה, אמבולנס וכיבוי אש, כמו בכל אירופה</td></tr>
      <tr><td>כרטיס למטרו</td><td lang="es">la tarjeta de transporte</td><td>טוענים עליו נסיעות, כמו רב-קו</td></tr></tbody></table></div>
    <p class="note">בבתי המרקחת בספרד הרוקחים נותנים עצות על תרופות פשוטות, ואפשר לשאול אותם לפני שהולכים לרופא: <span lang="es" class="es">¿Qué me recomienda para el dolor de garganta?</span></p>
  </div><div class="ract"><button class="btn pri wide" type="button" data-n>הבנתי</button></div>`;
  el.querySelector('[data-n]').onclick=()=>cb(true);
}
