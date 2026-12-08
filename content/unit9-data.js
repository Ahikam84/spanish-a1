/* ---------------- data ---------------- */
const V=(cat,lesson,list)=>list.map(([es,he,ex,exHe,tip])=>({es,he,ex,exHe,tip,cat,lesson}));
const VOCAB=[].concat(
 V('מזג האוויר',0,[
  ['¿qué tiempo hace?','איך מזג האוויר?','Hola, ¿qué tiempo hace en Madrid?','שלום, איך מזג האוויר במדריד?','el tiempo = גם הזמן וגם מזג האוויר'],
  ['hace calor','חם','En agosto hace mucho calor.','באוגוסט חם מאוד.','hace + שם עצם, אז "מאוד" = mucho: mucho calor, לא muy calor'],
  ['hace frío','קר','Hoy hace frío.','היום קר.','על מזג האוויר: hace frío. על דבר: el café está frío'],
  ['hace sol','שמשי','Hace sol y vamos a la playa.','שמשי ואנחנו הולכים לים.'],
  ['hace viento','יש רוח','Hoy hace mucho viento.','היום יש הרבה רוח.'],
  ['hace buen tiempo','מזג אוויר טוב','En primavera hace buen tiempo.','באביב מזג האוויר טוב.','buen, לא bueno, לפני שם עצם בזכר'],
  ['hace mal tiempo','מזג אוויר רע','Hoy hace mal tiempo.','היום מזג האוויר רע.'],
  ['llueve','יורד גשם','En Londres llueve mucho.','בלונדון יורד הרבה גשם.','llover: o→ue'],
  ['nieva','יורד שלג','En la montaña nieva en invierno.','בהרים יורד שלג בחורף.','nevar: e→ie'],
  ['está nublado','מעונן','Hoy está nublado.','היום מעונן.','עם estar, לא hace'],
  ['la lluvia','הגשם','Me gusta la lluvia.','אני אוהב/ת את הגשם.'],
  ['la nieve','השלג','Los niños juegan en la nieve.','הילדים משחקים בשלג.'],
  ['el sol','השמש','El sol está muy fuerte hoy.','השמש חזקה מאוד היום.'],
  ['la temperatura','הטמפרטורה','Hoy la temperatura es de veinte grados.','היום הטמפרטורה עשרים מעלות.'],
  ['grados','מעלות','Estamos a treinta grados.','עכשיו שלושים מעלות.','estamos a + מעלות = זו הטמפרטורה עכשיו'],
  ['el tiempo','מזג האוויר','¿Qué tal el tiempo en Tel Aviv?','איך מזג האוויר בתל אביב?'],
  ['hace fresco','קריר','Por la noche hace fresco.','בלילה קריר.'],
  ['el paraguas','מטרייה','Llueve. ¿Tienes paraguas?','יורד גשם. יש לך מטרייה?','ביחיד וברבים: el paraguas, los paraguas']]),
 V('עונות וחודשים',1,[
  ['la primavera','האביב','En primavera hace buen tiempo.','באביב מזג האוויר טוב.','en primavera, בלי la'],
  ['el verano','הקיץ','En verano vamos a la playa.','בקיץ אנחנו הולכים לים.'],
  ['el otoño','הסתיו','En otoño llueve un poco.','בסתיו יורד קצת גשם.'],
  ['el invierno','החורף','En invierno hace frío.','בחורף קר.'],
  ['enero','ינואר','En enero hace frío.','בינואר קר.','חודשים כותבים באות קטנה'],
  ['febrero','פברואר','Febrero es un mes corto.','פברואר הוא חודש קצר.'],
  ['marzo','מרץ','En marzo empieza la primavera.','במרץ מתחיל האביב.'],
  ['abril','אפריל','En abril llueve mucho.','באפריל יורד הרבה גשם.','פתגם ספרדי: En abril, aguas mil'],
  ['mayo','מאי','Mi cumpleaños es en mayo.','יום ההולדת שלי במאי.'],
  ['junio','יוני','En junio termina el colegio.','ביוני נגמר בית הספר.'],
  ['julio','יולי','En julio vamos a la playa.','ביולי אנחנו הולכים לים.','ה-j נשמעת כמו ח: "חוּלְיוֹ"'],
  ['agosto','אוגוסט','En agosto hace mucho calor.','באוגוסט חם מאוד.'],
  ['septiembre','ספטמבר','En septiembre empieza el colegio.','בספטמבר מתחיל בית הספר.','אפשר גם setiembre'],
  ['octubre','אוקטובר','En octubre hace fresco.','באוקטובר קריר.'],
  ['noviembre','נובמבר','Noviembre es un mes tranquilo.','נובמבר הוא חודש שקט.'],
  ['diciembre','דצמבר','En diciembre celebramos la Navidad.','בדצמבר חוגגים את חג המולד.'],
  ['el mes','החודש','¿En qué mes estamos?','באיזה חודש אנחנו?'],
  ['el año','השנה','El año tiene doce meses.','בשנה יש שנים עשר חודשים.','ה-ñ חשובה: año = שנה']]),
 V('תאריכים',2,[
  ['la fecha','התאריך','¿Cuál es la fecha de hoy?','מה התאריך היום?'],
  ['¿qué día es hoy?','איזה יום היום?','¿Qué día es hoy? —Es martes.','איזה יום היום? —יום שלישי.'],
  ['hoy es…','היום…','Hoy es lunes, tres de mayo.','היום יום שני, שלושה במאי.','תאריך: מספר + de + חודש'],
  ['el uno de enero','האחד בינואר','El uno de enero es Año Nuevo.','האחד בינואר הוא השנה החדשה.','בספרד el uno. באמריקה הלטינית גם el primero'],
  ['¿cuándo es tu cumpleaños?','מתי יום ההולדת שלך?','Noa, ¿cuándo es tu cumpleaños?','נועה, מתי יום ההולדת שלך?','cumpleaños עם s גם ביחיד'],
  ['mi cumpleaños es el…','יום ההולדת שלי ב…','Mi cumpleaños es el quince de agosto.','יום ההולדת שלי בחמישה עשר באוגוסט.','עם תאריך: el. עם חודש בלבד: en agosto'],
  ['mañana','מחר','Mañana es martes.','מחר יום שלישי.','mañana = מחר. por la mañana = בבוקר'],
  ['pasado mañana','מחרתיים','Pasado mañana es mi cumpleaños.','מחרתיים יום ההולדת שלי.'],
  ['la semana que viene','השבוע הבא','La semana que viene voy a Madrid.','בשבוע הבא אני נוסע/ת למדריד.','גם la próxima semana'],
  ['el mes que viene','החודש הבא','El mes que viene empiezan las vacaciones.','בחודש הבא מתחילה החופשה.'],
  ['las vacaciones','החופשה','En agosto estoy de vacaciones.','באוגוסט אני בחופשה.','תמיד ברבים. estar de vacaciones'],
  ['la Navidad','חג המולד','En Navidad hace frío en Madrid.','בחג המולד קר במדריד.'],
  ['el Año Nuevo','השנה החדשה','¡Feliz Año Nuevo!','שנה טובה!'],
  ['¡feliz cumpleaños!','יום הולדת שמח!','¡Feliz cumpleaños, Carlos!','יום הולדת שמח, קרלוס!'],
  ['en julio','ביולי','Mi cumpleaños es en julio.','יום ההולדת שלי ביולי.','עם חודש: en. עם תאריך מלא: el'],
  ['¿cuándo?','מתי?','¿Cuándo empiezan las vacaciones?','מתי מתחילה החופשה?']])
);
const GLOSS={noa:'נועה (שם)',carlos:'קרלוס (שם)',hola:'שלום',qué:'מה, איזה',tiempo:'מזג אוויר, זמן',hace:'(hacer) יש (במזג אוויר)',en:'ב־',mucho:'הרבה',calor:'חום',frío:'קור',estamos:'(estar) אנחנו',a:'ל־, ב־',treinta:'שלושים',grados:'מעלות',y:'ו־, וגם',madrid:'מדריד',aquí:'כאן',llueve:'(llover) יורד גשם',bien:'טוב',sol:'שמש',todos:'כל',los:'ה־ (זכר רבים)',días:'ימים',cuál:'איזה',es:'(ser) הוא, זה',tu:'שלך',mi:'שלי',estación:'עונה',favorita:'אהובה',el:'ה־ (זכר)',la:'ה־ (נקבה)',verano:'קיץ',me:'לי',encanta:'(encantar) מאוד מוצא חן',yo:'אני',prefiero:'(preferir) אני מעדיף/ה',otoño:'סתיו',octubre:'אוקטובר',fresco:'קריר',israel:'ישראל',invierno:'חורף',sí:'כן',de:'מ־, של',noviembre:'נובמבר',marzo:'מרץ',día:'יום',hoy:'היום',jueves:'יום חמישי',catorce:'ארבעה עשר',agosto:'אוגוסט',pasado:'(pasado mañana) מחרתיים',mañana:'מחר',cumpleaños:'יום הולדת',dieciséis:'שישה עשר',haces:'(hacer) אתה עושה',una:'(לפני שם עצם בנקבה) אחת',fiesta:'מסיבה',playa:'חוף הים',vacaciones:'חופשה',diciembre:'דצמבר',voy:'(ir) אני הולך/ת, נוסע/ת',buenos:'טובים',aires:'אוויר (Buenos Aires)',allí:'שם',argentina:'ארגנטינה',serio:'(¿en serio?) באמת?',julio:'יולי',veces:'פעמים',nieva:'(nevar) יורד שלג',sur:'דרום',cuándo:'מתי',vuelo:'טיסה',veinte:'עשרים',vuelvo:'(volver) אני חוזר/ת',cinco:'חמש',enero:'ינואר',feliz:'שמח',nublado:'מעונן',está:'(estar) הוא, זה',viento:'רוח',buen:'טוב',mal:'רע',lluvia:'גשם',nieve:'שלג',paraguas:'מטרייה',mes:'חודש',año:'שנה',fecha:'תאריך',semana:'שבוע',que:'ש־',viene:'(venir) בא',navidad:'חג המולד',nuevo:'חדש',primavera:'אביב',temperatura:'טמפרטורה'};
const VIDEOS=[
 {dur:360,
  chapters:[{t:0,name:'פתיחה',slide:'¿Qué tiempo hace?'},{t:20,name:'דיאלוג',slide:'Hace mucho calor'},{t:80,name:'hace',slide:'hace calor · hace frío · hace viento'},{t:160,name:'טוב ורע',slide:'buen tiempo · mal tiempo · nublado'},{t:230,name:'גשם ושלג',slide:'llueve · nieva'},{t:290,name:'מעלות',slide:'Estamos a treinta grados'},{t:340,name:'סיכום',slide:'¡Muy bien!'}],
  lines:[
   {t:0,he:'{¡Hola!} ביחידה הזו נלמד לדבר על מזג האוויר, העונות, החודשים והתאריכים.'},
   {t:20,who:'Carlos',es:'Hola, Noa. ¿Qué tiempo hace en Tel Aviv?',tr:'שלום נועה. איך מזג האוויר בתל אביב?'},
   {t:25,who:'Noa',es:'Hace mucho calor. Estamos a treinta grados. ¿Y en Madrid?',tr:'חם מאוד. שלושים מעלות. ובמדריד?'},
   {t:31,who:'Carlos',es:'Aquí hace frío y llueve.',tr:'כאן קר ויורד גשם.'},
   {t:35,who:'Noa',es:'¿Llueve? ¡Qué bien! Aquí hace sol todos los días.',tr:'יורד גשם? איזה כיף! כאן שמש כל יום.'},
   {t:80,he:'רוב מזג האוויר עם {hace}: {hace calor}, {hace frío}, {hace sol}, {hace viento}, {hace fresco}. ו"מאוד" זה {mucho}: {hace mucho calor}.'},
   {t:160,he:'{hace buen tiempo}, {hace mal tiempo}. אבל מעונן עם {estar}: {está nublado}.'},
   {t:230,he:'{llueve}, {nieva}. והשמות: {la lluvia}, {la nieve}. וכשיורד גשם צריך {el paraguas}.'},
   {t:290,he:'{la temperatura}: {estamos a treinta grados}. וכשמדברים על {el tiempo}, מדברים גם על {el sol}.'},
   {t:340,he:'{¡Muy bien!} בתרגול נתרגל את מזג האוויר.'}],
  summary:['{hace calor}, {hace frío}, {hace sol}, {hace viento}','{hace mucho calor}: mucho, לא muy','{está nublado} · {llueve} · {nieva}','{estamos a treinta grados}']},
 {dur:360,
  chapters:[{t:0,name:'פתיחה',slide:'Las estaciones'},{t:20,name:'דיאלוג',slide:'¿Cuál es tu estación favorita?'},{t:90,name:'העונות',slide:'primavera · verano · otoño · invierno'},{t:160,name:'ינואר–יוני',slide:'enero · febrero · marzo…'},{t:230,name:'יולי–דצמבר',slide:'julio · agosto · septiembre…'},{t:300,name:'חודש ושנה',slide:'el mes · el año'},{t:340,name:'סיכום',slide:'¡Muy bien!'}],
  lines:[
   {t:0,he:'בסרטון הזה נלמד את העונות ואת חודשי השנה.'},
   {t:20,who:'Noa',es:'¿Cuál es tu estación favorita?',tr:'מה העונה האהובה עליך?'},
   {t:24,who:'Carlos',es:'El verano. Me encanta el calor.',tr:'הקיץ. אני מת על החום.'},
   {t:28,who:'Noa',es:'Yo prefiero el otoño. En octubre hace fresco.',tr:'אני מעדיפה את הסתיו. באוקטובר קריר.'},
   {t:34,who:'Carlos',es:'¿Y en Israel llueve en invierno?',tr:'ובישראל יורד גשם בחורף?'},
   {t:38,who:'Noa',es:'Sí, de noviembre a marzo.',tr:'כן, מנובמבר עד מרץ.'},
   {t:90,he:'העונות: {la primavera}, {el verano}, {el otoño}, {el invierno}. ועם {en}, בלי {el}: {en verano}.'},
   {t:160,he:'החודשים, באות קטנה: {enero}, {febrero}, {marzo}, {abril}, {mayo}, {junio}.'},
   {t:230,he:'{julio}, {agosto}, {septiembre}, {octubre}, {noviembre}, {diciembre}.'},
   {t:300,he:'{el mes}, {el año}. ושימו לב ל-ñ ב-{año}!'},
   {t:340,he:'{¡Muy bien!} בשיעור הבא נלמד לומר תאריכים.'}],
  summary:['{la primavera}, {el verano}, {el otoño}, {el invierno}','{en verano}, {en enero}: עם en','החודשים באות קטנה','{el año}: עם ñ']},
 {dur:360,
  chapters:[{t:0,name:'פתיחה',slide:'¿Qué día es hoy?'},{t:20,name:'דיאלוג',slide:'Pasado mañana es mi cumpleaños'},{t:80,name:'התאריך',slide:'el catorce de agosto'},{t:160,name:'יום הולדת',slide:'¿Cuándo es tu cumpleaños?'},{t:230,name:'מחר ואחר כך',slide:'mañana · la semana que viene'},{t:290,name:'חגים וחופשות',slide:'las vacaciones · la Navidad'},{t:330,name:'סיכום',slide:'¡Hasta luego!'}],
  lines:[
   {t:0,he:'בסרטון האחרון ביחידה נלמד לומר תאריכים ולדבר על ימי הולדת וחופשות.'},
   {t:20,who:'Carlos',es:'Noa, ¿qué día es hoy?',tr:'נועה, איזה יום היום?'},
   {t:23,who:'Noa',es:'Hoy es jueves, catorce de agosto.',tr:'היום יום חמישי, ארבעה עשר באוגוסט.'},
   {t:28,who:'Carlos',es:'¡Pasado mañana es mi cumpleaños!',tr:'מחרתיים יום ההולדת שלי!'},
   {t:32,who:'Noa',es:'¿El dieciséis de agosto? ¿Y qué haces?',tr:'בשישה עשר באוגוסט? ומה אתה עושה?'},
   {t:37,who:'Carlos',es:'Una fiesta en la playa. ¡Estamos de vacaciones!',tr:'מסיבה בחוף. אנחנו בחופשה!'},
   {t:80,he:'{la fecha}: מספר, {de}, וחודש. {hoy es catorce de agosto}. והראשון בחודש: {el uno de enero}.'},
   {t:160,he:'שואלים {¿cuándo?}: {¿cuándo es tu cumpleaños?} ועונים {mi cumpleaños es el…}. ובסוף: {¡feliz cumpleaños!}'},
   {t:230,he:'{mañana}, {pasado mañana}, {la semana que viene}, {el mes que viene}.'},
   {t:290,he:'{las vacaciones}, {la Navidad}, {el Año Nuevo}. ועם חודש בלבד: {en julio}.'},
   {t:330,he:'{¡Hasta luego!} ומה התאריך של יום ההולדת שלכם?'}],
  summary:['{hoy es catorce de agosto}: מספר + de + חודש','{mi cumpleaños es el…} · {en julio}','{mañana}, {pasado mañana}, {la semana que viene}','{las vacaciones} · {¡feliz cumpleaños!}']}
];
const LESSONS=[
 {es:'¿Qué tiempo hace?',he:'מזג האוויר'},
 {es:'Las estaciones',he:'עונות וחודשים'},
 {es:'¿Qué día es hoy?',he:'תאריכים, ימי הולדת וחופשות'}];

