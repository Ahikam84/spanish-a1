/* ---------------- data ---------------- */
const V=(cat,lesson,list)=>list.map(([es,he,ex,exHe,tip])=>({es,he,ex,exHe,tip,cat,lesson}));
const VOCAB=[].concat(
 V('תוכניות',0,[
  ['voy a…','אני הולך/ת ל…, אני אעשה','Voy a estudiar esta noche.','הערב אני הולך/ת ללמוד.','ir a + שם פועל = עתיד קרוב. בלי ה-a זו טעות!'],
  ['vas a…','אתה הולך ל…, את הולכת ל…','¿Vas a venir a la fiesta?','אתה הולך לבוא למסיבה?'],
  ['va a…','הוא/היא הולך/ת ל…','Mañana va a llover.','מחר הולך לרדת גשם.'],
  ['vamos a…','אנחנו הולכים ל…; בואו נ…','Vamos a cenar en casa.','אנחנו הולכים לאכול ארוחת ערב בבית.','גם הצעה: ¡Vamos a bailar! = בואו נרקוד!'],
  ['van a…','הם הולכים ל…','Mis padres van a viajar a Italia.','ההורים שלי הולכים לטוס לאיטליה.'],
  ['¿qué vas a hacer?','מה אתה הולך לעשות?','¿Qué vas a hacer el sábado?','מה אתה הולך לעשות בשבת?'],
  ['esta tarde','היום אחר הצהריים','Esta tarde voy a jugar al tenis.','היום אחר הצהריים אני הולך/ת לשחק טניס.'],
  ['esta noche','הערב, הלילה','Esta noche vamos a salir.','הערב אנחנו יוצאים.'],
  ['este fin de semana','בסוף השבוע הזה','¿Qué haces este fin de semana?','מה אתה עושה בסוף השבוע הזה?'],
  ['el próximo año','בשנה הבאה','El próximo año voy a estudiar en Madrid.','בשנה הבאה אני הולך/ת ללמוד במדריד.','próximo / próxima: la próxima semana'],
  ['descansar','לנוח','Este fin de semana voy a descansar.','בסוף השבוע הזה אני הולך/ת לנוח.'],
  ['visitar','לבקר','Voy a visitar a mis abuelos.','אני הולך/ת לבקר את סבא וסבתא שלי.','לפני אדם: visitar a'],
  ['quedarme en casa','להישאר בבית','Esta noche voy a quedarme en casa.','הערב אני הולך/ת להישאר בבית.'],
  ['hacer la compra','לעשות קניות (לבית)','El sábado hago la compra.','בשבת אני עושה קניות.','hacer la compra = סופר. ir de compras = בגדים וכיף'],
  ['limpiar la casa','לנקות את הבית','Hoy voy a limpiar la casa.','היום אני הולך/ת לנקות את הבית.'],
  ['el examen','המבחן','Tengo un examen el lunes.','יש לי מבחן ביום שני.'],
  ['el plan','התוכנית','¿Tienes planes para el sábado?','יש לך תוכניות לשבת?','ברבים: planes'],
  ['todavía no sé','אני עוד לא יודע/ת','—¿Qué vas a hacer? —Todavía no sé.','—מה אתה הולך לעשות? —אני עוד לא יודע.','saber: sé, sabes, sabe']]),
 V('מזמינים',1,[
  ['¿quieres…?','רוצה…? (מזמינים)','¿Quieres venir al cine?','רוצה לבוא לקולנוע?','quieres + שם פועל, בלי a'],
  ['¿te apetece…?','בא לך…?','¿Te apetece un café?','בא לך קפה?','בנוי כמו gustar: te apetece'],
  ['¿por qué no…?','למה שלא…?','¿Por qué no vamos a la playa?','למה שלא נלך לים?'],
  ['¿quedamos?','נקבע להיפגש?','¿Quedamos el viernes?','ניפגש ביום שישי?','quedar = לקבוע להיפגש'],
  ['¿a qué hora quedamos?','באיזו שעה ניפגש?','¿A qué hora quedamos? —A las ocho.','באיזו שעה ניפגש? —בשמונה.'],
  ['¿dónde quedamos?','איפה ניפגש?','¿Dónde quedamos? —En la plaza.','איפה ניפגש? —בכיכר.'],
  ['¡vale!','בסדר! סגור!','¡Vale! Hasta el sábado.','סגור! נתראה בשבת.','מאוד ספרדי. באמריקה הלטינית: ¡dale! או ¡bueno!'],
  ['¡claro!','בטח!','¿Vienes? —¡Claro!','אתה בא? —בטח!'],
  ['¡qué buena idea!','איזה רעיון טוב!','¿Vamos a la playa? —¡Qué buena idea!','נלך לים? —איזה רעיון טוב!'],
  ['¡genial!','מעולה!','Nos vemos a las ocho. —¡Genial!','נתראה בשמונה. —מעולה!'],
  ['lo siento','אני מצטער/ת','Lo siento, no puedo.','מצטער/ת, אני לא יכול/ה.'],
  ['no puedo','אני לא יכול/ה','El viernes no puedo.','ביום שישי אני לא יכול/ה.','poder: o→ue, puedo, puedes, puede'],
  ['tengo que…','אני צריך/ה ל…','Tengo que trabajar.','אני צריך/ה לעבוד.','tener que + שם פועל. בלי que זו טעות'],
  ['otro día','ביום אחר','¿Quedamos otro día?','ניפגש ביום אחר?'],
  ['¿puedes…?','אתה יכול…? את יכולה…?','¿Puedes venir a las siete?','אתה יכול לבוא בשבע?'],
  ['venir','לבוא','¿Quieres venir a mi casa?','רוצה לבוא אליי הביתה?','vengo, vienes, viene']]),
 V('ההזמנה',2,[
  ['la fiesta','המסיבה','Mañana hay una fiesta en mi casa.','מחר יש מסיבה אצלי בבית.'],
  ['invitar','להזמין','Te invito a mi cumpleaños.','אני מזמין/ה אותך ליום ההולדת שלי.','"Te invito" בבר = אני משלם/ת'],
  ['la invitación','ההזמנה','Gracias por la invitación.','תודה על ההזמנה.'],
  ['la boda','החתונה','En junio voy a una boda.','ביוני אני הולך/ת לחתונה.'],
  ['ver una película','לראות סרט','¿Vamos a ver una película?','נלך לראות סרט?'],
  ['tomar algo','לשתות משהו (לצאת)','¿Tomamos algo después del trabajo?','נשתה משהו אחרי העבודה?','מאוד נפוץ: ¿tomamos algo?'],
  ['en mi casa','אצלי בבית','La fiesta es en mi casa.','המסיבה אצלי בבית.'],
  ['la entrada','הכרטיס (להופעה, לסרט)','Tengo dos entradas para el concierto.','יש לי שני כרטיסים להופעה.','כרטיס לטיסה או לרכבת: el billete'],
  ['llego tarde','אני מאחר/ת','Lo siento, llego tarde.','סליחה, אני מאחר/ת.'],
  ['llegar','להגיע','¿A qué hora llegas?','באיזו שעה אתה מגיע?'],
  ['traer','להביא','¿Puedes traer algo de beber?','אתה יכול להביא משהו לשתות?','traigo, traes, trae'],
  ['hasta el sábado','נתראה בשבת','¡Hasta el sábado!','נתראה בשבת!','hasta + זמן: hasta mañana, hasta luego'],
  ['nos vemos','נתראה','¡Nos vemos mañana!','נתראה מחר!'],
  ['el mensaje','ההודעה','Te mando un mensaje.','אני שולח/ת לך הודעה.'],
  ['llamar','להתקשר','Te llamo esta tarde.','אני מתקשר/ת אליך היום אחר הצהריים.','לאדם: llamar a Noa'],
  ['el móvil','הטלפון הנייד','¿Cuál es tu número de móvil?','מה מספר הנייד שלך?','באמריקה הלטינית: el celular'],
  ['después de','אחרי','Después del trabajo voy al gimnasio.','אחרי העבודה אני הולך/ת לחדר כושר.','de + el = del']])
);
const GLOSS={noa:'נועה (שם)',carlos:'קרלוס (שם)',qué:'מה',vas:'(ir) אתה הולך',voy:'(ir) אני הולך/ת',va:'(ir) הוא הולך',vamos:'(ir) אנחנו הולכים',van:'(ir) הם הולכים',a:'ל־',hacer:'לעשות',este:'הזה',esta:'הזאת',fin:'סוף',de:'של, מ־',semana:'שבוע',el:'ה־ (זכר)',la:'ה־ (נקבה)',los:'ה־ (זכר רבים)',las:'ה־ (נקבה רבים)',sábado:'שבת',domingo:'יום ראשון',viernes:'יום שישי',visitar:'לבקר',mis:'שלי (רבים)',mi:'שלי',abuelos:'סבא וסבתא',y:'ו־, וגם',tú:'אתה, את',descansar:'לנוח',noche:'ערב, לילה',quedarme:'להישאר',en:'ב־',casa:'בית',todavía:'עדיין',no:'לא',sé:'(saber) אני יודע/ת',te:'לך, אותך',apetece:'(apetecer) מתחשק',ir:'ללכת',al:'(a + el) ל־',cine:'קולנוע',lo:'(lo siento) אני מצטער',siento:'(sentir) מרגיש',puedo:'(poder) אני יכול/ה',puedes:'(poder) אתה יכול',tengo:'(tener) יש לי',que:'ש־ (tener que = צריך)',trabajar:'לעבוד',vale:'בסדר',hora:'שעה',quedamos:'(quedar) ניפגש',ocho:'שמונה',seis:'שש',nueve:'תשע',delante:'מול (delante de)',del:'(de + el) של ה־',genial:'מעולה',invito:'(invitar) אני מזמין/ה',fiesta:'מסיבה',cumpleaños:'יום הולדת',bien:'טוב',cuándo:'מתי',es:'(ser) זה, הוא',traigo:'(traer) אני מביא/ה',traer:'להביא',algo:'משהו',beber:'לשתות',sí:'כן',claro:'בטח',nos:'אנו, אותנו',vemos:'(ver) רואים',por:'ב־',mañana:'בוקר, מחר',compra:'קנייה (hacer la compra)',luego:'אחר כך',limpiar:'לנקות',tarde:'אחר הצהריים',playa:'חוף הים',estudiar:'ללמוד',para:'בשביל, ל־',examen:'מבחן',hay:'יש',un:'(לפני שם עצם בזכר) אחד',concierto:'הופעה',parque:'פארק',buena:'טובה',idea:'רעיון',museo:'מוזיאון',yo:'אני',compro:'(comprar) אני קונה',entradas:'כרטיסים',venir:'לבוא',quieres:'(querer) אתה רוצה',dónde:'איפה',otro:'אחר',día:'יום'};
const VIDEOS=[
 {dur:360,
  chapters:[{t:0,name:'פתיחה',slide:'Planes'},{t:20,name:'דיאלוג',slide:'¿Qué vas a hacer?'},{t:80,name:'ir a',slide:'voy a · vas a · vamos a'},{t:160,name:'מתי?',slide:'esta noche · este fin de semana'},{t:230,name:'מטלות',slide:'hacer la compra · limpiar la casa'},{t:290,name:'התוכנית',slide:'el plan'},{t:330,name:'סיכום',slide:'¡Muy bien!'}],
  lines:[
   {t:0,he:'{¡Hola!} ביחידה הזו נלמד לדבר על תוכניות, להזמין חברים ולקבוע להיפגש.'},
   {t:20,who:'Noa',es:'Carlos, ¿qué vas a hacer este fin de semana?',tr:'קרלוס, מה אתה הולך לעשות בסוף השבוע הזה?'},
   {t:25,who:'Carlos',es:'El sábado voy a visitar a mis abuelos. ¿Y tú?',tr:'בשבת אני הולך לבקר את סבא וסבתא שלי. ואת?'},
   {t:30,who:'Noa',es:'Voy a descansar. Esta noche voy a quedarme en casa.',tr:'אני הולכת לנוח. הערב אני נשארת בבית.'},
   {t:36,who:'Carlos',es:'¿Y el domingo?',tr:'וביום ראשון?'},
   {t:39,who:'Noa',es:'Todavía no sé.',tr:'עוד לא יודעת.'},
   {t:80,he:'עתיד קרוב: {ir} + {a} + פועל. {voy a}, {vas a}, {va a}, {vamos a}, {van a}. ה-{a} חובה: {voy a estudiar}.'},
   {t:160,he:'מתי? {esta tarde}, {esta noche}, {este fin de semana}, {el próximo año}.'},
   {t:230,he:'יש גם מטלות: {hacer la compra}, {limpiar la casa}, ללמוד ל-{el examen}.'},
   {t:290,he:'וכששואלים על {el plan}: {¿tienes planes?}'},
   {t:330,he:'{¡Muy bien!} בשיעור הבא נלמד להזמין חברים.'}],
  summary:['{voy a}, {vas a}, {va a}, {vamos a}, {van a} + פועל','{¿qué vas a hacer?}','{esta tarde}, {esta noche}, {este fin de semana}','{visitar a mis abuelos}: a לפני אדם']},
 {dur:360,
  chapters:[{t:0,name:'פתיחה',slide:'¿Quedamos?'},{t:20,name:'דיאלוג',slide:'¿Te apetece ir al cine?'},{t:80,name:'מזמינים',slide:'¿quieres…? · ¿por qué no…?'},{t:160,name:'מתי ואיפה',slide:'¿a qué hora quedamos?'},{t:220,name:'כן!',slide:'¡claro! · ¡qué buena idea!'},{t:280,name:'לא, תודה',slide:'lo siento, no puedo'},{t:330,name:'סיכום',slide:'¡Muy bien!'}],
  lines:[
   {t:0,he:'בסרטון הזה נלמד להזמין, להסכים ולסרב בנימוס.'},
   {t:20,who:'Carlos',es:'Noa, ¿te apetece ir al cine el viernes?',tr:'נועה, בא לך ללכת לקולנוע ביום שישי?'},
   {t:25,who:'Noa',es:'Lo siento, el viernes no puedo. Tengo que trabajar.',tr:'מצטערת, ביום שישי אני לא יכולה. אני צריכה לעבוד.'},
   {t:31,who:'Carlos',es:'¿Y el sábado?',tr:'ובשבת?'},
   {t:33,who:'Noa',es:'¡Vale! ¿A qué hora quedamos?',tr:'סגור! באיזו שעה ניפגש?'},
   {t:37,who:'Carlos',es:'A las ocho, delante del cine.',tr:'בשמונה, מול הקולנוע.'},
   {t:41,who:'Noa',es:'¡Genial!',tr:'מעולה!'},
   {t:80,he:'מזמינים: {¿quieres…?}, {¿por qué no…?}, {¿puedes…?}, ו-{venir}: {¿quieres venir?}. ולקבוע להיפגש: {¿quedamos?}'},
   {t:160,he:'קובעים: {¿a qué hora quedamos?}, {¿dónde quedamos?}'},
   {t:220,he:'מסכימים: {¡claro!}, {¡qué buena idea!}'},
   {t:280,he:'ואם לא מתאים: {lo siento}, {no puedo}, {tengo que…}, ומציעים {otro día}.'},
   {t:330,he:'{¡Muy bien!} עכשיו אתם יודעים לקבוע.'}],
  summary:['{¿quieres venir?} · {¿te apetece…?} · {¿por qué no…?}','{¿quedamos?} · {¿a qué hora quedamos?}','{¡vale!}, {¡claro!}, {¡genial!}','{lo siento, no puedo} · {tengo que trabajar}']},
 {dur:360,
  chapters:[{t:0,name:'פתיחה',slide:'La invitación'},{t:20,name:'דיאלוג',slide:'Te invito a mi fiesta'},{t:80,name:'אירועים',slide:'la boda · la entrada'},{t:160,name:'מגיעים',slide:'llegar · llego tarde'},{t:230,name:'בקשר',slide:'el mensaje · el móvil'},{t:290,name:'אחרי',slide:'después del trabajo'},{t:330,name:'סיכום',slide:'¡Hasta luego!'}],
  lines:[
   {t:0,he:'בסרטון האחרון ביחידה נלמד להזמין למסיבה ולתאם.'},
   {t:20,who:'Noa',es:'Carlos, te invito a mi fiesta de cumpleaños.',tr:'קרלוס, אני מזמינה אותך למסיבת יום ההולדת שלי.'},
   {t:25,who:'Carlos',es:'¡Qué bien! ¿Cuándo es?',tr:'איזה כיף! מתי?'},
   {t:28,who:'Noa',es:'El sábado a las nueve, en mi casa.',tr:'בשבת בתשע, אצלי בבית.'},
   {t:32,who:'Carlos',es:'¿Traigo algo?',tr:'להביא משהו?'},
   {t:34,who:'Noa',es:'Sí, ¿puedes traer algo de beber?',tr:'כן, אתה יכול להביא משהו לשתות?'},
   {t:38,who:'Carlos',es:'¡Claro! Nos vemos el sábado.',tr:'בטח! נתראה בשבת.'},
   {t:80,he:'{la invitación} ל-{la boda}, {las entradas} להופעה, או סתם {ver una película} ו-{tomar algo}.'},
   {t:160,he:'{llegar}: {¿a qué hora llegas?} ואם מאחרים: {lo siento, llego tarde}. ולסיום: {hasta el sábado}.'},
   {t:230,he:'בקשר: {el mensaje}, {llamar}, {el móvil}.'},
   {t:290,he:'{después de}: {después del trabajo}.'},
   {t:330,he:'{¡Hasta luego!} ועכשיו, תזמינו חבר!'}],
  summary:['{te invito a…} · {la invitación}','{¿traigo algo?} · {traer}','{nos vemos} · {hasta el sábado}','{después de} + {el} = {después del}']}
];
const LESSONS=[
 {es:'¿Qué vas a hacer?',he:'תוכניות עם ir a'},
 {es:'¿Quedamos?',he:'להזמין, להסכים ולסרב'},
 {es:'La invitación',he:'מסיבות, אירועים ותיאומים'}];

