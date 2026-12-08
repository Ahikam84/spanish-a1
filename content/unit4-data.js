/* ---------------- data ---------------- */
const V=(cat,lesson,list)=>list.map(([es,he,ex,exHe,tip])=>({es,he,ex,exHe,tip,cat,lesson}));
const VOCAB=[].concat(
 V('הבית',0,[
  ['la casa','הבית','Mi casa es pequeña.','הבית שלי קטן.'],
  ['el piso','הדירה','Vivo en un piso en Madrid.','אני גר/ה בדירה במדריד.','בספרד piso = דירה. באמריקה הלטינית: el departamento או el apartamento'],
  ['la habitación','החדר','El piso tiene tres habitaciones.','בדירה יש שלושה חדרים.','גם "חדר שינה". ברבים: habitaciones, בלי סימן הטעמה'],
  ['el dormitorio','חדר השינה','El dormitorio es grande.','חדר השינה גדול.'],
  ['el salón','הסלון','El salón es muy luminoso.','הסלון מואר מאוד.'],
  ['la cocina','המטבח','La cocina es pequeña.','המטבח קטן.','cocina = גם "מטבח" וגם "בישול"'],
  ['el baño','חדר הרחצה, השירותים','¿Dónde está el baño?','איפה השירותים?','כך שואלים איפה השירותים'],
  ['el balcón','המרפסת','El piso tiene balcón.','לדירה יש מרפסת.'],
  ['la terraza','המרפסת הגדולה, מרפסת הגג','Comemos en la terraza.','אנחנו אוכלים במרפסת.'],
  ['el jardín','הגינה','La casa tiene un jardín.','לבית יש גינה.','j כמו ח: "חַרְדִין"'],
  ['grande','גדול/ה','Es un salón grande.','זה סלון גדול.','לא משתנה בין זכר לנקבה'],
  ['pequeño/a','קטן/ה','Es una cocina pequeña.','זה מטבח קטן.'],
  ['luminoso/a','מואר/ת','Mi habitación es muy luminosa.','החדר שלי מואר מאוד.'],
  ['nuevo/a','חדש/ה','Es un piso nuevo.','זאת דירה חדשה.'],
  ['viejo/a','ישן/ה','El sofá es muy viejo.','הספה ישנה מאוד.','על חפצים. על אנשים עדיף mayor'],
  ['bonito/a','יפה','Es una plaza muy bonita.','זאת כיכר יפה מאוד.'],
  ['la planta','הקומה','Vivo en la tercera planta.','אני גר/ה בקומה השלישית.','la planta baja = קומת הקרקע'],
  ['el ascensor','המעלית','No hay ascensor.','אין מעלית.'],
  ['¿dónde vives?','איפה אתה גר? איפה את גרה?','Noa, ¿dónde vives?','נועה, איפה את גרה?'],
  ['vivo en…','אני גר/ה ב…','Vivo en un piso pequeño.','אני גר/ה בדירה קטנה.']]),
 V('מה יש בחדר?',1,[
  ['hay','יש (קיים)','En mi piso hay dos baños.','בדירה שלי יש שני חדרי רחצה.','hay לא משתנה: hay un sofá, hay dos sillas'],
  ['no hay','אין','No hay televisión.','אין טלוויזיה.','אחרי no hay בדרך כלל בלי un: no hay ascensor'],
  ['¿qué hay en…?','מה יש ב…?','¿Qué hay en tu habitación?','מה יש בחדר שלך?'],
  ['la cama','המיטה','Hay una cama grande.','יש מיטה גדולה.'],
  ['la mesa','השולחן','La mesa está en el salón.','השולחן נמצא בסלון.'],
  ['la silla','הכיסא','Hay cuatro sillas.','יש ארבעה כיסאות.','ll כמו י: "סִייָה"'],
  ['el sofá','הספה','El sofá es muy cómodo.','הספה נוחה מאוד.'],
  ['el armario','הארון','La ropa está en el armario.','הבגדים בארון.'],
  ['la estantería','מדף הספרים','Hay una estantería con libros.','יש מדף עם ספרים.'],
  ['la lámpara','המנורה','La lámpara está en la mesa.','המנורה על השולחן.'],
  ['la ventana','החלון','La habitación tiene dos ventanas.','בחדר יש שני חלונות.'],
  ['la puerta','הדלת','La puerta está abierta.','הדלת פתוחה.'],
  ['la nevera','המקרר','La leche está en la nevera.','החלב במקרר.','באמריקה הלטינית: el refrigerador'],
  ['la ducha','המקלחת','El baño tiene ducha.','בחדר הרחצה יש מקלחת.'],
  ['el espejo','המראה','Hay un espejo en el baño.','יש מראה בחדר הרחצה.'],
  ['la televisión','הטלוויזיה','No hay televisión en mi habitación.','אין טלוויזיה בחדר שלי.','בשיחה: la tele'],
  ['el ordenador','המחשב','El ordenador está en la mesa.','המחשב על השולחן.','באמריקה הלטינית: la computadora'],
  ['la alfombra','השטיח','Hay una alfombra en el salón.','יש שטיח בסלון.']]),
 V('השכונה',2,[
  ['el barrio','השכונה','Mi barrio es muy tranquilo.','השכונה שלי שקטה מאוד.'],
  ['la calle','הרחוב','Vivo en la calle Mayor.','אני גר/ה ברחוב מאיור.'],
  ['la plaza','הכיכר','Hay una plaza muy bonita.','יש כיכר יפה מאוד.'],
  ['el supermercado','הסופרמרקט','El supermercado está cerca.','הסופרמרקט קרוב.'],
  ['la farmacia','בית המרקחת','¿Hay una farmacia cerca?','יש בית מרקחת קרוב?'],
  ['el banco','הבנק','El banco está en la plaza.','הבנק נמצא בכיכר.','גם "ספסל"'],
  ['el parque','הפארק','Hay un parque al lado de mi casa.','יש פארק ליד הבית שלי.'],
  ['el restaurante','המסעדה','Hay muchos restaurantes.','יש הרבה מסעדות.'],
  ['la estación de metro','תחנת המטרו','La estación de metro está lejos.','תחנת המטרו רחוקה.'],
  ['la parada de autobús','תחנת האוטובוס','La parada de autobús está enfrente.','תחנת האוטובוס ממול.'],
  ['¿dónde está…?','איפה נמצא/ת…?','¿Dónde está la farmacia?','איפה בית המרקחת?','על דבר מסוים (el, la) שואלים dónde está'],
  ['cerca de','קרוב ל…','El parque está cerca de mi casa.','הפארק קרוב לבית שלי.'],
  ['lejos de','רחוק מ…','La playa está lejos de aquí.','החוף רחוק מכאן.'],
  ['al lado de','ליד','El banco está al lado del supermercado.','הבנק ליד הסופרמרקט.','de + el = del'],
  ['delante de','לפני, מקדימה','Hay un árbol delante de la casa.','יש עץ לפני הבית.'],
  ['detrás de','מאחורי','El jardín está detrás de la casa.','הגינה מאחורי הבית.'],
  ['enfrente de','ממול ל…','La farmacia está enfrente del parque.','בית המרקחת ממול לפארק.'],
  ['entre','בין','El bar está entre el banco y la farmacia.','הבר נמצא בין הבנק לבית המרקחת.'],
  ['a la derecha','מימין, ימינה','La farmacia está a la derecha.','בית המרקחת מימין.'],
  ['a la izquierda','משמאל, שמאלה','Gira a la izquierda.','פנה שמאלה.'],
  ['todo recto','ישר','Sigue todo recto.','המשך ישר.'],
  ['tranquilo/a','שקט/ה','Es una calle tranquila.','זה רחוב שקט.'],
  ['ruidoso/a','רועש/ת','Mi barrio es un poco ruidoso.','השכונה שלי קצת רועשת.']])
);
const GLOSS={noa:'נועה (שם)',carlos:'קרלוס (שם)',dónde:'איפה',vives:'(vivir) אתה גר',vivo:'(vivir) אני גר/ה',ahora:'עכשיו',en:'ב־',un:'(לפני שם עצם בזכר) a',una:'(לפני שם עצם בנקבה) a',uno:'אחד',el:'ה־ (זכר)',la:'ה־ (נקבה)',los:'ה־ (זכר רבים)',del:'(de + el) של ה־, מה־',al:'(a + el) אל ה־',centro:'המרכז',de:'מ־, של',madrid:'מדריד',cuántas:'כמה',habitaciones:'חדרים',tiene:'(tener) יש לו, יש לה',dos:'שניים',y:'ו־, וגם',es:'(ser) הוא, היא',muy:'מאוד',pero:'אבל',tercera:'שלישית',cuarta:'רביעית',no:'לא',sí:'כן',qué:'מה',tu:'שלך',mi:'שלי',con:'עם',muchos:'הרבה',libros:'ספרים',perdón:'סליחה',mayor:'(calle Mayor) הרחוב הראשי',está:'(estar) נמצא/ת',están:'(estar) נמצאים',lado:'צד (al lado de = ליד)',cerca:'קרוב',lejos:'רחוק',enfrente:'ממול',derecha:'ימין',izquierda:'שמאל',recto:'ישר',todo:'הכול',lavapiés:'לבאפייס (שכונה במדריד)',por:'ב־, דרך',aquí:'כאן',pequeña:'קטנה',luminoso:'מואר',bonita:'יפה'};
const VIDEOS=[
 {dur:360,
  chapters:[{t:0,name:'פתיחה',slide:'Mi casa'},{t:20,name:'דיאלוג',slide:'¿Dónde vives?'},{t:80,name:'החדרים',slide:'el salón · la cocina · el baño'},{t:160,name:'תיאור',slide:'grande · pequeño · luminoso'},{t:230,name:'קומות',slide:'la planta baja · la tercera planta'},{t:300,name:'סיכום',slide:'¡Muy bien!'}],
  lines:[
   {t:0,he:'{¡Hola!} ביחידה הזו נבקר בדירה החדשה של נועה במדריד, ונלמד לתאר בית ושכונה.'},
   {t:20,who:'Carlos',es:'Noa, ¿dónde vives ahora?',tr:'נועה, איפה את גרה עכשיו?'},
   {t:25,who:'Noa',es:'Vivo en un piso pequeño en el centro de Madrid.',tr:'אני גרה בדירה קטנה במרכז מדריד.'},
   {t:32,who:'Carlos',es:'¿Cuántas habitaciones tiene?',tr:'כמה חדרים יש בה?'},
   {t:36,who:'Noa',es:'Tiene dos habitaciones, un salón, una cocina y un baño.',tr:'יש בה שני חדרים, סלון, מטבח וחדר רחצה.'},
   {t:80,he:'החדרים: {el salón}, {la cocina}, {el baño}, {el dormitorio}, ולפעמים גם {el balcón} או {la terraza}.'},
   {t:160,he:'לתיאור: {grande} ו-{pequeño}, {luminoso}, {nuevo} ו-{viejo}. וזוכרים להתאים: {la cocina es pequeña}.'},
   {t:190,who:'Noa',es:'El salón es muy luminoso, pero la cocina es pequeña.',tr:'הסלון מואר מאוד, אבל המטבח קטן.'},
   {t:230,he:'בספרד הקומה נקראת {la planta}, וקומת הקרקע היא {la planta baja}. ואם יש מזל, יש גם {ascensor}.'},
   {t:250,who:'Noa',es:'Vivo en la tercera planta y no hay ascensor.',tr:'אני גרה בקומה השלישית ואין מעלית.'},
   {t:300,he:'{¡Muy bien!} בתרגול נעבור על כל החדרים.'}],
  summary:['חדרים: {el salón}, {la cocina}, {el baño}, {el dormitorio}','{el piso} = דירה בספרד. באמריקה הלטינית: {el departamento}','תיאור עם {ser} ועם התאמה: {La cocina es pequeña}','{la planta baja} = קומת הקרקע']},
 {dur:360,
  chapters:[{t:0,name:'פתיחה',slide:'¿Qué hay?'},{t:20,name:'דיאלוג',slide:'En mi habitación hay…'},{t:90,name:'hay',slide:'hay un · hay una · hay dos'},{t:170,name:'רהיטים',slide:'la cama · la mesa · el sofá'},{t:240,name:'no hay',slide:'No hay ascensor'},{t:300,name:'סיכום',slide:'¡Muy bien!'}],
  lines:[
   {t:0,he:'בסרטון הזה נלמד את המילה הכי שימושית לתיאור מקום: {hay}.'},
   {t:20,who:'Carlos',es:'¿Qué hay en tu habitación?',tr:'מה יש בחדר שלך?'},
   {t:25,who:'Noa',es:'Hay una cama, una mesa, una silla y un armario.',tr:'יש מיטה, שולחן, כיסא וארון.'},
   {t:33,who:'Carlos',es:'¿Hay televisión?',tr:'יש טלוויזיה?'},
   {t:37,who:'Noa',es:'No, no hay televisión, pero hay una estantería con muchos libros.',tr:'לא, אין טלוויזיה, אבל יש מדף עם הרבה ספרים.'},
   {t:90,he:'{hay} פירושו "יש", והוא לא משתנה: {hay un sofá}, {hay una mesa}, {hay dos sillas}.'},
   {t:170,he:'רהיטים: {la cama}, {la mesa}, {la silla}, {el sofá}, {el armario}, {la lámpara}.'},
   {t:240,he:'"אין" הוא {no hay}, ובדרך כלל בלי {un}: {no hay ascensor}, {no hay televisión}.'},
   {t:300,he:'לסיכום: {hay} לפני {un}, {una} או מספר, ו-{no hay} בלי מילת יידוע.'}],
  summary:['{hay} = יש, ולא משתנה: {hay un sofá}, {hay dos sillas}','אחרי {hay} באים {un}, {una}, מספר, או שם עצם בלי מילה','{no hay} + שם עצם: {No hay ascensor}','רהיטים: {la cama}, {la mesa}, {la silla}, {el sofá}, {el armario}']},
 {dur:380,
  chapters:[{t:0,name:'פתיחה',slide:'Mi barrio'},{t:20,name:'דיאלוג',slide:'¿Dónde está la farmacia?'},{t:80,name:'מקומות',slide:'el supermercado · la farmacia · el banco'},{t:150,name:'hay או está',slide:'Hay un banco · El banco está…'},{t:230,name:'מילות מקום',slide:'cerca de · al lado de · enfrente de'},{t:310,name:'הוראות דרך',slide:'a la derecha · todo recto'},{t:360,name:'סיכום',slide:'¡Hasta luego!'}],
  lines:[
   {t:0,he:'בסרטון האחרון ביחידה נצא לשכונה.'},
   {t:20,who:'Carlos',es:'Perdón, ¿hay una farmacia cerca?',tr:'סליחה, יש בית מרקחת קרוב?'},
   {t:25,who:'Noa',es:'Sí, hay una en la calle Mayor.',tr:'כן, יש אחד ברחוב מאיור.'},
   {t:30,who:'Carlos',es:'¿Y dónde está la calle Mayor?',tr:'ואיפה רחוב מאיור?'},
   {t:34,who:'Noa',es:'Todo recto y a la derecha. La farmacia está al lado del banco.',tr:'ישר ואז ימינה. בית המרקחת ליד הבנק.'},
   {t:80,he:'בשכונה: {el supermercado}, {la farmacia}, {el banco}, {el parque}, {la parada de autobús}.'},
   {t:150,he:'הכלל החשוב: כשמשהו כללי או חדש בשיחה, אומרים {hay}: {hay una farmacia}. כשמדברים על דבר מסוים, אומרים {está}: {la farmacia está al lado del banco}.'},
   {t:230,he:'מילות מקום: {cerca de}, {lejos de}, {al lado de}, {enfrente de}, {entre}. ו-{de} ועוד {el} מתחברים ל-{del}.'},
   {t:310,he:'הוראות דרך: {a la derecha}, {a la izquierda}, {todo recto}.'},
   {t:360,he:'{¡Hasta luego!} עכשיו תורכם לתאר את השכונה שלכם.'}],
  summary:['{hay} + {un}/{una}: משהו כללי. {está} + {el}/{la}: משהו מסוים','{¿Dónde está…?} שואלים על מקום מסוים','{cerca de}, {lejos de}, {al lado de}, {enfrente de}, {entre}','{de} + {el} = {del}: {al lado del banco}']}
];
const LESSONS=[
 {es:'Mi casa',he:'הבית, החדרים והקומות'},
 {es:'¿Qué hay?',he:'רהיטים, hay ו-no hay'},
 {es:'Mi barrio',he:'השכונה, מילות מקום והוראות דרך'}];

