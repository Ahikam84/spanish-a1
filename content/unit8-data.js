/* ---------------- data ---------------- */
const V=(cat,lesson,list)=>list.map(([es,he,ex,exHe,tip])=>({es,he,ex,exHe,tip,cat,lesson}));
const VOCAB=[].concat(
 V('תחביבים',0,[
  ['el tiempo libre','זמן פנוי','¿Qué haces en tu tiempo libre?','מה אתה עושה בזמן הפנוי שלך?'],
  ['escuchar música','להאזין למוזיקה','Escucho música en el metro.','אני מאזין/ה למוזיקה במטרו.'],
  ['ver la tele','לראות טלוויזיה','Por la noche veo la tele.','בערב אני רואה טלוויזיה.','ver: veo, ves, ve. la tele = la televisión'],
  ['ver series','לראות סדרות','Veo series en el móvil.','אני רואה סדרות בטלפון.'],
  ['ir al cine','ללכת לקולנוע','Los domingos voy al cine.','בימי ראשון אני הולך/ת לקולנוע.','a + el = al'],
  ['salir con amigos','לצאת עם חברים','Los viernes salgo con amigos.','בימי שישי אני יוצא/ת עם חברים.','salir: salgo, sales, sale'],
  ['bailar','לרקוד','Bailo salsa los sábados.','אני רוקד/ת סלסה בשבתות.'],
  ['cantar','לשיר','Canto en un coro.','אני שר/ה במקהלה.'],
  ['cocinar','לבשל','Cocino para mi familia.','אני מבשל/ת למשפחה שלי.'],
  ['pasear','להסתובב, לטייל ברגל','Paseo por el parque.','אני מטייל/ת בפארק.','pasear = הליכה רגועה. viajar = לנסוע למקום אחר'],
  ['viajar','לטייל, לנסוע','Viajo mucho en verano.','אני מטייל/ת הרבה בקיץ.'],
  ['nadar','לשחות','Nado en la piscina.','אני שוחה בבריכה.'],
  ['correr','לרוץ','Corro por la mañana.','אני רץ/ה בבוקר.'],
  ['tocar la guitarra','לנגן בגיטרה','Mi hermano toca la guitarra.','אחי מנגן בגיטרה.','tocar = לנגן. jugar = לשחק'],
  ['sacar fotos','לצלם','Saco fotos de la ciudad.','אני מצלם/ת את העיר.'],
  ['dibujar','לצייר','Mi hija dibuja muy bien.','הבת שלי מציירת טוב מאוד.'],
  ['los videojuegos','משחקי וידאו','Juego a los videojuegos.','אני משחק/ת במשחקי וידאו.'],
  ['hacer deporte','לעשות ספורט','Hago deporte tres veces a la semana.','אני עושה ספורט שלוש פעמים בשבוע.','hacer: hago, haces, hace'],
  ['la música','מוזיקה','¿Qué música escuchas?','איזו מוזיקה אתה שומע?'],
  ['el libro','ספר','Un libro muy interesante.','ספר מעניין מאוד.']]),
 V('gustar',1,[
  ['me gusta','אני אוהב/ת (דבר אחד, פעולה)','Me gusta el cine.','אני אוהב/ת קולנוע.','מילולית: "מוצא חן בעיניי". עם יחיד או פועל: me gusta bailar'],
  ['me gustan','אני אוהב/ת (כמה דברים)','Me gustan las series.','אני אוהב/ת סדרות.','עם רבים: gustan'],
  ['no me gusta','אני לא אוהב/ת','No me gusta correr.','אני לא אוהב/ת לרוץ.','no לפני me'],
  ['¿te gusta…?','אתה אוהב…? את אוהבת…?','¿Te gusta el fútbol?','אתה אוהב כדורגל?'],
  ['le gusta','הוא/היא אוהב/ת','A mi madre le gusta cocinar.','אמא שלי אוהבת לבשל.','גם "אתה אוהב" בנימוס (usted). עם שם: a + שם + le gusta'],
  ['nos gusta','אנחנו אוהבים','Nos gusta viajar.','אנחנו אוהבים לטייל.'],
  ['les gusta','הם אוהבים','A mis padres les gusta pasear.','ההורים שלי אוהבים לטייל.'],
  ['me encanta','אני מת/ה על…','Me encanta la paella.','אני מת/ה על פאייה.','חזק יותר מ-me gusta mucho. בלי mucho!'],
  ['no me gusta nada','אני ממש לא אוהב/ת','No me gusta nada el fútbol.','אני ממש לא אוהב/ת כדורגל.'],
  ['mucho','מאוד, הרבה','Me gusta mucho bailar.','אני מאוד אוהב/ת לרקוד.'],
  ['bastante','די, למדי','Me gusta bastante.','זה די מוצא חן בעיניי.'],
  ['a mí también','גם אני','—Me gusta el cine. —A mí también.','—אני אוהב/ת קולנוע. —גם אני.','עם gustar: a mí también, לא yo también'],
  ['a mí tampoco','גם אני לא','—No me gusta correr. —A mí tampoco.','—אני לא אוהב/ת לרוץ. —גם אני לא.'],
  ['a mí sí','אני כן','—No me gusta el café. —A mí sí.','—אני לא אוהב/ת קפה. —אני כן.'],
  ['a mí no','אני לא','—Me gusta el fútbol. —A mí no.','—אני אוהב/ת כדורגל. —אני לא.'],
  ['¿y a ti?','ואתה? ואת?','Me gusta leer. ¿Y a ti?','אני אוהב/ת לקרוא. ואתה?','עם gustar: ¿y a ti?, לא ¿y tú?']]),
 V('ספורט ובילוי',2,[
  ['jugar','לשחק','¿Juegas al tenis?','אתה משחק טניס?','u→ue: juego, juegas, juega, jugamos. jugar a + ספורט'],
  ['jugar al fútbol','לשחק כדורגל','Los domingos juego al fútbol.','בימי ראשון אני משחק/ת כדורגל.','al = a + el'],
  ['el baloncesto','כדורסל','Juego al baloncesto en el colegio.','אני משחק/ת כדורסל בבית הספר.'],
  ['el tenis','טניס','¿Jugamos al tenis el sábado?','נשחק טניס בשבת?'],
  ['el equipo','הקבוצה','¿Cuál es tu equipo favorito?','מה הקבוצה האהובה עליך?'],
  ['el partido','המשחק (ספורט)','Hoy hay un partido del Real Madrid.','היום יש משחק של ריאל מדריד.','partido = משחק ספורט. juego = משחק באופן כללי'],
  ['la piscina','בריכה','Voy a la piscina los martes.','אני הולך/ת לבריכה בימי שלישי.'],
  ['el parque','פארק','Corro en el parque.','אני רץ/ה בפארק.'],
  ['la playa','חוף הים','En verano voy a la playa.','בקיץ אני הולך/ת לים.'],
  ['la montaña','ההרים','Me encanta la montaña.','אני מת/ה על ההרים.'],
  ['montar en bici','לרכוב על אופניים','Monto en bici por la ciudad.','אני רוכב/ת על אופניים בעיר.','la bici = la bicicleta'],
  ['el museo','מוזיאון','Los domingos voy al museo.','בימי ראשון אני הולך/ת למוזיאון.'],
  ['el concierto','הופעה, קונצרט','Esta noche hay un concierto.','הערב יש הופעה.'],
  ['voy','אני הולך/ת','Voy al gimnasio.','אני הולך/ת לחדר כושר.','ir: voy, vas, va, vamos, vais, van'],
  ['vas','אתה הולך, את הולכת','¿Vas al concierto?','אתה הולך להופעה?'],
  ['vamos','אנחנו הולכים; בוא נלך','¡Vamos a la playa!','בואו נלך לים!'],
  ['hago','אני עושה','Hago yoga los lunes.','אני עושה יוגה בימי שני.','hacer: hago, haces, hace'],
  ['practicar','לעסוק ב…, לתרגל','Practico natación dos veces a la semana.','אני שוחה פעמיים בשבוע.']])
);
const GLOSS={noa:'נועה (שם)',carlos:'קרלוס (שם)',qué:'מה',haces:'(hacer) אתה עושה',hago:'(hacer) אני עושה',en:'ב־',tu:'שלך',tiempo:'זמן',libre:'פנוי, חופשי',deporte:'ספורט',y:'ו־, וגם',escucho:'(escuchar) אני מאזין/ה',música:'מוזיקה',tú:'אתה, את',yo:'אני',cocino:'(cocinar) אני מבשל/ת',veo:'(ver) אני רואה',series:'סדרות',los:'ה־ (זכר רבים)',las:'ה־ (נקבה רבים)',el:'ה־ (זכר)',la:'ה־ (נקבה)',sábados:'שבתות',domingos:'ימי ראשון',salgo:'(salir) אני יוצא/ת',con:'עם',amigos:'חברים',paseo:'(pasear) אני מטייל/ת',por:'ב־, דרך',parque:'פארק',te:'לך',me:'לי',gusta:'(gustar) מוצא חן',gustan:'(gustar) מוצאים חן',fútbol:'כדורגל',no:'לא',nada:'בכלל, כלום',a:'ל־',ti:'אתה (אחרי מילת יחס)',mí:'אני (אחרי מילת יחס)',encanta:'(encantar) מאוד מוצא חן',sí:'כן',mucho:'מאוד, הרבה',también:'גם',tampoco:'גם לא',juegas:'(jugar) אתה משחק',juego:'(jugar) אני משחק/ת',al:'(a + el) ל־',tenis:'טניס',baloncesto:'כדורסל',jueves:'יום חמישי',tengo:'(tener) יש לי',partido:'משחק',mi:'שלי',equipo:'קבוצה',voy:'(ir) אני הולך/ת',piscina:'בריכה',yoga:'יוגה',vamos:'(ir) אנחנו הולכים, בוא נלך',playa:'חוף הים',sábado:'שבת',vale:'בסדר',domingo:'יום ראשון',museo:'מוזיאון',hacer:'לעשות',fines:'סופי',de:'של, מ־',semana:'שבוע',ir:'ללכת',montaña:'הרים',cocinar:'לבשל',prefiero:'(preferir) אני מעדיף/ה',comer:'לאכול',un:'(לפני שם עצם בזכר) אחד',restaurante:'מסעדה',cine:'קולנוע',películas:'סרטים',terror:'אימה',comedias:'קומדיות',madre:'אמא',le:'לו, לה',nos:'לנו',les:'להם',padres:'הורים',mis:'שלי (רבים)',bailar:'לרקוד',leer:'לקרוא',correr:'לרוץ',viajar:'לטייל'};
const VIDEOS=[
 {dur:380,
  chapters:[{t:0,name:'פתיחה',slide:'Tiempo libre'},{t:20,name:'דיאלוג',slide:'¿Qué haces en tu tiempo libre?'},{t:80,name:'בבית',slide:'ver la tele · la música'},{t:160,name:'בחוץ',slide:'ir al cine · viajar'},{t:230,name:'ספורט',slide:'nadar · correr'},{t:290,name:'יצירה',slide:'bailar · cantar · dibujar'},{t:350,name:'סיכום',slide:'¡Muy bien!'}],
  lines:[
   {t:0,he:'{¡Hola!} ביחידה הזו נדבר על הזמן הפנוי: מה אנחנו עושים, מה אנחנו אוהבים ומה לא.'},
   {t:20,who:'Noa',es:'Carlos, ¿qué haces en tu tiempo libre?',tr:'קרלוס, מה אתה עושה בזמן הפנוי שלך?'},
   {t:25,who:'Carlos',es:'Hago deporte y escucho música. ¿Y tú?',tr:'אני עושה ספורט ומאזין למוזיקה. ואת?'},
   {t:30,who:'Noa',es:'Yo cocino y veo series. Los sábados salgo con amigos.',tr:'אני מבשלת ורואה סדרות. בשבתות אני יוצאת עם חברים.'},
   {t:37,who:'Carlos',es:'¿Y los domingos?',tr:'ובימי ראשון?'},
   {t:40,who:'Noa',es:'Los domingos paseo por el parque.',tr:'בימי ראשון אני מטיילת בפארק.'},
   {t:80,he:'בבית: {ver la tele}, {la música}, {los videojuegos}, ו-{el libro} טוב.'},
   {t:160,he:'בחוץ: {ir al cine}, ובחופשה {viajar}.'},
   {t:230,he:'ספורט: {nadar}, {correr}.'},
   {t:290,he:'ויצירה: {bailar}, {cantar}, {tocar la guitarra}, {sacar fotos}, {dibujar}.'},
   {t:350,he:'{¡Muy bien!} בשיעור הבא נלמד לומר מה אנחנו אוהבים.'}],
  summary:['{hago deporte} · {escucho música} · {veo series}','{salir con amigos} · {ir al cine} · {pasear}','{nadar}, {correr}, {bailar}, {cantar}','{tocar la guitarra}: tocar = לנגן']},
 {dur:360,
  chapters:[{t:0,name:'פתיחה',slide:'Me gusta'},{t:20,name:'דיאלוג',slide:'¿Te gusta el fútbol?'},{t:80,name:'gusta ו-gustan',slide:'me gusta · me gustan'},{t:160,name:'מי אוהב?',slide:'te · le · nos · les'},{t:230,name:'כמה?',slide:'me encanta · bastante · nada'},{t:290,name:'מגיבים',slide:'a mí también · a mí tampoco'},{t:330,name:'סיכום',slide:'¡Muy bien!'}],
  lines:[
   {t:0,he:'בסרטון הזה נלמד את הפועל {gustar}: איך אומרים שאוהבים משהו.'},
   {t:20,who:'Carlos',es:'Noa, ¿te gusta el fútbol?',tr:'נועה, את אוהבת כדורגל?'},
   {t:24,who:'Noa',es:'No, no me gusta nada. ¿Y a ti?',tr:'לא, אני ממש לא אוהבת. ואתה?'},
   {t:29,who:'Carlos',es:'A mí me encanta. ¿Te gustan las series?',tr:'אני מת עליו. את אוהבת סדרות?'},
   {t:34,who:'Noa',es:'Sí, me gustan mucho.',tr:'כן, אני מאוד אוהבת.'},
   {t:37,who:'Carlos',es:'¡A mí también!',tr:'גם אני!'},
   {t:80,he:'בספרדית הדבר "מוצא חן": {me gusta el cine}, {me gusta bailar}. ואם יש כמה דברים: {me gustan las series}. ולשלילה: {no me gusta}.'},
   {t:160,he:'מי אוהב? {me}, {te}, {le}, {nos}, {les}: {¿te gusta?}, {le gusta}, {nos gusta}, {les gusta}.'},
   {t:230,he:'כמה? {me encanta}, {me gusta mucho}, {me gusta bastante}, {no me gusta nada}. ו-{me encanta} בלי {mucho}!'},
   {t:290,he:'מגיבים: {a mí también}, {a mí tampoco}, {a mí sí}, {a mí no}. ושואלים בחזרה: {¿y a ti?}'},
   {t:330,he:'{¡Muy bien!} בתרגול נתרגל את gusta ו-gustan.'}],
  summary:['{me gusta} + יחיד או פועל · {me gustan} + רבים','{me}, {te}, {le}, {nos}, {les}','{me encanta} (בלי mucho) · {no me gusta nada}','{a mí también} · {a mí tampoco} · {¿y a ti?}']},
 {dur:360,
  chapters:[{t:0,name:'פתיחה',slide:'¿Jugamos?'},{t:20,name:'דיאלוג',slide:'¿Juegas al tenis?'},{t:80,name:'jugar',slide:'juego · juegas · juega'},{t:160,name:'לאן הולכים?',slide:'voy a la piscina · a la playa'},{t:230,name:'בעיר',slide:'el museo · el concierto'},{t:290,name:'hacer',slide:'hago · practico'},{t:330,name:'סיכום',slide:'¡Hasta luego!'}],
  lines:[
   {t:0,he:'בסרטון האחרון ביחידה נדבר על ספורט ועל בילויים בחוץ.'},
   {t:20,who:'Noa',es:'¿Juegas al tenis, Carlos?',tr:'אתה משחק טניס, קרלוס?'},
   {t:24,who:'Carlos',es:'No, juego al baloncesto. Los jueves tengo partido con mi equipo.',tr:'לא, אני משחק כדורסל. בימי חמישי יש לי משחק עם הקבוצה שלי.'},
   {t:32,who:'Noa',es:'Yo voy a la piscina y hago yoga.',tr:'אני הולכת לבריכה ועושה יוגה.'},
   {t:37,who:'Carlos',es:'¿Vamos a la playa el sábado?',tr:'נלך לים בשבת?'},
   {t:41,who:'Noa',es:'¡Vale! Y el domingo, al museo.',tr:'בסדר! וביום ראשון, למוזיאון.'},
   {t:80,he:'{jugar} משנה u ל-ue: {juego}, {juegas}, {juega}, אבל {jugamos}. ואחריו {a}: {jugar al fútbol}, {al tenis}.'},
   {t:160,he:'{ir}: {voy}, {vas}, {va}, {vamos}. לאן? {a la piscina}, {al parque}, {a la playa}, {a la montaña}.'},
   {t:230,he:'בעיר: {el museo}, {el concierto}.'},
   {t:290,he:'עם {hacer}: {hago yoga}, {hago deporte}. ו-{practicar}, ו-{montar en bici}.'},
   {t:330,he:'{¡Hasta luego!} עכשיו ספרו מה אתם אוהבים לעשות.'}],
  summary:['{jugar} u→ue: {juego}, {juegas}, {juega} + {a}: {al fútbol}','{voy}, {vas}, {va}, {vamos}','{a la piscina}, {a la playa}, {al museo}','{hago yoga} · {practicar} · {montar en bici}']}
];
const LESSONS=[
 {es:'Tiempo libre',he:'תחביבים ובילויים'},
 {es:'Me gusta',he:'הפועל gustar'},
 {es:'¿Jugamos?',he:'ספורט, jugar ו-ir'}];

