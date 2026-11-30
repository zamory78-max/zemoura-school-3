/* Zemoura School 3 — 2AS : leçons complémentaires (français / anglais) */
(function(){
var P=P0,ADD=P.ADD;
function FR(t,ic,kind,o,q,g){var c=[["🎯","Objectif",o.goal]];o.exp.forEach(function(e){c.push([e[2]||"📘",e[0],e[1]]);});o.ex.forEach(function(e,i){c.push(["✏️","Exemple "+(i+1),"<b>"+e[0]+"</b><br>"+e[1]]);});c.push(["⚠️","Erreur fréquente",o.err],["📝","À retenir",o.sum]);return P.L(t,ic,kind,c,q,g);}
function EN(t,ic,kind,o,q,g){var c=[["🎯","Goal",o.goal]];o.exp.forEach(function(e){c.push([e[2]||"📘",e[0],e[1]]);});o.ex.forEach(function(e,i){c.push(["✏️","Example "+(i+1),"<b>"+e[0]+"</b><br>"+e[1]]);});c.push(["⚠️","Common mistake",o.err],["📝","Remember",o.sum]);return P.L(t,ic,kind,c,q,g);}
ADD(["s2_fr_se","s2_fr_lp"],{t:"Leçons complémentaires",term:3},[
FR("Le texte théâtral","🎭","texte",{goal:"Reconnaître les caractéristiques du texte de théâtre.",
 exp:[["Le dialogue","le texte est fait de répliques prononcées par les personnages ; une longue réplique est une tirade, un personnage seul parle dans un monologue."],["Les didascalies","indications de mise en scène (gestes, ton, décor), souvent en italique ou entre parenthèses."],["La structure","actes divisés en scènes ; une scène change avec l’entrée ou la sortie d’un personnage."],["Les genres","comédie (faire rire, critiquer les mœurs), tragédie (destin fatal), drame."],["La double énonciation","les personnages se parlent entre eux, mais le message s’adresse aussi au public."]],
 ex:[["Identifie : « (Il s’avance lentement vers la fenêtre.) »","C’est une didascalie : elle indique un mouvement du personnage."]],
 err:"Confondre didascalie et réplique.",sum:"Répliques + didascalies, actes et scènes, double énonciation."},
 [["Un personnage seul sur scène qui parle :",["monologue","didascalie","acte"]],["Les indications de mise en scène sont des :",["didascalies","tirades","répliques"]],["Le genre qui fait rire et critique la société :",["comédie","tragédie","fable"]]]),
FR("La poésie engagée","✊","texte",{goal:"Analyser un poème qui défend une cause.",
 exp:[["Définition","poésie qui dénonce une injustice ou défend une cause (liberté, patrie, paix)."],["Procédés","apostrophe, anaphore (répétition en début de vers), images fortes, champs lexicaux de la lutte et de l’espoir, ponctuation expressive."],["Versification","vers (alexandrin = 12 syllabes, octosyllabe = 8), strophes (quatrain, tercet), rimes (plates AABB, croisées ABAB, embrassées ABBA)."],["Exemples algériens","poètes de la Révolution qui ont chanté la liberté et la patrie."]],
 ex:[["Identifie la rime : liberté / chanter / patrie / vie","AABB : rimes plates (é / é, i / i)."]],
 err:"Compter les syllabes sans tenir compte du « e » muet prononcé devant une consonne.",sum:"Une cause + des procédés d’insistance + une versification au service du message."},
 [["Un vers de 12 syllabes :",["alexandrin","octosyllabe","décasyllabe"]],["Rimes ABAB :",["croisées","plates","embrassées"]],["Répétition en début de vers :",["anaphore","métaphore","litote"]]]),
FR("Les connecteurs logiques de l’argumentation","🧩","grammaire",{goal:"Organiser une argumentation avec des connecteurs variés.",
 exp:[["Addition","de plus, en outre, par ailleurs."],["Cause / conséquence","car, puisque, étant donné que / donc, par conséquent, c’est pourquoi."],["Opposition / concession","mais, cependant, pourtant / certes… mais, bien que + subjonctif."],["Illustration","par exemple, ainsi, notamment."],["Conclusion","en somme, en conclusion, bref."]],
 ex:[["Complète : « ___ le tabac est dangereux, beaucoup de jeunes fument. »","Bien que (concession)."]],
 err:"Utiliser « donc » pour introduire une cause.",sum:"Chaque connecteur marque un rapport logique précis."},
 [["Connecteur de concession :",["bien que","donc","de plus"]],["Pour illustrer :",["par exemple","pourtant","car"]],["Pour conclure :",["en somme","en outre","puisque"]]])
]);
ADD(["s2_en_se","s2_en_lp"],{t:"Extra lessons: grammar",term:3},[
EN("Defining and non-defining relative clauses","🔗","grammar",{goal:"Use relative clauses to add essential or extra information.",
 exp:[["Defining","essential information, no commas: The scientist who discovered penicillin was Fleming."],["Non-defining","extra information, with commas, no “that”: Algiers, which is the capital, is on the coast."],["Pronouns","who (people), which (things), whose (possession), where (places), when (time)."],["Omitting the pronoun","possible in defining clauses when it is the object: The book (that) I read was great."]],
 ex:[["Combine: “My uncle is a doctor. He lives in Oran.” (extra info)","My uncle, who lives in Oran, is a doctor."]],
 err:"Using “that” in non-defining clauses.",sum:"Defining = no commas; non-defining = commas, never “that”."},
 [["Tlemcen, ___ is in the west, is a historic city.",["which","that","who"]],["The man ___ car was stolen called the police.",["whose","who","which"]],["Non-defining clauses need …",["commas","no punctuation","“that”"]]]),
EN("Wish and if only","🌠","grammar",{goal:"Express regrets and desires about present and past.",
 exp:[["Present wish","wish / if only + past simple: I wish I had more time (but I don’t)."],["Past regret","wish / if only + past perfect: I wish I had studied harder (but I didn’t)."],["Complaints","wish + would: I wish people would stop polluting."],["Were","formal use with all persons: I wish I were taller."]],
 ex:[["Express regret: “I didn’t recycle plastic.”","I wish I had recycled plastic."]],
 err:"Using the present after wish: “I wish I have a car” is wrong.",sum:"wish + past (present wish), wish + past perfect (past regret)."},
 [["I wish I ___ a bike.",["had","have","will have"]],["If only we ___ earlier yesterday!",["had left","left","leave"]],["I wish it ___ stop raining.",["would","will","is"]]]),
EN("Future forms: will, going to, present continuous","🔮","grammar",{goal:"Choose the right form to talk about the future.",
 exp:[["will","predictions without evidence, spontaneous decisions, promises: I think it will rain. I’ll help you."],["going to","plans and intentions, predictions with evidence: I’m going to study medicine. Look at the clouds — it’s going to rain."],["present continuous","fixed arrangements: I’m meeting the doctor at 5 tomorrow."],["present simple","timetables: The train leaves at 8:00."]],
 ex:[["Choose: “The phone is ringing!” — “___ answer it.”","I’ll answer it (spontaneous decision)."]],
 err:"Using will for planned arrangements with a fixed time.",sum:"will = decision/prediction; going to = plan/evidence; present continuous = arrangement."},
 [["We ___ visit our grandparents next week; we’ve booked tickets.",["are going to","will","visit"]],["Watch out! You ___ fall!",["are going to","will be","fall"]],["The bus ___ at 7:30 every day.",["leaves","is leaving","will leaving"]]])
]);
})();