const F=(set,q,a,ex,hint)=>({set,type:'fill',q,a:[].concat(a),ex,hint});
const C=(set,q,opts,a,ex,o)=>Object.assign({set,type:'choice',q,opts,a,ex},o||{});
const PRACTICE=[
 [C('hace / está','Hoy ___ calor.',['hace','está'],0,'hace calor.'),
  C('hace / está','Hoy ___ nublado.',['hace','está'],1,'está nublado.'),
  C('mucho / muy','Hace ___ frío.',['muy','mucho'],1,'hace + שם עצם: mucho.'),
  C('buen / bueno','Hace ___ tiempo.',['buen','bueno'],0,'לפני שם עצם בזכר: buen.'),
  F('גשם ושלג','En Londres ___ mucho. (יורד גשם)','llueve','llover → llueve.','llover'),
  F('גשם ושלג','En la montaña ___. (יורד שלג)','nieva','nevar → nieva.','nevar'),
  C('מעלות','"עכשיו 30 מעלות":',['Estamos a treinta grados.','Hacemos treinta grados.'],0,'estamos a + מעלות.'),
  C('מזג האוויר','יורד גשם. מה לוקחים?',['el paraguas','el sol','la nieve'],0,'el paraguas = מטרייה.')],
 [C('עונות','אחרי האביב בא…',['el otoño','el verano'],1,'primavera → verano.'),
  C('עונות','"בחורף":',['en invierno','en el invierno de'],0,'en invierno.'),
  C('חודשים','איזה חודש בא אחרי junio?',['julio','mayo','agosto'],0,'junio → julio.'),
  C('חודשים','איך כותבים?',['Mayo','mayo'],1,'חודשים באות קטנה.'),
  F('חודשים','En ___ hace mucho calor. (אוגוסט)','agosto','agosto.','אוגוסט'),
  C('חודשים','"ספטמבר":',['septiembre','setembre'],0,'septiembre (או setiembre).'),
  C('año','"שנה":',['el ano','el año'],1,'año עם ñ.'),
  C('הקשר','בספרד, דצמבר הוא…',['קיץ','חורף'],1,'בחצי הצפוני דצמבר הוא חורף.',{optsHe:true})],
 [C('תאריכים','15.8 =',['el quince de agosto','el agosto quince'],0,'מספר + de + חודש.'),
  C('תאריכים','1.1 בספרד =',['el uno de enero','el una de enero'],0,'el uno de enero.'),
  C('el / en','Mi cumpleaños es ___ julio.',['el','en'],1,'עם חודש בלבד: en.'),
  C('el / en','Mi cumpleaños es ___ tres de mayo.',['el','en'],0,'עם תאריך: el.'),
  F('מחר','___ es martes. (מחר)','mañana','mañana = מחר.','מחר'),
  C('מחר','"מחרתיים":',['pasado mañana','después mañana'],0,'pasado mañana.'),
  C('חופשה','"אני בחופשה":',['Estoy en vacaciones.','Estoy de vacaciones.'],1,'estar de vacaciones.'),
  C('ברכות','ביום ההולדת אומרים:',['¡Feliz cumpleaños!','¡Feliz Navidad!'],0,'¡feliz cumpleaños!')]
];
const CQ=[C('תרבות','מה עושים בספרד בחצות של 31 בדצמבר?',['שוברים צלחות','אוכלים 12 ענבים, אחד בכל צלצול','קופצים למים'],1,'las uvas de la suerte: ענב לכל צלצול של השעון.',{optsHe:true}),
 C('תרבות','מתי הילדים בספרד מקבלים מתנות?',['רק ב-25 בדצמבר','גם ב-6 בינואר, מ-los Reyes Magos'],1,'ביום שלושת המלכים, 6 בינואר.',{optsHe:true})];