const F=(set,q,a,ex,hint)=>({set,type:'fill',q,a:[].concat(a),ex,hint});
const C=(set,q,opts,a,ex,o)=>Object.assign({set,type:'choice',q,opts,a,ex},o||{});
const PRACTICE=[
 [C('תחביבים','"לנגן בגיטרה":',['jugar la guitarra','tocar la guitarra'],1,'tocar = לנגן.'),
  C('תחביבים','"לראות טלוויזיה":',['ver la tele','mirar el tele'],0,'ver la tele.'),
  F('תחביבים','Los viernes ___ con amigos.','salgo','salir → yo salgo.','salir · yo'),
  F('תחביבים','___ deporte tres veces a la semana.','hago','hacer → yo hago.','hacer · yo'),
  C('תחביבים','מה עושים בבריכה?',['nadar','dibujar','cantar'],0,'nadar = לשחות.'),
  C('תחביבים','"לצלם":',['sacar fotos','hacer fotos de'],0,'sacar fotos.'),
  C('a + el','Voy ___ cine.',['a el','al'],1,'a + el = al.'),
  C('pasear / viajar','בקיץ אני טס/ה לאיטליה:',['Paseo a Italia.','Viajo a Italia.'],1,'viajar = לנסוע למקום אחר.')],
 [C('gusta / gustan','Me ___ el cine.',['gusta','gustan'],0,'el cine ביחיד: gusta.'),
  C('gusta / gustan','Me ___ las series.',['gusta','gustan'],1,'las series ברבים: gustan.'),
  C('gusta / gustan','Me ___ bailar.',['gusta','gustan'],0,'עם פועל: gusta.'),
  C('מי?','"אנחנו אוהבים לטייל":',['Nos gusta viajar.','Nosotros gustamos viajar.'],0,'nos gusta.'),
  F('מי?','A mi madre ___ gusta cocinar.','le','הוא/היא: le.','לה'),
  C('encantar','"אני מת/ה על פאייה":',['Me encanta mucho la paella.','Me encanta la paella.'],1,'me encanta בלי mucho.'),
  C('מגיבים','—No me gusta correr. —…',['A mí también.','A mí tampoco.'],1,'אחרי שלילה: tampoco.'),
  C('מגיבים','—Me gusta el fútbol. —(גם אני)',['Yo también.','A mí también.'],1,'עם gustar: a mí también.'),
  C('מגיבים','Me gusta leer. ¿Y…?',['a ti','tú'],0,'עם gustar: ¿y a ti?')],
 [F('jugar','Yo ___ al tenis.','juego','u→ue: juego.','jugar · yo'),
  F('jugar','¿Tú ___ al fútbol?','juegas','u→ue: juegas.','jugar · tú'),
  C('jugar','Nosotros ___ al baloncesto.',['juegamos','jugamos'],1,'ב-nosotros בלי שינוי.'),
  C('jugar a','"אני משחק/ת כדורגל":',['Juego fútbol.','Juego al fútbol.'],1,'jugar a + el = al.'),
  F('ir','Yo ___ a la piscina.','voy','ir → voy.','ir · yo'),
  C('ir','¿___ al concierto?',['Vas','Vamos'],0,'tú vas.'),
  C('ir','Voy ___ playa.',['a la','al'],0,'a la playa.'),
  C('partido','משחק כדורגל:',['un juego de fútbol','un partido de fútbol'],1,'partido = משחק ספורט.')]
];
const CQ=[C('תרבות','מה זה El Clásico?',['קונצרט קלאסי בכל קיץ','המשחק בין ריאל מדריד לברצלונה'],1,'הכי חשוב בליגה, וכל ספרד עוצרת לראות.',{optsHe:true}),
 C('תרבות','ספרדים "salen de tapas" או "dan un paseo" בערב. בדרך כלל…',['בבית, מול הטלוויזיה','ברחוב, עם חברים ומשפחה'],1,'החיים החברתיים בספרד קורים בחוץ.',{optsHe:true})];

