/* ---------------- data ---------------- */
const V=(cat,lesson,list)=>list.map(([es,he,ex,exHe,tip])=>({es,he,ex,exHe,tip,cat,lesson}));
const VOCAB=[].concat(
 V('בגדים וצבעים',0,[
  ['la ropa','בגדים','Compro ropa en el centro.','אני קונה בגדים במרכז.','la ropa ביחיד = בגדים באופן כללי'],
  ['la camiseta','חולצת טי','Una camiseta blanca.','חולצת טי לבנה.'],
  ['la camisa','חולצה מכופתרת','Una camisa azul para el trabajo.','חולצה כחולה לעבודה.'],
  ['los pantalones','מכנסיים','Unos pantalones negros.','מכנסיים שחורים.','ברבים, כמו בעברית'],
  ['los vaqueros','ג\'ינס','Llevo vaqueros todos los días.','אני לובש/ת ג\'ינס כל יום.'],
  ['la falda','חצאית','Una falda larga.','חצאית ארוכה.'],
  ['el vestido','שמלה','Un vestido rojo para la fiesta.','שמלה אדומה למסיבה.'],
  ['el jersey','סוודר','Un jersey gris.','סוודר אפור.','בספרד jersey, באמריקה הלטינית suéter'],
  ['la chaqueta','ז\'קט','La chaqueta es muy bonita.','הז\'קט יפה מאוד.'],
  ['el abrigo','מעיל','En invierno llevo abrigo.','בחורף אני לובש/ת מעיל.'],
  ['los zapatos','נעליים','Unos zapatos negros.','נעליים שחורות.'],
  ['las zapatillas','נעלי ספורט','Llevo zapatillas blancas.','אני נועל/ת נעלי ספורט לבנות.'],
  ['el bolso','תיק יד','Un bolso marrón.','תיק חום.'],
  ['llevar','ללבוש, לנעול','Hoy llevo una camisa blanca.','היום אני לובש/ת חולצה לבנה.','llevo, llevas, lleva. גם "לשאת" וגם "ללבוש"'],
  ['rojo / roja','אדום','Un vestido rojo, una falda roja.','שמלה אדומה, חצאית אדומה.','צבעים שנגמרים ב-o משתנים לפי מין ומספר'],
  ['azul','כחול','Un jersey azul, una falda azul.','סוודר כחול, חצאית כחולה.','azul לא משתנה לפי מין. ברבים: azules'],
  ['verde','ירוק','Una camiseta verde.','חולצת טי ירוקה.'],
  ['amarillo / amarilla','צהוב','Un bolso amarillo.','תיק צהוב.','ll נשמעת כמו י: "אָמָרִיוֹ"'],
  ['negro / negra','שחור','Unos zapatos negros.','נעליים שחורות.'],
  ['blanco / blanca','לבן','Una camisa blanca.','חולצה לבנה.'],
  ['gris','אפור','Un abrigo gris.','מעיל אפור.','ברבים: grises'],
  ['marrón','חום','Unos zapatos marrones.','נעליים חומות.','ברבים: marrones, בלי טילדה']]),
 V('בחנות',1,[
  ['la tienda','חנות','Una tienda de ropa.','חנות בגדים.'],
  ['¿cuánto cuesta?','כמה זה עולה?','¿Cuánto cuesta esta camiseta?','כמה עולה חולצת הטי הזאת?','costar: o→ue. ביחיד cuesta'],
  ['¿cuánto cuestan?','כמה הם עולים?','¿Cuánto cuestan los zapatos?','כמה עולות הנעליים?','ברבים: cuestan'],
  ['el precio','המחיר','El precio es muy bueno.','המחיר טוב מאוד.'],
  ['caro / cara','יקר','Es muy caro.','זה יקר מאוד.'],
  ['barato / barata','זול','Esta falda es muy barata.','החצאית הזאת זולה מאוד.'],
  ['cien','מאה','Cien euros.','מאה יורו.','בדיוק 100: cien. מ-101: ciento uno, ciento veinte'],
  ['doscientos','מאתיים','Doscientos euros.','מאתיים יורו.','300 trescientos, 400 cuatrocientos'],
  ['quinientos','חמש מאות','Quinientos euros.','חמש מאות יורו.','לא "cincocientos"! וגם 700 setecientos, 900 novecientos'],
  ['mil','אלף','Mil euros es mucho.','אלף יורו זה הרבה.','mil, לא un mil'],
  ['la talla','המידה (בגדים)','¿Qué talla usa? —La M.','באיזו מידה אתה משתמש? —M.','לנעליים: el número'],
  ['¿tiene…?','יש לך…? (בנימוס)','¿Tiene esta camisa en azul?','יש לך את החולצה הזאת בכחול?'],
  ['el probador','תא מדידה','¿Dónde está el probador?','איפה תא המדידה?'],
  ['me lo llevo','אני לוקח/ת את זה','Muy bien, me lo llevo.','מצוין, אני לוקח/ת את זה.','לבגד בנקבה: me la llevo. ברבים: me los llevo'],
  ['pagar','לשלם','¿Puedo pagar aquí?','אפשר לשלם כאן?'],
  ['con tarjeta','בכרטיס אשראי','Pago con tarjeta.','אני משלם/ת בכרטיס.'],
  ['en efectivo','במזומן','¿En efectivo o con tarjeta?','במזומן או בכרטיס?'],
  ['las rebajas','מבצעי סוף עונה','En enero hay rebajas.','בינואר יש מבצעים.','בספרד בינואר וביולי'],
  ['el dependiente / la dependienta','המוכר, המוכרת','La dependienta es muy amable.','המוכרת נחמדה מאוד.']]),
 V('זה או זה?',2,[
  ['este / esta','הזה, הזאת','Este jersey es muy bonito.','הסוודר הזה יפה מאוד.','לדבר שקרוב אליי'],
  ['estos / estas','האלה','Estos zapatos son caros.','הנעליים האלה יקרות.'],
  ['ese / esa','ההוא, ההיא','Esa falda es bonita.','החצאית ההיא יפה.','לדבר שקרוב אליך, או קצת רחוק'],
  ['¿cuál?','איזה? איזו?','¿Cuál prefieres, la roja o la azul?','איזו את מעדיפה, האדומה או הכחולה?','לבחירה מתוך כמה: ¿cuál?'],
  ['otro / otra','אחר, אחרת; עוד','¿Tiene otra talla?','יש לך מידה אחרת?','בלי un: otra talla, לא "una otra"'],
  ['grande','גדול','Un bolso grande.','תיק גדול.'],
  ['pequeño / pequeña','קטן','Una talla pequeña.','מידה קטנה.'],
  ['largo / larga','ארוך','Un abrigo largo.','מעיל ארוך.','largo = ארוך, לא "גדול" כמו large באנגלית'],
  ['corto / corta','קצר','Una falda corta.','חצאית קצרה.'],
  ['bonito / bonita','יפה','¡Qué vestido tan bonito!','איזו שמלה יפה!'],
  ['feo / fea','מכוער','Esa camisa es un poco fea.','החולצה ההיא קצת מכוערת.'],
  ['me queda bien','זה מתאים לי, יושב טוב','Esta chaqueta me queda bien.','הז\'קט הזה יושב עליי טוב.','ברבים: me quedan bien'],
  ['me queda grande','זה גדול עליי','El jersey me queda grande.','הסוודר גדול עליי.','Los zapatos me quedan grandes.'],
  ['me queda pequeño','זה קטן עליי','La camisa me queda pequeña.','החולצה קטנה עליי.','מתאים למין: me queda pequeña'],
  ['nuevo / nueva','חדש','Llevo zapatos nuevos.','אני נועל/ת נעליים חדשות.'],
  ['más','יותר','Esta es más barata.','זאת יותר זולה.'],
  ['demasiado','מדי','Es demasiado caro.','זה יקר מדי.'],
  ['comprar','לקנות','Quiero comprar unos zapatos.','אני רוצה לקנות נעליים.'],
  ['aquel / aquella','ההוא, ההיא (רחוק משנינו)','¿Ves aquella tienda? Es muy barata.','אתה רואה את החנות ההיא? היא זולה מאוד.','este = קרוב אליי, ese = קרוב אליך, aquel = רחוק משנינו']])
);
const GLOSS={noa:'נועה (שם)',carlos:'קרלוס (שם)',qué:'מה',llevas:'(llevar) אתה לובש',llevo:'(llevar) אני לובש/ת',lleva:'(llevar) הוא לובש',hoy:'היום',y:'ו־, וגם',o:'או',para:'בשביל, ל־',la:'ה־ (נקבה)',el:'ה־ (זכר)',los:'ה־ (זכר רבים)',las:'ה־ (נקבה רבים)',un:'(לפני שם עצם בזכר) אחד',una:'(לפני שם עצם בנקבה) אחת',unos:'כמה (זכר)',unas:'כמה (נקבה)',fiesta:'מסיבה',yo:'אני',vaqueros:'ג\'ינס',camiseta:'חולצת טי',blanca:'לבנה',jersey:'סוודר',azul:'כחול',zapatos:'נעליים',negros:'שחורים',vestido:'שמלה',rojo:'אדום',roja:'אדומה',hola:'שלום',desea:'(desear) אתה רוצה (בנימוס)',tiene:'(tener) יש לך (בנימוס)',esta:'הזאת',este:'הזה',esa:'ההיא',ese:'ההוא',estos:'האלה',camisa:'חולצה',en:'ב־',sí:'כן',talla:'מידה',usa:'(usar) אתה משתמש (בנימוס)',cuánto:'כמה',cuesta:'(costar) עולה',cuestan:'(costar) עולים',treinta:'שלושים',cuarenta:'ארבעים',cinco:'חמש',euros:'יורו',muy:'מאוד',bien:'טוב',me:'לי, אותי',lo:'אותו',cuál:'איזה',prefieres:'(preferir) אתה מעדיף',verde:'ירוק',es:'(ser) הוא, זה',son:'(ser) הם',más:'יותר',bonita:'יפה',bonitos:'יפים',pero:'אבל',quedan:'(quedar) יושבים (על הגוף)',queda:'(quedar) יושב (על הגוף)',grandes:'גדולים',demasiado:'מדי',caros:'יקרים',cara:'יקרה',mañana:'מחר',cumpleaños:'יום הולדת',de:'של, מ־',mi:'שלי',madre:'אמא',quieres:'(querer) אתה רוצה',comprar:'לקנות',bolso:'תיק',chaqueta:'ז\'קט',mira:'תראה',ciento:'מאה (לפני מספר)',veinte:'עשרים',tienes:'(tener) יש לך',razón:'צדק (tener razón = לצדוק)',negro:'שחור',está:'(estar) נמצא',rebajas:'מבצעים',perfecto:'מושלם',pago:'(pagar) אני משלם/ת',con:'עם, ב־',tarjeta:'כרטיס',a:'ל־',ropa:'בגדים',no:'לא',dependienta:'מוכרת',también:'גם',tienda:'חנות'};
const VIDEOS=[
 {dur:380,
  chapters:[{t:0,name:'פתיחה',slide:'De compras'},{t:20,name:'דיאלוג',slide:'¿Qué llevas hoy?'},{t:80,name:'למעלה',slide:'la camisa · el jersey · el abrigo'},{t:160,name:'למטה',slide:'los pantalones · la falda · los zapatos'},{t:230,name:'צבעים',slide:'rojo · verde · negro · blanco'},{t:300,name:'התאמה',slide:'una falda roja · un jersey azul'},{t:350,name:'סיכום',slide:'¡Muy bien!'}],
  lines:[
   {t:0,he:'{¡Hola!} ביחידה הזו נלמד לדבר על בגדים, צבעים ומחירים, ולקנות בחנות.'},
   {t:20,who:'Noa',es:'Carlos, ¿qué llevas hoy?',tr:'קרלוס, מה אתה לובש היום?'},
   {t:24,who:'Carlos',es:'Llevo vaqueros y una camiseta blanca.',tr:'אני לובש ג\'ינס וחולצת טי לבנה.'},
   {t:29,who:'Noa',es:'¿Y para la fiesta?',tr:'ולמסיבה?'},
   {t:32,who:'Carlos',es:'Un jersey azul y zapatos negros. ¿Y tú?',tr:'סוודר כחול ונעליים שחורות. ואת?'},
   {t:37,who:'Noa',es:'Yo llevo un vestido rojo.',tr:'אני לובשת שמלה אדומה.'},
   {t:80,he:'בגדים למעלה: {la camisa}, {el jersey}, {la chaqueta}, ובחורף {el abrigo}.'},
   {t:160,he:'ולמטה: {los pantalones}, {la falda}, {los zapatos}, {las zapatillas}. ועוד: {el bolso}.'},
   {t:230,he:'הצבעים: {rojo}, {verde}, {amarillo}, {negro}, {blanco}, {gris}, {marrón}.'},
   {t:300,he:'הצבע בא אחרי שם העצם ומתאים לו: {un vestido rojo}, {una falda roja}, {zapatos negros}. אבל {azul} ו-{verde} לא משתנים לפי מין: {un jersey azul}, {una falda azul}.'},
   {t:350,he:'{¡Muy bien!} בתרגול נלביש את המילים.'}],
  summary:['{la camisa}, {el jersey}, {la chaqueta}, {el abrigo}','{los pantalones}, {la falda}, {los zapatos}','הצבע אחרי שם העצם: {una falda roja}, {zapatos negros}','{azul}, {verde}, {gris}: אותה צורה בזכר ובנקבה']},
 {dur:360,
  chapters:[{t:0,name:'פתיחה',slide:'En la tienda'},{t:20,name:'דיאלוג',slide:'¿Cuánto cuesta?'},{t:90,name:'בחנות',slide:'la talla · el probador'},{t:160,name:'מחירים',slide:'caro · barato'},{t:220,name:'מספרים גדולים',slide:'cien · quinientos · mil'},{t:280,name:'משלמים',slide:'con tarjeta · en efectivo'},{t:330,name:'סיכום',slide:'¡Muy bien!'}],
  lines:[
   {t:0,he:'בסרטון הזה נלמד לקנות בחנות.'},
   {t:20,who:'Dependienta',es:'Hola, ¿qué desea?',tr:'שלום, מה תרצה?'},
   {t:23,who:'Carlos',es:'Hola. ¿Tiene esta camisa en azul?',tr:'שלום. יש לך את החולצה הזאת בכחול?'},
   {t:28,who:'Dependienta',es:'Sí. ¿Qué talla usa?',tr:'כן. באיזו מידה אתה משתמש?'},
   {t:31,who:'Carlos',es:'La M. ¿Cuánto cuesta?',tr:'M. כמה היא עולה?'},
   {t:35,who:'Dependienta',es:'Treinta euros.',tr:'שלושים יורו.'},
   {t:38,who:'Carlos',es:'Muy bien, me lo llevo.',tr:'מצוין, אני לוקח.'},
   {t:90,he:'ב-{la tienda} עוזרים לנו {el dependiente} או {la dependienta}. הם שואלים על {la talla}, ומודדים ב-{el probador}.'},
   {t:160,he:'שואלים {¿cuánto cuesta?} על דבר אחד, ו-{¿cuánto cuestan?} על כמה. {el precio} יכול להיות {caro} או {barato}.'},
   {t:220,he:'מספרים גדולים: {cien}, {doscientos}, {quinientos}, {mil}. מ-101 אומרים {ciento}: {ciento veinte}.'},
   {t:280,he:'בקופה: {pagar} {con tarjeta} או {en efectivo}. ובינואר וביולי יש {las rebajas}.'},
   {t:330,he:'{¡Muy bien!} עכשיו אתם יודעים לקנות.'}],
  summary:['{¿cuánto cuesta?} (אחד) · {¿cuánto cuestan?} (כמה)','{la talla} · {el probador} · {me lo llevo}','{cien}, {ciento veinte}, {doscientos}, {quinientos}, {mil}','{con tarjeta} · {en efectivo}']},
 {dur:360,
  chapters:[{t:0,name:'פתיחה',slide:'¿Este o ese?'},{t:20,name:'דיאלוג',slide:'¿Cuál prefieres?'},{t:80,name:'זה וההוא',slide:'este · ese · otro'},{t:160,name:'גדול וקטן',slide:'grande · pequeño · largo · corto'},{t:230,name:'יפה וחדש',slide:'bonito · feo · nuevo'},{t:290,name:'איך זה יושב?',slide:'me queda bien'},{t:330,name:'סיכום',slide:'¡Hasta luego!'}],
  lines:[
   {t:0,he:'בסרטון האחרון ביחידה נלמד לבחור ולתאר בגדים.'},
   {t:20,who:'Noa',es:'¿Cuál prefieres, esta camiseta o esa?',tr:'איזו אתה מעדיף, חולצת הטי הזאת או ההיא?'},
   {t:25,who:'Carlos',es:'Esa, la verde. Es más bonita.',tr:'ההיא, הירוקה. היא יותר יפה.'},
   {t:30,who:'Noa',es:'¿Y estos pantalones?',tr:'והמכנסיים האלה?'},
   {t:33,who:'Carlos',es:'Son bonitos, pero me quedan grandes.',tr:'הם יפים, אבל הם גדולים עליי.'},
   {t:38,who:'Noa',es:'Y son demasiado caros.',tr:'והם גם יקרים מדי.'},
   {t:80,he:'{este} ו-{esta} לדבר קרוב אליי, {ese} ו-{esa} לדבר קרוב אליך, ו-{aquel}, {aquella} לדבר רחוק משנינו. ברבים: {estos}, {estas}. ואם רוצים משהו אחר: {otro}, {otra}. בלי {un}! וכדי {comprar}, צריך קודם לבחור.'},
   {t:160,he:'מתארים: {grande}, {pequeño}, {largo}, {corto}. שימו לב: {largo} זה ארוך.'},
   {t:230,he:'{bonito}, {feo}, {nuevo}: גם הם מתאימים למין ולמספר.'},
   {t:290,he:'בתא המדידה: {me queda bien}, {me queda grande}, {me queda pequeño}. וברבים: {me quedan grandes}.'},
   {t:330,he:'{¡Hasta luego!} עכשיו תורכם לקנות.'}],
  summary:['{este}, {esta}, {estos}, {estas} · {ese}, {esa}','{otro}, {otra}: בלי un','{grande}, {pequeño}, {largo}, {corto}','{me queda bien} · {me quedan grandes}']}
];
const LESSONS=[
 {es:'La ropa',he:'בגדים וצבעים'},
 {es:'En la tienda',he:'מחירים, מידות ותשלום'},
 {es:'¿Este o ese?',he:'לבחור ולתאר'}];

