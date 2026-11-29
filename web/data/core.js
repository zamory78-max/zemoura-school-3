/* معلّمي الذكي — النواة: قائمة المواد ومولّدات تمارين الرياضيات */
var SUBJECTS = [];
function S(o){ SUBJECTS.push(o); }

var R = function(a,b){ return a + Math.floor(Math.random()*(b-a+1)); };
var PICK = function(a){ return a[Math.floor(Math.random()*a.length)]; };
function near(c, step, n){
  var set = [c], g = 0;
  while(set.length < (n||4) && g < 200){ g++;
    var d = c + PICK([-3,-2,-1,1,2,3]) * (step||1);
    if(d >= 0 && set.indexOf(d) < 0) set.push(d);
  }
  return set;
}
function L2R(s){ return '<bdi dir="ltr">' + s + '</bdi>'; }
var PLACES = ["الوحدات","العشرات","المئات","الآلاف","عشرات الآلاف"];

function genNum(digits){
  var max = Math.pow(10,digits)-1, min = Math.pow(10,digits-1);
  var t = R(0,4), n = R(min, max), s = String(n);
  if(t === 0){
    var p = R(0, digits-1), d = s[s.length-1-p];
    var opts = [d]; for(var i=0;i<s.length;i++){ if(opts.indexOf(s[i])<0) opts.push(s[i]); }
    while(opts.length < 3){ var x = String(R(0,9)); if(opts.indexOf(x)<0) opts.push(x); }
    return {q:"ما رقم " + PLACES[p] + " في العدد " + L2R(n) + "؟", o:opts.slice(0,4), a:d};
  }
  if(t === 1){
    var parts = []; for(var j=0;j<s.length;j++){ var v = Number(s[j]) * Math.pow(10, s.length-1-j); if(v) parts.push(v); }
    var wr = [n], g = 0;
    while(wr.length < 4 && g < 50){ g++; var sw = s.split(""); var a1 = R(0,s.length-1), b1 = R(0,s.length-1); var tmp = sw[a1]; sw[a1] = sw[b1]; sw[b1] = tmp; var k = Number(sw.join("")); if(k >= min && wr.indexOf(k) < 0) wr.push(k); else { var k2 = n + PICK([-1,1]) * Math.pow(10, R(0,digits-1)); if(k2>=min && k2<=max && wr.indexOf(k2)<0) wr.push(k2); } }
    return {q:L2R(parts.join(" + ")) + " = ؟", o:wr.map(String), a:String(n)};
  }
  if(t === 2){
    var n2 = Math.min(max-1, n);
    return {q:"ما العدد الذي يلي " + L2R(n2) + " مباشرة؟", o:[n2+1, n2-1, n2+10, n2+100].map(String), a:String(n2+1)};
  }
  if(t === 3){
    var arr = [n]; while(arr.length < 4){ var m = R(min,max); if(arr.indexOf(m)<0) arr.push(m); }
    var big = Math.max.apply(null, arr);
    return {q:"أيّ عدد هو الأكبر؟", o:arr.map(String), a:String(big)};
  }
  var step = PICK([10,100].concat(digits>3?[1000]:[]));
  var st = Math.max(0, Math.min(n, max - step*4));
  return {q:"أكمل المتتالية: " + L2R(st + "، " + (st+step) + "، " + (st+2*step) + "، …"), o:[st+3*step, st+2*step+1, st+4*step, st+3*step+1].map(String), a:String(st+3*step)};
}

