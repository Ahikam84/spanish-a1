/* ---------------- data ---------------- */
const V=(cat,lesson,list)=>list.map(([es,he,ex,exHe,tip])=>({es,he,ex,exHe,tip,cat,lesson}));
const VOCAB=[].concat(
 V('אני והעולם שלי',0,[
  ['¿cómo te llamas?','איך קוראים לך?','¿Cómo te llamas? —Me llamo Noa.','איך קוראים לך? —קוראים לי נועה.','יחידה 2'],
  ['¿de dónde eres?','מאיפה אתה? מאיפה את?','¿De dónde eres? —Soy de Israel.','מאיפה את? —אני מישראל.','יחידה 2'],
  ['¿cuántos años tienes?','בן כמה אתה? בת כמה את?','¿Cuántos años tienes? —Tengo treinta años.','בת כמה את? —אני בת שלושים.','גיל עם tener, לא ser'],
  ['¿a qué te dedicas?','במה אתה עוסק?','¿A qué te dedicas? —Soy profesora.','במה את עוסקת? —אני מורה.','מקצוע בלי un: soy profesora'],
  ['vivo en…','אני גר/ה ב…','Vivo en Haifa.','אני גר/ה בחיפה.'],
  ['hablo…','אני מדבר/ת…','Hablo hebreo, inglés y un poco de español.','אני מדבר/ת עברית, אנגלית וקצת ספרדית.'],
  ['tengo un hermano','יש לי אח','Tengo un hermano y dos hermanas.','יש לי אח ושתי אחיות.','יחידה 3'],
  ['mi madre','אמא שלי','Mi madre se llama Ruth.','לאמא שלי קוראים רות.'],
  ['es alto / alta','הוא גבוה, היא גבוהה','Mi padre es alto y simpático.','אבא שלי גבוה ונחמד.','מראה ואופי עם ser'],
  ['está casado / casada','הוא נשוי, היא נשואה','Mi hermano está casado.','אחי נשוי.'],
  ['hay','יש','En mi barrio hay un parque.','בשכונה שלי יש פארק.','hay = יש, קיים. está = נמצא'],
  ['está','נמצא, נמצאת','El baño está al lado de la cocina.','השירותים נמצאים ליד המטבח.','יחידה 4'],
  ['al lado de','ליד','El banco está al lado del supermercado.','הבנק ליד הסופר.','de + el = del'],
  ['cerca de','קרוב ל…','Vivo cerca de la playa.','אני גר/ה קרוב לים.'],
  ['a la derecha','מימין','La farmacia está a la derecha.','בית המרקחת מימין.'],
  ['mi piso','הדירה שלי','Mi piso es pequeño pero bonito.','הדירה שלי קטנה אבל יפה.','בספרד piso = דירה'],
  ['soy / estoy','אני (ser / estar)','Soy israelí y estoy en Madrid.','אני ישראלי/ת ואני במדריד.','ser = מי ומה אני. estar = איפה ואיך אני'],
  ['¿qué significa…?','מה פירוש…?','¿Qué significa "piso"?','מה פירוש "piso"?','יחידה 1']]),
 V('היום שלי',1,[
  ['son las ocho y media','השעה שמונה וחצי','Perdón, ¿qué hora es? —Son las ocho y media.','סליחה, מה השעה? —שמונה וחצי.','יחידה 5'],
  ['me levanto','אני קם/ה','Me levanto a las siete.','אני קם/ה בשבע.','me לפני הפועל'],
  ['a las siete','בשבע','Desayuno a las siete.','אני אוכל/ת ארוחת בוקר בשבע.'],
  ['normalmente','בדרך כלל','Normalmente ceno a las nueve.','בדרך כלל אני אוכל/ת ארוחת ערב בתשע.'],
  ['nunca','אף פעם','Nunca trabajo los domingos.','אני אף פעם לא עובד/ת בימי ראשון.','בלי no לפניו'],
  ['los lunes','בימי שני','Los lunes voy al gimnasio.','בימי שני אני הולך/ת לחדר כושר.'],
  ['desayuno','אני אוכל/ת ארוחת בוקר','Desayuno pan con tomate.','לארוחת בוקר אני אוכל/ת לחם עם עגבנייה.'],
  ['tengo hambre','אני רעב/ה','¡Tengo hambre! ¿Cenamos?','אני רעב/ה! נאכל ארוחת ערב?','יחידה 6: tener, לא estar'],
  ['quiero','אני רוצה','Quiero un café con leche.','אני רוצה קפה עם חלב.'],
  ['para mí','בשבילי','Para mí, una tortilla.','בשבילי, טורטייה.'],
  ['la cuenta, por favor','את החשבון, בבקשה','La cuenta, por favor. ¿Cuánto es?','את החשבון, בבקשה. כמה זה?'],
  ['está muy rico','טעים מאוד','¡La tortilla está muy rica!','הטורטייה טעימה מאוד!'],
  ['¿cuánto cuesta?','כמה זה עולה?','¿Cuánto cuesta esta camisa?','כמה עולה החולצה הזאת?','יחידה 7. ברבים: cuestan'],
  ['¿tiene otra talla?','יש לך מידה אחרת?','Me queda pequeña. ¿Tiene otra talla?','היא קטנה עליי. יש לך מידה אחרת?'],
  ['me queda grande','זה גדול עליי','El jersey me queda grande.','הסוודר גדול עליי.'],
  ['este / esta','הזה, הזאת','Esta falda es muy bonita.','החצאית הזאת יפה מאוד.'],
  ['una camisa blanca','חולצה לבנה','Busco una camisa blanca.','אני מחפש/ת חולצה לבנה.','הצבע מתאים לשם העצם'],
  ['con tarjeta','בכרטיס','¿Puedo pagar con tarjeta?','אפשר לשלם בכרטיס?']]),
 V('זמן פנוי ותוכניות',2,[
  ['me gusta','אני אוהב/ת','Me gusta leer.','אני אוהב/ת לקרוא.','יחידה 8. עם רבים: me gustan'],
  ['me encanta','אני מת/ה על…','Me encanta el calor.','אני מת/ה על החום.','בלי mucho'],
  ['a mí también','גם אני','—Me gusta viajar. —A mí también.','—אני אוהב/ת לטייל. —גם אני.'],
  ['a mí tampoco','גם אני לא','—No me gusta el frío. —A mí tampoco.','—אני לא אוהב/ת קור. —גם אני לא.'],
  ['juego al fútbol','אני משחק/ת כדורגל','Los sábados juego al fútbol.','בשבתות אני משחק/ת כדורגל.','jugar a + el = al'],
  ['voy al cine','אני הולך/ת לקולנוע','Los domingos voy al cine.','בימי ראשון אני הולך/ת לקולנוע.'],
  ['hace calor','חם','En agosto hace mucho calor.','באוגוסט חם מאוד.','יחידה 9: mucho, לא muy'],
  ['llueve','יורד גשם','En invierno llueve mucho.','בחורף יורד הרבה גשם.'],
  ['en verano','בקיץ','En verano voy a la playa.','בקיץ אני הולך/ת לים.'],
  ['el quince de agosto','החמישה עשר באוגוסט','Mi cumpleaños es el quince de agosto.','יום ההולדת שלי בחמישה עשר באוגוסט.'],
  ['mi cumpleaños es el…','יום ההולדת שלי ב…','Mi cumpleaños es el tres de mayo.','יום ההולדת שלי בשלושה במאי.','עם חודש בלבד: en mayo'],
  ['voy a viajar','אני הולך/ת לטייל','Este verano voy a viajar a España.','בקיץ הזה אני הולך/ת לטייל בספרד.','יחידה 10: ir a + פועל'],
  ['¿quieres venir?','רוצה לבוא?','¿Quieres venir a mi fiesta?','רוצה לבוא למסיבה שלי?'],
  ['lo siento, no puedo','מצטער/ת, אני לא יכול/ה','Lo siento, no puedo. ¿Otro día?','מצטער/ת, אני לא יכול/ה. ביום אחר?'],
  ['tengo que trabajar','אני צריך/ה לעבוד','El sábado tengo que trabajar.','בשבת אני צריך/ה לעבוד.'],
  ['¿quedamos?','ניפגש?','¿Quedamos el viernes a las ocho?','ניפגש ביום שישי בשמונה?'],
  ['¡vale!','סגור!','¡Vale! Hasta el viernes.','סגור! נתראה ביום שישי.'],
  ['¿qué vas a hacer?','מה אתה הולך לעשות?','¿Qué vas a hacer en verano?','מה אתה הולך לעשות בקיץ?'],
  ['me duele la cabeza','כואב לי הראש','¿Qué te pasa? —Me duele la cabeza.','מה יש לך? —כואב לי הראש.','יחידה 11. ברבים: me duelen los pies'],
  ['estoy cansado / cansada','אני עייף, אני עייפה','Estoy cansada porque trabajo mucho.','אני עייפה כי אני עובדת הרבה.','מצב עם estar'],
  ['tengo frío','קר לי','¿Cierras la ventana? Tengo frío.','תסגור את החלון? קר לי.','על אדם: tener. על מזג האוויר: hace frío'],
  ['voy en tren','אני נוסע/ת ברכבת','Voy a Madrid en tren.','אני נוסע/ת למדריד ברכבת.','en + כלי תחבורה, אבל a pie'],
  ['tengo una reserva','יש לי הזמנה','Buenas tardes, tengo una reserva.','צהריים טובים, יש לי הזמנה.']])
);
const GLOSS={noa:'נועה (שם)',carlos:'קרלוס (שם)',lucía:'לוסיה (שם)',hola:'שלום',me:'אותי, לי',llamo:'(llamarse) קוראים לי',soy:'(ser) אני',de:'מ־, של',madrid:'מדריד',y:'ו־, וגם',vivo:'(vivir) אני גר/ה',en:'ב־',barcelona:'ברצלונה',yo:'אני',israel:'ישראל',tengo:'(tener) יש לי',treinta:'שלושים',años:'שנים',profesora:'מורה',tienes:'(tener) יש לך',hermanos:'אחים',sí:'כן',un:'(לפני שם עצם בזכר) אחד',una:'(לפני שם עצם בנקבה) אחת',hermano:'אח',está:'(estar) הוא, נמצא',casado:'נשוי',vive:'(vivir) גר',haifa:'חיפה',hambre:'רעב',cenamos:'(cenar) נאכל ארוחת ערב',aquí:'כאן',vale:'בסדר, סגור',para:'בשביל',mí:'אני (אחרי מילת יחס)',tortilla:'טורטייה (חביתת תפוחי אדמה)',quiero:'(querer) אני רוצה',ensalada:'סלט',muy:'מאוד',rica:'טעימה',la:'ה־ (נקבה)',el:'ה־ (זכר)',los:'ה־ (זכר רבים)',las:'ה־ (נקבה רבים)',cuenta:'חשבון',por:'ב־',favor:'(por favor) בבקשה',cuánto:'כמה',es:'(ser) זה, הוא',qué:'מה',vas:'(ir) אתה הולך',a:'ל־',hacer:'לעשות',verano:'קיץ',voy:'(ir) אני הולך/ת',viajar:'לטייל',españa:'ספרד',encanta:'(encantar) מאוד מוצא חן',calor:'חום',también:'גם',quedamos:'(quedar) ניפגש',quince:'חמישה עשר',agosto:'אוגוסט',mi:'שלי',cumpleaños:'יום הולדת',mañana:'מחר, בוקר',sábado:'שבת',hace:'(hacer) יש (במזג אוויר)',buen:'טוב',tiempo:'מזג אוויר',te:'לך',apetece:'(apetecer) מתחשק',ir:'ללכת',playa:'חוף הים',podemos:'(poder) אנחנו יכולים',comer:'לאכול',restaurante:'מסעדה',cerca:'קרוב (cerca de)',del:'(de + el) של ה־',mar:'ים',no:'לא',puedo:'(poder) אני יכול/ה',que:'ש־ (tener que = צריך)',trabajar:'לעבוד',hasta:'עד',pero:'אבל',tarde:'אחר הצהריים',dos:'שתיים',media:'חצי',estación:'תחנה',llevo:'(llevar) אני מביא/ה',agua:'מים',fruta:'פירות',tú:'אתה, את',toallas:'מגבות',veinticinco:'עשרים וחמש',enfermera:'אחות (בבית חולים)',piso:'דירה',pequeño:'קטן',centro:'מרכז',con:'עם',gato:'חתול',trabajo:'(trabajar) אני עובד/ת',lunes:'יום שני',viernes:'יום שישי',tardes:'אחרי הצהריים',gusta:'(gustar) מוצא חן',mucho:'מאוד, הרבה',leer:'לקרוא',pasear:'לטייל',río:'נהר',sábados:'שבתות',juego:'(jugar) אני משחק/ת',al:'(a + el) ל־',tenis:'טניס',hermana:'אחות',nada:'בכלל',invierno:'חורף',porque:'כי',frío:'קור',llueve:'(llover) יורד גשם',escribes:'(escribir) אתה כותב',beso:'נשיקה',sevilla:'סביליה'};
const VIDEOS=[
 {dur:300,
  chapters:[{t:0,name:'פתיחה',slide:'Repaso 1'},{t:20,name:'דיאלוג',slide:'¡Hola! Me llamo Carlos'},{t:80,name:'מי אני',slide:'me llamo · soy de · tengo… años'},{t:150,name:'המשפחה',slide:'mi madre · es alto · está casado'},{t:210,name:'הבית והשכונה',slide:'hay · está · al lado de'},{t:260,name:'ser ו-estar',slide:'soy · estoy'},{t:290,name:'סיכום',slide:'¡Muy bien!'}],
  lines:[
   {t:0,he:'{¡Hola!} זו יחידת החזרה של הקורס. בשיעור הזה נחזור על יחידות 1 עד 4: להציג את עצמנו, המשפחה והבית.'},
   {t:20,who:'Carlos',es:'Hola, me llamo Carlos. Soy de Madrid y vivo en Barcelona.',tr:'שלום, קוראים לי קרלוס. אני ממדריד ואני גר בברצלונה.'},
   {t:27,who:'Noa',es:'¡Hola! Yo soy Noa, soy de Israel. Tengo treinta años y soy profesora.',tr:'שלום! אני נועה, אני מישראל. אני בת שלושים ואני מורה.'},
   {t:35,who:'Carlos',es:'¿Tienes hermanos?',tr:'יש לך אחים?'},
   {t:38,who:'Noa',es:'Sí, tengo un hermano. Está casado y vive en Haifa.',tr:'כן, יש לי אח. הוא נשוי וגר בחיפה.'},
   {t:80,he:'מציגים את עצמנו: {¿cómo te llamas?}, {¿de dónde eres?}, {¿cuántos años tienes?}, {¿a qué te dedicas?}, {vivo en…}, {hablo…}.'},
   {t:150,he:'המשפחה: {mi madre}, {tengo un hermano}. מראה ואופי עם ser: {es alto}. מצב משפחתי: {está casado}.'},
   {t:210,he:'בבית ובשכונה: {hay} לדבר שקיים, {está} למקום שלו. {al lado de}, {cerca de}, {a la derecha}. ו-{mi piso}.'},
   {t:260,he:'{soy / estoy}: ser למי שאני, estar למקום ולמצב. וכשלא מבינים: {¿qué significa…?}'},
   {t:290,he:'{¡Muy bien!} עכשיו נתרגל.'}],
  summary:['{me llamo…} · {soy de…} · {tengo… años}','מראה עם ser: {es alto} · מצב עם estar: {está casado}','{hay} = יש · {está} = נמצא','{al lado de}, {cerca de}, {a la derecha}']},
 {dur:300,
  chapters:[{t:0,name:'פתיחה',slide:'Repaso 2'},{t:20,name:'דיאלוג',slide:'¡Tengo hambre!'},{t:80,name:'השעה והשגרה',slide:'me levanto · a las siete'},{t:150,name:'במסעדה',slide:'para mí · la cuenta'},{t:220,name:'בחנות',slide:'¿cuánto cuesta? · me queda grande'},{t:280,name:'סיכום',slide:'¡Muy bien!'}],
  lines:[
   {t:0,he:'בשיעור הזה נחזור על יחידות 5 עד 7: סדר היום, אוכל וקניות.'},
   {t:20,who:'Noa',es:'Carlos, son las ocho y media. ¡Tengo hambre!',tr:'קרלוס, שמונה וחצי. אני רעבה!'},
   {t:25,who:'Carlos',es:'¿Cenamos aquí? Para mí, una tortilla.',tr:'נאכל כאן? בשבילי, טורטייה.'},
   {t:30,who:'Noa',es:'Yo quiero una ensalada. ¡Mmm, está muy rica!',tr:'אני רוצה סלט. ממ, הוא טעים מאוד!'},
   {t:36,who:'Carlos',es:'La cuenta, por favor. ¿Cuánto es?',tr:'את החשבון, בבקשה. כמה זה?'},
   {t:80,he:'השעה והשגרה: {son las ocho y media}, {me levanto} {a las siete}, {desayuno}. ותדירות: {normalmente}, {nunca}, {los lunes}.'},
   {t:150,he:'במסעדה: {tengo hambre}, {quiero}, {para mí}, {está muy rico}, {la cuenta, por favor}.'},
   {t:220,he:'בחנות: {¿cuánto cuesta?}, {¿tiene otra talla?}, {me queda grande}, {este / esta}, {una camisa blanca}, ומשלמים {con tarjeta}.'},
   {t:280,he:'{¡Muy bien!} עכשיו נתרגל.'}],
  summary:['{son las ocho y media} · {me levanto a las siete}','{normalmente}, {nunca}, {los lunes}','{tengo hambre} · {para mí} · {la cuenta, por favor}','{¿cuánto cuesta?} · {me queda grande} · {una camisa blanca}']},
 {dur:300,
  chapters:[{t:0,name:'פתיחה',slide:'Repaso 3'},{t:20,name:'דיאלוג',slide:'¿Qué vas a hacer en verano?'},{t:80,name:'gustar ותחביבים',slide:'me gusta · a mí también'},{t:150,name:'מזג אוויר ותאריכים',slide:'hace calor · el quince de agosto'},{t:220,name:'תוכניות',slide:'¿quieres venir? · tengo que…'},{t:250,name:'בריאות ונסיעות',slide:'me duele · estoy cansado · en tren'},{t:280,name:'סיכום',slide:'¡Enhorabuena!'}],
  lines:[
   {t:0,he:'בשיעור האחרון בקורס נחזור על יחידות 8 עד 11: זמן פנוי, מזג אוויר, תוכניות, בריאות ונסיעות.'},
   {t:20,who:'Carlos',es:'Noa, ¿qué vas a hacer en verano?',tr:'נועה, מה את הולכת לעשות בקיץ?'},
   {t:24,who:'Noa',es:'Voy a viajar a España. ¡Me encanta el calor!',tr:'אני הולכת לטייל בספרד. אני מתה על החום!'},
   {t:29,who:'Carlos',es:'¡A mí también! ¿Quedamos en Madrid el quince de agosto?',tr:'גם אני! ניפגש במדריד בחמישה עשר באוגוסט?'},
   {t:36,who:'Noa',es:'¡Vale! Es mi cumpleaños.',tr:'סגור! זה יום ההולדת שלי.'},
   {t:80,he:'אוהבים: {me gusta}, {me encanta}, {a mí también}, {a mí tampoco}. ותחביבים: {juego al fútbol}, {voy al cine}.'},
   {t:150,he:'{hace calor}, {llueve}, {en verano}. ותאריכים: {el quince de agosto}, {mi cumpleaños es el…}.'},
   {t:220,he:'תוכניות: {¿qué vas a hacer?}, {voy a viajar}. מזמינים: {¿quieres venir?}, {¿quedamos?}, ועונים {¡vale!} או {lo siento, no puedo}, {tengo que trabajar}.'},
   {t:250,he:'בריאות ותחושות: {me duele la cabeza}, {estoy cansado}, {tengo frío}. ובדרכים: {voy en tren}, ובמלון {tengo una reserva}.'},
   {t:280,he:'{¡Enhorabuena!} סיימתם את כל החומר של רמה A1. נשאר רק המבחן המדומה.'}],
  summary:['{me gusta} / {me gustan} · {a mí también}','{hace calor} · {el quince de agosto}','{voy a viajar}: ir a + פועל','{¿quieres venir?} · {lo siento, no puedo}','{me duele} · {estoy cansado} · {tengo frío} · {en tren}']}
];
const LESSONS=[
 {es:'Repaso 1',he:'אני, המשפחה והבית (יחידות 1–4)'},
 {es:'Repaso 2',he:'היום, האוכל והקניות (יחידות 5–7)'},
 {es:'Repaso 3',he:'זמן פנוי, תוכניות, בריאות ונסיעות (יחידות 8–11)'}];

