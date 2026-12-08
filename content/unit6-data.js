/* ---------------- data ---------------- */
const V=(cat,lesson,list)=>list.map(([es,he,ex,exHe,tip])=>({es,he,ex,exHe,tip,cat,lesson}));
const VOCAB=[].concat(
 V('אוכל ושתייה',0,[
  ['el pan','לחם','Desayuno pan con tomate.','לארוחת בוקר אני אוכל/ת לחם עם עגבנייה.','pan con tomate: ארוחת בוקר קלאסית בספרד'],
  ['el queso','גבינה','Quiero un bocadillo de queso.','אני רוצה כריך גבינה.'],
  ['el huevo','ביצה','Como dos huevos por la mañana.','אני אוכל/ת שתי ביצים בבוקר.','ה-h שקטה: "וּאֵבוֹ"'],
  ['la fruta','פרי, פירות','Siempre como fruta.','אני תמיד אוכל/ת פירות.','la fruta ביחיד = פירות באופן כללי'],
  ['la manzana','תפוח','Una manzana, por favor.','תפוח אחד, בבקשה.'],
  ['la naranja','תפוז','Un zumo de naranja.','מיץ תפוזים.','ה-j נשמעת כמו ח: "נָרָנְחָה"'],
  ['las verduras','ירקות','Como muchas verduras.','אני אוכל/ת הרבה ירקות.'],
  ['la ensalada','סלט','Una ensalada mixta, por favor.','סלט מעורב, בבקשה.'],
  ['el tomate','עגבנייה','Una ensalada de tomate.','סלט עגבניות.'],
  ['la carne','בשר','No como carne.','אני לא אוכל/ת בשר.'],
  ['el pollo','עוף','Pollo con patatas.','עוף עם תפוחי אדמה.','ll נשמעת כמו י: "פּוֹיוֹ"'],
  ['el pescado','דג (לאכילה)','El pescado está muy rico.','הדג טעים מאוד.','el pez = דג חי במים. el pescado = דג בצלחת'],
  ['el arroz','אורז','La paella es un plato de arroz.','פאייה היא מנה של אורז.'],
  ['las patatas','תפוחי אדמה','Patatas fritas, por favor.','צ\'יפס, בבקשה.','בספרד patatas, באמריקה הלטינית papas'],
  ['el bocadillo','כריך (בבגט)','Un bocadillo de jamón.','כריך עם נקניק חזיר.','bocadillo = בלחם באגט. sándwich = בלחם פרוס'],
  ['el agua','מים','Agua sin gas, por favor.','מים בלי גז, בבקשה.','agua היא נקבה, אבל אומרים el agua: el לפני a מוטעמת. agua fría'],
  ['el café con leche','קפה עם חלב','Un café con leche, por favor.','קפה עם חלב, בבקשה.','café solo = אספרסו'],
  ['el té','תה','¿Té o café?','תה או קפה?','té עם טילדה = תה. te בלי טילדה = אותך'],
  ['la leche','חלב','Bebo leche por la noche.','אני שותה חלב בערב.'],
  ['el zumo','מיץ','Un zumo de naranja natural.','מיץ תפוזים טבעי.','באמריקה הלטינית: el jugo'],
  ['la cerveza','בירה','Una cerveza muy fría.','בירה קרה מאוד.'],
  ['el vino','יין','¿Vino tinto o blanco?','יין אדום או לבן?','יין אדום = vino tinto, לא rojo']]),
 V('במסעדה',1,[
  ['una mesa para dos','שולחן לשניים','Una mesa para dos, por favor.','שולחן לשניים, בבקשה.'],
  ['la carta','התפריט','¿Nos trae la carta, por favor?','אפשר לקבל את התפריט, בבקשה?','la carta = התפריט המלא. el menú = לרוב menú del día'],
  ['el menú del día','ארוחה עסקית','El menú del día cuesta doce euros.','הארוחה העסקית עולה שנים עשר יורו.','מנה ראשונה, עיקרית, קינוח ושתייה במחיר אחד'],
  ['de primero','כמנה ראשונה','De primero, sopa.','כמנה ראשונה, מרק.'],
  ['de segundo','כמנה עיקרית','De segundo, pescado.','כמנה עיקרית, דג.'],
  ['de postre','לקינוח','De postre, fruta.','לקינוח, פירות.'],
  ['para beber','לשתייה','¿Y para beber?','ומה לשתות?'],
  ['¿qué desea?','מה תרצה? מה תרצי? (בנימוס)','Buenas tardes, ¿qué desea?','צהריים טובים, מה תרצה?','בצורת usted, כמו שמלצר פונה ללקוח'],
  ['quiero','אני רוצה','Quiero una ensalada.','אני רוצה סלט.','querer: quiero, quieres, quiere'],
  ['para mí','בשבילי','Para mí, el pollo.','בשבילי העוף.','mí עם טילדה = אני (אחרי para). mi בלי = שלי'],
  ['¿me trae…?','תביא לי…? תביאי לי…?','¿Me trae un poco de pan?','אפשר לקבל עוד קצת לחם?','מילולית: "אתה מביא לי…?". מנומס וטבעי'],
  ['¿algo más?','עוד משהו?','¿Algo más? —No, gracias.','עוד משהו? —לא, תודה.'],
  ['la cuenta','החשבון','La cuenta, por favor.','את החשבון, בבקשה.'],
  ['¿cuánto es?','כמה זה?','¿Cuánto es todo?','כמה זה הכול?'],
  ['la sopa','מרק','Una sopa de verduras.','מרק ירקות.'],
  ['el postre','הקינוח','¿Qué hay de postre?','מה יש לקינוח?'],
  ['el camarero / la camarera','המלצר, המלצרית','El camarero es muy simpático.','המלצר נחמד מאוד.'],
  ['la tapa','טאפס, מנה קטנה','Con la cerveza, una tapa.','עם הבירה, טאפס.','ביחיד tapa, ברבים tapas'],
  ['está muy rico','זה טעים מאוד','¡El pescado está muy rico!','הדג טעים מאוד!','rico על אוכל = טעים. עם estar']]),
 V('מה בא לך?',2,[
  ['querer','לרצות','¿Quieres un café?','אתה רוצה קפה?','e→ie: quiero, quieres, quiere, queremos, queréis, quieren'],
  ['preferir','להעדיף','Prefiero el té.','אני מעדיף/ה תה.','e→ie: prefiero, prefieres, prefiere, preferimos'],
  ['tengo hambre','אני רעב/ה','Tengo mucha hambre.','אני מאוד רעב/ה.','מילולית "יש לי רעב". ה-h שקטה: "אַמְבְּרֵה"'],
  ['tengo sed','אני צמא/ה','Tengo sed. ¿Hay agua?','אני צמא/ה. יש מים?'],
  ['con','עם','Un café con leche.','קפה עם חלב.'],
  ['sin','בלי','Agua sin gas.','מים בלי גז.'],
  ['un poco de','קצת','Un poco de pan, por favor.','קצת לחם, בבקשה.'],
  ['mucho / mucha','הרבה','Bebo mucha agua.','אני שותה הרבה מים.','מתאים למין: mucho pan, mucha agua'],
  ['nada','כלום, שום דבר','No bebo nada.','אני לא שותה כלום.','no + פועל + nada'],
  ['soy vegetariano/a','אני צמחוני/ת','Soy vegetariana, no como carne.','אני צמחונית, אני לא אוכלת בשר.'],
  ['¿qué prefieres?','מה אתה מעדיף? מה את מעדיפה?','¿Qué prefieres, carne o pescado?','מה אתה מעדיף, בשר או דג?'],
  ['o','או','¿Té o café?','תה או קפה?'],
  ['también','גם','Yo también quiero agua.','גם אני רוצה מים.'],
  ['tampoco','גם לא','Yo tampoco como carne.','גם אני לא אוכל/ת בשר.','אחרי משפט שלילי: tampoco, לא también'],
  ['caliente','חם (אוכל, שתייה)','La sopa está muy caliente.','המרק חם מאוד.'],
  ['frío / fría','קר','Una cerveza muy fría.','בירה קרה מאוד.'],
  ['dulce','מתוק','El postre es muy dulce.','הקינוח מתוק מאוד.'],
  ['la comida','האוכל; ארוחת הצהריים','La comida española es muy rica.','האוכל הספרדי טעים מאוד.','la comida = גם ארוחת הצהריים (יחידה 5)']])
);
const GLOSS={noa:'נועה (שם)',carlos:'קרלוס (שם)',qué:'מה',desayunas:'(desayunar) את אוכלת ארוחת בוקר',desayuno:'(desayunar) אני אוכל/ת ארוחת בוקר',normalmente:'בדרך כלל',nunca:'אף פעם',siempre:'תמיד',pan:'לחם',tomate:'עגבנייה',café:'קפה',leche:'חלב',fruta:'פירות',zumo:'מיץ',naranja:'תפוז',huevos:'ביצים',yo:'אני',tú:'אתה, את',y:'ו־, וגם',o:'או',con:'עם',sin:'בלי',de:'של, מ־',un:'(לפני שם עצם בזכר) אחד',una:'(לפני שם עצם בנקבה) אחת',el:'ה־ (זכר)',la:'ה־ (נקבה)',los:'ה־ (זכר רבים)',las:'ה־ (נקבה רבים)',no:'לא',sí:'כן',por:'ב־',favor:'טובה (por favor = בבקשה)',mañana:'בוקר, מחר',como:'(comer) אני אוכל/ת',comemos:'(comer) אנחנו אוכלים',algo:'משהו',buenas:'טובות (ברכה)',tardes:'אחר הצהריים',hola:'שלום',para:'בשביל, ל־',mí:'אני (אחרי מילת יחס)',menú:'תפריט, ארוחה עסקית',día:'יום',primero:'ראשון',segundo:'שני',sopa:'מרק',pollo:'עוף',patatas:'תפוחי אדמה',beber:'לשתות',agua:'מים',gracias:'תודה',desea:'(desear) אתה רוצה (בנימוס)',postre:'קינוח',hay:'יש',quiero:'(querer) אני רוצה',quieres:'(querer) אתה רוצה',prefieres:'(preferir) אתה מעדיף',prefiero:'(preferir) אני מעדיף/ה',tengo:'(tener) יש לי',mucha:'הרבה (נקבה)',mucho:'הרבה',hambre:'רעב',sed:'צמא',vale:'בסדר, אוקיי',carne:'בשר',pescado:'דג',tampoco:'גם לא',también:'גם',gas:'גז',cuenta:'חשבון',cuánto:'כמה',es:'(ser) זה, הוא',está:'(estar) הוא, זה',muy:'מאוד',rico:'טעים',rica:'טעימה',todo:'הכול',me:'לי',trae:'(traer) מביא',poco:'מעט',cerveza:'בירה',tapa:'טאפס',vino:'יין',tinto:'(יין) אדום',ensalada:'סלט',mixta:'מעורבת',queso:'גבינה',bocadillo:'כריך',nos:'לנו',carta:'תפריט',mesa:'שולחן',dos:'שתיים, שניים',euros:'יורו',doce:'שתים עשרה',pero:'אבל',vegetariana:'צמחונית',vegetariano:'צמחוני',tenemos:'(tener) יש לנו',cuesta:'(costar) עולה',bebes:'(beber) אתה שותה',bebo:'(beber) אני שותה',nada:'כלום',caliente:'חם',fría:'קרה',dulce:'מתוק',comida:'אוכל, ארוחת צהריים',jamón:'נקניק חזיר מיובש',este:'זה (זכר)',bar:'בר',tiene:'(tener) יש לו',bueno:'טוב',bebida:'שתייה',alcohol:'אלכוהול',aproveche:'(¡Que aproveche!) בתיאבון'};
const VIDEOS=[
 {dur:380,
  chapters:[{t:0,name:'פתיחה',slide:'Comer y beber'},{t:20,name:'דיאלוג',slide:'¿Qué desayunas?'},{t:80,name:'ארוחת בוקר',slide:'pan · queso · café con leche'},{t:160,name:'פירות וירקות',slide:'la fruta · las verduras'},{t:230,name:'המנה העיקרית',slide:'carne · pollo · pescado'},{t:300,name:'לשתות',slide:'agua · cerveza · vino'},{t:350,name:'סיכום',slide:'¡Que aproveche!'}],
  lines:[
   {t:0,he:'{¡Hola!} ביחידה הזו נדבר על אוכל: מה אנחנו אוכלים ושותים, ואיך מזמינים במסעדה.'},
   {t:20,who:'Carlos',es:'Noa, ¿qué desayunas?',tr:'נועה, מה את אוכלת לארוחת בוקר?'},
   {t:24,who:'Noa',es:'Normalmente pan con tomate y un café con leche.',tr:'בדרך כלל לחם עם עגבנייה וקפה עם חלב.'},
   {t:30,who:'Carlos',es:'Yo desayuno fruta y un zumo de naranja.',tr:'אני אוכל פירות ומיץ תפוזים.'},
   {t:35,who:'Noa',es:'¿Y huevos?',tr:'וביצים?'},
   {t:38,who:'Carlos',es:'No, nunca como huevos por la mañana.',tr:'לא, אני אף פעם לא אוכל ביצים בבוקר.'},
   {t:80,he:'בארוחת הבוקר: {el pan}, {el queso}, {el bocadillo}. ולשתות: {el té}, {la leche}, {el zumo}.'},
   {t:160,he:'פירות וירקות: {la fruta}, {la manzana}, {la naranja}, {las verduras}, {la ensalada}.'},
   {t:230,he:'המנה העיקרית: {la carne}, {el pollo}, {el pescado}, עם {el arroz} או {las patatas}. ושימו לב: דג בצלחת הוא {el pescado}.'},
   {t:300,he:'לשתות: {el agua}, {la cerveza}, {el vino}. {agua} היא נקבה, אבל אומרים {el agua}.'},
   {t:350,he:'בספרד אומרים לפני האוכל {¡Que aproveche!}, כמו "בתיאבון". בתרגול נחזור על המילים.'}],
  summary:['ארוחת בוקר: {el pan}, {el queso}, {el café con leche}, {el zumo}','{la fruta}, {las verduras}, {la ensalada}','{la carne}, {el pollo}, {el pescado}','{el agua} (נקבה, אבל עם el), {la cerveza}, {el vino}']},
 {dur:360,
  chapters:[{t:0,name:'פתיחה',slide:'En el restaurante'},{t:20,name:'דיאלוג',slide:'El menú del día'},{t:90,name:'נכנסים',slide:'una mesa para dos · la carta'},{t:160,name:'התפריט',slide:'de primero · de segundo · de postre'},{t:240,name:'מבקשים',slide:'quiero · ¿me trae…?'},{t:300,name:'החשבון',slide:'la cuenta, por favor'},{t:340,name:'סיכום',slide:'¡Muy bien!'}],
  lines:[
   {t:0,he:'בסרטון הזה נלמד להזמין במסעדה.'},
   {t:20,who:'Camarera',es:'Hola, buenas tardes. ¿Qué desea?',tr:'שלום, צהריים טובים. מה תרצה?'},
   {t:25,who:'Carlos',es:'Para mí, el menú del día.',tr:'בשבילי, הארוחה העסקית.'},
   {t:29,who:'Camarera',es:'Muy bien. ¿Y de primero?',tr:'מצוין. ומה כמנה ראשונה?'},
   {t:33,who:'Carlos',es:'De primero, sopa, y de segundo, pollo con patatas.',tr:'כמנה ראשונה מרק, וכעיקרית עוף עם תפוחי אדמה.'},
   {t:40,who:'Camarera',es:'¿Y para beber?',tr:'ומה לשתות?'},
   {t:43,who:'Carlos',es:'Agua, por favor.',tr:'מים, בבקשה.'},
   {t:90,he:'נכנסים ומבקשים {una mesa para dos}. ה-{camarero} מביא את {la carta}.'},
   {t:160,he:'ב-{menú del día} יש {de primero}, {de segundo} ו-{de postre}. למשל {la sopa} כמנה ראשונה. ואחרי העיקרית: {el postre}.'},
   {t:240,he:'כדי לבקש: {quiero}, {para mí}, ובנימוס {¿me trae…?}. והמלצר שואל: {¿algo más?}'},
   {t:300,he:'בסוף: {la cuenta, por favor} ו-{¿cuánto es?}. ואם היה טעים: {¡Está muy rico!} בבר, עם המשקה מגיעה לפעמים {una tapa}.'},
   {t:340,he:'{¡Muy bien!} עכשיו אתם יודעים להזמין.'}],
  summary:['{una mesa para dos} · {la carta} · {el menú del día}','{de primero}, {de segundo}, {de postre}, {para beber}','{quiero}, {para mí}, {¿me trae…?}','{la cuenta, por favor} · {¿cuánto es?}']},
 {dur:360,
  chapters:[{t:0,name:'פתיחה',slide:'¿Qué prefieres?'},{t:20,name:'דיאלוג',slide:'Tengo hambre'},{t:80,name:'querer ו-preferir',slide:'quiero · prefiero'},{t:160,name:'חם וקר',slide:'caliente · frío'},{t:220,name:'עם, בלי, כמה',slide:'con · sin · un poco de'},{t:280,name:'גם וגם לא',slide:'también · tampoco'},{t:330,name:'סיכום',slide:'¡Hasta luego!'}],
  lines:[
   {t:0,he:'בסרטון האחרון ביחידה נלמד לומר מה אנחנו רוצים ומה אנחנו מעדיפים.'},
   {t:20,who:'Noa',es:'Carlos, tengo mucha hambre. ¿Comemos algo?',tr:'קרלוס, אני מאוד רעבה. נאכל משהו?'},
   {t:25,who:'Carlos',es:'¡Vale! ¿Qué prefieres, carne o pescado?',tr:'בסדר! מה את מעדיפה, בשר או דג?'},
   {t:30,who:'Noa',es:'Pescado. No como carne.',tr:'דג. אני לא אוכלת בשר.'},
   {t:34,who:'Carlos',es:'Yo tampoco. ¿Y para beber?',tr:'גם אני לא. ומה לשתות?'},
   {t:38,who:'Noa',es:'Agua sin gas. Tengo sed.',tr:'מים בלי גז. אני צמאה.'},
   {t:80,he:'{querer} ו-{preferir} משנים את ה-e ל-ie: {quiero}, {quieres}, {prefiero}, {prefieres}. אבל {queremos}, {preferimos} בלי שינוי.'},
   {t:160,he:'על אוכל ושתייה: {caliente}, ו-{frío} או {fría}: {la sopa está caliente}, {una cerveza fría}.'},
   {t:220,he:'{con} ו-{sin}: {café con leche}, {agua sin gas}. וכמה: {un poco de}, {mucho}, ו-{nada}: {no bebo nada}.'},
   {t:280,he:'{también} אחרי משפט חיובי, {tampoco} אחרי שלילי. {Soy vegetariano}, {la comida}, {dulce}: עוד מילים לתאר מה אוכלים.'},
   {t:330,he:'{¡Hasta luego!} עכשיו תורכם להזמין.'}],
  summary:['{quiero}, {quieres}, {quiere} · {prefiero}, {prefieres}','{tengo hambre} · {tengo sed}','{con} / {sin} · {un poco de} · {mucho}, {mucha}','{también} ↔ {tampoco}']}
];
const LESSONS=[
 {es:'¿Qué comes?',he:'אוכל ושתייה'},
 {es:'En el restaurante',he:'מזמינים במסעדה'},
 {es:'¿Qué prefieres?',he:'רצונות, העדפות, רעב וצמא'}];

