/* ---------------- data ---------------- */
const V=(cat,lesson,list)=>list.map(([es,he,ex,exHe,tip])=>({es,he,ex,exHe,tip,cat,lesson}));
const VOCAB=[].concat(
 V('השעה והימים',0,[
  ['¿qué hora es?','מה השעה?','Perdón, ¿qué hora es?','סליחה, מה השעה?','מילולית: "איזו שעה היא?"'],
  ['es la una','השעה אחת','Es la una y media.','השעה אחת וחצי.','רק עם אחת אומרים es la una. בכל שאר השעות: son las…'],
  ['son las…','השעה… (שתיים ומעלה)','Son las tres.','השעה שלוש.'],
  ['y cuarto','ורבע','Son las dos y cuarto.','השעה שתיים ורבע.'],
  ['y media','וחצי','Son las ocho y media.','השעה שמונה וחצי.'],
  ['menos cuarto','רבע ל…','Son las cinco menos cuarto.','השעה רבע לחמש.','מילולית: "חמש פחות רבע"'],
  ['en punto','בדיוק','Son las diez en punto.','השעה עשר בדיוק.'],
  ['¿a qué hora…?','באיזו שעה…?','¿A qué hora empieza la clase?','באיזו שעה מתחיל השיעור?'],
  ['a las…','בשעה…','La clase empieza a las nueve.','השיעור מתחיל בתשע.','a la una, אבל a las dos'],
  ['de la mañana','בבוקר (אחרי שעה)','A las siete de la mañana.','בשבע בבוקר.','אחרי שעה: de la mañana. בלי שעה: por la mañana'],
  ['de la tarde','אחר הצהריים (אחרי שעה)','A las cinco de la tarde.','בחמש אחר הצהריים.'],
  ['de la noche','בלילה, בערב (אחרי שעה)','A las diez de la noche.','בעשר בלילה.'],
  ['por la mañana','בבוקר','Trabajo por la mañana.','אני עובד/ת בבוקר.'],
  ['por la tarde','אחר הצהריים','Estudio por la tarde.','אני לומד/ת אחר הצהריים.','בספרד la tarde נמשכת עד שמונה בערב בערך'],
  ['por la noche','בערב, בלילה','Leo por la noche.','אני קורא/ת בערב.'],
  ['el lunes','יום שני','El lunes tengo clase.','ביום שני יש לי שיעור.','ימי השבוע באות קטנה. el lunes = ביום שני הקרוב'],
  ['el martes','יום שלישי','El martes trabajo en casa.','ביום שלישי אני עובד/ת מהבית.'],
  ['el miércoles','יום רביעי','El miércoles voy al gimnasio.','ביום רביעי אני הולך/ת לחדר כושר.'],
  ['el jueves','יום חמישי','El jueves ceno con mis padres.','ביום חמישי אני אוכל/ת ארוחת ערב עם ההורים שלי.'],
  ['el viernes','יום שישי','El viernes salgo con amigos.','ביום שישי אני יוצא/ת עם חברים.'],
  ['el sábado','שבת','El sábado no trabajo.','בשבת אני לא עובד/ת.'],
  ['el domingo','יום ראשון','El domingo como con mi familia.','ביום ראשון אני אוכל/ת עם המשפחה.','בספרד השבוע מתחיל ביום שני'],
  ['el fin de semana','סוף השבוע','¿Qué haces el fin de semana?','מה אתה עושה בסוף השבוע?','בספרד: שבת וראשון'],
  ['hoy','היום','Hoy es lunes.','היום יום שני.','ה-h שקטה: "אוֹי"']]),
 V('השגרה',1,[
  ['me despierto','אני מתעורר/ת','Me despierto a las siete.','אני מתעורר/ת בשבע.'],
  ['me levanto','אני קם/ה','Me levanto a las siete y cuarto.','אני קם/ה בשבע ורבע.','פועל חוזר: me לפני הפועל'],
  ['me ducho','אני מתקלח/ת','Primero me ducho.','קודם אני מתקלח/ת.'],
  ['me visto','אני מתלבש/ת','Me visto y desayuno.','אני מתלבש/ת ואוכל/ת ארוחת בוקר.'],
  ['desayuno','אני אוכל/ת ארוחת בוקר','Desayuno un café.','לארוחת בוקר אני שותה קפה.','el desayuno = ארוחת הבוקר'],
  ['salgo de casa','אני יוצא/ת מהבית','Salgo de casa a las ocho.','אני יוצא/ת מהבית בשמונה.'],
  ['voy al trabajo','אני הולך/ת לעבודה','Voy al trabajo en metro.','אני נוסע/ת לעבודה במטרו.'],
  ['empiezo a trabajar','אני מתחיל/ה לעבוד','Empiezo a trabajar a las nueve.','אני מתחיל/ה לעבוד בתשע.'],
  ['como','אני אוכל/ת (ארוחת צהריים)','Como a las dos.','אני אוכל/ת צהריים בשתיים.','comer = לאכול, וגם לאכול ארוחת צהריים'],
  ['vuelvo a casa','אני חוזר/ת הביתה','Vuelvo a casa a las seis.','אני חוזר/ת הביתה בשש.'],
  ['ceno','אני אוכל/ת ארוחת ערב','Ceno a las nueve.','אני אוכל/ת ארוחת ערב בתשע.','la cena = ארוחת הערב'],
  ['me acuesto','אני הולך/ת לישון','Me acuesto a las once.','אני הולך/ת לישון באחת עשרה.'],
  ['primero','קודם, ראשית','Primero me ducho.','קודם אני מתקלח/ת.'],
  ['después','אחר כך','Después desayuno.','אחר כך אני אוכל/ת ארוחת בוקר.'],
  ['luego','אחר כך, אחרי זה','Luego voy al trabajo.','אחרי זה אני הולך/ת לעבודה.'],
  ['antes de','לפני','Antes de cenar, estudio.','לפני ארוחת הערב אני לומד/ת.','אחרי antes de בא פועל בשם הפועל: antes de cenar'],
  ['la rutina','השגרה','Mi rutina es muy tranquila.','השגרה שלי שקטה מאוד.']]),
 V('מה ומתי?',2,[
  ['trabajar','לעבוד','Trabajo de lunes a viernes.','אני עובד/ת משני עד שישי.','פועל ‎-ar: trabajo, trabajas, trabaja'],
  ['estudiar','ללמוד','Estudio español por la noche.','אני לומד/ת ספרדית בערב.'],
  ['hablar','לדבר','¿Hablas inglés?','אתה מדבר אנגלית?'],
  ['comer','לאכול','Comemos a las dos.','אנחנו אוכלים בשתיים.','פועל ‎-er: como, comes, come'],
  ['leer','לקרוא','Leo un libro antes de dormir.','אני קורא/ת ספר לפני השינה.'],
  ['beber','לשתות','Bebo mucho café.','אני שותה הרבה קפה.'],
  ['vivir','לגור','Vivimos en Madrid.','אנחנו גרים במדריד.','פועל ‎-ir: vivo, vives, vive'],
  ['escribir','לכתוב','Escribo correos.','אני כותב/ת מיילים.'],
  ['¿qué haces?','מה אתה עושה? מה את עושה?','¿Qué haces los sábados?','מה אתה עושה בשבתות?','hacer: hago, haces, hace'],
  ['siempre','תמיד','Siempre desayuno en casa.','אני תמיד אוכל/ת ארוחת בוקר בבית.'],
  ['normalmente','בדרך כלל','Normalmente ceno a las nueve.','בדרך כלל אני אוכל/ת ארוחת ערב בתשע.'],
  ['a menudo','לעתים קרובות','Voy al cine a menudo.','אני הולך/ת לקולנוע לעתים קרובות.'],
  ['a veces','לפעמים','A veces trabajo en casa.','לפעמים אני עובד/ת מהבית.'],
  ['nunca','אף פעם','Nunca ceno tarde.','אני אף פעם לא אוכל/ת ארוחת ערב מאוחר.','nunca בתחילת המשפט, בלי no'],
  ['todos los días','כל יום','Estudio todos los días.','אני לומד/ת כל יום.'],
  ['los lunes','בימי שני (כל שבוע)','Los lunes voy al gimnasio.','בימי שני אני הולך/ת לחדר כושר.','los lunes = בכל יום שני. el lunes = ביום שני הזה'],
  ['una vez a la semana','פעם בשבוע','Llamo a mi abuela una vez a la semana.','אני מתקשר/ת לסבתא שלי פעם בשבוע.'],
  ['tarde','מאוחר','Me acuesto muy tarde.','אני הולך/ת לישון מאוחר מאוד.','la tarde = אחר הצהריים, tarde בלי la = מאוחר'],
  ['pronto','מוקדם','Me levanto pronto.','אני קם/ה מוקדם.','בספרד pronto = מוקדם. באמריקה הלטינית: temprano']])
);
const GLOSS={noa:'נועה (שם)',carlos:'קרלוס (שם)',qué:'מה',hora:'שעה',es:'(ser) הוא, היא',son:'(ser) הם',la:'ה־ (נקבה)',las:'ה־ (נקבה רבים)',el:'ה־ (זכר)',los:'ה־ (זכר רבים)',una:'אחת',dos:'שתיים',tres:'שלוש',siete:'שבע',ocho:'שמונה',nueve:'תשע',diez:'עשר',y:'ו־, וגם',media:'חצי',cuarto:'רבע',menos:'פחות',a:'ל־, ב־',al:'(a + el) אל ה־',de:'מ־, של',mañana:'בוקר, מחר',noche:'לילה, ערב',me:'(כינוי חוזר) אני את עצמי',levanto:'(levantarse) אני קם/ה',ducho:'(ducharse) אני מתקלח/ת',acuesto:'(acostarse) אני הולך/ת לישון',despierto:'(despertarse) אני מתעורר/ת',visto:'(vestirse) אני מתלבש/ת',salgo:'(salir) אני יוצא/ת',casa:'בית',voy:'(ir) אני הולך/ת',trabajo:'עבודה, אני עובד/ת',empiezo:'(empezar) אני מתחיל/ה',empieza:'(empezar) מתחיל/ה',vuelvo:'(volver) אני חוזר/ת',café:'קפה',todos:'כל, כולם',días:'ימים',amigos:'חברים',antes:'לפני',haces:'(hacer) אתה עושה',hago:'(hacer) אני עושה',cine:'קולנוע',hablo:'(hablar) אני מדבר/ת',hablas:'(hablar) אתה מדבר',habla:'(hablar) הוא מדבר',comes:'(comer) אתה אוכל',come:'(comer) הוא אוכל',vivo:'(vivir) אני גר/ה',vives:'(vivir) אתה גר',vive:'(vivir) הוא גר',mis:'שלי (לפני רבים)',mi:'שלי',con:'עם',clase:'שיעור',en:'ב־',metro:'מטרו',gimnasio:'חדר כושר',por:'ב־ (por la mañana)',un:'(לפני שם עצם בזכר) a',sí:'כן',no:'לא',muy:'מאוד',españoles:'ספרדים',como:'אני אוכל/ת, כמו',tú:'אתה, את',yo:'אני',libro:'ספר',termino:'(terminar) אני מסיים/ת'};
const VIDEOS=[
 {dur:380,
  chapters:[{t:0,name:'פתיחה',slide:'¿Qué hora es?'},{t:20,name:'דיאלוג',slide:'Son las nueve'},{t:80,name:'השעות',slide:'es la una · son las dos'},{t:160,name:'רבע וחצי',slide:'y cuarto · y media · menos cuarto'},{t:230,name:'באיזו שעה?',slide:'¿A qué hora? · a las ocho'},{t:280,name:'ימי השבוע',slide:'lunes · martes · miércoles…'},{t:350,name:'סיכום',slide:'¡Muy bien!'}],
  lines:[
   {t:0,he:'{¡Hola!} ביחידה הזו נלמד לספר על היום שלנו: מה השעה, מה אנחנו עושים ומתי.'},
   {t:20,who:'Carlos',es:'Noa, ¿qué hora es?',tr:'נועה, מה השעה?'},
   {t:24,who:'Noa',es:'Son las nueve menos cuarto.',tr:'השעה רבע לתשע.'},
   {t:28,who:'Carlos',es:'¡Uy! ¿A qué hora empieza la clase?',tr:'אוי! באיזו שעה מתחיל השיעור?'},
   {t:33,who:'Noa',es:'A las nueve en punto. ¡Vamos!',tr:'בתשע בדיוק. יאללה!'},
   {t:80,he:'שואלים {¿qué hora es?}. עונים {son las dos}, {son las tres}, ורק עם אחת: {es la una}.'},
   {t:160,he:'רבע וחצי: {y cuarto}, {y media}. ורבע ל… הוא "פחות רבע": {son las cinco menos cuarto} = רבע לחמש.'},
   {t:230,he:'"באיזו שעה" זה {¿a qué hora?}, והתשובה: {a las ocho}, {a la una}. ואם רוצים לדייק: {de la mañana}, {de la tarde}, {de la noche}.'},
   {t:280,he:'ימי השבוע, באות קטנה: {lunes}, {martes}, {miércoles}, {jueves}, {viernes}, {sábado}, {domingo}. בספרד השבוע מתחיל ביום שני.'},
   {t:350,he:'{¡Muy bien!} בתרגול נתרגל שעות וימים.'}],
  summary:['{¿Qué hora es?} → {Son las dos}, ורק {Es la una}','{y cuarto}, {y media}, {menos cuarto}, {en punto}','{¿A qué hora?} → {a las ocho}, {a la una}','ימי השבוע באות קטנה, והשבוע מתחיל ב-{lunes}']},
 {dur:360,
  chapters:[{t:0,name:'פתיחה',slide:'Mi rutina'},{t:20,name:'דיאלוג',slide:'Me levanto a las siete'},{t:90,name:'פעלים חוזרים',slide:'me levanto · me ducho · me acuesto'},{t:170,name:'הארוחות',slide:'desayuno · como · ceno'},{t:240,name:'סדר',slide:'primero · después · luego'},{t:310,name:'סיכום',slide:'¡Muy bien!'}],
  lines:[
   {t:0,he:'בסרטון הזה נלמד לתאר את סדר היום.'},
   {t:20,who:'Noa',es:'Carlos, ¿a qué hora te levantas?',tr:'קרלוס, באיזו שעה אתה קם?'},
   {t:25,who:'Carlos',es:'Me levanto a las siete. Primero me ducho y después desayuno.',tr:'אני קם בשבע. קודם אני מתקלח ואחר כך אוכל ארוחת בוקר.'},
   {t:34,who:'Noa',es:'Yo desayuno un café y voy al trabajo en metro.',tr:'אני שותה קפה לארוחת בוקר ונוסעת לעבודה במטרו.'},
   {t:90,he:'יש פעלים שבאים עם {me}: {me levanto}, {me ducho}, {me visto}, {me acuesto}. ה-{me} תמיד לפני הפועל.'},
   {t:170,he:'הארוחות: {desayuno} בבוקר, {como} בצהריים, {ceno} בערב. בספרד אוכלים צהריים בסביבות שתיים, וארוחת ערב בתשע או עשר.'},
   {t:240,he:'כדי לספר לפי הסדר: {primero}, {después}, {luego}. ו-{antes de}: {antes de cenar}.'},
   {t:310,he:'לסיכום: {me} לפני הפועל, והארוחות {desayuno}, {como}, {ceno}.'}],
  summary:['פעלים חוזרים: {me levanto}, {me ducho}, {me acuesto}: {me} לפני הפועל','{desayuno} · {como} · {ceno}','{primero}, {después}, {luego}','{antes de} + פועל: {antes de cenar}']},
 {dur:360,
  chapters:[{t:0,name:'פתיחה',slide:'¿Qué haces?'},{t:20,name:'דיאלוג',slide:'¿Qué haces los sábados?'},{t:80,name:'פעלי -ar',slide:'hablo · hablas · habla'},{t:170,name:'פעלי -er ו-ir',slide:'como · comes · vivo · vives'},{t:240,name:'כמה פעמים?',slide:'siempre · a veces · nunca'},{t:310,name:'סיכום',slide:'¡Hasta luego!'}],
  lines:[
   {t:0,he:'בסרטון האחרון ביחידה נלמד להטות פעלים ולומר כמה פעמים עושים משהו.'},
   {t:20,who:'Carlos',es:'¿Qué haces los sábados?',tr:'מה את עושה בשבתות?'},
   {t:24,who:'Noa',es:'Normalmente leo y a veces voy al cine. ¿Y tú?',tr:'בדרך כלל אני קוראת ולפעמים הולכת לקולנוע. ואתה?'},
   {t:31,who:'Carlos',es:'Yo siempre como con mis amigos. ¡Nunca estudio el sábado!',tr:'אני תמיד אוכל עם החברים שלי. אף פעם לא לומד בשבת!'},
   {t:80,he:'פעלים שנגמרים ב-ar: {hablo}, {hablas}, {habla}, {hablamos}, {habláis}, {hablan}.'},
   {t:170,he:'ב-er וב-ir כמעט אותו דבר, עם e: {como}, {comes}, {come}. {vivo}, {vives}, {vive}.'},
   {t:240,he:'כמה פעמים? {siempre}, {normalmente}, {a menudo}, {a veces}, {nunca}. ו-{nunca} בא בתחילת המשפט, בלי {no}: {Nunca ceno tarde}.'},
   {t:310,he:'{¡Hasta luego!} עכשיו תורכם לספר על השבוע שלכם.'}],
  summary:['‎-ar: {hablo}, {hablas}, {habla}, {hablamos}, {hablan}','‎-er/‎-ir: {como}, {comes}, {come} · {vivo}, {vives}, {vive}','{siempre}, {a menudo}, {a veces}, {nunca}','{los lunes} = בכל יום שני']}
];
const LESSONS=[
 {es:'¿Qué hora es?',he:'השעה וימי השבוע'},
 {es:'Mi rutina',he:'סדר היום ופעלים חוזרים'},
 {es:'¿Qué haces?',he:'פעלים בהווה ותדירות'}];

