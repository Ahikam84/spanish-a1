function tCulture(el,cb){
  el.innerHTML=`<div class="capsule">
    <h3>רגע של תרבות · <span lang="es" class="es">De compras en España</span></h3>
    <p class="muted">כמה דברים שכדאי לדעת לפני שקונים בספרד:</p>
    <div class="tbl"><table><thead><tr><th>מה</th><th>בספרדית</th><th>מתי ואיך</th></tr></thead><tbody>
      <tr><td>מבצעי סוף עונה</td><td lang="es">las rebajas</td><td>מ-7 בינואר ומתחילת יולי</td></tr>
      <tr><td>שוק פשפשים במדריד</td><td lang="es">El Rastro</td><td>בימי ראשון בבוקר</td></tr>
      <tr><td>חנויות קטנות</td><td lang="es">el comercio</td><td>לרוב סגורות בין 14:00 ל-17:00</td></tr>
      <tr><td>ביום ראשון</td><td lang="es">el domingo</td><td>רוב החנויות סגורות</td></tr></tbody></table></div>
    <p class="note">בחנויות המחיר קבוע ולא מתמקחים. המידות כמו באירופה: מידה 38 בבגדים לנשים, ובנעליים <span lang="es" class="es">el número 40</span>. וכשהמוכר/ת שואל/ת <span lang="es" class="es">¿Le envuelvo para regalo?</span>, זו הצעה לעטוף כמתנה.</p>
  </div><div class="ract"><button class="btn pri wide" type="button" data-n>הבנתי</button></div>`;
  el.querySelector('[data-n]').onclick=()=>cb(true);
}