const F=(set,q,a,ex,hint)=>({set,type:'fill',q,a:[].concat(a),ex,hint});
const C=(set,q,opts,a,ex,o)=>Object.assign({set,type:'choice',q,opts,a,ex},o||{});
const PRACTICE=[
 [C('גיל','"אני בן/בת 30":',['Soy treinta años.','Tengo treinta años.'],1,'גיל עם tener.'),
  C('מקצוע','"אני מורה":',['Soy profesora.','Soy una profesora.'],0,'מקצוע בלי un/una.'),
  F('הצגה','Me ___ Noa.','llamo','llamarse → me llamo.','llamarse · yo'),
  C('ser / estar','Mi hermano ___ alto.',['es','está'],0,'מראה: ser.'),
  C('ser / estar','Madrid ___ en España.',['es','está'],1,'מקום: estar.'),
  C('hay / está','En mi barrio ___ un parque.',['hay','está'],0,'קיים: hay.'),
  C('hay / está','El parque ___ cerca de mi casa.',['hay','está'],1,'איפה הדבר: está.'),
  C('de + el','al lado ___ banco',['de el','del'],1,'de + el = del.')],
 [C('השעה','1:30 =',['Son las una y media.','Es la una y media.'],1,'עם אחת: es la una.'),
  F('פעלים חוזרים','___ levanto a las siete.','me','me לפני הפועל.','yo'),
  C('תדירות','"אני אף פעם לא עובד/ת בשבת":',['Nunca trabajo el sábado.','No nunca trabajo el sábado.'],0,'nunca בלי no.'),
  C('רעב','"אני רעב/ה":',['Estoy hambre.','Tengo hambre.'],1,'tener hambre.'),
  F('querer','Yo ___ un café. (רוצה)','quiero','e→ie: quiero.','querer · yo'),
  C('מחיר','¿Cuánto ___ los zapatos?',['cuesta','cuestan'],1,'ברבים: cuestan.'),
  C('צבעים','una camisa ___',['blanco','blanca'],1,'camisa נקבה: blanca.'),
  C('este / esta','___ falda',['Este','Esta'],1,'falda נקבה.')],
 [C('gustar','Me ___ las series.',['gusta','gustan'],1,'ברבים: gustan.'),
  C('gustar','—No me gusta el frío. —A mí…',['también','tampoco'],1,'אחרי שלילה: tampoco.'),
  C('jugar','"אני משחק/ת כדורגל":',['Juego fútbol.','Juego al fútbol.'],1,'jugar a + el = al.'),
  C('מזג אוויר','"חם מאוד":',['hace muy calor','hace mucho calor'],1,'hace + mucho.'),
  C('תאריכים','Mi cumpleaños es ___ mayo.',['el','en'],1,'עם חודש בלבד: en.'),
  C('ir a','Este verano ___ viajar.',['voy','voy a'],1,'ir a + פועל.'),
  C('tener que','"אני צריך/ה לעבוד":',['Tengo trabajar.','Tengo que trabajar.'],1,'tener que.'),
  F('poder','Lo siento, no ___.','puedo','poder → puedo.','poder · yo'),
  C('duele','Me ___ los pies.',['duele','duelen'],1,'ברבים: duelen.'),
  C('estar / tener','"קר לי":',['Estoy frío.','Tengo frío.'],1,'על אדם: tener frío.'),
  C('תחבורה','"ברגל":',['en pie','a pie'],1,'a pie, אבל en tren.')]
];
const CQ=[C('DELE','כמה חלקים יש במבחן DELE A1?',['שניים','ארבעה','שישה'],1,'קריאה, שמיעה, כתיבה ודיבור.',{optsHe:true}),
 C('DELE','מה צריך כדי לעבור?',['60 מתוך 100, ולפחות 30 בכל צמד חלקים','100 מתוך 100','רק לעבור את חלק הדיבור'],0,'קריאה וכתיבה הם צמד אחד, שמיעה ודיבור צמד שני.',{optsHe:true})];