const F=(set,q,a,ex,hint)=>({set,type:'fill',q,a:[].concat(a),ex,hint});
const C=(set,q,opts,a,ex,o)=>Object.assign({set,type:'choice',q,opts,a,ex},o||{});
const PRACTICE=[
 [C('השעה','2:30 =',['Son las dos y media.','Es la dos y media.','Son las dos y cuarto.'],0,'son las + y media.'),
  C('השעה','1:00 =',['Son las una.','Es la una.'],1,'רק עם אחת: es la una.'),
  C('השעה','4:45 =',['Son las cuatro menos cuarto.','Son las cinco menos cuarto.'],1,'רבע לחמש = las cinco menos cuarto.'),
  C('השעה','9:15 =',['Son las nueve y cuarto.','Son las nueve y media.'],0,'y cuarto = ורבע.'),
  F('a la / a las','La clase es ___ ocho.','a las','a las + שעה.'),
  F('a la / a las','Como ___ una.','a la','רק עם אחת: a la una.'),
  C('ימים','איזה יום בא אחרי martes?',['lunes','miércoles','jueves'],1,'lunes, martes, miércoles.'),
  C('por / de','Trabajo ___ la mañana.',['por','de'],0,'בלי שעה: por la mañana.'),
  C('por / de','A las ocho ___ la tarde.',['por','de'],1,'אחרי שעה: de la tarde.')],
 [F('פעלים חוזרים','___ levanto a las siete.','me','me לפני הפועל.','yo'),
  C('פעלים חוזרים','איזה משפט נכון?',['Levanto me a las siete.','Me levanto a las siete.'],1,'me לפני הפועל.'),
  C('הארוחות','"אני אוכל/ת ארוחת ערב":',['ceno','como','desayuno'],0,'cenar = לאכול ארוחת ערב.'),
  C('הארוחות','"אני אוכל/ת ארוחת בוקר":',['desayuno','ceno','me ducho'],0,'desayunar.'),
  C('סדר','___ me ducho y después desayuno.',['Primero','Nunca','Antes'],0,'primero = קודם.'),
  C('השגרה','מה עושים קודם?',['me acuesto','me levanto'],1,'קודם קמים, ובסוף היום הולכים לישון.'),
  F('השגרה','___ a casa a las seis.','vuelvo','volver → vuelvo.','volver · yo'),
  C('השגרה','"אני יוצא/ת מהבית":',['salgo de casa','vuelvo a casa','voy a casa'],0,'salir = לצאת.')],
 [F('‎-ar','Tú ___ en un banco.','trabajas','tú → ‎-as.','trabajar'),
  F('‎-ar','Ella ___ español.','estudia','ella → ‎-a.','estudiar'),
  F('‎-er','Nosotros ___ a las dos.','comemos','nosotros → ‎-emos.','comer'),
  F('‎-ir','Ellos ___ en Madrid.','viven','ellos → ‎-en.','vivir'),
  F('‎-er','¿Tú ___ el periódico?','lees','tú → ‎-es.','leer'),
  C('תדירות','"אני אף פעם לא אוכל/ת מאוחר":',['Nunca ceno tarde.','No nunca ceno tarde.'],0,'nunca בתחילת המשפט, בלי no.'),
  C('תדירות','מה הכי הרבה?',['a veces','siempre','nunca'],1,'siempre = תמיד.'),
  C('ימים','"בכל יום שני אני הולך/ת לחדר כושר":',['El lunes voy al gimnasio.','Los lunes voy al gimnasio.'],1,'los lunes = בכל יום שני.'),
  C('pronto / tarde','Me levanto a las seis. Es muy…',['pronto','tarde'],0,'pronto = מוקדם.')]
];
const CQ=[C('תרבות','באיזו שעה אוכלים בדרך כלל ארוחת צהריים בספרד?',['12:00','14:00','17:00'],1,'la comida בסביבות 14:00–15:30.'),
 C('תרבות','חבר ספרדי אומר "Te veo esta tarde" ונפגשים ב-19:00. זה…',['מוזר: 19:00 זה כבר ערב','רגיל: la tarde נמשכת עד שמונה בערך'],1,'בספרד la tarde נמשכת עד הערב, וארוחת הערב ב-21:00 ואחריה.',{optsHe:true})];