const F=(set,q,a,ex,hint)=>({set,type:'fill',q,a:[].concat(a),ex,hint});
const C=(set,q,opts,a,ex,o)=>Object.assign({set,type:'choice',q,opts,a,ex},o||{});
const PRACTICE=[
 [C('el / la','___ leche',['el','la'],1,'la leche.'),
  C('el / la','___ pan',['el','la'],0,'el pan.'),
  C('el / la','___ agua',['el','la'],0,'agua היא נקבה, אבל אומרים el agua.'),
  C('el / la','___ carne',['el','la'],1,'la carne.'),
  C('אוכל','דג בצלחת:',['el pez','el pescado'],1,'el pescado = דג לאכילה.'),
  C('אוכל','"יין אדום":',['vino rojo','vino tinto'],1,'vino tinto.'),
  F('אוכל','Un zumo de ___.','naranja','zumo de naranja = מיץ תפוזים.','תפוז'),
  C('אוכל','מה שותים?',['el pollo','la cerveza','el arroz'],1,'la cerveza = בירה.'),
  C('אוכל','מה לא מתאים לארוחת בוקר ספרדית?',['pan con tomate','café con leche','vino tinto'],2,'יין לא שותים בבוקר.')],
 [C('בתפריט','"כמנה ראשונה, מרק":',['De primero, sopa.','Para primero, sopa.'],0,'de primero.'),
  C('בתפריט','"לקינוח, פירות":',['De postre, fruta.','En postre, fruta.'],0,'de postre.'),
  F('מזמינים','Para ___, el pollo.','mí','mí עם טילדה.','בשבילי'),
  C('מזמינים','המלצר שואל:',['¿Qué desea?','¿Qué deseo?'],0,'¿qué desea? בצורת usted.'),
  C('מזמינים','"אפשר לקבל עוד לחם?":',['¿Me trae un poco más de pan?','¿Te traigo pan?'],0,'¿me trae…? = תביא לי…?'),
  F('מזמינים','La ___, por favor.','cuenta','la cuenta = החשבון.','החשבון'),
  C('מזמינים','"כמה זה?":',['¿Cuánto es?','¿Cómo es?'],0,'cuánto = כמה.'),
  C('מזמינים','הדג טעים מאוד:',['El pescado está muy rico.','El pescado es muy rico.'],0,'על טעם של אוכל: está rico.')],
 [F('querer','Yo ___ un café.','quiero','e→ie: quiero.','querer · yo'),
  F('querer','¿Tú ___ agua?','quieres','e→ie: quieres.','querer · tú'),
  F('preferir','Yo ___ el té.','prefiero','e→ie: prefiero.','preferir · yo'),
  C('querer','Nosotros ___ la cuenta.',['quieremos','queremos'],1,'ב-nosotros אין שינוי: queremos.'),
  C('tener','"אני רעב/ה":',['Estoy hambre.','Tengo hambre.'],1,'tener hambre: "יש לי רעב".'),
  C('con / sin','מים בלי גז:',['agua con gas','agua sin gas'],1,'sin = בלי.'),
  C('mucho','Bebo ___ agua.',['mucho','mucha'],1,'agua היא נקבה: mucha agua.'),
  C('también / tampoco','—No como carne. —Yo…',['también','tampoco'],1,'אחרי משפט שלילי: tampoco.'),
  C('también / tampoco','—Quiero agua. —Yo…',['también','tampoco'],0,'אחרי משפט חיובי: también.')]
];
const CQ=[C('תרבות','מה זה menú del día?',['תפריט ילדים','ארוחה במחיר קבוע: ראשונה, עיקרית, קינוח ושתייה','מנת היום בלבד'],1,'ברוב המסעדות בצהריים, בימי חול.',{optsHe:true}),
 C('תרבות','בבר בגרנדה הזמנתם בירה וקיבלתם צלחת קטנה של אוכל. זה…',['טעות: לא הזמנתם','tapa: בחלק מהערים היא מגיעה חינם עם המשקה'],1,'בגרנדה, בלאון ובעוד ערים ה-tapa מגיעה עם המשקה.',{optsHe:true})];

