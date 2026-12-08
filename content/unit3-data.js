/* ---------------- data ---------------- */
const V=(cat,lesson,list)=>list.map(([es,he,ex,exHe,tip])=>({es,he,ex,exHe,tip,cat,lesson}));
const VOCAB=[].concat(
 V('המשפחה',0,[
  ['la familia','המשפחה','Mi familia es grande.','המשפחה שלי גדולה.'],
  ['el padre','האבא','Mi padre se llama David.','אבא שלי נקרא דוד.'],
  ['la madre','האמא','Mi madre es profesora.','אמא שלי מורה.'],
  ['los padres','ההורים','Mis padres viven en Haifa.','ההורים שלי גרים בחיפה.','padres = ההורים, אבא ואמא ביחד'],
  ['el hermano','האח','Tengo un hermano.','יש לי אח אחד.'],
  ['la hermana','האחות','Mi hermana tiene veinte años.','אחותי בת עשרים.'],
  ['los hermanos','האחים (גם אחים ואחיות)','¿Tienes hermanos?','יש לך אחים?','זכר ברבים כולל גם בנות: hermanos = אחים ואחיות'],
  ['el hijo','הבן','Tienen un hijo.','יש להם בן.'],
  ['la hija','הבת','Mi hija se llama Maya.','הבת שלי נקראת מאיה.'],
  ['los hijos','הילדים (בנים ובנות)','¿Tienes hijos?','יש לך ילדים?'],
  ['el abuelo','הסבא','Mi abuelo tiene ochenta años.','סבא שלי בן שמונים.'],
  ['la abuela','הסבתא','Mi abuela vive en Madrid.','סבתא שלי גרה במדריד.'],
  ['el tío','הדוד','Mi tío es médico.','הדוד שלי רופא.'],
  ['la tía','הדודה','Mi tía vive con mis abuelos.','הדודה שלי גרה עם סבא וסבתא שלי.'],
  ['el primo / la prima','בן הדוד / בת הדוד','Tengo dos primos en Madrid.','יש לי שני בני דודים במדריד.'],
  ['el marido','הבעל','Su marido se llama Pablo.','הבעל שלה נקרא פבלו.','אפשר גם el esposo'],
  ['la mujer','האישה, הרעיה','Carlos y su mujer.','קרלוס ואשתו.','la mujer = גם "אישה" וגם "אשתו". אפשר גם la esposa'],
  ['el novio / la novia','החבר / החברה (בן או בת זוג)','Mi hermana tiene novio.','לאחותי יש חבר.','גם "חתן" ו"כלה" בחתונה'],
  ['mi / mis','שלי','Mi hermano y mis padres.','אח שלי וההורים שלי.','לפני רבים מוסיפים s: mis padres'],
  ['tu / tus','שלך','¿Cómo se llama tu madre?','איך קוראים לאמא שלך?','בלי סימן הטעמה. tú עם סימן פירושו "אתה"'],
  ['su / sus','שלו, שלה, שלהם, שלך (בנימוס)','Carlos y su hermana.','קרלוס ואחותו.','su יכול להיות שלו, שלה, שלהם, או שלך בנימוס'],
  ['mayor','גדול יותר, מבוגר יותר','Mi hermana mayor.','האחות הגדולה שלי.'],
  ['menor','קטן יותר, צעיר יותר','Mi hermano menor tiene diez años.','האח הקטן שלי בן עשר.'],
  ['hijo único / hija única','בן יחיד / בת יחידה','Soy hija única.','אני בת יחידה.'],
  ['casado/a','נשוי/אה','Mi hermano está casado.','אח שלי נשוי.','אומרים עם estar: está casado'],
  ['soltero/a','רווק/ה','Mi prima está soltera.','בת הדוד שלי רווקה.'],
  ['nuestro / nuestra','שלנו','Nuestra casa es pequeña y nuestros padres son simpáticos.','הבית שלנו קטן וההורים שלנו נחמדים.','מתאים במין ובמספר: nuestro, nuestra, nuestros, nuestras. ושלכם: vuestro']]),
 V('מראה',1,[
  ['¿cómo es?','איך הוא? איך היא? (מראה או אופי)','¿Cómo es tu hermana?','איך אחותך?','שואלים על מראה ואופי עם ser'],
  ['alto/a','גבוה/ה','Mi padre es alto.','אבא שלי גבוה.'],
  ['bajo/a','נמוך/ה','Mi abuela es baja.','סבתא שלי נמוכה.','‎-o בזכר, ‎-a בנקבה'],
  ['delgado/a','רזה','Mi hermano es alto y delgado.','אח שלי גבוה ורזה.'],
  ['gordito/a','שמנמן/ה','Mi tío es un poco gordito.','הדוד שלי קצת שמנמן.','gordo נשמע גס. על אדם אומרים gordito, בעדינות'],
  ['joven','צעיר/ה','Mi madre es joven.','אמא שלי צעירה.','לא משתנה בין זכר לנקבה'],
  ['guapo/a','יפה, נאה','Tu hermano es muy guapo.','אח שלך נאה מאוד.'],
  ['rubio/a','בלונדיני/ת','Mi hermana es rubia.','אחותי בלונדינית.'],
  ['moreno/a','שחרחר/ה, כהה שיער','Carlos es moreno.','קרלוס שחרחר.','moreno = שיער כהה, או עור שזוף'],
  ['pelirrojo/a','ג׳ינג׳י/ת','Mi prima es pelirroja.','בת הדוד שלי ג׳ינג׳ית.'],
  ['el pelo','השיער','Tiene el pelo largo.','יש לה שיער ארוך.','שיער מתארים עם tener: tiene el pelo…'],
  ['largo/a','ארוך/ה','Tiene el pelo largo.','יש לה שיער ארוך.','largo = ארוך, לא "גדול" כמו large באנגלית'],
  ['corto/a','קצר/ה','Tiene el pelo corto.','יש לו שיער קצר.'],
  ['rizado/a','מתולתל/ת','Mi madre tiene el pelo rizado.','לאמא שלי יש שיער מתולתל.'],
  ['liso/a','חלק (שיער)','Tiene el pelo liso.','יש לה שיער חלק.'],
  ['los ojos','העיניים','Tiene los ojos verdes.','יש לו עיניים ירוקות.','עיניים מתארים עם tener: tiene los ojos…'],
  ['azul','כחול','Tiene los ojos azules.','יש לה עיניים כחולות.','ברבים: azules'],
  ['verde','ירוק','Tengo los ojos verdes.','יש לי עיניים ירוקות.'],
  ['marrón','חום','Tiene los ojos marrones.','יש לו עיניים חומות.','ברבים: marrones, בלי סימן הטעמה'],
  ['negro/a','שחור/ה','Tiene el pelo negro.','יש לו שיער שחור.'],
  ['llevar gafas','להרכיב משקפיים','Mi abuelo lleva gafas.','סבא שלי מרכיב משקפיים.','מילולית: "לשאת משקפיים"'],
  ['la barba','הזקן','Mi tío tiene barba.','לדוד שלי יש זקן.']]),
 V('אופי',2,[
  ['el carácter','האופי','Tiene buen carácter.','יש לו אופי טוב.','ההטעמה על a השנייה: ca-RÁC-ter'],
  ['simpático/a','נחמד/ה','Mi prima es muy simpática.','בת הדוד שלי נחמדה מאוד.','simpático = נחמד, לא "סימפטי" במובן של אוהד'],
  ['antipático/a','לא נחמד/ה','El profesor es un poco antipático.','המורה קצת לא נחמד.'],
  ['divertido/a','מצחיק/ה, כיפי/ת','Mi tío es muy divertido.','הדוד שלי מצחיק מאוד.'],
  ['aburrido/a','משעמם/ת','La película es aburrida.','הסרט משעמם.'],
  ['serio/a','רציני/ת','Mi padre es bastante serio.','אבא שלי די רציני.'],
  ['trabajador/a','חרוץ/ה','Mi madre es muy trabajadora.','אמא שלי חרוצה מאוד.','אחרי עיצור מוסיפים a: trabajadora'],
  ['perezoso/a','עצלן/ית','Mi hermano es un poco perezoso.','אח שלי קצת עצלן.'],
  ['tímido/a','ביישן/ית','Es tímida pero simpática.','היא ביישנית אבל נחמדה.'],
  ['abierto/a','פתוח/ה, חברותי/ת','Mi abuela es muy abierta.','סבתא שלי פתוחה מאוד.'],
  ['inteligente','חכם/ה','Mi hermana es muy inteligente.','אחותי חכמה מאוד.','לא משתנה בין זכר לנקבה'],
  ['amable','אדיב/ה','La recepcionista es muy amable.','פקידת הקבלה אדיבה מאוד.','לא משתנה בין זכר לנקבה'],
  ['alegre','שמח/ה, עליז/ה','Mi abuelo es muy alegre.','סבא שלי עליז מאוד.'],
  ['muy','מאוד','Es muy alegre.','הוא עליז מאוד.'],
  ['bastante','די, למדי','Es bastante tímido.','הוא די ביישן.'],
  ['un poco','קצת','Es un poco serio.','הוא קצת רציני.','בעיקר לפני תכונה שלילית'],
  ['el mejor amigo / la mejor amiga','החבר הכי טוב / החברה הכי טובה','Mi mejor amiga se llama Dana.','החברה הכי טובה שלי נקראת דנה.'],
  ['también','גם','Mi hermano también es alto.','גם אח שלי גבוה.']])
);
const GLOSS={noa:'נועה (שם)',carlos:'קרלוס (שם)',tom:'תום (שם)',tienes:'(tener) יש לך',tengo:'(tener) יש לי',tiene:'(tener) יש לו, יש לה',tienen:'(tener) יש להם',sí:'כן',no:'לא',un:'(לפני שם עצם בזכר) a',una:'(לפני שם עצם בנקבה) a',y:'ו־, וגם',tú:'אתה, את',soy:'(ser) אני',es:'(ser) הוא, היא',son:'(ser) הם, הן',hijo:'בן',único:'יחיד',mira:'(mirar) תראה!',esta:'הזאת',este:'הזה',estos:'האלה',quién:'מי',chico:'בחור, נער',chica:'בחורה',dieciocho:'שמונה עשרה',años:'שנים',viven:'(vivir) הם גרים',en:'ב־',con:'עם',guadalajara:'גוודלחרה (עיר במקסיקו)',cómo:'איך',el:'ה־ (זכר)',la:'ה־ (נקבה)',los:'ה־ (זכר רבים)',las:'ה־ (נקבה רבים)',pero:'אבל',poco:'מעט',mejor:'הכי טוב',amigo:'חבר',amiga:'חברה',tímida:'ביישנית',baja:'נמוכה',rubia:'בלונדינית',lleva:'(llevar) מרכיב/ה',gafas:'משקפיים',verdes:'ירוקים',de:'מ־, של',qué:'מה',color:'צבע',se:'(כינוי חוזר)',llama:'(llamarse) נקרא/ת',pequeña:'קטנה',ochenta:'שמונים',dos:'שניים',foto:'תמונה',bonita:'יפה',tan:'כל כך',cuántos:'כמה',mi:'שלי',mis:'שלי (לפני רבים)',tu:'שלך',tus:'שלך (לפני רבים)',su:'שלו, שלה',sus:'שלו, שלה (לפני רבים)'};
const VIDEOS=[
 {dur:380,
  chapters:[{t:0,name:'פתיחה',slide:'Mi familia'},{t:25,name:'דיאלוג',slide:'¿Tienes hermanos?'},{t:90,name:'המשפחה הקרובה',slide:'padre · madre · hermano · hermana'},{t:160,name:'המשפחה המורחבת',slide:'abuelo · tío · primo'},{t:220,name:'שייכות',slide:'mi · tu · su · nuestro'},{t:290,name:'שני שמות משפחה',slide:'García Márquez'},{t:350,name:'סיכום',slide:'¡Muy bien!'}],
  lines:[
   {t:0,he:'{¡Hola!} ביחידה הזו נכיר את המשפחות של נועה ושל קרלוס, ונלמד לתאר אנשים.'},
   {t:25,who:'Carlos',es:'Noa, ¿tienes hermanos?',tr:'נועה, יש לך אחים?'},
   {t:30,who:'Noa',es:'Sí, tengo un hermano y una hermana. ¿Y tú?',tr:'כן, יש לי אח ואחות. ואתה?'},
   {t:37,who:'Carlos',es:'No, soy hijo único.',tr:'לא, אני בן יחיד.'},
   {t:42,who:'Noa',es:'Mira, esta es mi familia. Estos son mis padres.',tr:'תראה, זאת המשפחה שלי. אלה ההורים שלי.'},
   {t:50,who:'Carlos',es:'¿Y quién es este chico?',tr:'ומי הבחור הזה?'},
   {t:55,who:'Noa',es:'Es mi hermano menor, Tom. Tiene dieciocho años.',tr:'זה האח הקטן שלי, תום. הוא בן שמונה עשרה.'},
   {t:90,he:'המשפחה הקרובה: {el padre} ו-{la madre} הם ביחד {los padres}. {el hermano} ו-{la hermana} הם {los hermanos}, גם כשיש ביניהם בנות.'},
   {t:160,he:'וגם: {el abuelo} ו-{la abuela}, {el tío} ו-{la tía}, {el primo} ו-{la prima}.'},
   {t:185,who:'Carlos',es:'Mis abuelos viven en Guadalajara, con mi tía.',tr:'סבא וסבתא שלי גרים בגוודלחרה, עם הדודה שלי.'},
   {t:220,he:'שייכות: {mi} שלי, {tu} שלך, {su} שלו, שלה או שלך בנימוס. לפני רבים מוסיפים s: {mis padres}, {tus hermanos}, {sus hijos}. ו"שלנו" מתאים גם במין: {nuestro padre}, {nuestra madre}, {nuestros hijos}.'},
   {t:250,he:'שימו לב: {tu} בלי סימן הטעמה פירושו "שלך", ו-{tú} עם סימן פירושו "אתה".'},
   {t:290,he:'בעולם דובר הספרדית יש לכל אחד שני שמות משפחה: הראשון מהאב והשני מהאם. למשל {Gabriel García Márquez}.'},
   {t:350,he:'{¡Muy bien!} בתרגול תפגשו את כל בני המשפחה.'}],
  summary:['{padre}, {madre}, {hermano}, {hermana}, וברבים {padres}, {hermanos}','{hermanos} ו-{hijos} בזכר רבים כוללים גם בנות','{mi}, {tu}, {su}, וברבים {mis}, {tus}, {sus} · {nuestro}, {nuestra}','שני שמות משפחה: הראשון מהאב, השני מהאם']},
 {dur:360,
  chapters:[{t:0,name:'פתיחה',slide:'¿Cómo es?'},{t:20,name:'דיאלוג',slide:'Es alto y delgado'},{t:80,name:'התאמת תואר',slide:'alto · alta · altos · altas'},{t:160,name:'ser או tener',slide:'Es alta · Tiene el pelo largo'},{t:230,name:'צבעים',slide:'azul · verde · marrón · negro'},{t:300,name:'תורכם',slide:'¿Cómo es?'},{t:340,name:'סיכום',slide:'¡Muy bien!'}],
  lines:[
   {t:0,he:'בסרטון הזה נלמד לתאר איך מישהו נראה.'},
   {t:20,who:'Carlos',es:'¿Cómo es tu hermano?',tr:'איך אח שלך?'},
   {t:25,who:'Noa',es:'Es alto y delgado. Tiene el pelo corto y los ojos verdes.',tr:'הוא גבוה ורזה. יש לו שיער קצר ועיניים ירוקות.'},
   {t:35,who:'Carlos',es:'¿Y tu hermana?',tr:'ואחותך?'},
   {t:39,who:'Noa',es:'Es baja y rubia. Tiene el pelo largo y lleva gafas.',tr:'היא נמוכה ובלונדינית. יש לה שיער ארוך והיא מרכיבה משקפיים.'},
   {t:80,he:'שם תואר מתאים במין ובמספר: {alto}, {alta}, {altos}, {altas}. תארים שנגמרים ב-e או בעיצור לא משתנים במין: {joven}, {inteligente}.'},
   {t:160,he:'גובה ומבנה גוף אומרים עם {ser}: {es alto}. שיער ועיניים אומרים עם {tener}: {tiene el pelo rizado}, {tiene los ojos azules}.'},
   {t:230,he:'צבעים: {azul}, {verde}, {marrón}, {negro}. וברבים: {ojos azules}, {ojos marrones}.'},
   {t:300,he:'תורכם: תארו בקול מישהו מהמשפחה. {¿Cómo es?}'},
   {t:340,he:'לסיכום: {ser} לגובה ולמבנה, {tener} לשיער ולעיניים, ותמיד להתאים את התואר.'}],
  summary:['שם תואר מתאים במין ובמספר: {alto}, {alta}, {altos}, {altas}','{ser} לגובה ולמבנה: {Es alta y delgada}','{tener} לשיער ולעיניים: {Tiene los ojos verdes}','{llevar gafas}: להרכיב משקפיים']},
 {dur:340,
  chapters:[{t:0,name:'פתיחה',slide:'Su carácter'},{t:20,name:'דיאלוג',slide:'Es muy simpático'},{t:70,name:'תכונות',slide:'simpático · divertido · tímido'},{t:150,name:'כמה?',slide:'muy · bastante · un poco'},{t:220,name:'החבר הכי טוב',slide:'mi mejor amigo · mi mejor amiga'},{t:300,name:'סיכום',slide:'¡Hasta luego!'}],
  lines:[
   {t:0,he:'בסרטון האחרון ביחידה נתאר אופי.'},
   {t:20,who:'Noa',es:'¿Cómo es tu mejor amigo?',tr:'איך החבר הכי טוב שלך?'},
   {t:25,who:'Carlos',es:'Es muy simpático y divertido, pero un poco perezoso.',tr:'הוא מאוד נחמד ומצחיק, אבל קצת עצלן.'},
   {t:33,who:'Noa',es:'Mi mejor amiga es bastante tímida, pero muy inteligente.',tr:'החברה הכי טובה שלי די ביישנית, אבל חכמה מאוד.'},
   {t:70,he:'גם תכונות אופי מתאימות במין: {simpático}, {simpática}. ו-{trabajador} הופך ל-{trabajadora}.'},
   {t:150,he:'כדי לחזק או להחליש: {muy} מאוד, {bastante} די, {un poco} קצת. את {un poco} אומרים בעיקר לפני תכונה שלילית: {un poco serio}.'},
   {t:220,he:'{mi mejor amigo} הוא החבר הכי טוב, ו-{mi mejor amiga} החברה הכי טובה.'},
   {t:300,he:'{¡Hasta luego!} עכשיו תורכם לתרגל.'}],
  summary:['תכונות אופי עם {ser}: {Es simpático}','התאמה במין: {simpático} / {simpática}, {trabajador} / {trabajadora}','{muy}, {bastante}, {un poco}','{mi mejor amigo} / {mi mejor amiga}']}
];
const LESSONS=[
 {es:'La familia',he:'בני המשפחה ושייכות'},
 {es:'¿Cómo es?',he:'מראה: גובה, שיער ועיניים'},
 {es:'Su carácter',he:'אופי ותכונות'}];