const F=(set,q,a,ex,hint)=>({set,type:'fill',q,a:[].concat(a),ex,hint});
const C=(set,q,opts,a,ex,o)=>Object.assign({set,type:'choice',q,opts,a,ex},o||{});
const PRACTICE=[
 [C('צבעים','una falda ___',['rojo','roja'],1,'falda היא נקבה: roja.'),
  C('צבעים','unos zapatos ___',['negro','negros','negras'],1,'zapatos זכר רבים: negros.'),
  C('צבעים','una camisa ___',['azul','azula'],0,'azul לא משתנה לפי מין.'),
  F('צבעים','un vestido ___ (לבן)','blanco','vestido זכר: blanco.','blanco / blanca'),
  F('צבעים','unas zapatillas ___ (לבן)','blancas','zapatillas נקבה רבים: blancas.','blanco / blanca'),
  C('el / la','___ jersey',['el','la'],0,'el jersey.'),
  C('el / la','___ chaqueta',['el','la'],1,'la chaqueta.'),
  C('בגדים','"ג\'ינס":',['los vaqueros','los zapatos','el vestido'],0,'los vaqueros.'),
  F('llevar','Hoy ___ una camisa blanca.','llevo','llevar → yo llevo.','llevar · yo')],
 [C('מחירים','¿Cuánto ___ los zapatos?',['cuesta','cuestan'],1,'ברבים: cuestan.'),
  C('מחירים','¿Cuánto ___ esta falda?',['cuesta','cuestan'],0,'ביחיד: cuesta.'),
  C('מספרים','100 =',['ciento','cien'],1,'בדיוק 100: cien.'),
  C('מספרים','120 =',['cien veinte','ciento veinte'],1,'מ-101: ciento.'),
  C('מספרים','500 =',['cincocientos','quinientos'],1,'quinientos.'),
  C('מספרים','1000 =',['mil','un mil'],0,'mil, בלי un.'),
  F('בחנות','Pago con ___.','tarjeta','con tarjeta = בכרטיס.','כרטיס'),
  C('בחנות','מודדים בגדים ב…',['el probador','la talla','las rebajas'],0,'el probador = תא מדידה.'),
  C('בחנות','החולצה (נקבה) מוצאת חן, לוקחים אותה:',['Me lo llevo.','Me la llevo.'],1,'la camisa → me la llevo.')],
 [C('este / esta','___ falda',['este','esta'],1,'falda נקבה: esta.'),
  C('este / esta','___ zapatos',['estos','estas'],0,'zapatos זכר רבים: estos.'),
  C('ese / esa','___ jersey',['ese','esa'],0,'jersey זכר: ese.'),
  C('aquel','החנות רחוקה משנינו, בסוף הרחוב:',['esta tienda','aquella tienda'],1,'רחוק משנינו: aquella.'),
  C('otro','"מידה אחרת":',['una otra talla','otra talla'],1,'בלי una.'),
  C('largo','largo =',['גדול','ארוך'],1,'largo = ארוך.',{optsHe:true}),
  C('queda','Los pantalones me ___ grandes.',['queda','quedan'],1,'ברבים: quedan.'),
  F('queda','La camisa me queda ___. (קטן)','pequeña','camisa נקבה: pequeña.','pequeño / pequeña'),
  C('cuál','___ prefieres, la roja o la azul?',['¿Qué','¿Cuál'],1,'בחירה מתוך כמה: ¿cuál?'),
  C('demasiado','"יקר מדי":',['demasiado caro','muy demasiado caro'],0,'demasiado caro.')]
];
const CQ=[C('תרבות','מתי בספרד יש rebajas גדולות?',['בדצמבר','בינואר וביולי','רק בבלאק פריידיי'],1,'מבצעי סוף העונה מתחילים ב-7 בינואר ובתחילת יולי.',{optsHe:true}),
 C('תרבות','בחנות בגדים בספרד, אפשר להתמקח על המחיר?',['כן, תמיד','לא בחנויות. בשוק פשפשים כמו El Rastro אפשר לנסות'],1,'בחנויות המחיר קבוע.',{optsHe:true})];