/* reference boards: ser, estar and hay (lesson 1), gustar and ir a (lesson 3) */
const tk=(big,small,say)=>`<button class="tile ft" type="button" data-say="${say}" aria-label="השמעה: ${say}"><b lang="es">${big}</b><small dir="rtl">${small}</small></button>`;
const INTROS=[
 ()=>`<div class="ref"><div class="hd"><h3>ser · estar · hay</h3><span class="note">לחצו כדי לשמוע</span></div>
   <div class="brow"><div class="lbl">ser · מי ומה</div><div class="tiles wide">${tk('soy de Israel','מוצא','Soy de Israel.')}${tk('soy profesora','מקצוע','Soy profesora.')}${tk('es alto','מראה ואופי','Es alto.')}</div></div>
   <div class="brow"><div class="lbl">estar · איפה ואיך</div><div class="tiles wide">${tk('estoy en Madrid','מקום','Estoy en Madrid.')}${tk('está casado','מצב','Está casado.')}${tk('está al lado de…','מיקום','Está al lado del banco.')}</div></div>
   <div class="brow"><div class="lbl">hay · יש, קיים</div><div class="tiles wide">${tk('hay un parque','יש פארק','Hay un parque.')}${tk('¿hay un banco?','יש בנק?','¿Hay un banco cerca?')}</div></div></div>`,
 ()=>`<div class="ref"><div class="hd"><h3>מילות שאלה</h3><span class="note">לחצו כדי לשמוע</span></div>
   <div class="brow"><div class="lbl">מה, מי, איך</div><div class="tiles wide">${tk('¿qué?','מה?','¿Qué quieres?')}${tk('¿quién?','מי?','¿Quién es?')}${tk('¿cómo?','איך?','¿Cómo te llamas?')}${tk('¿cuál?','איזה?','¿Cuál prefieres?')}</div></div>
   <div class="brow"><div class="lbl">איפה, מתי, למה</div><div class="tiles wide">${tk('¿dónde?','איפה?','¿Dónde vives?')}${tk('¿cuándo?','מתי?','¿Cuándo es tu cumpleaños?')}${tk('¿por qué?','למה?','¿Por qué estudias español?')}</div></div>
   <div class="brow"><div class="lbl">כמה · מתאים למין ולמספר</div><div class="tiles wide">${tk('¿cuánto?','כמה? (מחיר)','¿Cuánto cuesta?')}${tk('¿cuántos?','כמה? (זכר רבים)','¿Cuántos años tienes?')}${tk('¿cuántas?','כמה? (נקבה רבים)','¿Cuántas hermanas tienes?')}</div></div></div>`,
 ()=>`<div class="ref"><div class="hd"><h3>gustar · ir a</h3><span class="note">לחצו כדי לשמוע</span></div>
   <div class="brow"><div class="lbl">gustar</div><div class="tiles wide">${tk('me gusta <em>leer</em>','פועל','Me gusta leer.')}${tk('me gusta <em>el cine</em>','יחיד','Me gusta el cine.')}${tk('me gust<em>an</em> las series','רבים','Me gustan las series.')}${tk('a mí también','גם אני','A mí también.')}${tk('a mí tampoco','גם אני לא','A mí tampoco.')}</div></div>
   <div class="brow"><div class="lbl">ir a + פועל</div><div class="tiles wide">${tk('voy a viajar','אני הולך/ת לטייל','Voy a viajar.')}${tk('¿qué vas a hacer?','מה תעשה?','¿Qué vas a hacer?')}${tk('vamos a cenar','נאכל ארוחת ערב','Vamos a cenar.')}</div></div></div>`];

