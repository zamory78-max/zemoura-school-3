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