const F=(set,q,a,ex,hint)=>({set,type:'fill',q,a:[].concat(a),ex,hint});
const C=(set,q,opts,a,ex,o)=>Object.assign({set,type:'choice',q,opts,a,ex},o||{});
const PRACTICE=[
 [C('חדרים','איפה מבשלים?',['en la cocina','en el baño','en el salón'],0,'la cocina = המטבח.'),
  C('חדרים','איפה מתקלחים?',['en el dormitorio','en el baño','en el balcón'],1,'el baño = חדר הרחצה.'),
  C('חדרים','איפה ישנים?',['en el dormitorio','en la cocina','en el jardín'],0,'el dormitorio = חדר השינה.'),
  F('התאמה','La cocina es ___.','pequeña','la cocina בנקבה.','pequeño'),
  F('התאמה','Las habitaciones son ___.','grandes','ברבים: grandes.','grande'),
  F('התאמה','Las ventanas son ___.','pequeñas','נקבה רבות: ‎-as.','pequeño'),
  F('vivir','¿Dónde ___ tú?','vives','tú → vives.','vivir'),
  F('vivir','___ en un piso pequeño.','vivo','yo → vivo.','vivir · yo'),
  C('קומות','"קומת הקרקע" בספרד:',['la planta baja','la primera planta','el jardín'],0,'la planta baja.')],
 [C('hay','En mi habitación ___ una cama.',['hay','está','es'],0,'"יש" = hay.'),
  C('hay','En el salón ___ dos sofás.',['hay','hayn','están'],0,'hay לא משתנה ברבים.'),
  F('hay','En el piso no ___ ascensor.','hay','no hay = אין.'),
  C('no hay','איזה משפט נכון?',['No hay un ascensor.','No hay ascensor.'],1,'אחרי no hay בדרך כלל בלי un.'),
  F('un / una','Hay ___ lámpara en la mesa.','una','la lámpara בנקבה: una.'),
  C('רבים','el ascensor → los…',['ascensors','ascensores'],1,'אחרי עיצור: + es.'),
  C('רבים','la habitación → las…',['habitaciónes','habitaciones'],1,'+ es, וסימן ההטעמה נעלם.'),
  F('רבים','En el salón hay dos ___. (sofá)','sofás','אחרי תנועה: + s.','sofá'),
  C('un / unos','Hay ___ sillas en la cocina.',['unos','unas'],1,'sillas נקבה רבים: unas.'),
  C('רהיטים','על מה ישנים?',['la cama','la mesa','la silla'],0,'la cama = המיטה.'),
  C('רהיטים','איפה שומרים בגדים?',['en el armario','en la nevera','en la ducha'],0,'el armario = הארון.'),
  C('רהיטים','איפה שומרים חלב?',['en la nevera','en el armario','en la estantería'],0,'la nevera = המקרר.')],
 [C('hay או está','___ un supermercado en mi calle.',['Hay','Está'],0,'דבר כללי (un): hay.'),
  C('hay או está','El supermercado ___ en la calle Mayor.',['hay','está'],1,'דבר מסוים (el): está.'),
  C('hay או está','¿Dónde ___ la farmacia?',['hay','está'],1,'שואלים על מקום מסוים: está.'),
  C('hay או está','¿___ un banco cerca?',['Hay','Está'],0,'שואלים אם קיים: hay.'),
  F('del / de la','El banco está al lado ___ parque.','del','de + el = del.'),
  F('del / de la','La plaza está cerca ___ estación.','de la','de + la לא מתחברים.'),
  F('estar','Los parques ___ lejos.','están','ברבים: están.','estar'),
  C('מילות מקום','El bar está ___ el banco y la farmacia.',['entre','enfrente','detrás'],0,'entre = בין.'),
  C('כיוונים','"ימינה" בספרדית:',['a la derecha','a la izquierda','todo recto'],0,'a la derecha.')]
];
const CQ=[C('תרבות','בכתובת בספרד כתוב "Calle Mayor, 12, 3º B". מה זה 3º?',['מספר הבית','הקומה','מספר הדירה'],1,'3º = la tercera planta. B היא הדלת בקומה.',{optsHe:true}),
 C('תרבות','איך אומרים "דירה" במקסיקו ובארגנטינה?',['el piso','el departamento'],1,'בספרד el piso. במקסיקו ובארגנטינה el departamento.')];

