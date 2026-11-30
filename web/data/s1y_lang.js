/* Zemoura School 3 — 1AS : leçons complémentaires (français / anglais) */
(function(){
var P=P0,ADD=P.ADD;
function FR(t,ic,kind,o,q,g){var c=[["🎯","Objectif",o.goal]];o.exp.forEach(function(e){c.push([e[2]||"📘",e[0],e[1]]);});o.ex.forEach(function(e,i){c.push(["✏️","Exemple "+(i+1),"<b>"+e[0]+"</b><br>"+e[1]]);});c.push(["⚠️","Erreur fréquente",o.err],["📝","À retenir",o.sum]);return P.L(t,ic,kind,c,q,g);}
function EN(t,ic,kind,o,q,g){var c=[["🎯","Goal",o.goal]];o.exp.forEach(function(e){c.push([e[2]||"📘",e[0],e[1]]);});o.ex.forEach(function(e,i){c.push(["✏️","Example "+(i+1),"<b>"+e[0]+"</b><br>"+e[1]]);});c.push(["⚠️","Common mistake",o.err],["📝","Remember",o.sum]);return P.L(t,ic,kind,c,q,g);}
ADD(["s1_fr_st","s1_fr_lt"],{t:"Leçons complémentaires : langue",term:3},[
FR("L’accord du participe passé","✔️","grammaire",{goal:"Accorder correctement le participe passé avec être, avoir et les verbes pronominaux.",
 exp:[["Avec être","accord avec le sujet : Les élèves sont partis. La lettre est écrite."],["Avec avoir","pas d’accord avec le sujet ; accord avec le COD s’il est placé avant : Les lettres que j’ai écrites. Mais : J’ai écrit des lettres."],["Verbes pronominaux","accord avec le sujet si le pronom est COD : Elle s’est lavée. Pas d’accord si le COD est après : Elle s’est lavé les mains."],["Participe employé seul","il s’accorde comme un adjectif : des portes fermées."]],
 ex:[["Accorde : « Les mesures qu’ils ont (prendre) sont efficaces. »","prises (COD « que » mis pour « mesures » placé avant)."]],
 err:"Accorder avec le sujet après avoir : « Elles ont mangées » est faux.",sum:"être → sujet ; avoir → COD placé avant ; sinon invariable."},
 [["« La campagne que nous avons ___ » (lancer)",["lancée","lancé","lancées"]],["« Elles sont ___ tôt. » (arriver)",["arrivées","arrivé","arrivés"]],["« Ils ont ___ des affiches. » (coller)",["collé","collés","collées"]]]),
FR("La concordance des temps","⏱️","grammaire",{goal:"Choisir le temps de la subordonnée selon le temps de la principale.",
 exp:[["Principale au présent ou au futur","la subordonnée garde le temps logique : Je pense qu’il viendra / qu’il est venu / qu’il vient."],["Principale au passé","simultanéité → imparfait ; antériorité → plus-que-parfait ; postériorité → conditionnel : Je pensais qu’il venait / qu’il était venu / qu’il viendrait."],["Avec le subjonctif","après un verbe de volonté : Je veux qu’il vienne ; Je voulais qu’il vienne (subjonctif présent en langue courante)."]],
 ex:[["Mets au passé : « Il affirme que la pollution augmente. »","Il affirmait que la pollution augmentait."]],
 err:"Garder le futur après un verbe au passé : « Il a dit qu’il viendra » (on écrit : viendrait).",sum:"Passé dans la principale : imparfait, plus-que-parfait, conditionnel."},
 [["« Je savais qu’il ___ raison. »",["avait","a","aura"]],["« Elle disait qu’elle ___ le lendemain. »",["partirait","partira","part"]],["« Il croyait que nous ___ déjà. »",["étions partis","sommes partis","partirons"]]]),
FR("L’hypothèse avec si","🤔","grammaire",{goal:"Exprimer une hypothèse réalisable, irréelle au présent et irréelle au passé.",
 exp:[["Potentiel","si + présent → futur : Si nous recyclons, nous réduirons les déchets."],["Irréel du présent","si + imparfait → conditionnel présent : Si j’étais ministre, je construirais des écoles."],["Irréel du passé","si + plus-que-parfait → conditionnel passé : Si tu avais révisé, tu aurais réussi."],["Règle d’or","jamais de futur ni de conditionnel juste après « si » (hypothèse)."]],
 ex:[["Complète : Si on (protéger) les forêts, on (éviter) la désertification.","Si on protégeait les forêts, on éviterait la désertification. (ou : Si on protège…, on évitera…)"]],
 err:"« Si j’aurais su » au lieu de « Si j’avais su ».",sum:"si + présent/futur ; si + imparfait/conditionnel ; si + plus-que-parfait/conditionnel passé."},
 [["« Si tu viens, je te ___ . »",["montrerai","montrerais","montré"]],["« S’il ___ , nous resterions ici. »",["pleuvait","pleuvrait","pleut"]],["« Si j’avais su, je ___ venu. »",["serais","suis","serai"]]])
]);
ADD(["s1_en_st","s1_en_lt"],{t:"Unit 5: Back to nature",term:3},[
EN("Environmental problems and solutions","🌍","vocabulary",{goal:"Describe pollution problems and suggest solutions.",
 exp:[["Problems","air pollution, water pollution, deforestation, desertification, global warming, plastic waste."],["Causes","exhaust fumes, factories, overfishing, burning fossil fuels, cutting down trees."],["Solutions","recycling, renewable energy (solar, wind), planting trees, public transport, reducing plastic."],["Useful verbs","pollute, protect, recycle, reduce, reuse, save, waste."]],
 ex:[["Write one cause and one solution for air pollution.","Cars release exhaust fumes; we should use public transport and electric vehicles."]],
 err:"Confusing “save energy” with “waste energy”.",sum:"Reduce, reuse, recycle — and use renewable energy."},
 [["Cutting down forests is called …",["deforestation","desertification","recycling"]],["A renewable energy source:",["solar energy","coal","oil"]],["To use something again:",["reuse","waste","pollute"]]],["m",[["deforestation","cutting trees"],["recycling","making new products from waste"],["global warming","rise in temperature"],["desertification","land becoming desert"]]]),
EN("Quantifiers: too much, too many, enough, (a) few, (a) little","⚖️","grammar",{goal:"Talk about quantities with quantifiers.",
 exp:[["too much / too many","more than necessary: too much pollution (uncountable), too many cars (countable)."],["not enough / enough","less than / as much as necessary: There aren’t enough trees. We have enough water."],["a few / few","countable: a few = some (positive), few = not many (negative idea)."],["a little / little","uncountable: a little = some, little = not much."]],
 ex:[["Complete: There are ___ cars in the city centre; the air is dirty.","too many."]],
 err:"Saying “too much cars” instead of “too many cars”.",sum:"many/few + countable; much/little + uncountable; enough = sufficient."},
 [["We produce ___ plastic.",["too much","too many","a few"]],["There are ___ parks in our town; we need more.",["not enough","too many","enough"]],["I have ___ time, so I can help you.",["a little","few","many"]]]),
EN("Expressing cause and effect","🔗","grammar",{goal:"Link causes and effects in a paragraph.",
 exp:[["Cause","because + clause (because people waste water), because of / due to + noun (due to pollution)."],["Effect","so, therefore, as a result, consequently: Factories pollute rivers; as a result, fish die."],["Verbs","cause, lead to, result in: Deforestation leads to soil erosion."]],
 ex:[["Join: “People burn fossil fuels. The climate is getting warmer.”","People burn fossil fuels; therefore, the climate is getting warmer."]],
 err:"Using “because of” before a clause: “because of people waste water” is wrong.",sum:"because + clause, because of + noun; so / therefore / as a result for effects."},
 [["Many animals disappear ___ hunting.",["because of","because","so"]],["It rained a lot; ___ , the river flooded.",["as a result","because","due to"]],["Pollution ___ health problems.",["leads to","because of","due"]]])
]);
})();