/* reference boards: gustar (lesson 2), jugar and ir (lesson 3) */
const tk=(big,small,say)=>`<button class="tile ft" type="button" data-say="${say}" aria-label="השמעה: ${say}"><b lang="es">${big}</b><small dir="rtl">${small}</small></button>`;
const INTROS=[
 null,
 ()=>`<div class="ref"><div class="hd"><h3>gustar</h3><span class="note">לחצו כדי לשמוע</span></div>
   <div class="brow"><div class="lbl">מי אוהב?</div><div class="tiles wide">${tk('me gusta','אני','me gusta')}${tk('te gusta','אתה, את','te gusta')}${tk('le gusta','הוא, היא','le gusta')}${tk('nos gusta','אנחנו','nos gusta')}${tk('les gusta','הם','les gusta')}</div></div>
   <div class="brow"><div class="lbl">gusta או gustan?</div><div class="tiles wide">${tk('me gusta <em>el cine</em>','יחיד','Me gusta el cine.')}${tk('me gusta <em>bailar</em>','פועל','Me gusta bailar.')}${tk('me gust<em>an</em> <em>las series</em>','רבים','Me gustan las series.')}</div></div></div>`,
 ()=>`<div class="ref"><div class="hd"><h3>jugar · ir</h3><span class="note">לחצו כדי לשמוע</span></div>
   <div class="brow"><div class="lbl">jugar · u→ue</div><div class="tiles wide">${['juego','juegas','juega','jugamos','jugáis','juegan'].map((f,i)=>tk(f,['yo','tú','él, ella','nosotros','vosotros','ellos'][i],f)).join('')}</div></div>
   <div class="brow"><div class="lbl">ir</div><div class="tiles wide">${['voy','vas','va','vamos','vais','van'].map((f,i)=>tk(f,['yo','tú','él, ella','nosotros','vosotros','ellos'][i],f)).join('')}</div></div></div>`];