/* reference boards: food (lesson 1), the menu (lesson 2), querer and preferir (lesson 3) */
const tk=(big,small,say)=>`<button class="tile ft" type="button" data-say="${say}" aria-label="השמעה: ${say}"><b lang="es">${big}</b><small dir="rtl">${small}</small></button>`;
const INTROS=[
 ()=>`<div class="ref"><div class="hd"><h3>אוכל ושתייה</h3><span class="note">לחצו כדי לשמוע</span></div>
   <div class="brow"><div class="lbl">לאכול · el / la</div><div class="tiles wide">${tk('el pan','לחם','el pan')}${tk('el queso','גבינה','el queso')}${tk('la fruta','פירות','la fruta')}${tk('la carne','בשר','la carne')}${tk('el pollo','עוף','el pollo')}${tk('el pescado','דג','el pescado')}</div></div>
   <div class="brow"><div class="lbl">לשתות</div><div class="tiles wide">${tk('el agua','מים · נקבה!','el agua')}${tk('el café','קפה','el café')}${tk('el té','תה','el té')}${tk('la leche','חלב','la leche')}${tk('el zumo','מיץ','el zumo')}${tk('la cerveza','בירה','la cerveza')}</div></div></div>`,
 ()=>`<div class="ref"><div class="hd"><h3>התפריט</h3><span class="note">לחצו כדי לשמוע</span></div>
   <div class="brow"><div class="lbl">el menú del día</div><div class="tiles wide">${tk('de primero','מנה ראשונה','De primero, sopa.')}${tk('de segundo','מנה עיקרית','De segundo, pescado.')}${tk('de postre','קינוח','De postre, fruta.')}${tk('para beber','שתייה','Para beber, agua.')}</div></div>
   <div class="brow"><div class="lbl">מבקשים</div><div class="tiles wide">${tk('quiero…','אני רוצה','Quiero una ensalada.')}${tk('para mí…','בשבילי','Para mí, el pollo.')}${tk('¿me trae…?','תביא לי…?','¿Me trae un poco de pan?')}${tk('la cuenta','החשבון','La cuenta, por favor.')}</div></div></div>`,
 ()=>`<div class="ref"><div class="hd"><h3>querer ו-preferir · e→ie</h3><span class="note">לחצו כדי לשמוע</span></div>
   ${[['querer','qu',['iero','ieres','iere','eremos','eréis','ieren']],['preferir','pref',['iero','ieres','iere','erimos','erís','ieren']]].map(([lbl,st,end])=>`<div class="brow"><div class="lbl">${lbl}</div><div class="tiles wide">${end.map((e,i)=>tk(st+'<em>'+e+'</em>',['yo','tú','él, ella, usted','nosotros','vosotros','ellos, ustedes'][i],st+e)).join('')}</div></div>`).join('')}</div>`];

