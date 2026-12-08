/* ---------------- data ---------------- */
const V=(cat,lesson,list)=>list.map(([es,he,ex,exHe,tip])=>({es,he,ex,exHe,tip,cat,lesson}));
const VOCAB=[].concat(
 V('הגוף והבריאות',0,[
  ['el cuerpo','הגוף','El cuerpo humano.','גוף האדם.'],
  ['la cabeza','הראש','Me duele la cabeza.','כואב לי הראש.'],
  ['el brazo','הזרוע','Tengo el brazo roto.','הזרוע שלי שבורה.'],
  ['la mano','כף היד','Escribo con la mano derecha.','אני כותב/ת ביד ימין.','la mano היא נקבה, למרות ה-o'],
  ['la pierna','הרגל','Me duele la pierna.','כואבת לי הרגל.'],
  ['el pie','כף הרגל','Tengo los pies muy cansados.','כפות הרגליים שלי עייפות מאוד.'],
  ['la espalda','הגב','Me duele la espalda.','כואב לי הגב.'],
  ['el estómago','הבטן, הקיבה','Me duele el estómago.','כואבת לי הבטן.'],
  ['la garganta','הגרון','Me duele la garganta.','כואב לי הגרון.'],
  ['los dientes','השיניים','Me duelen los dientes.','כואבות לי השיניים.'],
  ['me duele…','כואב לי…','Me duele la cabeza.','כואב לי הראש.','בנוי כמו gustar: duele + דבר אחד'],
  ['me duelen…','כואבים לי…','Me duelen los pies.','כואבות לי כפות הרגליים.','ברבים: duelen'],
  ['¿qué te pasa?','מה קרה לך? מה יש לך?','¿Qué te pasa? ¿Estás bien?','מה יש לך? אתה בסדר?'],
  ['tengo fiebre','יש לי חום','Tengo fiebre y me duele la garganta.','יש לי חום וכואב לי הגרון.','חום של מחלה עם tener'],
  ['estoy enfermo / enferma','אני חולה','Hoy no trabajo, estoy enferma.','היום אני לא עובדת, אני חולה.','מצב עם estar'],
  ['el médico / la médica','הרופא, הרופאה','Mañana voy al médico.','מחר אני הולך/ת לרופא.','ir al médico = ללכת לרופא'],
  ['la pastilla','כדור (תרופה)','Necesito una pastilla para la cabeza.','אני צריך/ה כדור לכאב ראש.'],
  ['¡que te mejores!','החלמה מהירה!','¿Estás enfermo? ¡Que te mejores!','אתה חולה? החלמה מהירה!','ביטוי קבוע. בנימוס: ¡que se mejore!']]),
 V('איך אתה מרגיש?',1,[
  ['¿cómo estás?','מה שלומך? איך אתה מרגיש?','Hola, Ana. ¿Cómo estás?','שלום אנה. מה שלומך?','מצב ותחושה עם estar'],
  ['estoy bien','אני בסדר','Estoy bien, gracias.','אני בסדר, תודה.'],
  ['cansado / cansada','עייף, עייפה','Estoy muy cansada.','אני עייפה מאוד.','estar + תואר מתאים למין: cansado, cansada'],
  ['contento / contenta','שמח, מרוצה','Estoy contento con mi trabajo.','אני מרוצה מהעבודה שלי.'],
  ['triste','עצוב','Hoy estoy un poco triste.','היום אני קצת עצוב/ה.','לא משתנה לפי מין'],
  ['nervioso / nerviosa','לחוץ, מתוח','Estoy nerviosa por el examen.','אני לחוצה בגלל המבחן.','nervioso = לחוץ, לא בהכרח כועס'],
  ['enfadado / enfadada','כועס','¿Estás enfadado conmigo?','אתה כועס עליי?','באמריקה הלטינית: enojado'],
  ['aburrido / aburrida','משועמם','Estoy aburrido en casa.','משעמם לי בבית.','estoy aburrido = משועמם. es aburrido = משעמם'],
  ['ocupado / ocupada','עסוק','Lo siento, hoy estoy muy ocupada.','מצטערת, היום אני עסוקה מאוד.'],
  ['preocupado / preocupada','מודאג','Mi madre está preocupada.','אמא שלי מודאגת.'],
  ['tengo sueño','אני עייף/ה, רוצה לישון','Tengo sueño, me voy a dormir.','אני עייף, אני הולך לישון.','עם tener, כמו tengo hambre'],
  ['tengo frío','קר לי','¿Cierras la ventana? Tengo frío.','תסגור את החלון? קר לי.','על אדם: tengo frío. על מזג האוויר: hace frío'],
  ['tengo calor','חם לי','Tengo mucho calor.','חם לי מאוד.'],
  ['creo que…','אני חושב/ת ש…','Creo que estás cansado.','אני חושבת שאתה עייף.','כדי להביע דעה'],
  ['porque','כי','Estoy cansado porque trabajo mucho.','אני עייף כי אני עובד הרבה.','בשאלה: ¿por qué?, בשתי מילים. בתשובה: porque, במילה אחת'],
  ['pero','אבל','Estoy cansada, pero contenta.','אני עייפה, אבל מרוצה.']]),
 V('בדרכים',2,[
  ['el viaje','הנסיעה, הטיול','¡Buen viaje!','נסיעה טובה!'],
  ['el avión','המטוס','Voy a Madrid en avión.','אני טס/ה למדריד.','en + כלי תחבורה: en avión, en tren'],
  ['el tren','הרכבת','El tren sale a las nueve.','הרכבת יוצאת בתשע.'],
  ['el autobús','האוטובוס','Voy al trabajo en autobús.','אני נוסע/ת לעבודה באוטובוס.','ברבים: autobuses, בלי סימן הטעמה'],
  ['el metro','הרכבת התחתית','En Madrid voy en metro.','במדריד אני נוסע/ת במטרו.'],
  ['el coche','המכונית','No tengo coche.','אין לי מכונית.','באמריקה הלטינית: el carro או el auto'],
  ['a pie','ברגל','Voy a la playa a pie.','אני הולך/ת לים ברגל.','לא "en pie"'],
  ['la estación','התחנה','¿Dónde está la estación de tren?','איפה תחנת הרכבת?'],
  ['el aeropuerto','שדה התעופה','Voy al aeropuerto en taxi.','אני נוסע/ת לשדה התעופה במונית.'],
  ['el billete','הכרטיס (לרכבת, לטיסה)','Un billete para Sevilla, por favor.','כרטיס לסביליה, בבקשה.','באמריקה הלטינית: el boleto. להופעה: la entrada'],
  ['de ida y vuelta','הלוך ושוב','Un billete de ida y vuelta.','כרטיס הלוך ושוב.','רק הלוך: de ida'],
  ['el hotel','המלון','El hotel está en el centro.','המלון במרכז.','ה-h שקטה: "אוֹטֶל"'],
  ['una habitación doble','חדר זוגי','Quiero una habitación doble.','אני רוצה חדר זוגי.','לאדם אחד: una habitación individual'],
  ['tengo una reserva','יש לי הזמנה','Hola, tengo una reserva.','שלום, יש לי הזמנה.'],
  ['la llave','המפתח','Aquí tiene la llave.','הנה המפתח.'],
  ['la maleta','המזוודה','Mi maleta es azul.','המזוודה שלי כחולה.'],
  ['el pasaporte','הדרכון','¿Me deja su pasaporte?','אפשר את הדרכון שלך?'],
  ['¿a qué hora sale…?','באיזו שעה יוצא…?','¿A qué hora sale el tren?','באיזו שעה יוצאת הרכבת?','salir: sale. להגיע: llega']])
);
const GLOSS={noa:'נועה (שם)',carlos:'קרלוס (שם)',qué:'מה',te:'לך',pasa:'(pasar) קורה',me:'לי',duele:'(doler) כואב',duelen:'(doler) כואבים',la:'ה־ (נקבה)',el:'ה־ (זכר)',los:'ה־ (זכר רבים)',las:'ה־ (נקבה רבים)',cabeza:'ראש',y:'ו־, וגם',tengo:'(tener) יש לי',fiebre:'חום (מחלה)',estás:'(estar) אתה',estoy:'(estar) אני',enferma:'חולה',enfermo:'חולה',vamos:'(ir) נלך',al:'(a + el) ל־',médico:'רופא',no:'לא',gracias:'תודה',necesito:'(necesitar) אני צריך/ה',una:'(לפני שם עצם בנקבה) אחת',un:'(לפני שם עצם בזכר) אחד',pastilla:'כדור',dormir:'לישון',que:'ש־',mejores:'(mejorar) תחלים',hola:'שלום',cómo:'איך',cansado:'עייף',porque:'כי',trabajo:'(trabajar) אני עובד/ת',mucho:'הרבה',pero:'אבל',contento:'שמח, מרוצה',por:'(¿por qué?) למה',mañana:'מחר',empiezan:'(empezar) מתחילים',mis:'שלי (רבים)',vacaciones:'חופשה',creo:'(creer) אני חושב/ת',necesitas:'(necesitar) אתה צריך',tienes:'(tener) יש לך',sueño:'שינה, עייפות',buenas:'טובות',tardes:'אחר הצהריים',tiene:'(tener) יש לך (בנימוס)',reserva:'הזמנה',sí:'כן',habitación:'חדר',doble:'זוגי',a:'ל־, על',nombre:'שם',de:'של, מ־',muy:'מאוד',bien:'טוב',deja:'(dejar) תיתן',su:'שלך (בנימוס)',pasaporte:'דרכון',aquí:'הנה, כאן',es:'(ser) זה',llave:'מפתח',hora:'שעה',sale:'(salir) יוצא',autobús:'אוטובוס',aeropuerto:'שדה התעופה',en:'ב־',sevilla:'סביליה',ay:'אוי',garganta:'גרון',gripe:'שפעת',vas:'(ir) אתה הולך',farmacia:'בית מרקחת',está:'(estar) נמצא',lado:'צד (al lado de = ליד)',del:'(de + el) של ה־',hotel:'מלון',voy:'(ir) אני הולך/ת',ahora:'עכשיו',tren:'רכבת',madrid:'מדריד',las:'ה־ (נקבה רבים)',nueve:'תשע',tranquila:'רגועה, אל דאגה',puedes:'(poder) אתה יכול',cambiar:'להחליף',billete:'כרטיס'};
const VIDEOS=[
 {dur:360,
  chapters:[{t:0,name:'פתיחה',slide:'Salud y viajes'},{t:20,name:'דיאלוג',slide:'¿Qué te pasa?'},{t:80,name:'הגוף למעלה',slide:'la cabeza · el brazo · la mano'},{t:150,name:'הגוף למטה',slide:'la pierna · el pie · el estómago'},{t:220,name:'כואב לי',slide:'me duele · me duelen'},{t:290,name:'אצל הרופא',slide:'el médico · estoy enfermo'},{t:330,name:'סיכום',slide:'¡Que te mejores!'}],
  lines:[
   {t:0,he:'{¡Hola!} ביחידה הזו נלמד לדבר על הגוף, על איך אנחנו מרגישים, ועל נסיעות: תחבורה ומלון.'},
   {t:20,who:'Carlos',es:'Noa, ¿qué te pasa?',tr:'נועה, מה יש לך?'},
   {t:23,who:'Noa',es:'Me duele la cabeza y tengo fiebre.',tr:'כואב לי הראש ויש לי חום.'},
   {t:28,who:'Carlos',es:'¿Estás enferma? ¿Vamos al médico?',tr:'את חולה? נלך לרופא?'},
   {t:32,who:'Noa',es:'No, gracias. Necesito una pastilla y dormir.',tr:'לא, תודה. אני צריכה כדור ולישון.'},
   {t:37,who:'Carlos',es:'¡Que te mejores!',tr:'החלמה מהירה!'},
   {t:80,he:'{el cuerpo}: {la cabeza}, {el brazo}, {la mano}, {la espalda}. ושימו לב: {la mano} היא נקבה.'},
   {t:150,he:'ולמטה: {la pierna}, {el pie}, {el estómago}. ועוד: {la garganta}, {los dientes}.'},
   {t:220,he:'{me duele} בנוי כמו {me gusta}: {me duele la cabeza}, וברבים {me duelen los pies}.'},
   {t:290,he:'כשחולים: {estoy enfermo}, {tengo fiebre}, והולכים ל-{el médico}.'},
   {t:330,he:'ולחבר חולה אומרים {¡que te mejores!}'}],
  summary:['{la cabeza}, {la mano}, {el pie}, {la espalda}','{me duele} + יחיד · {me duelen} + רבים','{¿qué te pasa?} · {tengo fiebre}','{estoy enfermo / enferma}: מצב עם estar']},
 {dur:360,
  chapters:[{t:0,name:'פתיחה',slide:'¿Cómo estás?'},{t:20,name:'דיאלוג',slide:'Estoy cansado, pero contento'},{t:80,name:'estar + מצב',slide:'estoy cansado · estoy contenta'},{t:150,name:'רגשות',slide:'nervioso · enfadado · aburrido'},{t:220,name:'tener',slide:'tengo sueño · tengo frío'},{t:280,name:'כי, אבל, אני חושב',slide:'porque · pero · creo que'},{t:330,name:'סיכום',slide:'¡Muy bien!'}],
  lines:[
   {t:0,he:'בסרטון הזה נלמד לספר איך אנחנו מרגישים.'},
   {t:20,who:'Noa',es:'Hola, Carlos. ¿Cómo estás?',tr:'שלום קרלוס. מה שלומך?'},
   {t:23,who:'Carlos',es:'Estoy cansado porque trabajo mucho, pero estoy contento.',tr:'אני עייף כי אני עובד הרבה, אבל אני מרוצה.'},
   {t:30,who:'Noa',es:'¿Contento? ¿Por qué?',tr:'מרוצה? למה?'},
   {t:33,who:'Carlos',es:'Porque mañana empiezan mis vacaciones.',tr:'כי מחר מתחילה החופשה שלי.'},
   {t:37,who:'Noa',es:'Creo que necesitas dormir. ¡Tienes sueño!',tr:'אני חושבת שאתה צריך לישון. אתה עייף!'},
   {t:80,he:'איך מרגישים? עם {estar}: {¿cómo estás?}, {estoy bien}, {cansado}, {contento}, {triste}. והתואר מתאים למין: {estoy cansada}.'},
   {t:150,he:'עוד רגשות: {nervioso}, {enfadado}, {aburrido}, {ocupado}, {preocupado}.'},
   {t:220,he:'וכמו {tengo hambre}, גם {tengo sueño}, {tengo frío}, {tengo calor}.'},
   {t:280,he:'מחברים משפטים: {porque} = כי, {pero} = אבל. ומביעים דעה: {creo que…}'},
   {t:330,he:'{¡Muy bien!} בשיעור הבא נצא לדרך.'}],
  summary:['{¿cómo estás?} · {estoy cansado / cansada}','{contento}, {triste}, {nervioso}, {aburrido}','{tengo sueño}, {tengo frío}, {tengo calor}','{porque} · {pero} · {creo que…}']},
 {dur:360,
  chapters:[{t:0,name:'פתיחה',slide:'De viaje'},{t:20,name:'דיאלוג',slide:'Tengo una reserva'},{t:80,name:'תחבורה',slide:'en avión · en tren · a pie'},{t:160,name:'בתחנה',slide:'el billete · de ida y vuelta'},{t:230,name:'במלון',slide:'una habitación doble · la llave'},{t:290,name:'בתיק',slide:'la maleta · el pasaporte'},{t:330,name:'סיכום',slide:'¡Buen viaje!'}],
  lines:[
   {t:0,he:'בסרטון האחרון ביחידה נלמד לנסוע: תחבורה, כרטיסים ומלון.'},
   {t:20,who:'Recepcionista',es:'Buenas tardes. ¿Tiene una reserva?',tr:'צהריים טובים. יש לך הזמנה?'},
   {t:24,who:'Carlos',es:'Sí, una habitación doble a nombre de Carlos García.',tr:'כן, חדר זוגי על שם קרלוס גרסיה.'},
   {t:30,who:'Recepcionista',es:'Muy bien. ¿Me deja su pasaporte?',tr:'מצוין. אפשר את הדרכון שלך?'},
   {t:34,who:'Carlos',es:'Aquí tiene.',tr:'בבקשה.'},
   {t:36,who:'Recepcionista',es:'Es la habitación doscientos cuatro. Aquí tiene la llave.',tr:'זה חדר 204. הנה המפתח.'},
   {t:41,who:'Carlos',es:'Gracias. ¿A qué hora sale el autobús al aeropuerto?',tr:'תודה. באיזו שעה יוצא האוטובוס לשדה התעופה?'},
   {t:80,he:'נוסעים עם {en}: {en avión}, {en tren}, {en autobús}, {en metro}, {en coche}. אבל הולכים {a pie}. ובסוף: {¡buen viaje!}'},
   {t:160,he:'ב-{la estación} קונים {el billete}, {de ida y vuelta}, ושואלים {¿a qué hora sale…?}'},
   {t:230,he:'ב-{el hotel}: {tengo una reserva}, {una habitación doble}, {la llave}.'},
   {t:290,he:'ובתיק: {la maleta}, {el pasaporte}.'},
   {t:330,he:'{¡Buen viaje!} ועכשיו לתרגול.'}],
  summary:['{en avión}, {en tren}, {en autobús} · {a pie}','{el billete de ida y vuelta}','{tengo una reserva} · {una habitación doble}','{¿a qué hora sale el tren?}']}
];
const LESSONS=[
 {es:'¿Qué te pasa?',he:'הגוף והבריאות'},
 {es:'¿Cómo estás?',he:'רגשות ותחושות'},
 {es:'De viaje',he:'תחבורה, כרטיסים ומלון'}];