/* reference boards: colours (lesson 1), big numbers (lesson 2), este and ese (lesson 3) */
const tk=(big,small,say)=>`<button class="tile ft" type="button" data-say="${say}" aria-label="השמעה: ${say}"><b lang="es">${big}</b><small dir="rtl">${small}</small></button>`;
const INTROS=[
 ()=>`<div class="ref"><div class="hd"><h3>הצבעים</h3><span class="note">לחצו כדי לשמוע</span></div>
   <div class="brow"><div class="lbl">משתנים לפי מין · o / a</div><div class="tiles wide">${tk('rojo · roja','אדום','rojo, roja')}${tk('negro · negra','שחור','negro, negra')}${tk('blanco · blanca','לבן','blanco, blanca')}${tk('amarillo · amarilla','צהוב','amarillo, amarilla')}</div></div>
   <div class="brow"><div class="lbl">אותה צורה לזכר ולנקבה</div><div class="tiles wide">${tk('azul','כחול','azul')}${tk('verde','ירוק','verde')}${tk('gris','אפור','gris')}${tk('marrón','חום','marrón')}</div></div></div>`,
 ()=>`<div class="ref"><div class="hd"><h3>מספרים גדולים</h3><span class="note">לחצו כדי לשמוע</span></div>
   <div class="brow"><div class="lbl">מאות</div><div class="tiles wide">${tk('100','cien','cien')}${tk('120','ciento veinte','ciento veinte')}${tk('200','doscientos','doscientos')}${tk('300','trescientos','trescientos')}${tk('500','quinientos','quinientos')}${tk('1000','mil','mil')}</div></div></div>`,
 ()=>`<div class="ref"><div class="hd"><h3>este · ese · aquel</h3><span class="note">לחצו כדי לשמוע</span></div>
   <div class="brow"><div class="lbl">קרוב אליי</div><div class="tiles wide">${tk('este','זה (זכר)','este jersey')}${tk('esta','זאת','esta falda')}${tk('estos','אלה (זכר)','estos zapatos')}${tk('estas','אלה (נקבה)','estas camisas')}</div></div>
   <div class="brow"><div class="lbl">קרוב אליך</div><div class="tiles wide">${tk('ese','ההוא','ese bolso')}${tk('esa','ההיא','esa chaqueta')}${tk('esos','ההם','esos pantalones')}${tk('esas','ההן','esas zapatillas')}</div></div>
   <div class="brow"><div class="lbl">רחוק משנינו</div><div class="tiles wide">${tk('aquel','ההוא','aquel abrigo')}${tk('aquella','ההיא','aquella tienda')}${tk('aquellos','ההם','aquellos zapatos')}${tk('aquellas','ההן','aquellas faldas')}</div></div></div>`];