const DIALOG=[
 ['N','Carlos, este bar tiene un menú del día muy bueno.'],
 ['C','¿Sí? ¿Cuánto cuesta?'],
 ['N','Doce euros, con pan, bebida y postre.'],
 ['C','Para mí, de primero, ensalada, y de segundo, pescado.'],
 ['N','Yo prefiero la sopa y el pollo con patatas. No tengo mucha hambre.'],
 ['C','¿Y para beber? Yo quiero una cerveza.'],
 ['N','Yo no bebo alcohol. Agua sin gas, por favor.']];
const LQ=[
 C('האזנה','כמה עולה הארוחה העסקית?',['10 יורו','12 יורו','15 יורו'],1,'doce euros'),
 C('האזנה','מה כלול במחיר?',['רק המנות','לחם, שתייה וקינוח','רק שתייה'],1,'con pan, bebida y postre',{optsHe:true}),
 C('האזנה','מה קרלוס מזמין כמנה עיקרית?',['עוף','דג','בשר'],1,'de segundo, pescado',{optsHe:true}),
 C('האזנה','מה נועה מזמינה כמנה ראשונה?',['סלט','מרק','אורז'],1,'Yo prefiero la sopa',{optsHe:true}),
 C('האזנה','מה קרלוס שותה?',['מים','יין','בירה'],2,'Yo quiero una cerveza.',{optsHe:true}),
 C('האזנה','למה נועה מזמינה מים?',['היא לא שותה אלכוהול','היא מאוד צמאה','המים בחינם'],0,'Yo no bebo alcohol.',{optsHe:true})];
