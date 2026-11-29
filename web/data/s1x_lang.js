/* زمورة سكول 3 — الأولى ثانوي: توسيع الفرنسية والإنجليزية بدروس قواعد مفصّلة */
(function(){
var P=P0,L=P.L,ADD=P.ADD;
var FR=["s1_fr_st","s1_fr_lt"],EN=["s1_en_st","s1_en_lt"];
/* درس لغة مفصّل: rule = [[titre, explication]...], ex = [phrases], quiz, game */
function G(t,ic,rule,ex,quiz,game,tip){
  var c=rule.map(function(r){return [r[2]||"📘",r[0],r[1]];});
  c.push(["✏️","Exemples / Examples",'<div dir="ltr" style="text-align:left">'+ex.map(function(e){return "• "+e;}).join("<br>")+"</div>"]);
  if(tip)c.push(["⚠️","Erreurs fréquentes / Common mistakes",tip]);
  return L(t,ic,"قواعد",c,quiz,game||null);
}

/* ===== Français ===== */
ADD(FR,0,[
 G("Le présent de vérité générale et la phrase définitoire","📗",[["Valeur","Dans le texte expositif, le présent exprime une vérité toujours valable : « L’eau bout à 100 °C. »"],["Structures de définition","X est… / On appelle X… / X se définit comme… / X désigne… / X, c’est-à-dire…"],["La 3e personne","L’auteur s’efface : pas de « je », on utilise « on » ou des tournures impersonnelles (il est nécessaire de…)."]],
  ["La photosynthèse désigne la fabrication de matière organique par les plantes.","On appelle désertification la dégradation des terres arides.","Il est indispensable de protéger les nappes d’eau."],
  [["« La Terre tourne autour du Soleil » : présent de …",["vérité générale","narration","habitude"]],["« On appelle séisme… » est une phrase …",["définitoire","exclamative","interrogative"]],["Dans un texte expositif l’auteur utilise surtout …",["la 3e personne","la 1re personne","la 2e personne"]]],null,"Utiliser « je pense que » dans un texte expositif : c’est une marque de subjectivité."),
 G("Les procédés de reprise : anaphores","🔁",[["Reprise pronominale","Le désert avance. Il menace les oasis. (il = le désert)"],["Reprise nominale","Le Sahara… Ce vaste désert… (synonyme, terme générique, périphrase)"],["Rôle","Éviter les répétitions et assurer la cohérence du texte."]],
  ["L’abeille est un insecte utile. Elle produit le miel. Cet insecte pollinise aussi les fleurs.","Alger… La capitale… La ville blanche…"],
  [["Dans « Le lion rugit. Le roi des animaux… », la reprise est …",["une périphrase","un pronom","une répétition"]],["« Elle » dans « L’abeille… Elle produit » est une reprise …",["pronominale","nominale","adverbiale"]]],
  ["m",[["🐝 l’abeille","cet insecte"],["🦁 le lion","le roi des animaux"],["🏙️ Alger","la ville blanche"],["☀️ le Soleil","notre étoile"]]])
]);
ADD(FR,1,[
 G("Les modalisateurs et l’expression de l’opinion","💬",[["Modalisateurs de certitude","certainement, sans aucun doute, il est évident que, je suis convaincu que"],["Modalisateurs de doute","peut-être, sans doute, il semble que, il est possible que + subjonctif"],["Lexique appréciatif / dépréciatif","Mots qui valorisent (remarquable, généreux) ou dévalorisent (inacceptable, scandaleux)."]],
  ["Il est évident que le travail des enfants est inacceptable.","Il semble que la situation s’améliore.","Ce geste généreux mérite d’être salué."],
  [["« peut-être » exprime …",["le doute","la certitude","la cause"]],["« scandaleux » est un terme …",["dépréciatif","appréciatif","neutre"]],["Après « il est possible que » on emploie …",["le subjonctif","l’indicatif futur","l’infinitif"]]],
  ["s",["certitude","doute"],[["certainement",0],["peut-être",1],["il est évident que",0],["il semble que",1],["sans aucun doute",0],["probablement",1]]]),
 G("Le subjonctif présent","🔤",[["Formation","Radical de la 3e personne du pluriel du présent + -e, -es, -e, -ions, -iez, -ent : ils finissent → que je finisse."],["Emplois","Après les verbes de volonté (vouloir que), de sentiment (regretter que), d’obligation (il faut que) et certaines conjonctions (bien que, pour que, avant que)."],["Irréguliers","être → que je sois ; avoir → que j’aie ; faire → que je fasse ; aller → que j’aille ; pouvoir → que je puisse."]],
  ["Il faut que nous protégions la nature.","Bien qu’il soit fatigué, il continue.","Je veux que tu fasses attention."],
  [["Il faut que tu ___ à l’heure.",["sois","es","seras"]],["Bien qu’il ___ malade, il travaille.",["soit","est","était"]],["que nous ___ (finir)",["finissions","finissons","finirons"]]],null,"Employer l’indicatif après « bien que » : « bien qu’il est » est incorrect.")
]);
ADD(FR,2,[
 G("La voix passive dans le fait divers","📰",[["Formation","Être (au temps du verbe actif) + participe passé accordé avec le sujet : « Un enfant a été sauvé par les pompiers. »"],["Rôle dans la presse","Mettre en valeur la victime ou l’événement plutôt que l’agent ; l’agent (par…) peut disparaître."],["Transformation","Actif : Les pompiers ont maîtrisé l’incendie. → Passif : L’incendie a été maîtrisé par les pompiers."]],
  ["Deux personnes ont été blessées hier soir.","Le voleur a été arrêté par la police.","La route sera fermée demain."],
  [["Passif de « La police arrête le voleur » :",["Le voleur est arrêté par la police.","Le voleur a arrêté la police.","La police est arrêtée par le voleur."]],["Dans « Les blessés ont été transportés », l’auxiliaire est …",["être","avoir","aller"]],["Le participe passé au passif s’accorde avec …",["le sujet","l’agent","le verbe"]]]),
 G("Le discours rapporté : direct et indirect","🗣️",[["Discours direct","Paroles citées telles quelles, entre guillemets : Le témoin a déclaré : « J’ai vu la voiture. »"],["Discours indirect","Paroles intégrées dans une subordonnée : Le témoin a déclaré qu’il avait vu la voiture."],["Concordance des temps","Après un verbe introducteur au passé : présent → imparfait ; passé composé → plus-que-parfait ; futur → conditionnel ; ici → là ; demain → le lendemain."]],
  ["Il dit : « Je pars demain. » → Il dit qu’il part le lendemain.","Elle a affirmé : « Je viendrai. » → Elle a affirmé qu’elle viendrait."],
  [["« Il a dit : “Je suis malade.” » → Il a dit qu’il ___ malade.",["était","est","sera"]],["Au discours indirect, « demain » devient …",["le lendemain","hier","aujourd’hui"]],["« J’ai vu » devient après « il a dit que » …",["il avait vu","il a vu","il voit"]]])
]);

/* ===== English ===== */
ADD(EN,0,[
 G("Asking for and giving information: question forms","❓",[["Yes/No questions","Auxiliary + subject + verb: Do you live in Oran? Have you finished? Can you swim?"],["Wh- questions","What, where, when, who, why, how, how many, how much, how often + auxiliary + subject + verb."],["Indirect questions (polite)","Could you tell me where the station is? (no inversion after the introductory phrase)"]],
  ["Where do you live?","How often do you check your e-mail?","Could you tell me what time it is?"],
  [["___ do you go to school? — By bus.",["How","Where","When"]],["Polite form: Could you tell me where ___?",["the library is","is the library","does the library"]],["___ brothers do you have?",["How many","How much","How often"]]],null,"Writing « Could you tell me where is the station? »: no inversion in indirect questions."),
 G("Formal and informal e-mails","📧",[["Informal","Hi Sam, / Thanks for your e-mail… / Write back soon, / Best wishes, Amina"],["Formal","Dear Sir or Madam, / I am writing to inquire about… / I look forward to hearing from you. / Yours faithfully,"],["Contractions","Informal letters use contractions (I’m, don’t); formal letters avoid them (I am, do not)."]],
  ["Dear Sir or Madam, I am writing to apply for the summer course.","Hi Lina! It’s great to hear from you."],
  [["« I look forward to hearing from you » is …",["formal","informal","rude"]],["Formal closing when you don’t know the name:",["Yours faithfully","See you!","Cheers"]]],
  ["s",["formal","informal"],[["Dear Sir or Madam",0],["Hi Sam!",1],["Yours faithfully",0],["Write back soon",1],["I am writing to inquire",0],["Thanks a lot!",1]]])
]);
ADD(EN,1,[
 G("Past simple: regular and irregular verbs","⏮️",[["Regular verbs","verb + -ed: play → played, stop → stopped, study → studied."],["Pronunciation of -ed","/t/ after voiceless sounds (worked), /d/ after voiced sounds (played), /ɪd/ after t or d (wanted)."],["Irregular verbs","go → went, see → saw, take → took, write → wrote, be → was/were."],["Negative & questions","didn’t + base form: He didn’t go. Did you see it?"]],
  ["Ibn Battuta travelled for nearly thirty years.","Did you watch the film? — No, I didn’t."],
  [["« wanted » is pronounced with …",["/ɪd/","/t/","/d/"]],["She ___ (write) a letter yesterday.",["wrote","writed","written"]],["___ you see him? — Yes, I did.",["Did","Do","Were"]]],
  ["s",["/t/","/ɪd/"],[["worked",0],["wanted",1],["washed",0],["needed",1],["laughed",0],["visited",1]]]),
 G("Narrative linkers and sequencing","🔗",[["Sequencing","First, then, next, after that, finally."],["Time","when, while, as soon as, before, after."],["Contrast & result","but, however, although; so, therefore."]],
  ["As soon as the fox saw the crow, he started to flatter it.","Although he was tired, he kept walking."],
  [["___ he was poor, he was happy.",["Although","Because","So"]],["It was raining, ___ we stayed at home.",["so","but","although"]],["As soon as means …",["immediately when","before","although"]]],
  ["o","Order the tale",["First, the crow found a piece of cheese.","Then, the fox saw it.","After that, the fox praised her voice.","Finally, the cheese fell."]])
]);
ADD(EN,2,[
 G("Comparatives, superlatives and percentages","📊",[["Comparatives","short adj + -er (taller), long adj: more + adj (more popular); irregular: good → better, bad → worse."],["Superlatives","the + -est (the tallest), the most + adj (the most popular), the best, the worst."],["Describing data","rose / increased, fell / decreased, remained stable, doubled; a sharp / slight increase."]],
  ["Football is the most popular sport among students.","The number of readers fell from 40% to 25%."],
  [["Football is ___ than tennis.",["more popular","popularer","most popular"]],["This is ___ result of the survey.",["the best","the better","the goodest"]],["« The number doubled » means it …",["became twice as big","fell by half","didn’t change"]]])
]);
ADD(EN,3,[
 G("The passive voice in all tenses","🔄",[["Rule","be (in the tense of the active verb) + past participle."],["Tenses","Present: is made · Past: was made · Present perfect: has been made · Future: will be made · Modal: can be made."],["Use","When the action is more important than the doer: Paper was invented in China."]],
  ["The first computer was built in the 1940s.","New vaccines are being developed.","The results will be published next week."],
  [["The bridge ___ next year. (build, future)",["will be built","will build","is built"]],["Many inventions ___ since 1900. (make)",["have been made","has been made","were make"]],["English ___ all over the world. (speak)",["is spoken","speaks","is speaking"]]]),
 G("Describing inventions: purpose and function","⚙️",[["Purpose","It is used to + verb / It is used for + verb-ing: A thermometer is used to measure temperature."],["Function","It works by…, It consists of…, It is made of…"],["Ability in the past","could / was able to: Thanks to the telescope, scientists could observe the planets."]],
  ["A compass is used for finding directions.","The radio consists of a receiver and a speaker."],
  [["A calculator is used ___ do calculations.",["to","for","by"]],["A fridge is used for ___ food cold.",["keeping","keep","to keeping"]],["« It is made of plastic » describes …",["the material","the purpose","the inventor"]]],
  ["m",[["🌡️ thermometer","measure temperature"],["🧭 compass","find directions"],["🔭 telescope","observe stars"],["🧮 calculator","do calculations"]]])
]);
})();