/* reference board for lesson 3: words of place */
const ft=(es,he)=>`<button class="tile ft" type="button" data-say="${es}" aria-label="השמעה: ${es}"><b lang="es">${es}</b><small dir="rtl">${he}</small></button>`;
const INTROS=[null,
 ()=>`<div class="ref"><div class="hd"><h3>el, la, un, una · ברבים</h3><span class="note">לחצו כדי לשמוע</span></div>
   <div class="brow"><div class="lbl">ה־ (מיודע)</div><div class="tiles wide">${ft('el sofá','זכר')}${ft('la cama','נקבה')}${ft('los sofás','זכר רבים')}${ft('las camas','נקבה רבים')}</div></div>
   <div class="brow"><div class="lbl">אחד, כמה (לא מיודע)</div><div class="tiles wide">${ft('un armario','זכר')}${ft('una silla','נקבה')}${ft('unos armarios','זכר רבים')}${ft('unas sillas','נקבה רבים')}</div></div>
   <div class="brow"><div class="lbl">איך עושים רבים?</div><div class="tiles wide">${ft('casa, casas','תנועה: + s')}${ft('ascensor, ascensores','עיצור: + es')}${ft('habitación, habitaciones','‎-ión: + es, בלי סימן')}${ft('lápiz, lápices','z → ces')}</div></div></div>`,

 ()=>`<div class="ref"><div class="hd"><h3>מילות מקום</h3><span class="note">לחצו כדי לשמוע</span></div>
   <div class="brow"><div class="lbl">איפה?</div><div class="tiles wide">${ft('cerca de','קרוב ל…')}${ft('lejos de','רחוק מ…')}${ft('al lado de','ליד')}${ft('enfrente de','ממול')}${ft('delante de','לפני')}${ft('detrás de','מאחורי')}${ft('entre','בין')}</div></div>
   <div class="brow"><div class="lbl">לאן?</div><div class="tiles wide">${ft('a la derecha','ימינה')}${ft('a la izquierda','שמאלה')}${ft('todo recto','ישר')}</div></div>
   <div class="brow"><div class="lbl">הכלל · <span lang="es" class="es">hay</span> או <span lang="es" class="es">está</span></div><div class="tiles wide">${ft('Hay un banco.','משהו כללי: hay + un')}${ft('El banco está aquí.','משהו מסוים: el + está')}</div></div></div>`];