/* reference boards: the clock and the week (lesson 1), the present tense (lesson 3) */
const tk=(big,small,say)=>`<button class="tile ft" type="button" data-say="${say}" aria-label="השמעה: ${say}"><b lang="es">${big}</b><small dir="rtl">${small}</small></button>`;
const INTROS=[
 ()=>`<div class="ref"><div class="hd"><h3>השעון והימים</h3><span class="note">לחצו כדי לשמוע</span></div>
   <div class="brow"><div class="lbl">השעה</div><div class="tiles wide">${tk('1:00','es la una','Es la una.')}${tk('2:00','son las dos','Son las dos.')}${tk('2:15','y cuarto','Son las dos y cuarto.')}${tk('2:30','y media','Son las dos y media.')}${tk('2:45','menos cuarto','Son las tres menos cuarto.')}${tk('3:00','en punto','Son las tres en punto.')}</div></div>
   <div class="brow"><div class="lbl">ימי השבוע · מתחילים ביום שני</div><div class="tiles wide">${tk('lunes','שני','lunes')}${tk('martes','שלישי','martes')}${tk('miércoles','רביעי','miércoles')}${tk('jueves','חמישי','jueves')}${tk('viernes','שישי','viernes')}${tk('sábado','שבת','sábado')}${tk('domingo','ראשון','domingo')}</div></div></div>`,
 null,
 ()=>`<div class="ref"><div class="hd"><h3>נטיית הפועל בהווה</h3><span class="note">לחצו כדי לשמוע</span></div>
   ${[['‎-ar · hablar','habl',['o','as','a','amos','áis','an']],['‎-er · comer','com',['o','es','e','emos','éis','en']],['‎-ir · vivir','viv',['o','es','e','imos','ís','en']]].map(([lbl,st,end])=>`<div class="brow"><div class="lbl">${lbl}</div><div class="tiles wide">${end.map((e,i)=>tk(st+'<em>'+e+'</em>',['yo','tú','él, ella, usted','nosotros','vosotros','ellos, ustedes'][i],st+e)).join('')}</div></div>`).join('')}</div>`];