/* reference boards: weather (lesson 1), the year (lesson 2), dates (lesson 3) */
const tk=(big,small,say)=>`<button class="tile ft" type="button" data-say="${say}" aria-label="השמעה: ${say}"><b lang="es">${big}</b><small dir="rtl">${small}</small></button>`;
const INTROS=[
 ()=>`<div class="ref"><div class="hd"><h3>מזג האוויר</h3><span class="note">לחצו כדי לשמוע</span></div>
   <div class="brow"><div class="lbl">hace…</div><div class="tiles wide">${tk('hace calor','חם','Hace calor.')}${tk('hace frío','קר','Hace frío.')}${tk('hace sol','שמשי','Hace sol.')}${tk('hace viento','רוח','Hace viento.')}${tk('hace buen tiempo','נעים','Hace buen tiempo.')}</div></div>
   <div class="brow"><div class="lbl">בלי hace</div><div class="tiles wide">${tk('llueve','יורד גשם','Llueve.')}${tk('nieva','יורד שלג','Nieva.')}${tk('está nublado','מעונן','Está nublado.')}${tk('estamos a 30 grados','30 מעלות','Estamos a treinta grados.')}</div></div></div>`,
 ()=>`<div class="ref"><div class="hd"><h3>השנה בספרד</h3><span class="note">לחצו כדי לשמוע</span></div>
   ${[['el invierno',['diciembre','enero','febrero']],['la primavera',['marzo','abril','mayo']],['el verano',['junio','julio','agosto']],['el otoño',['septiembre','octubre','noviembre']]].map(([s,ms])=>`<div class="brow"><div class="lbl" lang="es">${s}</div><div class="tiles wide">${ms.map(m=>tk(m,{diciembre:'דצמבר',enero:'ינואר',febrero:'פברואר',marzo:'מרץ',abril:'אפריל',mayo:'מאי',junio:'יוני',julio:'יולי',agosto:'אוגוסט',septiembre:'ספטמבר',octubre:'אוקטובר',noviembre:'נובמבר'}[m],m)).join('')}</div></div>`).join('')}</div>`,
 ()=>`<div class="ref"><div class="hd"><h3>תאריכים</h3><span class="note">לחצו כדי לשמוע</span></div>
   <div class="brow"><div class="lbl">מספר + de + חודש</div><div class="tiles wide">${tk('1.1','el uno de enero','el uno de enero')}${tk('14.2','el catorce de febrero','el catorce de febrero')}${tk('15.8','el quince de agosto','el quince de agosto')}${tk('25.12','el veinticinco de diciembre','el veinticinco de diciembre')}</div></div>
   <div class="brow"><div class="lbl">el או en?</div><div class="tiles wide">${tk('el + תאריך','es el tres de mayo','Mi cumpleaños es el tres de mayo.')}${tk('en + חודש','es en mayo','Mi cumpleaños es en mayo.')}</div></div></div>`];