const F=(set,q,a,ex,hint)=>({set,type:'fill',q,a:[].concat(a),ex,hint});
const C=(set,q,opts,a,ex,o)=>Object.assign({set,type:'choice',q,opts,a,ex},o||{});
const PRACTICE=[
 [C('duele / duelen','Me ___ la cabeza.',['duele','duelen'],0,'la cabeza ביחיד: duele.'),
  C('duele / duelen','Me ___ los pies.',['duele','duelen'],1,'los pies ברבים: duelen.'),
  C('el / la','___ mano',['el','la'],1,'la mano היא נקבה.'),
  F('הגוף','Me duele la ___. (גרון)','garganta','la garganta.','גרון'),
  C('הגוף','מה יש בפה?',['los dientes','los pies','la espalda'],0,'los dientes = שיניים.'),
  C('estar','"אני חולה":',['Soy enfermo.','Estoy enfermo.','Tengo enfermo.'],1,'מצב: estar.'),
  C('tener','"יש לי חום":',['Tengo fiebre.','Estoy fiebre.'],0,'tener fiebre.'),
  C('ברכות','לחבר חולה אומרים:',['¡Que te mejores!','¡Buen viaje!'],0,'¡que te mejores!')],
 [C('estar','"אני עייפה":',['Estoy cansada.','Soy cansada.'],0,'מצב: estar.'),
  C('התאמה','Ana está muy ___.',['contento','contenta'],1,'Ana: contenta.'),
  C('estar / tener','"קר לי":',['Estoy frío.','Tengo frío.'],1,'על אדם: tengo frío.'),
  C('estar / tener','"אני רוצה לישון":',['Tengo sueño.','Estoy sueño.'],0,'tener sueño.'),
  C('aburrido','"משעמם לי":',['Estoy aburrido.','Soy aburrido.'],0,'estoy aburrido = משועמם.'),
  F('porque','Estoy cansado ___ trabajo mucho.','porque','porque = כי, במילה אחת.','כי'),
  C('por qué / porque','—¿___ estás triste? —Porque llueve.',['Por qué','Porque'],0,'בשאלה: ¿por qué?'),
  C('creo que','"אני חושב/ת שהוא עסוק":',['Creo que está ocupado.','Pienso está ocupado.'],0,'creo que…')],
 [C('תחבורה','"אני טס/ה למדריד":',['Voy a Madrid en avión.','Voy a Madrid con avión.'],0,'en + כלי תחבורה.'),
  C('תחבורה','"ברגל":',['en pie','a pie'],1,'a pie.'),
  C('כרטיסים','כרטיס לרכבת:',['el billete','la entrada'],0,'la entrada = להופעה.'),
  F('כרטיסים','Un billete de ida y ___.','vuelta','de ida y vuelta.','הלוך ושוב'),
  C('מלון','חדר לשניים:',['una habitación doble','una habitación individual'],0,'doble = זוגי.'),
  C('מלון','"יש לי הזמנה":',['Tengo una reserva.','Tengo una reservación de mí.'],0,'tengo una reserva.'),
  F('salir','¿A qué hora ___ el tren?','sale','salir → sale.','salir · él'),
  C('הגייה','el hotel נשמע…',['"הוטל"','"אוטל"'],1,'ה-h שקטה.',{optsHe:true})]
];
const CQ=[C('תרבות','צריכים תרופה בלילה בספרד. מה מחפשים?',['farmacia de guardia','supermercado 24 horas'],0,'תמיד יש בית מרקחת תורן, עם צלב ירוק.',{optsHe:true}),
 C('תרבות','מה מספר החירום בספרד?',['100','112','911'],1,'112, כמו בכל אירופה.')];