const F=(set,q,a,ex,hint)=>({set,type:'fill',q,a:[].concat(a),ex,hint});
const C=(set,q,opts,a,ex,o)=>Object.assign({set,type:'choice',q,opts,a,ex},o||{});
const PRACTICE=[
 [F('שייכות','___ padres viven en Haifa.','mis','לפני רבים: mis.','שלי'),
  F('שייכות','¿Cómo se llama ___ madre?','tu','tu בלי סימן הטעמה = שלך.','שלך'),
  F('שייכות','Carlos y ___ hermana.','su','su = שלו, שלה.','שלו'),
  C('שייכות','"אמא שלנו":',['nuestro madre','nuestra madre'],1,'madre נקבה: nuestra.'),
  F('tener','¿___ hermanos?','tienes','tú → tienes.','tener · tú'),
  C('המשפחה','הבן של הדוד שלך הוא…',['tu primo','tu hermano','tu abuelo'],0,'el primo = בן הדוד.'),
  C('המשפחה','האבא של אמא שלך הוא…',['tu tío','tu abuelo','tu padre'],1,'el abuelo = הסבא.'),
  C('המשפחה','Tengo dos hermanos: Ana y Pablo. hermanos כאן פירושו…',['שני אחים','אח ואחות'],1,'בזכר רבים: גם בנים וגם בנות.',{optsHe:true}),
  C('המשפחה','"אני בת יחידה" בספרדית:',['Soy hija única.','Soy hija sola.','Tengo hija única.'],0,'hijo único / hija única.')],
 [F('התאמה','Mi hermana es ___.','alta','נקבה: ‎-a.','alto'),
  F('התאמה','Mis primos son ___.','morenos','זכר רבים: ‎-os.','moreno'),
  F('התאמה','Mis abuelas son ___.','bajas','נקבה רבות: ‎-as.','bajo'),
  F('התאמה','Tiene los ojos ___.','azules','אחרי עיצור מוסיפים ‎-es.','azul'),
  C('ser או tener','Mi padre ___ alto.',['es','tiene'],0,'גובה: ser.'),
  C('ser או tener','Mi madre ___ el pelo rizado.',['es','tiene'],1,'שיער: tener.'),
  C('ser או tener','Mi hermano ___ los ojos verdes.',['es','tiene'],1,'עיניים: tener.'),
  C('ser או tener','Mi abuelo ___ gafas.',['es','lleva'],1,'משקפיים: llevar gafas.'),
  C('התאמה','Mi madre es…',['joven','jovena'],0,'joven לא משתנה בין זכר לנקבה.')],
 [F('התאמה','Mi prima es muy ___.','simpática','נקבה: ‎-a.','simpático'),
  F('התאמה','Mi madre es muy ___.','trabajadora','אחרי עיצור מוסיפים a.','trabajador'),
  F('התאמה','Mis tíos son ___.','divertidos','זכר רבים: ‎-os.','divertido'),
  C('התאמה','Mi hermana es muy…',['inteligenta','inteligente'],1,'inteligente לא משתנה.'),
  C('הפכים','ההפך של simpático:',['antipático','tímido','serio'],0,'antipático = לא נחמד.'),
  C('הפכים','ההפך של trabajador:',['aburrido','perezoso','alegre'],1,'perezoso = עצלן.'),
  C('כמה?','איזה משפט נשמע טבעי יותר?',['Es un poco simpático.','Es un poco perezoso.'],1,'un poco בעיקר לפני תכונה שלילית.'),
  C('כמה?','"די ביישן" בספרדית:',['bastante tímido','muy tímido','un poco alegre'],0,'bastante = די.')]
];
const CQ=[C('תרבות','ההורים של פבלו הם Juan García López ו-Ana Márquez Ruiz. מה השם המלא שלו?',['Pablo García Márquez','Pablo López Ruiz','Pablo García López'],0,'שם המשפחה הראשון של האב ואחריו הראשון של האם.'),
 C('תרבות','כשאישה בספרד מתחתנת, היא בדרך כלל…',['מחליפה את שמות המשפחה שלה','שומרת על שמות המשפחה שלה'],1,'בספרד שמות המשפחה לא משתנים בנישואים.',{optsHe:true})];

