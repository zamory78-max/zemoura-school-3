/* زمورة سكول 3 — السنة الأولى ثانوي: الفرنسية والإنجليزية (مشتركة بين الجذعين) */
(function(){
var L=P0.L;
function W(t,ic,words,notes,extra,game){
  var cards=(notes||[]).concat(words.map(function(w){return [w[2],w[0],w[1]];}));
  var q=[];
  words.slice(0,4).forEach(function(w,i){var o=words.filter(function(x,j){return j!==i;}).slice(i%2,i%2+2).map(function(x){return x[1];});if(o.length===2)q.push(["ما معنى <b dir=\"ltr\">"+w[0]+"</b>؟ "+w[2],[w[1]].concat(o),w[0]]);});
  return L(t,ic,"",cards,q.concat(extra||[]),game||["m",words.slice(0,5).map(function(w){return [w[2]+" "+w[1],w[0]];})]);
}

/* ============ Français 1AS ============ */
var F=[];function fu(t,term,l){F.push({t:t,term:term,l:l});}
fu("Projet 1 : Réaliser une campagne d’information",1,[
 W("Le texte expositif","📘",[["informer","يُخبر / يُعلم","ℹ️"],["expliquer","يشرح","🧠"],["la définition","التعريف","📖"],["un schéma","مخطّط","🗺️"],["objectif","موضوعيّ","⚖️"],["un sous-titre","عنوان فرعيّ","🔖"]],
  [["📘","Caractéristiques","Le texte expositif transmet un savoir de façon objective : présent de vérité générale, 3e personne, vocabulaire spécialisé, titres et sous-titres."],["🧰","Procédés explicatifs","La définition (c’est…, on appelle…), l’exemple, la reformulation (c’est-à-dire), la comparaison, l’énumération."]],
  [["Le texte expositif est surtout …",["objectif","lyrique","injurieux"]],["« c’est-à-dire » introduit …",["une reformulation","une opposition","une conséquence"]]],
  ["s",["procédé explicatif","marque de subjectivité"],[["la définition",0],["à mon avis",1],["l’exemple",0],["hélas !",1],["la reformulation",0],["je trouve que",1]]]),
 W("La nominalisation et les rapports logiques","🔗",[["la cause","السبب","❓"],["la conséquence","النتيجة","➡️"],["parce que","لأنّ","🔍"],["c’est pourquoi","لذلك","✅"],["grâce à","بفضل","🙏"],["à cause de","بسبب (سلبيّ)","⚠️"]],
  [["🔤","Nominalisation","Transformer un verbe en nom : polluer → la pollution ; protéger → la protection. Utile pour les titres d’articles."]],
  [["Le nom formé à partir de « protéger » est …",["la protection","le protecteur","protégé"]],["« c’est pourquoi » exprime …",["la conséquence","la cause","le but"]]])
]);
fu("Projet 2 : Argumenter pour défendre une cause",2,[
 W("Le plaidoyer et le réquisitoire","⚖️",[["un plaidoyer","مرافعة دفاعيّة","🛡️"],["un réquisitoire","مرافعة اتّهاميّة","👉"],["défendre","يدافع","🤝"],["dénoncer","يندّد","📢"],["la thèse","الأطروحة","💡"],["un argument","حجّة","🧱"]],
  [["⚖️","Définitions","Le plaidoyer défend une personne ou une cause ; le réquisitoire accuse et dénonce. Tous deux sont des textes argumentatifs."],["🎨","Procédés","Modalisateurs (sans doute, peut-être), questions rhétoriques, exclamations, connecteurs (d’abord, de plus, en outre, enfin)."]],
  [["Un texte qui dénonce le travail des enfants est …",["un réquisitoire","un conte","une recette"]],["« Sans doute » est un …",["modalisateur","verbe","pronom"]]])
]);
fu("Projet 3 : Relater un événement",3,[
 W("Le fait divers et la nouvelle","📰",[["un fait divers","خبر متفرّق","📰"],["le chapeau","مقدّمة المقال","🎩"],["un témoin","شاهد","👀"],["une victime","ضحيّة","🚑"],["le narrateur","الراوي","🗣️"],["le dénouement","الحلّ / النهاية","🔚"]],
  [["📰","Le fait divers","Répond aux questions : qui ? quoi ? où ? quand ? comment ? pourquoi ? Titre accrocheur, chapeau, corps de l’article, passé composé et voix passive."],["📖","La nouvelle","Récit court : situation initiale, élément perturbateur, péripéties, dénouement, situation finale."]],
  [["Le fait divers répond à …",["qui, quoi, où, quand, comment, pourquoi","une seule question","aucune question"]],["Le court paragraphe sous le titre s’appelle …",["le chapeau","la chute","la morale"]]],
  ["o","Remets les étapes du schéma narratif",["Situation initiale","Élément perturbateur","Péripéties","Dénouement","Situation finale"]])
]);
P0.BOTH({id:"s1_fr",name:"اللغة الفرنسية",icon:"🇫🇷",color:"#8b5cf6",lang:"fr",desc:"Le texte expositif et les procédés explicatifs, la nominalisation, le plaidoyer et le réquisitoire, le fait divers et la nouvelle",units:F});

/* ============ English 1AS ============ */
var E=[];function eu(t,term,l){E.push({t:t,term:term,l:l});}
eu("Unit 1: Getting through",1,[
 W("Communication and e-mails","📧",[["to get through","يتمكّن من التواصل","📞"],["an e-mail","بريد إلكترونيّ","📧"],["a pen friend","صديق بالمراسلة","✉️"],["to reply","يردّ","↩️"],["an attachment","ملفّ مرفق","📎"],["a profile","ملفّ شخصيّ","👤"]],
  [["⏳","Present perfect","I have just received your e-mail. Have you ever visited Algiers? (have/has + past participle)"]],
  [["She ___ already sent the e-mail.",["has","have","is"]],["« Dear Sam, … Best wishes » is the format of …",["a letter or e-mail","a recipe","a poem"]]])
]);
eu("Unit 2: Once upon a time",1,[
 W("Telling stories in the past","📜",[["once upon a time","كان يا ما كان","🏰"],["a tale","حكاية","📖"],["suddenly","فجأة","⚡"],["meanwhile","في هذه الأثناء","⏱️"],["finally","أخيراً","🔚"],["a moral","عبرة","💡"]],
  [["🕰️","Past simple vs past continuous","I was reading when the phone rang. (long action → past continuous ; short action → past simple)"]],
  [["While I ___ TV, the lights went out.",["was watching","watched","am watching"]],["The past of « go » is …",["went","goed","gone"]]],
  ["o","Order the story",["Once upon a time","Then","Suddenly","Finally"]])
]);
eu("Unit 3: Our findings show",2,[
 W("Surveys and statistics","📊",[["a survey","استطلاع","📋"],["a questionnaire","استبيان","📝"],["a percentage","نسبة مئويّة","💯"],["the majority","الأغلبيّة","👥"],["a few","قليل من","🤏"],["a pie chart","مخطّط دائريّ","🥧"]],
  [["📊","Reporting results","Most of the students (60%) prefer… Only a few think that… Quantifiers: all, most, many, some, a few, none."]],
  [["« 60% of students » means …",["the majority","a few","none"]],["« none » means …",["no one","everyone","some"]]])
]);
eu("Unit 4: Eureka!",3,[
 W("Inventions and discoveries","💡",[["an invention","اختراع","💡"],["a discovery","اكتشاف","🔍"],["an inventor","مخترع","👩‍🔬"],["to design","يصمّم","✏️"],["a device","جهاز","📱"],["useful","مفيد","👍"]],
  [["🔄","Passive voice (past)","The telephone was invented by Bell in 1876. Penicillin was discovered by Fleming in 1928."],["🔗","Relative pronouns","who (people), which (things): Bell is the man who invented the telephone."]],
  [["Penicillin ___ discovered by Fleming.",["was","were","is being"]],["Bell is the man ___ invented the telephone.",["who","which","where"]]],
  ["s",["invention","discovery"],[["the telephone",0],["penicillin",1],["the printing press",0],["gravity",1],["the light bulb",0],["electricity in nature",1]]])
]);
P0.BOTH({id:"s1_en",name:"اللغة الإنجليزية",icon:"🇬🇧",color:"#14b8a6",lang:"en",desc:"Getting through, Once upon a time, Our findings show, Eureka! — present perfect, past simple vs past continuous, quantifiers, passive voice, relative pronouns",units:E});
})();