const DIALOG=[
 ['N','Hola, Carlos. Soy Noa. Mañana es sábado y hace buen tiempo.'],
 ['N','¿Te apetece ir a la playa? Podemos comer en un restaurante cerca del mar.'],
 ['C','¡Hola, Noa! Mañana por la mañana no puedo, tengo que trabajar hasta la una.'],
 ['C','Pero por la tarde sí. ¿Quedamos a las dos y media en la estación?'],
 ['N','¡Vale! Yo llevo el agua y la fruta. ¿Y tú?'],
 ['C','Yo llevo las toallas. ¡Hasta mañana!']];
const LQ=[
 C('הבנת הנשמע','איך מזג האוויר מחר?',['יורד גשם','מזג אוויר טוב','קר'],1,'hace buen tiempo',{optsHe:true}),
 C('הבנת הנשמע','מה נועה מציעה?',['ללכת לים','ללכת לקולנוע','לבשל בבית'],0,'¿Te apetece ir a la playa?',{optsHe:true}),
 C('הבנת הנשמע','למה קרלוס לא יכול בבוקר?',['הוא צריך ללמוד','הוא עובד עד אחת','הוא ישן'],1,'tengo que trabajar hasta la una',{optsHe:true}),
 C('הבנת הנשמע','באיזו שעה הם נפגשים?',['1:00','2:30','12:30'],1,'a las dos y media'),
 C('הבנת הנשמע','איפה?',['בתחנה','במסעדה','על החוף'],0,'en la estación',{optsHe:true}),
 C('הבנת הנשמע','מה נועה מביאה?',['מגבות','מים ופירות','אוכל מהמסעדה'],1,'Yo llevo el agua y la fruta.',{optsHe:true})];