const DIALOG=[
 ['C','Noa, ¿qué te gusta hacer los fines de semana?'],
 ['N','Me encanta ir a la montaña. Y también me gusta mucho cocinar.'],
 ['C','¿Cocinar? A mí no me gusta nada. Prefiero comer en un restaurante.'],
 ['N','¿Y qué haces tú?'],
 ['C','Juego al fútbol los sábados y los domingos voy al cine.'],
 ['N','¿Te gustan las películas de terror?'],
 ['C','¡No! Me gustan las comedias.']];
const LQ=[
 C('האזנה','על מה נועה מתה?',['על הים','על ההרים','על הקולנוע'],1,'Me encanta ir a la montaña.',{optsHe:true}),
 C('האזנה','מה עוד נועה אוהבת מאוד?',['לבשל','לרקוד','לרוץ'],0,'me gusta mucho cocinar',{optsHe:true}),
 C('האזנה','מה קרלוס חושב על בישול?',['הוא מאוד אוהב','הוא ממש לא אוהב','הוא די אוהב'],1,'A mí no me gusta nada.',{optsHe:true}),
 C('האזנה','מה קרלוס עושה בשבתות?',['משחק כדורגל','הולך לקולנוע','מבשל'],0,'Juego al fútbol los sábados',{optsHe:true}),
 C('האזנה','ומה בימי ראשון?',['הולך למוזיאון','הולך לקולנוע','הולך להרים'],1,'los domingos voy al cine',{optsHe:true}),
 C('האזנה','איזה סרטים קרלוס אוהב?',['סרטי אימה','קומדיות'],1,'Me gustan las comedias.',{optsHe:true})];
