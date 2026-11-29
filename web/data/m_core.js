/* زمورة سكول 2 — أدوات مشتركة ومولّدات تمارين المتوسّط */
(function(){
  var L=P0.L;
  function SURA(name,ic,verses,meaning,count,note,orderN){
    var v=verses.map(function(x,i){return x+" ﴿"+(i+1)+"﴾";});
    var q=[["كم آية في سورة "+name+"؟",[String(count),String(count+1),String(count+2)]]];
    var last=verses[verses.length-1].split(" "), lastW=last.pop();
    var alt=["الرَّحِيمِ","أَحَدٌ","النَّاسِ","الْكَوْثَرَ","خَلَقَ","بِالصَّبْرِ"].filter(function(w){return w!==lastW;}).slice(0,2);
    q.push(["أكمل الآية: "+last.join(" ")+" …",[lastW].concat(alt)]);
    return L("سورة "+name,ic,"قرآن",[
      ["📖","سورة "+name,'<div class="ppoem quran">'+v.map(function(x){return "<div>"+x+"</div>";}).join("")+"</div>"+(note?"<small>"+note+"</small>":"")],
      ["💡","المعنى الإجمالي",meaning],
      ["🎧","منهجيّة الحفظ","أقسّم السورة إلى مقاطع، أستمع لكلّ مقطع وأكرّره، ثمّ أربطه بالذي قبله، وأراجع في الصلاة."]
    ],q,["o","رتّب الآيات الأولى من سورة "+name,verses.slice(0,orderN||6)]);
  }
  P0.SURA2=SURA;

  function ri(a,b){ return a+Math.floor(Math.random()*(b-a+1)); }
  function u3(c,alts){ var s=[String(c)]; alts.forEach(function(x){x=String(x);if(s.length<4&&s.indexOf(x)<0)s.push(x);}); var k=1; while(s.length<3){var y=isNaN(Number(c))?("—"+k):String(Number(c)+k*3);if(s.indexOf(y)<0)s.push(y);k++;} return s; }
  function sg(n){ return n<0?"("+n+")":String(n); }
  function dz(x){ return String(Math.round(x*100)/100).replace(".",","); }
  function gcd(a,b){ return b?gcd(b,a%b):Math.abs(a); }
  function fr(n,d){ var g=gcd(n,d); n/=g; d/=g; return d===1?String(n):n+"/"+d; }

  GEN.m_rel=function(){ var t=ri(0,2), a=ri(-12,12), b=ri(-12,12); if(b===0)b=-5;
    if(t===0) return {q:sg(a)+" + "+sg(b)+" = ؟", o:u3(a+b,[a-b,-(a+b),Math.abs(a)+Math.abs(b)]), a:String(a+b)};
    if(t===1) return {q:sg(a)+" − "+sg(b)+" = ؟", o:u3(a-b,[a+b,b-a,-(a+b)]), a:String(a-b)};
    if(a===b)b++; return {q:"ضع الرمز المناسب: "+sg(a)+" … "+sg(b), o:[a<b?"<":">",a<b?">":"<","="], a:a<b?"<":">"}; };

  GEN.m_frac=function(){ var t=ri(0,3), d=ri(3,9), a=ri(1,d-1), b=ri(1,d-1), d2=ri(2,6);
    if(t===0) return {q:a+"/"+d+" + "+b+"/"+d+" = ؟", o:u3(fr(a+b,d),[(a+b)+"/"+(2*d),fr(a*b,d),fr(a+b+1,d)]), a:fr(a+b,d)};
    if(t===1){ var x=Math.max(a,b), y=Math.min(a,b); if(x===y){x=d;} return {q:x+"/"+d+" − "+y+"/"+d+" = ؟", o:u3(fr(x-y,d),[fr(x+y,d),(x-y)+"/0".replace("/0","/"+(2*d)),fr(Math.abs(x-y-1)||2,d)]), a:fr(x-y,d)}; }
    if(t===2) return {q:a+"/"+d+" × "+b+"/"+d2+" = ؟", o:u3(fr(a*b,d*d2),[fr(a+b,d+d2),fr(a*d2,d*b),fr(a*b+1,d*d2)]), a:fr(a*b,d*d2)};
    var k=ri(2,5); return {q:"اختزل الكسر "+(a*k)+"/"+(d*k), o:u3(fr(a,d),[(a*k)+"/"+d,a+"/"+(d*k),fr(a+1,d)]), a:fr(a,d)}; };

  GEN.m_prio=function(){ var a=ri(2,12),b=ri(2,9),c=ri(2,9),t=ri(0,2);
    if(t===0) return {q:a+" + "+b+" × "+c+" = ؟", o:u3(a+b*c,[(a+b)*c,a*b+c,a+b+c]), a:String(a+b*c)};
    if(t===1) return {q:"("+a+" + "+b+") × "+c+" = ؟", o:u3((a+b)*c,[a+b*c,a*c+b,a+b+c]), a:String((a+b)*c)};
    var m=b*c+a; return {q:m+" − "+b+" × "+c+" = ؟", o:u3(m-b*c,[(m-b)*c,m-b-c,m+b*c]), a:String(m-b*c)}; };

  GEN.m_lit=function(){ var k=ri(2,9),c=ri(1,15),x=ri(1,9),t=ri(0,1);
    if(t===0) return {q:"احسب "+k+"x + "+c+" من أجل x = "+x, o:u3(k*x+c,[k+x+c,k*(x+c),k*x-c]), a:String(k*x+c)};
    return {q:"بسّط: "+k+"x + "+c+"x", o:u3((k+c)+"x",[(k*c)+"x",(k+c)+"x²",(k+c)+""]), a:(k+c)+"x"}; };

  GEN.m_eq=function(){ var x=ri(2,20),a=ri(2,30),t=ri(0,2);
    if(t===0) return {q:"أوجد العدد x: x + "+a+" = "+(x+a), o:u3(x,[x+a,a,2*x+a]), a:String(x)};
    if(t===1){ var k=ri(2,9); return {q:"أوجد العدد x: "+k+" × x = "+(k*x), o:u3(x,[k*x-k,k+x,k*x]), a:String(x)}; }
    return {q:"أوجد العدد x: x − "+a+" = "+x, o:u3(x+a,[x-a<0?a-x:x-a,x,a]), a:String(x+a)}; };

  GEN.m_pct=function(){ var p=[5,10,15,20,25,30,40,50,75][ri(0,8)], n=ri(2,40)*20, r=n*p/100;
    if(Math.random()<.5) return {q:p+"% من "+n+" = ؟", o:u3(r,[r*2,n-r,r+p]), a:String(r)};
    return {q:"ثمن سلعة "+n+" دج، طُبّق عليها تخفيض "+p+"%. الثمن الجديد؟", o:u3(n-r,[n+r,r,n-p]), a:String(n-r)}; };

  GEN.m_angle=function(){ var a=ri(25,85),b=ri(20,180-a-15),t=ri(0,1);
    if(t===0) return {q:"مثلّث زاويتاه "+a+"° و"+b+"°. قيس الزاوية الثالثة؟", o:u3((180-a-b)+"°",[(360-a-b)+"°",(a+b)+"°",(90-Math.min(a,b))+"°"]), a:(180-a-b)+"°"};
    var c=ri(20,160); return {q:"زاوية قيسها "+c+"°، نصف قيسها (المنصّف يقسمها إلى زاويتين قيس كلّ منهما) …", o:u3((c/2)+"°",[(c*2)+"°",(180-c)+"°",(c-10)+"°"]), a:(c/2)+"°"}; };

  GEN.m_disk=function(){ var r=ri(1,10),t=ri(0,1);
    if(t===0) return {q:"محيط دائرة نصف قطرها "+r+" سم (π ≈ 3,14) = ؟", o:u3(dz(2*3.14*r)+" سم",[dz(3.14*r)+" سم",dz(3.14*r*r)+" سم",dz(2*r)+" سم"]), a:dz(2*3.14*r)+" سم"};
    return {q:"مساحة قرص نصف قطره "+r+" سم (π ≈ 3,14) = ؟", o:u3(dz(3.14*r*r)+" سم²",[dz(2*3.14*r)+" سم²",dz(3.14*2*r)+" سم²",dz(r*r)+" سم²"]), a:dz(3.14*r*r)+" سم²"}; };

  GEN.m_div=function(){ var d=ri(3,25),q=ri(4,60),r=ri(0,d-1),n=d*q+r;
    return {q:"القسمة الإقليديّة لـ "+n+" على "+d+": حاصل القسمة والباقي؟", o:u3("q = "+q+" ، r = "+r,["q = "+(q+1)+" ، r = "+r,"q = "+q+" ، r = "+(r+1),"q = "+(q-1)+" ، r = "+(r+d)]), a:"q = "+q+" ، r = "+r}; };

  GEN.m_dec=function(){ var a=ri(11,999)/10,b=ri(11,99)/10,t=ri(0,2);
    if(t===0) return {q:dz(a)+" × "+dz(b)+" = ؟", o:u3(dz(a*b),[dz(a*b*10),dz(a+b),dz(a*b/10)]), a:dz(a*b)};
    if(t===1){ var k=[10,100,1000][ri(0,2)]; return {q:dz(a)+" ÷ "+k+" = ؟", o:u3(dz(a/k),[dz(a*k),dz(a/k*10),dz(a/k/10)]), a:dz(a/k)}; }
    var n=ri(1000,99999)/1000; return {q:"المدوّر إلى الجزء من عشرة للعدد "+String(n).replace(".",",")+" هو …", o:u3(dz(Math.round(n*10)/10),[dz(Math.floor(n*10)/10===Math.round(n*10)/10?Math.ceil(n*10)/10:Math.floor(n*10)/10),dz(Math.round(n)),dz(Math.round(n*100)/100+1)]), a:dz(Math.round(n*10)/10)}; };
})();