var GEN = {
  n99: function(){ return genNum(2); },
  n999: function(){ return genNum(3); },
  n9999: function(){ return genNum(4); },
  n99999: function(){ return genNum(5); },
  n1000: function(){ return PICK([
    {q:"1000 = ___ مئة", o:["10","100","1","1000"], a:"10"},
    {q:"999 + 1 = ؟", o:["1000","9991","990","1001"], a:"1000"},
    {q:"1000 = ___ عشرة", o:["100","10","1000","50"], a:"100"},
    {q:"العدد الذي يسبق 1000 هو:", o:["999","1001","900","990"], a:"999"}
  ]); },
  n10000: function(){ return PICK([
    {q:"9999 + 1 = ؟", o:["10000","1000","99991","10001"], a:"10000"},
    {q:"10000 = ___ ألف", o:["10","100","1000","1"], a:"10"},
    {q:"10000 = ___ مئة", o:["100","10","1000","50"], a:"100"}
  ]); },
  cmp: function(){
    var a = R(100,9999), b = Math.random()<.15 ? a : a + PICK([-1,1]) * PICK([1,9,10,90,100,900]);
    if(b < 0) b = a + 10;
    var s = a > b ? ">" : a < b ? "<" : "=";
    return {q:"اختر الرمز المناسب: " + L2R(a + " … " + b), o:[">","<","="], a:s};
  },
  add: function(){ var a = R(100,600), b = R(100,399); a = a - a%10 + R(0,4); b = b - b%10 + R(0,5); return {q:L2R(a + " + " + b) + " = ؟", o:near(a+b,10).map(String), a:String(a+b)}; },
  addc: function(){ var a = R(115,689), b = R(108,299); return {q:L2R(a + " + " + b) + " = ؟", o:near(a+b,10).map(String), a:String(a+b)}; },
  sub: function(){ var b = R(11,444), a = b + R(100,500); a = a - (a%10) + Math.max(b%10, R(b%10,9)); var c = a-b; return {q:L2R(a + " − " + b) + " = ؟", o:near(c,10).map(String), a:String(c)}; },
  subb: function(){ var a = R(300,999), b = R(108,a-50); return {q:L2R(a + " − " + b) + " = ؟", o:near(a-b,10).map(String), a:String(a-b)}; },
  add4: function(){ var op = Math.random()<.5; var a = R(1000,6000), b = op ? R(100,3000) : R(100,a-100); var c = op ? a+b : a-b; return {q:L2R(a + (op?" + ":" − ") + b) + " = ؟", o:near(c,100).map(String), a:String(c)}; },
  addsub: function(){ return Math.random()<.5 ? GEN.addc() : GEN.subb(); },
  rel: function(){ var t = R(0,2);
    if(t===0){ var n = R(2,9)*10; return {q:"ما ضعف العدد " + L2R(n/2) + "؟", o:near(n,5).map(String), a:String(n)}; }
    if(t===1){ var m = R(2,9)*2*10; return {q:"ما نصف العدد " + L2R(m) + "؟", o:near(m/2,5).map(String), a:String(m/2)}; }
    var x = R(120,900); return {q:"أكمل: " + L2R(x + " + … = " + (x+100)), o:["100","10","1000","1"], a:"100"}; },
  mul: function(){ var a = R(2,9), b = R(2,9), c = a*b; return {q:L2R(a + " × " + b) + " = ؟", o:near(c, PICK([1,a])).map(String), a:String(c)}; },
  mul10: function(){ var a = R(2,99), m = PICK([10,100,1000]); if(m===1000) a = R(2,9); var c = a*m; return {q:L2R(a + " × " + m) + " = ؟", o:[c, c/10, c*10, a+m].map(String), a:String(c)}; },
  mulm: function(){ var a = R(2,9), m = PICK([20,30,40,50,200,300]); var c = a*m; return {q:L2R(a + " × " + m) + " = ؟", o:near(c, m).map(String), a:String(c)}; },
  dist: function(){ var a = R(2,9), b = R(11,19), c = a*b; return {q:L2R(a + " × " + b + " = " + a + " × 10 + " + a + " × " + (b-10)) + " = ؟", o:near(c,a).map(String), a:String(c)}; },
  div: function(){ var b = R(2,9), q = R(2,9), a = b*q;
    return PICK([
      {q:"وزّعنا " + L2R(a) + " حلوى على " + L2R(b) + " أطفال بالتساوي. كم يأخذ كل طفل؟", o:near(q,1).map(String), a:String(q)},
      {q:"عندنا " + L2R(a) + " كرة. نضع في كل علبة " + L2R(b) + " كرات. كم علبة نحتاج؟", o:near(q,1).map(String), a:String(q)}
    ]); },
  len: function(){ return PICK([
    {q:"1 م = ___ سم", o:["100","10","1000","50"], a:"100"},
    {q:"1 م = ___ دسم", o:["10","100","1000","5"], a:"10"},
    {q:"1 دسم = ___ سم", o:["10","100","1","50"], a:"10"},
    {q:"1 كلم = ___ م", o:["1000","100","10","10000"], a:"1000"},
    {q:"3 م = ___ سم", o:["300","30","3000","3"], a:"300"},
    {q:"2 م و 15 سم = ___ سم", o:["215","2015","2150","35"], a:"215"},
    {q:"أيّهما أطول؟", o:["2 م","150 سم","19 دسم"], a:"2 م"}
  ]); },
  mass: function(){ return PICK([
    {q:"1 كلغ = ___ غ", o:["1000","100","10","500"], a:"1000"},
    {q:"2 كلغ = ___ غ", o:["2000","200","20","2100"], a:"2000"},
    {q:"نصف كيلوغرام = ___ غ", o:["500","50","5000","250"], a:"500"},
    {q:"أيّهما أثقل؟", o:["1 كلغ","900 غ","750 غ"], a:"1 كلغ"},
    {q:"نقيس الكتلة بـ:", o:["الميزان","المسطرة","الساعة"], a:"الميزان"},
    {q:"3 كلغ و 200 غ = ___ غ", o:["3200","3020","320","5000"], a:"3200"}
  ]); },
  cap: function(){ return PICK([
    {q:"1 ل = ___ دل", o:["10","100","1000","5"], a:"10"},
    {q:"1 ل = ___ سل", o:["100","10","1000","50"], a:"100"},
    {q:"1 دل = ___ سل", o:["10","100","1","5"], a:"10"},
    {q:"نقيس كمية الماء في قارورة بـ:", o:["اللتر","المتر","الكيلوغرام"], a:"اللتر"},
    {q:"أيّهما سعته أكبر؟", o:["الدلو 🪣","الكأس 🥛","الملعقة 🥄"], a:"الدلو 🪣"},
    {q:"2 ل = ___ سل", o:["200","20","2000","12"], a:"200"}
  ]); },
  time: function(){
    var t = R(0,2);
    if(t < 2){
      var h = R(1,12), m = PICK([0,0,30,15,45]);
      var lab = function(H,M){ return H + ":" + (M<10?"0":"") + M; };
      var opts = [lab(h,m), lab(h%12+1,m), lab(h,(m+30)%60), lab((h+10)%12+1, m)];
      var uniq = []; opts.forEach(function(x){ if(uniq.indexOf(x)<0) uniq.push(x); });
      return {q:clockSVG(h,m) + "كم الساعة؟", o:uniq, a:lab(h,m)};
    }
    return PICK([
      {q:"الساعة = ___ دقيقة", o:["60","100","30","24"], a:"60"},
      {q:"اليوم = ___ ساعة", o:["24","12","60","7"], a:"24"},
      {q:"نصف ساعة = ___ دقيقة", o:["30","50","15","60"], a:"30"},
      {q:"ربع ساعة = ___ دقيقة", o:["15","25","4","30"], a:"15"},
      {q:"بدأ الدرس على الساعة 8:00 وانتهى على 9:30. كم دام؟", o:["ساعة ونصف","ساعة","ساعتان","نصف ساعة"], a:"ساعة ونصف"},
      {q:"الدقيقة = ___ ثانية", o:["60","100","10","30"], a:"60"}
    ]);
  }
};
function clockSVG(h, m){
  var ha = ((h%12) + m/60) * 30, ma = m * 6, ticks = "";
  for(var i=1;i<=12;i++){ var a = i*30*Math.PI/180; ticks += '<text x="' + (50+38*Math.sin(a)).toFixed(1) + '" y="' + (54-38*Math.cos(a)).toFixed(1) + '" font-size="9" text-anchor="middle" fill="#2b2340" font-family="Arial">' + i + '</text>'; }
  return '<svg class="clock" viewBox="0 0 100 100"><circle cx="50" cy="50" r="47" fill="#fff" stroke="#2563eb" stroke-width="4"/>' + ticks +
    '<line x1="50" y1="50" x2="50" y2="27" stroke="#2b2340" stroke-width="4" stroke-linecap="round" transform="rotate(' + ha + ' 50 50)"/>' +
    '<line x1="50" y1="50" x2="50" y2="15" stroke="#e11d48" stroke-width="2.5" stroke-linecap="round" transform="rotate(' + ma + ' 50 50)"/><circle cx="50" cy="50" r="3" fill="#2b2340"/></svg>';
}