/* reference boards: me duele (lesson 1), estar and tener (lesson 2), transport (lesson 3) */
const tk=(big,small,say)=>`<button class="tile ft" type="button" data-say="${say}" aria-label="השמעה: ${say}"><b lang="es">${big}</b><small dir="rtl">${small}</small></button>`;
const INTROS=[
 ()=>`<div class="ref"><div class="hd"><h3>me duele · me duelen</h3><span class="note">לחצו כדי לשמוע</span></div>
   <div class="brow"><div class="lbl">duele + יחיד</div><div class="tiles wide">${tk('me duele la cabeza','הראש','Me duele la cabeza.')}${tk('me duele la espalda','הגב','Me duele la espalda.')}${tk('me duele el estómago','הבטן','Me duele el estómago.')}</div></div>
   <div class="brow"><div class="lbl">duelen + רבים</div><div class="tiles wide">${tk('me duelen los pies','כפות הרגליים','Me duelen los pies.')}${tk('me duelen los dientes','השיניים','Me duelen los dientes.')}</div></div></div>`,
 ()=>`<div class="ref"><div class="hd"><h3>estar · tener</h3><span class="note">לחצו כדי לשמוע</span></div>
   <div class="brow"><div class="lbl">estoy + תואר</div><div class="tiles wide">${tk('estoy cansado','עייף','Estoy cansado.')}${tk('estoy contenta','שמחה','Estoy contenta.')}${tk('estoy triste','עצוב/ה','Estoy triste.')}${tk('estoy enfermo','חולה','Estoy enfermo.')}</div></div>
   <div class="brow"><div class="lbl">tengo + שם עצם</div><div class="tiles wide">${tk('tengo sueño','עייף/ה','Tengo sueño.')}${tk('tengo frío','קר לי','Tengo frío.')}${tk('tengo calor','חם לי','Tengo calor.')}${tk('tengo hambre','רעב/ה','Tengo hambre.')}</div></div></div>`,
 ()=>`<div class="ref"><div class="hd"><h3>איך נוסעים?</h3><span class="note">לחצו כדי לשמוע</span></div>
   <div class="brow"><div class="lbl">en + כלי תחבורה</div><div class="tiles wide">${tk('en avión','במטוס','en avión')}${tk('en tren','ברכבת','en tren')}${tk('en autobús','באוטובוס','en autobús')}${tk('en metro','במטרו','en metro')}${tk('en coche','במכונית','en coche')}</div></div>
   <div class="brow"><div class="lbl">אבל</div><div class="tiles wide">${tk('a pie','ברגל','a pie')}</div></div></div>`];