const DIALOG=[
 ['C','Noa, en diciembre voy a Buenos Aires.'],
 ['N','¡Qué bien! ¿Y qué tiempo hace allí en diciembre?'],
 ['C','Hace calor. En Argentina, diciembre es verano.'],
 ['N','¿En serio? ¿Y en julio?'],
 ['C','En julio es invierno y hace frío. A veces nieva en el sur.'],
 ['N','¿Cuándo es tu vuelo?'],
 ['C','El veinte de diciembre. Y vuelvo el cinco de enero.']];
const LQ=[
 C('האזנה','לאן קרלוס נוסע?',['למדריד','לבואנוס איירס','לתל אביב'],1,'voy a Buenos Aires',{optsHe:true}),
 C('האזנה','איך מזג האוויר שם בדצמבר?',['חם','קר','יורד שלג'],0,'Hace calor.',{optsHe:true}),
 C('האזנה','למה?',['כי בארגנטינה דצמבר הוא קיץ','כי יש שם מדבר'],0,'En Argentina, diciembre es verano.',{optsHe:true}),
 C('האזנה','מה קורה ביולי בדרום ארגנטינה?',['חם מאוד','לפעמים יורד שלג'],1,'A veces nieva en el sur.',{optsHe:true}),
 C('האזנה','מתי הטיסה שלו?',['2.12','20.12','25.12'],1,'el veinte de diciembre'),
 C('האזנה','מתי הוא חוזר?',['1.1','5.1','15.1'],1,'el cinco de enero')];