const DIALOG=[
 ['N','Carlos, mañana es el cumpleaños de mi madre.'],
 ['C','¿Y qué quieres comprar?'],
 ['N','Un bolso o una chaqueta. Mira, esta chaqueta roja es muy bonita.'],
 ['C','Sí, pero cuesta ciento veinte euros. Es demasiado cara.'],
 ['N','Tienes razón. ¿Y ese bolso negro?'],
 ['C','Cuesta cuarenta y cinco euros y está en rebajas.'],
 ['N','¡Perfecto! Me lo llevo. Pago con tarjeta.']];
const LQ=[
 C('האזנה','למי נועה קונה מתנה?',['לאחות שלה','לאמא שלה','לקרלוס'],1,'el cumpleaños de mi madre',{optsHe:true}),
 C('האזנה','מה הצבע של הז\'קט?',['אדום','שחור','כחול'],0,'esta chaqueta roja',{optsHe:true}),
 C('האזנה','כמה עולה הז\'קט?',['100 יורו','120 יורו','200 יורו'],1,'ciento veinte euros'),
 C('האזנה','מה נועה קונה בסוף?',['את הז\'קט','תיק שחור','שום דבר'],1,'ese bolso negro… me lo llevo',{optsHe:true}),
 C('האזנה','כמה עולה התיק?',['45 יורו','55 יורו','40 יורו'],0,'cuarenta y cinco euros'),
 C('האזנה','איך היא משלמת?',['במזומן','בכרטיס'],1,'Pago con tarjeta.',{optsHe:true})];