const DIALOG=[
 ['N','Carlos, estoy en Sevilla, pero estoy enferma.'],
 ['C','¡Ay, Noa! ¿Qué te pasa?'],
 ['N','Me duele la garganta y tengo fiebre. Creo que es la gripe.'],
 ['C','¿Por qué no vas a la farmacia? Está al lado del hotel.'],
 ['N','Sí, voy ahora. Pero mañana tengo el tren a Madrid a las nueve.'],
 ['C','Tranquila, puedes cambiar el billete. ¡Que te mejores!']];
const LQ=[
 C('האזנה','איפה נועה?',['במדריד','בסביליה','בברצלונה'],1,'estoy en Sevilla',{optsHe:true}),
 C('האזנה','מה כואב לה?',['הראש','הגרון','הבטן'],1,'Me duele la garganta',{optsHe:true}),
 C('האזנה','מה עוד יש לה?',['חום','שיעול','כלום'],0,'tengo fiebre',{optsHe:true}),
 C('האזנה','מה קרלוס מציע?',['ללכת לרופא','ללכת לבית המרקחת','לחזור הביתה'],1,'¿Por qué no vas a la farmacia?',{optsHe:true}),
 C('האזנה','איפה בית המרקחת?',['ליד המלון','בתחנה','רחוק'],0,'al lado del hotel',{optsHe:true}),
 C('האזנה','מה התוכנית של נועה מחר?',['רכבת למדריד בתשע','טיסה הביתה','יום במלון'],0,'mañana tengo el tren a Madrid a las nueve',{optsHe:true})];