const F=(set,q,a,ex,hint)=>({set,type:'fill',q,a:[].concat(a),ex,hint});
const C=(set,q,opts,a,ex,o)=>Object.assign({set,type:'choice',q,opts,a,ex},o||{});
const PRACTICE=[
 [C('ir a','Esta noche ___ estudiar.',['voy','voy a'],1,'ir a + פועל.'),
  F('ir a','¿Qué ___ a hacer el sábado? (אתה)','vas','tú vas a.','ir · tú'),
  F('ir a','Nosotros ___ a cenar en casa.','vamos','nosotros vamos a.','ir · nosotros'),
  C('ir a','Mañana ___ a llover.',['va','van'],0,'el tiempo → va a.'),
  C('ir a','Mis padres ___ a viajar.',['va','van'],1,'ellos van a.'),
  C('a לפני אדם','Voy a visitar ___ mis abuelos.',['a','—'],0,'visitar a + אדם.'),
  C('מתי?','"הערב":',['esta noche','este noche'],0,'noche נקבה: esta.'),
  C('מטלות','קונים אוכל לבית:',['hacer la compra','ir de compras'],0,'hacer la compra = סופר.')],
 [C('מזמינים','"רוצה לבוא?":',['¿Quieres a venir?','¿Quieres venir?'],1,'quieres + פועל, בלי a.'),
  C('מזמינים','"בא לך קפה?":',['¿Te apetece un café?','¿Tú apeteces un café?'],0,'כמו gustar: te apetece.'),
  F('מזמינים','¿___ qué no vamos a la playa?','por','¿por qué no…?','למה'),
  C('quedar','"איפה ניפגש?":',['¿Dónde quedamos?','¿Dónde nos quedamos?'],0,'quedar = לקבוע להיפגש.'),
  C('מסרבים','"אני צריך/ה לעבוד":',['Tengo trabajar.','Tengo que trabajar.'],1,'tener que + פועל.'),
  F('מסרבים','Lo siento, no ___. (יכול/ה)','puedo','poder → puedo.','poder · yo'),
  C('מסכימים','—¿Vamos al cine? —…',['¡Claro!','Lo siento.'],0,'¡claro! = בטח!'),
  C('venir','¿Quieres ___ a mi casa?',['venir','vienes'],0,'אחרי quieres: שם פועל.')],
 [C('invitar','"אני מזמין/ה אותך":',['Te invito.','Invito te.'],0,'te לפני הפועל.'),
  C('בילוי','"נשתה משהו?":',['¿Tomamos algo?','¿Bebemos algo en el bar de nosotros?'],0,'¿tomamos algo?'),
  C('כרטיסים','כרטיס להופעה:',['la entrada','el billete'],0,'el billete = לטיסה או לרכבת.'),
  F('traer','¿___ algo? (אני מביא?)','traigo','traer → traigo.','traer · yo'),
  C('llegar','"אני מאחר/ת":',['Llego tarde.','Soy tarde.'],0,'llegar tarde.'),
  C('después de','___ trabajo voy al gimnasio.',['Después de el','Después del'],1,'de + el = del.'),
  C('nos vemos','בסוף שיחה:',['¡Nos vemos!','¡Nos miramos!'],0,'nos vemos = נתראה.'),
  C('móvil','"טלפון נייד" בספרד:',['el móvil','el celular'],0,'בספרד el móvil.')]
];
const CQ=[C('תרבות','ספרדי אומר "Te invito a un café". מה זה אומר?',['שהוא מציע להיפגש, וכל אחד משלם','שהוא משלם'],1,'"te invito" = אני מזמין, ואני משלם.',{optsHe:true}),
 C('תרבות','קבעתם עם חברים ספרדים ב-22:00 לארוחת ערב. מתי כדאי להגיע?',['ב-21:30, כדי להיות בטוחים','ב-22:00 או כמה דקות אחר כך'],1,'בערב מאחרים קצת, ו-22:00 זו שעה רגילה לארוחה.',{optsHe:true})];