const DIALOG=[
 ['C','Me levanto a las siete y cuarto.'],
 ['C','Primero me ducho y después desayuno un café.'],
 ['C','Salgo de casa a las ocho y empiezo a trabajar a las nueve.'],
 ['N','¿Y a qué hora comes?'],
 ['C','Como a las dos, como todos los españoles.'],
 ['C','Los viernes ceno con mis amigos y nunca me acuesto antes de la una.']];
const LQ=[
 C('האזנה','באיזו שעה קרלוס קם?',['7:00','7:15','7:30'],1,'a las siete y cuarto'),
 C('האזנה','מה הוא עושה קודם?',['מתקלח','אוכל ארוחת בוקר','יוצא מהבית'],0,'Primero me ducho.',{optsHe:true}),
 C('האזנה','באיזו שעה הוא מתחיל לעבוד?',['8:00','9:00','10:00'],1,'a las nueve'),
 C('האזנה','באיזו שעה הוא אוכל צהריים?',['13:00','14:00','15:00'],1,'a las dos'),
 C('האזנה','עם מי הוא אוכל ארוחת ערב בימי שישי?',['עם המשפחה','עם החברים','לבד'],1,'con mis amigos',{optsHe:true}),
 C('האזנה','מתי הוא הולך לישון בימי שישי?',['לפני חצות','לא לפני אחת בלילה','בעשר'],1,'nunca me acuesto antes de la una',{optsHe:true})];