const SAMPLE='Hoy no estoy bien. Me duelen la cabeza y me duele los pies porque voy en pie al trabajo. Soy muy cansado y estoy frío. Creo que tengo enfermo. Mañana voy al médico en autobús.';
const QUIZ=[
 C('בוחן','Me ___ los ojos.',['duele','duelen'],1),
 C('בוחן','___ mano',['El','La'],1),
 C('בוחן','"אני עייף":',['Soy cansado.','Estoy cansado.'],1),
 C('בוחן','"קר לי":',['Tengo frío.','Estoy frío.','Hace frío a mí.'],0),
 C('בוחן','Marta está ___.',['contento','contenta'],1),
 C('בוחן','—¿Por qué estás triste? —___ no tengo vacaciones.',['Por qué','Porque'],1),
 C('בוחן','Voy al trabajo ___.',['en pie','a pie'],1),
 C('בוחן','"כרטיס הלוך ושוב":',['un billete de ida y vuelta','una entrada de ir y volver'],0),
 C('בוחן','במלון: "יש לי הזמנה":',['Tengo una reserva.','Hago una reserva de mí.'],0),
 C('בוחן','¿A qué hora ___ el avión?',['sale','salgo','sales'],0)];
const CANDO=['לומר מה כואב לי ואיך אני מרגיש/ה','להבין ולשאול ¿qué te pasa?','לתאר מצבים ורגשות עם estar ו-tener','לחבר משפטים עם porque ו-pero, ולומר creo que','לדבר על תחבורה ולקנות כרטיס','להירשם במלון'];