const SAMPLE='En mi tiempo libre yo gusto el cine. Me gusta los videojuegos y me encanta mucho cocinar. Los sábados jugo al tenis con mi hermano y los domingos juego fútbol. Mi hermana no le gusta el deporte.';
const QUIZ=[
 C('בוחן','Me ___ los videojuegos.',['gusta','gustan'],1),
 C('בוחן','"אני אוהב/ת לרקוד":',['Yo gusto bailar.','Me gusta bailar.','Me gustan bailar.'],1),
 C('בוחן','A mis padres ___ gusta viajar.',['les','los','le'],0),
 C('בוחן','—No me gusta el café. —(גם אני לא)',['A mí también.','A mí tampoco.'],1),
 C('בוחן','"אני מת/ה על ההרים":',['Me encanta la montaña.','Me encanta mucho la montaña.'],0),
 C('בוחן','Yo ___ al tenis.',['jugo','juego'],1),
 C('בוחן','"לנגן בפסנתר":',['tocar el piano','jugar el piano'],0),
 C('בוחן','Nosotros ___ a la playa.',['vamos','vas','van'],0),
 C('בוחן','"אני משחק/ת כדורסל":',['Juego baloncesto.','Juego al baloncesto.'],1),
 C('בוחן','Me gusta el cine. ¿Y ___?',['tú','a ti'],1)];
const CANDO=['לספר מה אני עושה בזמן הפנוי','לומר מה אני אוהב/ת ומה לא, עם gusta ו-gustan','לשאול אחרים מה הם אוהבים','להגיב: a mí también, a mí tampoco','לדבר על ספורט עם jugar','לומר לאן אני הולך/ת עם ir'];