const SAMPLE='Normalmente levanto a las siete. Me ducho y desayuno a la siete y media. Trabajo de Lunes a viernes. Como a las dos y ceno a las nueve. En sábado no trabajo. Me acuesto a las once y media.';
const QUIZ=[
 C('בוחן','3:30 =',['Son las tres y media.','Es la tres y media.','Son las tres y cuarto.'],0),
 C('בוחן','1:15 =',['Son las una y cuarto.','Es la una y cuarto.'],1),
 C('בוחן','"רבע לשמונה":',['las ocho menos cuarto','las siete menos cuarto','las ocho y cuarto'],0),
 C('בוחן','___ levanto a las siete.',['Me','Se','Te'],0),
 C('בוחן','Nosotros ___ en Haifa.',['vivimos','vivemos','viven'],0),
 C('בוחן','Tú ___ mucho.',['trabajas','trabajes','trabaja'],0),
 C('בוחן','"בכל שבת":',['el sábado','los sábados'],1),
 C('בוחן','איזה משפט נכון?',['No nunca como carne.','Nunca como carne.'],1),
 C('בוחן','לאכול ארוחת ערב:',['cenar','comer','desayunar'],0),
 C('בוחן','Trabajo ___ la tarde.',['por','de','a'],0)];
const CANDO=['לשאול ולומר מה השעה','לומר באיזו שעה אני עושה משהו','לתאר את סדר היום שלי','להשתמש בפעלים חוזרים: me levanto, me ducho','להטות פעלים רגילים בהווה','לומר כמה פעמים אני עושה משהו'];