const SAMPLE='Hoy compro ropa en las rebajas. Quiero una camisa blanco y unos zapatos negro. Este falda es muy bonita, pero cuesta cien euros. Los zapatos cuesta cincuenta euros. Busco una otra talla porque el jersey me queda pequeño. Pago con tarjeta.';
const QUIZ=[
 C('בוחן','una camiseta ___',['negro','negra'],1),
 C('בוחן','unos pantalones ___',['azul','azules'],1),
 C('בוחן','¿Cuánto ___ estos zapatos?',['cuesta','cuestan'],1),
 C('בוחן','150 =',['cien cincuenta','ciento cincuenta'],1),
 C('בוחן','___ chaqueta es muy bonita.',['Este','Esta'],1),
 C('בוחן','"יש לך מידה אחרת?":',['¿Tiene otra talla?','¿Tiene una otra talla?'],0),
 C('בוחן','הסוודר גדול עליי:',['El jersey me queda grande.','El jersey es grande para yo.'],0),
 C('בוחן','"במזומן":',['con efectivo','en efectivo'],1),
 C('בוחן','largo =',['גדול','ארוך','רחב'],1,'',{optsHe:true}),
 C('בוחן','700 =',['setecientos','sietecientos'],0)];
const CANDO=['לומר מה אני לובש/ת','לתאר בגדים לפי צבע וגודל','לשאול כמה משהו עולה ולהבין את המחיר','לבקש מידה או צבע אחרים','לבחור עם este, ese ו-¿cuál?','לשלם בכרטיס או במזומן'];