/* reference boards: ir a (lesson 1), inviting and answering (lesson 2) */
const tk=(big,small,say)=>`<button class="tile ft" type="button" data-say="${say}" aria-label="השמעה: ${say}"><b lang="es">${big}</b><small dir="rtl">${small}</small></button>`;
const INTROS=[
 ()=>`<div class="ref"><div class="hd"><h3>ir a + פועל</h3><span class="note">לחצו כדי לשמוע</span></div>
   <div class="brow"><div class="lbl">ir + a + שם פועל</div><div class="tiles wide">${[['voy','yo'],['vas','tú'],['va','él, ella'],['vamos','nosotros'],['vais','vosotros'],['van','ellos']].map(([f,p])=>tk(f+' <em>a</em>',p,f+' a')).join('')}</div></div>
   <div class="brow"><div class="lbl">לדוגמה</div><div class="tiles wide">${tk('voy a <em>estudiar</em>','אני הולך/ת ללמוד','Voy a estudiar.')}${tk('vamos a <em>cenar</em>','אנחנו נאכל ארוחת ערב','Vamos a cenar.')}${tk('va a <em>llover</em>','הולך לרדת גשם','Va a llover.')}</div></div></div>`,
 ()=>`<div class="ref"><div class="hd"><h3>מזמינים ועונים</h3><span class="note">לחצו כדי לשמוע</span></div>
   <div class="brow"><div class="lbl">מזמינים</div><div class="tiles wide">${tk('¿quieres…?','רוצה…?','¿Quieres venir?')}${tk('¿te apetece…?','בא לך…?','¿Te apetece un café?')}${tk('¿por qué no…?','למה שלא…?','¿Por qué no vamos al cine?')}${tk('¿quedamos?','ניפגש?','¿Quedamos?')}</div></div>
   <div class="brow"><div class="lbl">כן!</div><div class="tiles wide">${tk('¡vale!','סגור!','¡Vale!')}${tk('¡claro!','בטח!','¡Claro!')}${tk('¡genial!','מעולה!','¡Genial!')}</div></div>
   <div class="brow"><div class="lbl">לא, תודה</div><div class="tiles wide">${tk('lo siento','מצטער/ת','Lo siento.')}${tk('no puedo','לא יכול/ה','No puedo.')}${tk('tengo que…','אני צריך/ה','Tengo que trabajar.')}${tk('¿otro día?','ביום אחר?','¿Otro día?')}</div></div></div>`,
 null];