/* reading: an e-mail, DELE A1 style */
const READ=['¡Hola! Me llamo Lucía y soy de Sevilla. Tengo veinticinco años y soy enfermera.','Vivo en un piso pequeño en el centro con mi gato, Tito. Trabajo de lunes a viernes por la mañana.','Por las tardes me gusta mucho leer y pasear por el río. Los sábados juego al tenis con mi hermana.','No me gusta nada el invierno, porque hace frío y llueve. En agosto voy a viajar a Israel. ¿Me escribes?','Un beso, Lucía'];
const RQ=[
 C('הבנת הנקרא','מאיפה לוסיה?',['ממדריד','מסביליה','מברצלונה'],1,'soy de Sevilla',{optsHe:true}),
 C('הבנת הנקרא','מה המקצוע שלה?',['מורה','אחות','מוכרת'],1,'soy enfermera',{optsHe:true}),
 C('הבנת הנקרא','עם מי היא גרה?',['עם אחותה','לבד, עם חתול','עם ההורים'],1,'con mi gato, Tito',{optsHe:true}),
 C('הבנת הנקרא','מה היא עושה בשבתות?',['משחקת טניס עם אחותה','עובדת','מטיילת ליד הנהר'],0,'Los sábados juego al tenis con mi hermana.',{optsHe:true}),
 C('הבנת הנקרא','למה היא לא אוהבת את החורף?',['כי אין עבודה','כי קר ויורד גשם'],1,'hace frío y llueve',{optsHe:true}),
 C('הבנת הנקרא','מה התוכנית שלה לאוגוסט?',['לטוס לישראל','ללכת לים בסביליה'],0,'En agosto voy a viajar a Israel.',{optsHe:true})];
