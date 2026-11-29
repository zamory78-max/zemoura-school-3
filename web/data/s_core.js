/* زمورة سكول 3 — أدوات مشتركة للتعليم الثانوي */
(function(){
  /* مادّة مشتركة بين الجذعين: نفس الوحدات بنسختين مستقلّتين (لكلّ قسم تقدّمه الخاصّ) */
  P0.BOTH=function(o,grades){
    (grades||["s1st","s1lt"]).forEach(function(g){
      var c={};for(var k in o)c[k]=o[k];
      c.id=o.id+"_"+g.slice(2);c.grade=g;
      c.units=o.units.map(function(u){return {t:u.t,term:u.term,l:u.l};});
      S(c);
    });
  };
  P0.F=function(x){return '<div class="pbig" dir="ltr" style="font-family:monospace;font-size:1.1em">'+x+'</div>';};
  P0.ri=function(a,b){return a+Math.floor(Math.random()*(b-a+1));};
  P0.u3=function(c,alts){var s=[String(c)];alts.forEach(function(x){x=String(x);if(s.length<4&&s.indexOf(x)<0)s.push(x);});var k=1;while(s.length<3){var y=String(c)+"·"+k;if(s.indexOf(y)<0)s.push(y);k++;}return s;};
})();
/* توسيع المحتوى دون تغيير معرّفات الدروس القديمة (الإضافة في آخر الوحدة أو وحدة جديدة في آخر المادّة) */
(function(){
  function subj(id){for(var i=0;i<SUBJECTS.length;i++)if(SUBJECTS[i].id===id)return SUBJECTS[i];return null;}
  /* ids: معرّف أو قائمة معرّفات، unit: رقم الوحدة أو {t,term} لوحدة جديدة */
  P0.ADD=function(ids,unit,lessons){
    (typeof ids==="string"?[ids]:ids).forEach(function(id){
      var s=subj(id);if(!s)return;
      if(typeof unit==="number"){var u=s.units[unit];var l=u.l.slice();lessons.forEach(function(x){l.push(x);});u.l=l;}
      else s.units.push({t:unit.t,term:unit.term,l:lessons.slice()});
    });
  };
  /* إثراء درس موجود ببطاقات وأسئلة إضافيّة */
  P0.EXT=function(id,title,cards,quiz){
    var s=subj(id);if(!s)return;
    s.units.forEach(function(u){u.l=u.l.map(function(a){
      if(a[0]!==title)return a;
      var b=a.slice();b[3]=(a[3]||[]).concat(cards||[]);
      if(quiz&&typeof a[4]!=="string")b[4]=(a[4]||[]).concat(quiz);
      return b;});});
  };
})();
/* درس مفصّل: o={goal, exp:[[عنوان,نصّ]...], ex:[[عنوان,حلّ]...], err, sum} */
P0.D=function(t,ic,kind,o,quiz,game){
  var c=[];
  if(o.goal)c.push(["🎯","ماذا سأتعلّم؟",o.goal]);
  (o.exp||[]).forEach(function(e){c.push([e[2]||"📘",e[0],e[1]]);});
  (o.ex||[]).forEach(function(e,i){c.push(["✏️","مثال محلول "+(i+1)+": "+e[0],e[1]]);});
  if(o.err)c.push(["⚠️","أخطاء شائعة",o.err]);
  if(o.sum)c.push(["📝","الخلاصة",o.sum]);
  return P0.L(t,ic,kind,c,quiz,game||null);
};