const DIALOG=[
 ['N','Carlos, ¿qué vas a hacer el sábado?'],
 ['C','Por la mañana voy a hacer la compra y luego voy a limpiar la casa.'],
 ['N','¿Y por la tarde? ¿Te apetece ir a la playa?'],
 ['C','Lo siento, por la tarde no puedo. Tengo que estudiar para el examen.'],
 ['N','¿Y el domingo? Hay un concierto en el parque.'],
 ['C','¡Qué buena idea! ¿A qué hora quedamos?'],
 ['N','A las seis, delante del museo. Yo compro las entradas.']];
const LQ=[
 C('האזנה','מה קרלוס עושה בשבת בבוקר?',['קניות לבית','משחק כדורגל','ישן'],0,'voy a hacer la compra',{optsHe:true}),
 C('האזנה','למה הוא לא יכול ללכת לים?',['הוא צריך לעבוד','הוא צריך ללמוד למבחן','הוא חולה'],1,'Tengo que estudiar para el examen.',{optsHe:true}),
 C('האזנה','מה יש ביום ראשון?',['מסיבה','הופעה בפארק','משחק כדורגל'],1,'un concierto en el parque',{optsHe:true}),
 C('האזנה','באיזו שעה הם נפגשים?',['5:00','6:00','8:00'],1,'A las seis'),
 C('האזנה','איפה?',['מול המוזיאון','בפארק','בבית של נועה'],0,'delante del museo',{optsHe:true}),
 C('האזנה','מי קונה את הכרטיסים?',['קרלוס','נועה'],1,'Yo compro las entradas.',{optsHe:true})];