const SAMPLE='Hola, Lucía: Me llamo Omer y soy de Israel. Soy treinta años y soy profesor. Vivo en Haifa con mi familia. Normalmente levanto a las siete. Me gusta los deportes y yo gusto leer. En Agosto hace muy calor en Israel. ¿Cuándo vas venir? Un abrazo, Omer';
const QUIZ=[
 C('מבחן מסכם','"אני בת 25":',['Soy veinticinco años.','Tengo veinticinco años.'],1),
 C('מבחן מסכם','El banco ___ al lado de la farmacia.',['es','está','hay'],1),
 C('מבחן מסכם','1:15 =',['Es la una y cuarto.','Son la una y cuarto.'],0),
 C('מבחן מסכם','___ levanto a las seis.',['Me','Se','Yo'],0),
 C('מבחן מסכם','"אני רעב/ה":',['Estoy hambre.','Tengo hambre.'],1),
 C('מבחן מסכם','Me ___ la espalda.',['duele','duelen'],0),
 C('מבחן מסכם','Me ___ los libros.',['gusta','gustan'],1),
 C('מבחן מסכם','En agosto hace ___ calor.',['muy','mucho'],1),
 C('מבחן מסכם','Este verano ___ a viajar.',['voy','vamos a','va a'],0),
 C('מבחן מסכם','—¿Quieres venir? —Lo siento, no puedo. Tengo ___ trabajar.',['de','que','a'],1)];
const CANDO=['להציג את עצמי, את המשפחה ואת הבית','לתאר את סדר היום שלי','להזמין במסעדה ולקנות בחנות','לספר איך אני מרגיש/ה, לנסוע ולהירשם במלון','לומר מה אני אוהב/ת ולדבר על מזג האוויר','לדבר על תוכניות ולקבוע להיפגש','לגשת למבחן DELE A1'];
