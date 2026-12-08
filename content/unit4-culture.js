function tCulture(el,cb){
  el.innerHTML=`<div class="capsule">
    <h3>רגע של תרבות · <span lang="es" class="es">Vivir en un piso</span></h3>
    <p class="muted">בערים בספרד רוב האנשים גרים בדירות, <span lang="es" class="es">pisos</span>, בבניינים של כמה קומות. בהרבה בניינים ישנים יש <span lang="es" class="es">portero</span>, שומר בכניסה, ואין מעלית. כתובת נכתבת כך:</p>
    <div class="tbl"><table><thead><tr><th>רחוב</th><th>מספר</th><th>קומה</th><th>דלת</th></tr></thead><tbody>
      <tr><td lang="es">Calle Mayor</td><td lang="es">12</td><td lang="es">3º</td><td lang="es">B</td></tr></tbody></table></div>
    <p class="note"><span lang="es" class="es">3º</span> = <span lang="es" class="es">tercero</span>, הקומה השלישית. מתחת לקומה הראשונה יש <span lang="es" class="es">la planta baja</span>, קומת הקרקע, ולכן הקומה "הראשונה" בספרד היא השנייה אצלנו. במקסיקו ובארגנטינה אומרים <span lang="es" class="es">departamento</span> במקום <span lang="es" class="es">piso</span>.</p>
  </div><div class="ract"><button class="btn pri wide" type="button" data-n>הבנתי</button></div>`;
  el.querySelector('[data-n]').onclick=()=>cb(true);
}