const SAMPLE='Este fin de semana voy estudiar para el examen. El sábado no pudo salir porque tengo trabajar. El domingo voy a visitar mis abuelos. Ana, ¿quieres a venir al cine conmigo el viernes?';
const QUIZ=[
 C('בוחן','Mañana ___ a llover.',['va','voy','vamos'],0),
 C('בוחן','"אני הולך/ת לנוח":',['Voy descansar.','Voy a descansar.'],1),
 C('בוחן','"רוצה לבוא?":',['¿Quieres venir?','¿Quieres a venir?'],0),
 C('בוחן','Lo siento, no ___.',['pudo','puedo','podo'],1),
 C('בוחן','"אני צריך/ה לעבוד":',['Tengo trabajar.','Tengo que trabajar.','Necesito de trabajar.'],1),
 C('בוחן','Voy a visitar ___ mi madre.',['—','a'],1),
 C('בוחן','"באיזו שעה ניפגש?":',['¿A qué hora quedamos?','¿Qué hora nos encontramos a?'],0),
 C('בוחן','—¿Vamos a la playa? —(איזה רעיון טוב!)',['¡Qué buena idea!','¡Qué bueno idea!'],0),
 C('בוחן','___ trabajo, voy al gimnasio.',['Después de el','Después del'],1),
 C('בוחן','"Te invito" בבר אומר ש…',['כל אחד משלם','אני משלם/ת'],1,'',{optsHe:true})];
const CANDO=['לספר מה אני הולך/ת לעשות, עם ir a','לשאול אחרים על התוכניות שלהם','להזמין חבר/ה ולהציע תוכנית','להסכים או לסרב בנימוס','לקבוע שעה ומקום','לתאם מסיבה: מה להביא ומתי להגיע'];
