/* Zemoura School 3 — 2AS : français et anglais (deux filières) */
(function(){
var P=P0,G=["s2se","s2lp"];
function mk(lab){return function(t,ic,kind,o,q,g){var c=[["🎯",lab[0],o.goal]];o.exp.forEach(function(e){c.push([e[2]||"📘",e[0],e[1]]);});o.ex.forEach(function(e,i){c.push(["✏️",lab[1]+" "+(i+1),"<b>"+e[0]+"</b><br>"+e[1]]);});c.push(["⚠️",lab[2],o.err],["📝",lab[3],o.sum]);return P.L(t,ic,kind,c,q,g);};}
var FR=mk(["Objectif","Exemple","Erreur fréquente","À retenir"]),EN=mk(["Goal","Example","Common mistake","Remember"]);
var F=[
{t:"Projet 1 : Le discours objectivé (exposer)",term:1,l:[
 FR("Le texte expositif : objectivité et procédés","📘","texte",{goal:"Identifier les marques de l’objectivité et les procédés explicatifs.",
  exp:[["Objectivité","Pronom « on », présent de vérité générale, vocabulaire scientifique, absence de jugements."],["Procédés","définition, exemple, reformulation, comparaison, énumération, illustration (schéma, chiffres)."],["Plan","introduction (thème), développement (aspects), conclusion (synthèse)."]],
  ex:[["Repère le procédé : « Le recyclage, c’est-à-dire la réutilisation des matériaux… »","Reformulation (introduite par « c’est-à-dire »)."]],
  err:"Introduire des opinions personnelles (« je pense que ») dans un texte expositif.",sum:"Exposer = informer de façon neutre et claire."},
  [["« c’est-à-dire » introduit …",["une reformulation","une opinion","une hypothèse"]],["Temps dominant du texte expositif :",["présent de vérité générale","passé simple","futur antérieur"]],["Marque de l’objectivité :",["le pronom « on »","« à mon avis »","les points d’exclamation"]]]),
 FR("La nominalisation","🔤","langue",{goal:"Transformer une phrase verbale en groupe nominal.",
  exp:[["Principe","Remplacer le verbe par le nom correspondant : « Les prix augmentent » → « L’augmentation des prix »."],["Suffixes","-tion, -ment, -age, -ure, -ence : polluer → pollution, développer → développement."],["Intérêt","Titres de presse, prise de notes, style concis."]],
  ex:[["Nominalise : « On a découvert un vaccin. »","La découverte d’un vaccin."]],
  err:"Oublier les articles : « Découverte vaccin ».",sum:"Verbe → nom pour un style concis."},
  [["Nom de « réduire » :",["réduction","réduisement","réduit"]],["« Le gouvernement a décidé » →",["La décision du gouvernement","Le décidé du gouvernement","Gouvernement décision"]],["La nominalisation sert à …",["rendre le texte concis","ajouter des émotions","raconter"]]])]},
{t:"Projet 2 : Le discours argumentatif (débat)",term:2,l:[
 FR("Le plaidoyer et le réquisitoire","⚖️","texte",{goal:"Distinguer le plaidoyer (défendre) et le réquisitoire (accuser).",
  exp:[["Plaidoyer","Texte qui défend une cause, une personne ou une idée."],["Réquisitoire","Texte qui accuse, dénonce."],["Outils","arguments, exemples, interrogations oratoires, modalisateurs (certes, sans doute), lexique mélioratif ou péjoratif."]],
  ex:[["« Les réseaux sociaux isolent les jeunes, propagent les fausses nouvelles… »","Réquisitoire contre les réseaux sociaux (lexique péjoratif)."]],
  err:"Confondre le lexique mélioratif (positif) et péjoratif (négatif).",sum:"Plaider = défendre ; requérir = accuser."},
  [["Un texte qui défend une cause :",["plaidoyer","réquisitoire","fait divers"]],["Mot péjoratif :",["néfaste","bénéfique","admirable"]],["« N’est-il pas temps d’agir ? » est …",["une question oratoire","une question fermée réelle","une définition"]]]),
 FR("La concession et l’opposition","↔️","langue",{goal:"Exprimer la concession et l’opposition.",
  exp:[["Opposition","mais, cependant, pourtant, alors que, tandis que."],["Concession","certes… mais, bien que + subjonctif, même si + indicatif, malgré + nom."],["Effet","reconnaître un argument adverse pour mieux le réfuter."]],
  ex:[["Relie avec « bien que » : « Il pleut. Nous sortons. »","Bien qu’il pleuve, nous sortons."]],
  err:"Mettre l’indicatif après « bien que ».",sum:"Bien que + subjonctif ; même si + indicatif."},
  [["« Bien qu’il ___ fatigué… »",["soit","est","sera"]],["Connecteur d’opposition :",["cependant","donc","car"]],["« Certes…, mais… » exprime …",["la concession","la cause","le but"]]])]},
{t:"Projet 3 : Le récit (la nouvelle et le reportage)",term:3,l:[
 FR("La nouvelle et le fait divers","📰","texte",{goal:"Identifier les caractéristiques de la nouvelle et du fait divers.",
  exp:[["Le fait divers","récit bref d’un événement réel : qui ? quoi ? où ? quand ? comment ? pourquoi ?"],["La nouvelle","récit court fictif, peu de personnages, une seule action, une chute souvent surprenante."],["Le schéma narratif","situation initiale, élément déclencheur, péripéties, dénouement, situation finale."]],
  ex:[["Titre de presse : « Un enfant sauvé de la noyade à Tipaza »","Fait divers : réponse aux questions qui, quoi, où."]],
  err:"Confondre fait divers (réel) et nouvelle (fiction).",sum:"Fait divers = réel et bref ; nouvelle = fiction courte à chute."},
  [["La « chute » caractérise …",["la nouvelle","le dictionnaire","la recette"]],["Le fait divers répond aux questions …",["qui, quoi, où, quand","seulement pourquoi","aucune"]],["La nouvelle est un récit …",["court","très long","sans personnages"]]]),
 FR("Le discours rapporté","💬","langue",{goal:"Passer du discours direct au discours indirect.",
  exp:[["Direct","Il dit : « Je viendrai demain. »"],["Indirect","Il dit qu’il viendra le lendemain."],["Concordance","Au passé : présent → imparfait, futur → conditionnel ; demain → le lendemain, ici → là."]],
  ex:[["Transforme : Elle a dit : « Je suis malade. »","Elle a dit qu’elle était malade."]],
  err:"Garder les guillemets ou ne pas changer les pronoms.",sum:"Indirect = subordonnée + changement de pronoms, temps et repères."},
  [["Il a dit : « Je pars. » →",["Il a dit qu’il partait.","Il a dit qu’il part je.","Il a dit : il partait."]],["« demain » au discours indirect passé :",["le lendemain","hier","demain"]],["Le futur devient au passé …",["conditionnel","passé simple","imparfait"]]])]}];
P.BOTH({id:"s2_fr",name:"اللغة الفرنسية",icon:"🇫🇷",color:"#8b5cf6",lang:"fr",desc:"Le discours objectivé, la nominalisation, le plaidoyer et le réquisitoire, la concession, la nouvelle et le fait divers, le discours rapporté",units:F},G);

var E=[
{t:"Unit 1: Signs of the time — lifestyles",term:1,l:[
 EN("Used to and would: past habits","🕰️","grammar",{goal:"Compare past and present lifestyles.",
  exp:[["used to","past habits and states: People used to live in big families."],["would","repeated past actions (not states): Every evening, my grandfather would tell stories."],["be used to + -ing","be accustomed to: I am used to waking up early."]],
  ex:[["Compare: “wash clothes by hand / use washing machines”","People used to wash clothes by hand; today they use washing machines."]],
  err:"Using “would” for states: “I would have long hair” ✗ → “I used to have long hair”.",sum:"used to (habits + states), would (actions only)."},
  [["She ___ live in a village.",["used to","would","is used to"]],["I am used to ___ early.",["getting up","get up","got up"]],["“would” is used for …",["repeated past actions","states","the future only"]]]),
 EN("Expressing concession: although, despite","↔️","grammar",{goal:"Contrast ideas in writing.",
  exp:[["although / even though","+ clause: Although life is easier, people are more stressed."],["despite / in spite of","+ noun or -ing: Despite technology, we feel lonely."],["however","between sentences: Technology helps us. However, it can isolate us."]],
  ex:[["Combine with “despite”: “It was raining. They went out.”","Despite the rain, they went out."]],
  err:"“Despite it was raining” ✗.",sum:"although + clause, despite + noun."},
  [["___ the noise, she slept well.",["Despite","Although","However"]],["___ he was tired, he finished.",["Although","Despite","In spite"]],["Linker between two sentences:",["However","Despite","Although of"]]])]},
{t:"Unit 2: Make peace — and Waste not, want not",term:2,l:[
 EN("Conditional type 2 and wishes","🕊️","grammar",{goal:"Talk about imaginary situations and wishes.",
  exp:[["Type 2","If + past simple, would + verb: If everyone respected others, there would be no wars."],["wish + past","I wish there were more peace in the world."],["were","With “if” and “wish”, “were” is used for all persons."]],
  ex:[["Complete: “If I (be) a leader, I (fight) poverty.”","If I were a leader, I would fight poverty."]],
  err:"“If I would be…” ✗.",sum:"If + past, would + verb."},
  [["If we ___ more, we would waste less.",["recycled","recycle","will recycle"]],["I wish I ___ a doctor.",["were","am","will be"]],["Type 2 expresses …",["imaginary situations","certain facts","past regrets only"]]]),
 EN("The passive voice (present and past)","♻️","grammar",{goal:"Describe processes like recycling with the passive.",
  exp:[["Present","is/are + past participle: Plastic bottles are collected."],["Past","was/were + past participle: The factory was built in 1990."],["by","to mention the agent: Paper is recycled by local companies."]],
  ex:[["Active → passive: “They sort the waste.”","The waste is sorted."]],
  err:"Forgetting the past participle: “is collect”.",sum:"be + past participle."},
  [["Glass ___ melted at high temperatures.",["is","are","be"]],["The bins ___ emptied yesterday.",["were","was","are"]],["Passive of “People waste food”:",["Food is wasted.","Food wasted is.","Food is waste."]]])]},
{t:"Unit 3: Budding scientist — and Disasters and safety",term:3,l:[
 EN("Modals of deduction and the scientific method","🔬","grammar",{goal:"Make deductions and describe an experiment.",
  exp:[["must","almost certain: It must be a chemical reaction."],["might / may / could","possible: It might be dangerous."],["can’t","impossible: It can’t be water; it smells strong."],["Scientific steps","question → hypothesis → experiment → results → conclusion."]],
  ex:[["The liquid turned blue. (copper)","It must contain copper ions."]],
  err:"Using “mustn’t” for impossibility instead of “can’t”.",sum:"must (sure), might (possible), can’t (impossible)."},
  [["The ground is wet. It ___ have rained.",["must","can’t","mustn’t"]],["Possibility:",["might","must","can’t"]],["First step of the method:",["asking a question","the conclusion","the results"]]]),
 EN("Reported speech: safety instructions","🚨","grammar",{goal:"Report instructions and statements about disasters.",
  exp:[["Statements","He said (that) the river was rising."],["Instructions","told + object + (not) to + verb: They told us to stay calm. They told us not to use the lift."],["Tense shift","present → past, will → would."]],
  ex:[["Report: “Leave the building!” said the officer.","The officer told us to leave the building."]],
  err:"“He told to us leave” ✗.",sum:"tell someone (not) to do something."},
  [["“Don’t panic,” she said. →",["She told us not to panic.","She told us don’t panic.","She said us to not panic."]],["“It will rain,” he said. → He said it ___ rain.",["would","will","is"]],["Reported instruction structure:",["told + object + to + verb","said + to + verb","told that + verb"]]])]}];
P.BOTH({id:"s2_en",name:"اللغة الإنجليزية",icon:"🇬🇧",color:"#14b8a6",lang:"en",desc:"Signs of the time, Make peace, Waste not want not, Budding scientist, Disasters and safety — used to/would, concession, conditional type 2, passive voice, modals of deduction, reported speech",units:E},G);
})();