/* reference board for lesson 1: Noa's family tree */
const ft=(es,he)=>`<button class="tile ft" type="button" data-say="${es}" aria-label="השמעה: ${es}"><b lang="es">${es.replace(/^(el|la) /,'')}</b><small>${he}</small></button>`;
const INTROS=[
 ()=>`<div class="ref"><div class="hd"><h3>עץ המשפחה של נועה</h3><span class="note">לחצו על בן משפחה כדי לשמוע</span></div>
   <div class="brow"><div class="lbl">הסבים · <span lang="es" class="es">los abuelos</span></div><div class="tiles wide">${ft('el abuelo','סבא')}${ft('la abuela','סבתא')}</div></div>
   <div class="brow"><div class="lbl">ההורים והדודים · <span lang="es" class="es">los padres y los tíos</span></div><div class="tiles wide">${ft('el padre','אבא')}${ft('la madre','אמא')}${ft('el tío','דוד')}${ft('la tía','דודה')}</div></div>
   <div class="brow"><div class="lbl">הדור של נועה · <span lang="es" class="es">los hermanos y los primos</span></div><div class="tiles wide">${ft('el hermano','אח')}${ft('la hermana','אחות')}${ft('el primo','בן דוד')}${ft('la prima','בת דוד')}</div></div></div>`,
 null,null];