const DIALOG=[
 ['N','Vivo en un piso en el barrio de Lavapiés, en Madrid.'],
 ['N','El piso está en la cuarta planta y no hay ascensor.'],
 ['N','Tiene dos habitaciones, un salón grande y una cocina pequeña.'],
 ['C','¿Y qué hay en tu barrio?'],
 ['N','Hay muchos restaurantes y una plaza muy bonita.'],
 ['N','El supermercado está al lado de mi casa, y la estación de metro está enfrente del parque.']];
const LQ=[
 C('האזנה','באיזו קומה גרה נועה?',['בשנייה','ברביעית','בקומת הקרקע'],1,'en la cuarta planta',{optsHe:true}),
 C('האזנה','יש מעלית בבניין?',['כן','לא'],1,'no hay ascensor',{optsHe:true}),
 C('האזנה','איך המטבח?',['גדול','קטן','מואר'],1,'una cocina pequeña',{optsHe:true}),
 C('האזנה','מה יש הרבה בשכונה?',['פארקים','מסעדות','בנקים'],1,'muchos restaurantes',{optsHe:true}),
 C('האזנה','איפה הסופרמרקט?',['ליד הבית שלה','ממול לפארק','רחוק'],0,'al lado de mi casa',{optsHe:true}),
 C('האזנה','איפה תחנת המטרו?',['ליד הבית','ממול לפארק','בכיכר'],1,'enfrente del parque',{optsHe:true})];