const SAMPLE='Hoy hace muy calor y hace nublado. En invierno está frío y llove mucho. Mi cumpleaños es en 15 de Mayo, en primavera, cuando hace bueno tiempo.';
const QUIZ=[
 C('בוחן','Hoy ___ mucho viento.',['está','hace','es'],1),
 C('בוחן','"חם מאוד":',['hace muy calor','hace mucho calor'],1),
 C('בוחן','"מעונן":',['hace nublado','está nublado'],1),
 C('בוחן','En invierno ___ en la montaña. (יורד שלג)',['nieva','neva','nieve'],0),
 C('בוחן','"בקיץ":',['en verano','en el verano de','a verano'],0),
 C('בוחן','25.12 =',['el veinticinco de diciembre','el diciembre veinticinco'],0),
 C('בוחן','Mi cumpleaños es ___ octubre.',['el','en'],1),
 C('בוחן','"מחרתיים":',['pasado mañana','mañana mañana'],0),
 C('בוחן','"אני בחופשה":',['Estoy de vacaciones.','Soy de vacaciones.'],0),
 C('בוחן','איך כותבים?',['El 3 de Mayo','el 3 de mayo'],1)];
const CANDO=['לשאול ולתאר מה מזג האוויר','לומר את הטמפרטורה','למנות את העונות ואת חודשי השנה','לומר ולשאול מה התאריך','לומר מתי יום ההולדת שלי','לדבר על חגים וחופשות'];