const DIALOG=[
 ['C','Mi familia es pequeña. Soy hijo único.'],
 ['C','Mi padre se llama Jorge. Es alto y moreno, y tiene barba.'],
 ['C','Mi madre se llama Elena. Es baja, tiene el pelo rizado y los ojos verdes.'],
 ['C','Es muy simpática y trabajadora.'],
 ['N','¿Y tus abuelos?'],
 ['C','Mi abuela tiene ochenta años. Es muy divertida.'],
 ['C','Y tengo dos primos en Madrid, Luis y Marta.']];
const LQ=[
 C('האזנה','כמה אחים יש לקרלוס?',['אין לו אחים','אח אחד','שניים'],0,'Soy hijo único: הוא בן יחיד.',{optsHe:true}),
 C('האזנה','איך נראה אבא שלו?',['נמוך ובלונדיני','גבוה, שחרחר ועם זקן','גבוה ומרכיב משקפיים'],1,'Es alto y moreno, y tiene barba.',{optsHe:true}),
 C('האזנה','איזה צבע העיניים של אמא שלו?',['כחולות','חומות','ירוקות'],2,'los ojos verdes',{optsHe:true}),
 C('האזנה','מה האופי של אמא שלו?',['נחמדה וחרוצה','ביישנית ורצינית','מצחיקה ועצלנית'],0,'Es muy simpática y trabajadora.',{optsHe:true}),
 C('האזנה','בת כמה סבתא שלו?',['70','80','90'],1,'ochenta = 80.'),
 C('האזנה','איפה גרים בני הדודים שלו?',['בגוודלחרה','במדריד','בחיפה'],1,'en Madrid',{optsHe:true})];