const SAMPLE='Vivo en un piso en Tel Aviv. Mi piso es en la segunda planta. Hay la cocina, el salón y dos habitaciones. En mi barrio está un supermercado. El parque está cerca de el supermercado. La farmacia está al lado de el banco.';
const QUIZ=[
 C('בוחן','En mi calle ___ un supermercado.',['hay','está','es'],0),
 C('בוחן','¿Dónde ___ el baño?',['hay','está','es'],1),
 C('בוחן','איזה משפט נכון?',['Hay el parque cerca.','Hay un parque cerca.'],1),
 C('בוחן','El banco está al lado ___ parque.',['de el','del','de'],1),
 C('בוחן','איפה מבשלים?',['en la cocina','en el salón','en el dormitorio'],0),
 C('בוחן','"אין מעלית":',['No hay ascensor.','No está ascensor.','No es ascensor.'],0),
 C('בוחן','La cocina es…',['pequeño','pequeña','pequeños'],1),
 C('בוחן','"ממול ל…" בספרדית:',['enfrente de','detrás de','entre'],0),
 C('בוחן','"דירה" בספרד:',['el piso','la planta','la calle'],0),
 C('בוחן','Las farmacias ___ cerca.',['está','están','hay'],1)];
const CANDO=['לתאר את הבית שלי ואת החדרים בו','לומר מה יש ומה אין בחדר','לשאול איפה נמצא מקום','להסביר איפה משהו נמצא: ליד, ממול, קרוב, רחוק','להבחין בין hay ל-está','להבין כתובת ספרדית'];