const SAMPLE='Estoy hambre. Para desayunar quero la pan con tomate y una café con leche. Para comer prefero el carne o el pescado con patatas. Bebo mucho agua y no bebo vino. No soy vegetariano: como pollo.';
const QUIZ=[
 C('בוחן','___ agua',['la','el'],1),
 C('בוחן','"אני רעב/ה":',['Estoy hambre.','Soy hambre.','Tengo hambre.'],2),
 C('בוחן','Yo ___ un café con leche.',['quero','quiero','quiere'],1),
 C('בוחן','Nosotros ___ el pescado.',['prefierimos','preferimos'],1),
 C('בוחן','במסעדה, "כמנה עיקרית":',['de segundo','el segundo','por segundo'],0),
 C('בוחן','"את החשבון, בבקשה":',['El cuento, por favor.','La cuenta, por favor.'],1),
 C('בוחן','"גם אני לא":',['Yo también.','Yo tampoco.'],1),
 C('בוחן','Bebo ___ leche.',['mucho','mucha'],1),
 C('בוחן','דג בצלחת:',['el pez','el pescado'],1),
 C('בוחן','הקינוח טעים מאוד:',['El postre tiene muy rico.','El postre está muy rico.'],1)];
const CANDO=['לומר מה אני אוכל/ת ושותה','להזמין במסעדה ובבר','לבקש את החשבון','להשתמש ב-quiero ו-prefiero','לומר שאני רעב/ה או צמא/ה','לומר עם ובלי, הרבה וקצת'];
