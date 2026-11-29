/* زمورة سكول — القسم التحضيري: أدوات مشتركة */
var P0 = (function(){
  var NUMW = ["صفر","واحد","اثنان","ثلاثة","أربعة","خمسة","ستّة","سبعة","ثمانية","تسعة","عشرة"];
  var EMO = ["🍎","⭐","🎈","🐟","🌸","🚗","🐥","🍓","⚽","🦋"];
  function big(t){ return '<div class="pbig">' + t + '</div>'; }
  function many(e, n){ return '<div class="pbig pcount">' + (n ? e.repeat(n) : "∅") + '</div>'; }
  function hl(w, l){ return w.split(l).join('<b class="hl">' + l + '</b>'); }
  function pics(list, l){
    return '<div class="ppics">' + list.map(function(x){ return '<span><i>' + x[0] + '</i><u>' + (l ? hl(x[1], l) : x[1]) + '</u></span>'; }).join("") + '</div>';
  }
  function ul(a){ return '<ul class="plist2">' + a.map(function(x){ return '<li>' + x + '</li>'; }).join("") + '</ul>'; }
  function poem(lines){ return '<div class="ppoem">' + lines.map(function(x){ return '<div>' + x + '</div>'; }).join("") + '</div>'; }
  function L(t, ic, kind, cards, quiz, game){ return [t, ic, kind || "", cards, quiz, game || null]; }
  function opt(e, w){ return e + " " + w; }
  return {NUMW:NUMW, EMO:EMO, big:big, many:many, hl:hl, pics:pics, ul:ul, poem:poem, L:L, opt:opt};
})();

/* مولّدات تمارين التحضيري */
(function(){
  function ri(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function pk(a){ return a[Math.floor(Math.random() * a.length)]; }
  function opts(c, lo, hi){
    var s = [c], g = 0;
    while(s.length < 3 && g < 100){ g++; var d = ri(lo, hi); if(s.indexOf(d) < 0) s.push(d); }
    return s.map(String);
  }
  function countQ(max){
    var n = ri(1, max), e = pk(P0.EMO);
    return {q:"كم عددها؟ عُدّ معي " + '<div class="pbig pcount">' + e.repeat(n) + '</div>', o:opts(n, 1, max), a:String(n)};
  }
  GEN.t_count5 = function(){ return countQ(5); };
  GEN.t_count10 = function(){ return countQ(10); };
  GEN.t_more = function(){
    var a = ri(1, 7), b = ri(1, 7); while(b === a) b = ri(1, 7);
    var e1 = pk(P0.EMO), e2 = pk(P0.EMO); while(e2 === e1) e2 = pk(P0.EMO);
    var A = e1.repeat(a), B = e2.repeat(b);
    return {q:"أيّ مجموعة فيها أشياء أكثر؟" + '<div class="pbig pcount">' + A + '</div><div class="pbig pcount">' + B + '</div>',
      o:[a > b ? A : B, a > b ? B : A, "متساويتان"], a:a > b ? A : B};
  };
  GEN.t_add5 = function(){
    var a = ri(1, 4), b = ri(1, 5 - a), e = pk(P0.EMO);
    return {q:"عندي " + e.repeat(a) + " وأضفت " + e.repeat(b) + " ، كم صار عندي؟", o:opts(a + b, 1, 7), a:String(a + b)};
  };
  GEN.t_digit10 = function(){
    var n = ri(1, 10);
    return {q:"أين العدد «" + P0.NUMW[n] + "»؟", o:opts(n, 1, 10), a:String(n)};
  };
  GEN.t_next = function(){
    var n = ri(1, 9);
    return {q:"ما العدد الذي يأتي بعد " + n + " ؟", o:opts(n + 1, 1, 10), a:String(n + 1)};
  };
})();