const SAMPLE='Mi familia es grande. Mi padres se llaman Avi y Rina. Mi madre es alto y tiene el pelo negro. Mi hermano es ojos azules. Mi hermana es muy simpático. Mis abuelos son muy divertido.';
const QUIZ=[
 C('בוחן','הבת של הדודה שלך היא…',['tu prima','tu hermana','tu tía'],0),
 C('בוחן','¿Cómo se llama ___ padre? (שלך)',['tu','tú','tus'],0),
 C('בוחן','___ padres viven en Madrid. (שלי)',['Mi','Mis','Mí'],1),
 C('בוחן','Mi hermana es…',['alto','alta','altos'],1),
 C('בוחן','Mi abuelo ___ los ojos azules.',['es','tiene','lleva'],1),
 C('בוחן','Mis primas son…',['rubios','rubias','rubia'],1),
 C('בוחן','Tiene los ojos…',['verdes','verde','verdas'],0),
 C('בוחן','ההפך של divertido:',['aburrido','alegre','amable'],0),
 C('בוחן','Mi madre es muy…',['trabajador','trabajadora','trabajadoro'],1),
 C('בוחן','השם המלא שלה הוא Lucía Pérez Gómez. מה שם המשפחה של אמא שלה?',['Pérez','Gómez'],1)];
const CANDO=['להציג את בני המשפחה שלי','לשאול מישהו על המשפחה שלו','לתאר מראה: גובה, שיער ועיניים','לתאר אופי של אדם','להתאים שם תואר במין ובמספר','להבין את שני שמות המשפחה בספרדית'];
