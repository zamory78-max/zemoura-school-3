/* زمورة سكول — المحرّك */
const $=(s,r=document)=>r.querySelector(s);
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const rand=a=>a[Math.floor(Math.random()*a.length)];
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const strip=s=>String(s).replace(/<[^>]+>/g," ");
const VISRE=/<table|<svg|class="(blk|dots|bars|coin|pbig|ppics)/;
const speakable=s=>strip(String(s).replace(/<table[\s\S]*?<\/table>/g," ").replace(/<svg[\s\S]*?<\/svg>/g," ").replace(/<details[\s\S]*?<\/details>/g," ").replace(/<span class="(blk|dots|bars)"[\s\S]*?<\/span><\/span>|<span class="blk"[\s\S]*?<\/span>/g," "));
const PRAISE=["أحسنت! 🌟","رائع يا بطل! 🏅","ممتاز! 👏","عمل جميل! 💯","برافو! 🎉","أنت ذكيّ جداً! 🧠"];
const TRY=["حاول مرّة أخرى 💪","لا بأس، فكّر جيداً 🤔","قريب! ركّز قليلاً 👀"];
const TERMS=["الفصل الأول","الفصل الثاني","الفصل الثالث"];

/* المستخدمون والأقسام */
const GRADES=[{id:"s1st",n:"الأولى ثانوي — جذع مشترك علوم وتكنولوجيا",s:"1ث علوم",i:"🔬"},{id:"s1lt",n:"الأولى ثانوي — جذع مشترك آداب",s:"1ث آداب",i:"📜"},{id:"s2se",n:"الثانية ثانوي — علوم تجريبيّة",s:"2ث علوم",i:"🧪"},{id:"s2lp",n:"الثانية ثانوي — آداب وفلسفة",s:"2ث آداب",i:"🦉"}];
const AVATARS=["👧","👦","🧒","👸","🤴","🦸‍♀️","🦸","🧚","🐱","🐼","🦁","🐰","🦄","🐧"];
const blankST=()=>({name:"",stars:{},games:{},watched:{},sound:true,term:{}});
let DB={profiles:[],cur:null};
try{const d=JSON.parse(localStorage.getItem("zamoura_school3_v1")||"null");if(d&&Array.isArray(d.profiles))DB=d}catch(e){}
if(!DB.profiles.length){try{const s=JSON.parse(localStorage.getItem("zs3_none")||"null");if(s&&s.name){const p={id:"p"+Date.now(),name:s.name,avatar:"👧",grade:"s1st",st:Object.assign(blankST(),s)};DB.profiles.push(p);DB.cur=p.id}}catch(e){}}
let PROF=DB.profiles.find(p=>p.id===DB.cur)||DB.profiles[0]||null;
let ST=PROF?Object.assign(blankST(),PROF.st):blankST();
function save(){try{if(PROF){PROF.st=ST;if(ST.name)PROF.name=ST.name}localStorage.setItem("zamoura_school3_v1",JSON.stringify(DB))}catch(e){}}
let SOUND=ST.sound!==false;
const GRADE=()=>PROF?PROF.grade:"s1st";
const gradeOf=id=>GRADES.find(g=>g.id===id)||GRADES[0];
const subjs=(g)=>SUBJECTS.filter(s=>(s.grade||"s1st")===(g||GRADE()));
const hasGrade=g=>subjs(g).length>0;

/* إصلاح اتّجاه الرموز الرياضيّة واللاتينيّة داخل النصّ العربيّ */
const BIDI_CH="A-Za-z0-9√±+\\-−=×÷*()\\[\\]{}/²³⁴⁰¹⁻ⁿᵐ₀₁₂₃₄ᵢ.,;:|≤≥≠≈∈∉∪∩⊂°π∞'’^ℕℤℚℝ𝔻⃗%";
const BIDI_RE=new RegExp("["+BIDI_CH+" ]*[A-Za-z√±+−=×÷*/²³⁻≤≥≠≈∈∉∪∩⊂π∞|^ℕℤℚℝ𝔻⃗]["+BIDI_CH+" ]*","gu");
const DIR=h=>/[\u0600-\u06FF]/.test(String(h))?"rtl":"auto";
function bidi(h){h=String(h==null?"":h);if(!/[؀-ۿ]/.test(h))return h;
 return h.split(/(<\/?[a-zA-Z][^>]*>)/).map(p=>p.charAt(0)==="<"&&/^<\/?[a-zA-Z]/.test(p)?p:p.replace(BIDI_RE,m=>{let a=m.match(/^[ :;,.]*/)[0],r=m.slice(a.length),b=r.match(/[ .,;:]*$/)[0];const t=r.slice(0,r.length-b.length);if(!t||/^[\d.,:; ]+$/.test(t))return m;return a+'<bdi dir="ltr"'+(t.length<=28?' style="white-space:nowrap"':'')+'>'+t+'</bdi>'+b})).join("")}
/* بناء الدروس من البيانات */
SUBJECTS.forEach(s=>{
  s.units.forEach((u,ui)=>{
    u.lessons=u.l.map((a,li)=>({id:`${s.id}-${ui}-${li}`,title:a[0],icon:a[1],kind:a[2],cards:a[3]||[],quiz:a[4]||[],game:a[5]||null,unit:u,ui}));
    const pool=[];u.lessons.forEach(l=>{if(typeof l.quiz==="string")pool.push(l.quiz);else l.quiz.forEach(q=>pool.push(q))});
    u.review={id:`${s.id}-${ui}-r`,title:"أدمج تعلّماتي: مراجعة "+u.t.split(":")[0],icon:"🔁",kind:"مراجعة",review:true,
      cards:u.lessons.filter(l=>l.cards.length).slice(0,6).map(l=>[l.icon,l.title,(l.cards[0]||["","",""])[1]]),quiz:pool,game:["r"],unit:u,ui};
  });
});
const allLessons=s=>s.units.flatMap(u=>[...u.lessons,u.review]);

/* الصوت */
let VOICES=[],VREADY=false,SAYID=0;
function loadVoices(){try{const v=speechSynthesis.getVoices()||[];if(v.length){VOICES=v;VREADY=true}}catch(e){}}
if("speechSynthesis" in window){loadVoices();try{speechSynthesis.addEventListener("voiceschanged",loadVoices)}catch(e){try{speechSynthesis.onvoiceschanged=loadVoices}catch(_){}}}
let VWAITED=false;const NATIVE=(typeof window!=="undefined"&&window.AndroidTTS)||null;
const NCB={};let NID=0;window.__ttsCb=(id,st)=>{const f=NCB[id];if(f){delete NCB[id];f(st)}};
function nativeHas(l){try{return !!NATIVE.hasLang(l)}catch(e){return false}}
function voicesReady(){if(NATIVE)return Promise.resolve();return _voicesReady()}
function _voicesReady(){return new Promise(r=>{if(VREADY||VWAITED||!("speechSynthesis" in window))return r();let n=0;const t=setInterval(()=>{loadVoices();if(VREADY||++n>25){clearInterval(t);VWAITED=true;r()}},100)})}
const VGOOD=/natural|neural|online|google|premium|enhanced|wavenet|siri/i;
const VFEM=/female|zariyah|salma|hoda|laila|amina|sana|fatima|mariam|denise|eloise|sonia|libby|aria|jenny|amelie|julie|samantha|karen/i;
const normL=v=>(v.lang||"").toLowerCase().replace("_","-");
function voicesFor(l){loadVoices();return VOICES.filter(v=>normL(v).startsWith(l))}
function voiceScore(v,l){const pref={ar:["ar-sa","ar-eg","ar-dz","ar-ma","ar-ae"],fr:["fr-fr"],en:["en-gb","en-us"]}[l]||[];return (VGOOD.test(v.name)?10:0)+(v.localService===false?2:0)+(pref.includes(normL(v))?3:0)+(VFEM.test(v.name)?1:0)}
function voiceFor(l){if(NATIVE)return nativeHas(l)?{name:"android",lang:l}:null;const c=voicesFor(l);if(!c.length)return null;const pick=(ST.voice||{})[l];const chosen=pick&&c.find(v=>v.name===pick);return chosen||c.sort((a,b)=>voiceScore(b,l)-voiceScore(a,l))[0]}
const cleanTxt=t=>strip(t).replace(/\s*\/\s*/g,"، ").replace(/[«»—←|_…"]/g," ").replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{20E3}\u{1F1E6}-\u{1F1FF}]/gu,"").replace(/\s+/g," ").trim();
function chunks(t){const out=[];(t.match(/[^.!؟?]+[.!؟?]*/g)||[t]).forEach(s=>{s=s.trim();if(!s)return;while(s.length>160){let k=Math.max(s.lastIndexOf("،",160),s.lastIndexOf(",",160));if(k<40)k=s.lastIndexOf(" ",160);if(k<40)k=160;out.push(s.slice(0,k+1));s=s.slice(k+1).trim()}if(s)out.push(s)});return out}
function sayOne(txt,v,lang,my){return new Promise(res=>{if(my!==SAYID)return res("stop");
 if(NATIVE){const id=String(++NID);NCB[id]=st=>res(st==="done"?"ok":st==="stop"?"stop":"err");try{NATIVE.speak(txt,lang,(lang==="ar"?0.9:0.85)*(ST.rate||1),id)}catch(e){delete NCB[id];res("err")}setTimeout(()=>{if(NCB[id]){delete NCB[id];res("ok")}},txt.length*180/(ST.rate||1)+6000);return}
 const u=new SpeechSynthesisUtterance(txt);u.voice=v;u.lang=v.lang;
 const base=lang==="ar"?0.82:0.8;u.rate=base*(ST.rate||1);u.pitch=1.05;u.volume=1;
 let done=false;const fin=r=>{if(!done){done=true;clearTimeout(to);res(r)}};
 u.onend=()=>fin("ok");u.onerror=e=>fin(e&&(e.error==="interrupted"||e.error==="canceled")?"stop":"err");
 const to=setTimeout(()=>fin("ok"),txt.length*170/(ST.rate||1)+5000);
 try{speechSynthesis.speak(u);if(speechSynthesis.paused)speechSynthesis.resume()}catch(e){fin("err")}})}
async function say(text,lang){
 if(!SOUND||(!NATIVE&&!("speechSynthesis" in window)))return false;
 text=cleanTxt(text);if(!text)return true;
 if(/[؀-ۿ]/.test(text))lang="ar";
 await voicesReady();
 const v=voiceFor(lang);if(!v){noVoice(lang);return false}
 const my=++SAYID;try{NATIVE?NATIVE.stop():speechSynthesis.cancel()}catch(e){}
 await wait(80);
 let any=false;
 for(const c of chunks(text)){if(my!==SAYID)return true;const r=await sayOne(c,v,lang,my);if(r==="stop")return true;if(r==="ok")any=true;else if(!any)return false}
 return true;
}
function hush(){SAYID++;try{NATIVE?NATIVE.stop():speechSynthesis.cancel()}catch(e){}}
function speakWord(t,s){t=strip(t);if(/[a-zA-Z؀-ۿ]/.test(t))say(t,s.lang)}
const LNAME={ar:"العربية",fr:"الفرنسية",en:"الإنجليزية"};
let NOVOICE_SHOWN={};
function noVoice(lang){if(NOVOICE_SHOWN[lang])return;NOVOICE_SHOWN[lang]=1;voiceHelp(lang)}
function voiceHelp(lang){
 const m=document.createElement("div");m.className="modal";
 m.innerHTML=`<div class="mbox" style="text-align:right"><div class="center">${logo(70)}</div><h2 class="center">🔊 الصوت ${LNAME[lang]||""} غير مثبّت في هذا المتصفّح</h2>
 <p>الصوت يعمل في جهازك، لكنّ المتصفّح لا يملك صوتاً ينطق ${LNAME[lang]||"هذه اللغة"}. الحلّ سهل:</p>
 <ul style="line-height:1.9;padding-inline-start:20px">
 <li><b>على الحاسوب (أفضل حلّ):</b> افتح زمورة سكول 3 في متصفّح <b>Microsoft Edge</b>، ففيه أصوات عربية طبيعية وواضحة.</li>
 <li><b>أو في ويندوز:</b> الإعدادات ← الوقت واللغة ← الكلام ← إضافة أصوات ← اختر العربية، ثمّ أعد فتح المتصفّح.</li>
 <li><b>على هاتف أندرويد:</b> الإعدادات ← إمكانية الوصول ← تحويل النصّ إلى كلام ← محرّك Google ← تثبيت بيانات الصوت العربي.</li>
 <li><b>على آيفون وآيباد:</b> الإعدادات ← تسهيلات الاستخدام ← المحتوى المنطوق ← الأصوات ← العربية.</li></ul>
 ${NATIVE?`<div class="center"><button class="cbtn" id="ntts">⚙️ افتح إعدادات النطق في الهاتف</button></div>`:""}<p class="note">إلى أن يُثبَّت الصوت، يُعرض الدرس مكتوباً.</p><div class="center"><button class="cbtn main" id="okv">فهمت 👍</button></div></div>`;
 document.body.appendChild(m);m.querySelector("#okv").onclick=()=>m.remove();const nb=m.querySelector("#ntts");if(nb)nb.onclick=()=>{try{NATIVE.openSettings(lang)}catch(e){}};
}
function voiceSettings(){
 loadVoices();
 const m=document.createElement("div");m.className="modal";
 const sel=l=>{if(NATIVE)return `<label class="vrow"><b>${LNAME[l]}</b>${nativeHas(l)?`<span>✅ متوفّر</span><button class="pill" type="button" data-test="${l}">▶ جرّب</button>`:`<span class="bad">غير متوفّر <button class="pill" type="button" data-help="${l}">كيف أثبّته؟</button></span>`}</label>`;const c=voicesFor(l).sort((a,b)=>voiceScore(b,l)-voiceScore(a,l));const cur=voiceFor(l);
  return `<label class="vrow"><b>${LNAME[l]}</b>${c.length?`<select data-l="${l}">${c.map(v=>`<option ${cur&&cur.name===v.name?"selected":""}>${esc(v.name)}</option>`).join("")}</select><button class="pill" type="button" data-test="${l}">▶ جرّب</button>`:`<span class="bad">غير متوفّر <button class="pill" type="button" data-help="${l}">كيف أثبّته؟</button></span>`}</label>`};
 m.innerHTML=`<div class="mbox" style="text-align:right"><h2 class="center">⚙️ إعدادات الصوت</h2>
 ${["ar","fr","en"].map(sel).join("")}
 <label class="vrow"><b>السرعة</b><input type="range" id="rate" min="0.6" max="1.3" step="0.05" value="${ST.rate||1}"><span id="rv">${Math.round((ST.rate||1)*100)}%</span></label>
 <p class="note">💡 الأصوات التي في اسمها Natural أو Online أو Google هي الأوضح.</p>
 ${(()=>{const z=window.__zlic;if(!z||!z.status)return "";const st=z.status();return `<div class="vrow" style="justify-content:space-between"><b>🔑 الترخيص</b><span>${st.s==="LICENSED"?"مفعّل ✓":st.s==="TRIAL"?"تجربة: بقي "+st.left+" يوم":"منتهية"}</span>${st.s==="LICENSED"?"":`<button class="pill" type="button" id="reqact">📨 طلب التفعيل</button>`}</div>`})()}
 <div class="center"><button class="cbtn main" id="okv">حفظ ✔</button></div></div>`;
 document.body.appendChild(m);
 const T={ar:"مرحباً، أنا روفيدة. هيّا نتعلّم معاً!",fr:"Bonjour, je m'appelle Rofaida.",en:"Hello, my name is Rofaida."};
 m.querySelectorAll("select").forEach(s=>s.onchange=()=>{ST.voice=ST.voice||{};ST.voice[s.dataset.l]=s.value;save()});
 m.querySelectorAll("[data-test]").forEach(b=>b.onclick=()=>say(T[b.dataset.test],b.dataset.test));
 m.querySelectorAll("[data-help]").forEach(b=>b.onclick=()=>{m.remove();voiceHelp(b.dataset.help)});
 const r=m.querySelector("#rate");r.oninput=()=>{ST.rate=+r.value;m.querySelector("#rv").textContent=Math.round(ST.rate*100)+"%";save()};
 m.querySelector("#okv").onclick=()=>{save();m.remove()};
 const ra=m.querySelector("#reqact");if(ra)ra.onclick=()=>{m.remove();window.__zlic.open()};
}
function logo(px,cls){return `<span class="rlogo ${cls||""}" style="--s:${px}px" aria-label="روفيدة"><i class="rl-c">🎓</i><b>روفيدة</b><i class="rl-s">📚</i></span>`}

let AC;
function tone(ok){if(!SOUND)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const n=ok?[523,659,784]:[311,233];n.forEach((f,i)=>{const o=AC.createOscillator(),g=AC.createGain();o.type="triangle";o.frequency.value=f;o.connect(g);g.connect(AC.destination);const t=AC.currentTime+i*0.09;g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.22,t+0.02);g.gain.exponentialRampToValueAtTime(0.0001,t+0.24);o.start(t);o.stop(t+0.26)})}catch(e){}}
function party(){const em=["🎉","⭐","🌟","🎈","✨","🏆","💚"];for(let i=0;i<36;i++){const s=document.createElement("span");s.className="conf";s.textContent=em[i%em.length];s.style.left=Math.random()*100+"vw";s.style.animationDelay=Math.random()*0.7+"s";s.style.fontSize=(18+Math.random()*26)+"px";document.body.appendChild(s);setTimeout(()=>s.remove(),3500)}}
function owl(msg){const t=$("#owlmsg");if(!t.dataset.l){t.querySelector(".o").innerHTML=logo(54);t.dataset.l=1}t.querySelector("b").textContent=msg;t.classList.add("on");clearTimeout(owl.t);owl.t=setTimeout(()=>t.classList.remove("on"),2200)}

/* بنك الأسئلة */
function makeQ(item){
  if(typeof item==="string"){const g=GEN[item.replace("gen:","")];const r=g();return {q:r.q,ans:String(r.a),opts:shuffle(r.o.map(String)),sp:null}}
  const [q,o,sp]=item;return {q,sp,ans:o[0],opts:shuffle(o)};
}
function buildQuiz(l,n){
  const src=l.quiz;
  if(typeof src==="string"){return Array.from({length:n||5},()=>makeQ(src))}
  let items=shuffle(src);
  if(l.review)items=items.slice(0,n||10);
  return items.map(makeQ);
}

/* التنقّل */
let VIEW={v:"home"};let TOKEN=0;
function go(v){TOKEN++;hush();VIEW=v;render();window.scrollTo(0,0)}
const subjBy=id=>SUBJECTS.find(s=>s.id===id);
const lStars=l=>ST.stars[l.id]||0;
function subjProgress(s){const ls=allLessons(s);return Math.round(ls.reduce((a,l)=>a+lStars(l)+(ST.games[l.id]?1:0)+(ST.watched[l.id]?1:0),0)/(ls.length*5)*100)}
const totalStars=()=>Object.values(ST.stars).reduce((a,b)=>a+b,0);
const starsHtml=n=>"★".repeat(n)+"☆".repeat(3-n);
function findLesson(s,id){for(const u of s.units){for(const l of u.lessons)if(l.id===id)return l;if(u.review.id===id)return u.review}return null}

function render(){
 const app=$("#app");
 if(VIEW.v==="home")return renderHome(app);
 if(VIEW.v==="subject")return renderSubject(app,subjBy(VIEW.s));
 if(VIEW.v==="lesson"){const s=subjBy(VIEW.s);return renderLesson(app,s,findLesson(s,VIEW.l))}
 if(VIEW.v==="progress")return renderProgress(app);
}
function topbar(back){
 return `<div class="top">${back?`<button class="back" data-back>→ رجوع</button>`:`<div class="brand">${logo(46)}<span>زمورة سكول 3<small class="gtag">${gradeOf(GRADE()).s}</small></span></div>`}
 <div class="tools"><button class="pill who" data-who title="تغيير المستخدم">${PROF?PROF.avatar:"👤"} ${esc(PROF?PROF.name:"")} 🔄</button><span class="pill" id="starpill">⭐ ${totalStars()}</span><button class="pill" data-sound title="الصوت">${SOUND?"🔊":"🔇"}</button><button class="pill" data-vset title="إعدادات الصوت">⚙️</button><button class="pill" data-prog>🏆 تقدّمي</button></div></div>`;
}
function bindTop(app,backFn){
 const b=app.querySelector("[data-back]");if(b)b.onclick=backFn;
 const sb=app.querySelector("[data-sound]");sb.onclick=()=>{SOUND=!SOUND;ST.sound=SOUND;save();if(!SOUND)hush();sb.textContent=SOUND?"🔊":"🔇"};
 app.querySelector("[data-prog]").onclick=()=>go({v:"progress"});
 const wb=app.querySelector("[data-who]");if(wb)wb.onclick=whoModal;
 const vs=app.querySelector("[data-vset]");if(vs)vs.onclick=voiceSettings;
}
function renderHome(app){
 const tips=["نظّم وقتك بجدول مراجعة أسبوعيّ 🗓️","راجع دروسك قبل الفرض بأيّام 📅","لخّص كلّ درس في بطاقة صغيرة 🗂️","نَم مبكّراً، فالنوم يثبّت المعلومات 😴","قلّل وقت الشاشة وزِد وقت القراءة 📖","اسأل أستاذك عمّا لم تفهمه ✋"];
 const SS=subjs(),gr=gradeOf(GRADE());document.body.classList.toggle("young",GRADE()==="0");
 const n=SS.reduce((a,s)=>a+s.units.reduce((b,u)=>b+u.lessons.length,0),0);
 app.innerHTML=topbar()+`<div class="hero"><div class="big">${logo(110)}</div><div><h1>مرحباً يا ${esc(ST.name||"بطل")}! 👋</h1><p>أهلاً بك في <b>زمورة سكول 3</b>، مدرستك لـ<b>${gr.n==="التحضيري"?"القسم التحضيري":gr.n}</b>. ترافقك روفيدة في كلّ الموادّ حسب منهاج وزارة التربية الوطنية${GRADE()==="0"?"، بالصور والأصوات والألعاب":"، فصلاً فصلاً ومقطعاً مقطعاً"}. اختر مادّة ولنتعلّم ونلعب معاً!</p><span class="tip">💡 ${rand(tips)} · ${n} درساً</span></div></div>
 ${SS.length?"":`<div class="soon"><div class="res">🚧</div><h2>دروس ${gr.n} قيد الإعداد</h2><p>نبنيها الآن قسماً قسماً حسب المنهاج الرسمي. يمكنك مؤقتاً اختيار قسم آخر.</p><button class="cbtn main" id="chg">🔄 تغيير القسم أو المستخدم</button></div>`}
 <h2 class="sec">📚 موادّي الدراسية</h2>
 <div class="grid">${SS.map(s=>`<button class="subj" style="--c:${s.color}" data-s="${s.id}"><div class="ic">${s.icon}</div><h3>${s.name}</h3><small>${s.units.reduce((a,u)=>a+u.lessons.length,0)} درساً</small><div class="bar"><i style="width:${subjProgress(s)}%"></i></div></button>`).join("")}</div>`;
 bindTop(app);const cg=$("#chg");if(cg)cg.onclick=whoModal;
 app.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>go({v:"subject",s:b.dataset.s}));
}
function renderSubject(app,s){
 const term=ST.term[s.id]||1;
 const units=s.units.map((u,ui)=>({u,ui})).filter(x=>x.u.term===term);
 const row=(l,i)=>`<button class="lesson ${l.review?"review":""}" style="--c:${s.color}" data-l="${l.id}"><span class="num">${l.review?"🔁":i+1}</span><span class="lic">${l.icon}</span><span class="lt"><span dir="auto">${l.title}${l.kind?`<span class="kind">${l.kind}</span>`:""}</span><small>${ST.watched[l.id]?"🎬 ✅ ":"🎬 "} · ${ST.games[l.id]?"🎮 ✅":"🎮"}</small></span><span class="st">${starsHtml(lStars(l))}</span></button>`;
 app.innerHTML=topbar(true)+`<div class="shead" style="--c:${s.color}"><div class="ic">${s.icon}</div><div><h1>${s.name}</h1><p>${s.desc}</p></div></div>
 <div class="terms" style="--c:${s.color}">${TERMS.map((t,i)=>`<button data-term="${i+1}" class="${term===i+1?"on":""}">${t}</button>`).join("")}</div>
 ${units.length?units.map(({u})=>`<div class="unit" style="--c:${s.color}"><h2><span class="ub">${u.t.split(":")[0]}</span>${u.t.split(":").slice(1).join(":")}</h2><div class="lessons">${u.lessons.map(row).join("")}${row(u.review,0)}</div></div>`).join(""):`<p class="note">لا توجد دروس في هذا الفصل.</p>`}`;
 bindTop(app,()=>go({v:"home"}));
 app.querySelectorAll("[data-term]").forEach(b=>b.onclick=()=>{ST.term[s.id]=+b.dataset.term;save();render()});
 app.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>go({v:"lesson",s:s.id,l:b.dataset.l,tab:"video"}));
}
function renderLesson(app,s,l){
 const tabs=[["video","🎬 شاهد"],["learn","📘 تعلّم"],["quiz","✏️ تمرّن"],["game","🎮 العب"]];
 app.innerHTML=topbar(true)+`<div class="lhead" style="--c:${s.color}"><span>${l.icon}</span><div><small>${s.name} · ${l.unit.t}</small><h1 dir="auto">${l.title}</h1></div></div>
 <div class="tabs" style="--c:${s.color}">${tabs.map(([k,t])=>`<button data-t="${k}" class="${VIEW.tab===k?"on":""}">${t}</button>`).join("")}</div>
 <div id="pane" style="--c:${s.color}"></div>
 <div class="row" style="margin-top:22px" id="lnav"></div>`;
 bindTop(app,()=>go({v:"subject",s:s.id}));
 app.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>{TOKEN++;hush();VIEW.tab=b.dataset.t;app.querySelectorAll("[data-t]").forEach(x=>x.classList.toggle("on",x===b));showTab(s,l)});
 const ls=allLessons(s),idx=ls.indexOf(l),nav=$("#lnav");
 if(idx>0)nav.insertAdjacentHTML("beforeend",`<button class="cbtn" id="prevL">→ الدرس السابق</button>`);
 if(idx<ls.length-1)nav.insertAdjacentHTML("beforeend",`<button class="cbtn" id="nextL">الدرس التالي ←</button>`);
 const p=$("#prevL"),n=$("#nextL");
 if(p)p.onclick=()=>{const t=ls[idx-1];ST.term[s.id]=t.unit.term;go({v:"lesson",s:s.id,l:t.id,tab:"video"})};
 if(n)n.onclick=()=>{const t=ls[idx+1];ST.term[s.id]=t.unit.term;go({v:"lesson",s:s.id,l:t.id,tab:"video"})};
 showTab(s,l);
}
function showTab(s,l){const p=$("#pane");p.className="pane";void p.offsetWidth;({video:paneVideo,learn:paneLearn,quiz:paneQuiz,game:paneGame})[VIEW.tab||"video"](p,s,l)}
function nextTab(t){const b=document.querySelector(`[data-t="${t}"]`);if(b)b.click();window.scrollTo({top:0,behavior:"smooth"})}

/* المشاهد المتحرّكة تُبنى من بطاقات الدرس */
function scenesOf(s,l){
 const sc=[];
 const intro=s.lang==="ar"?"درس اليوم: "+l.title:l.title;
 sc.push([l.icon,intro,s.lang!=="ar"?"هيّا نتعلّم معاً":""]);
 l.cards.forEach(c=>{
  if(l.kind==="قراءة"&&c===l.cards[0]){
   (c[2].match(/[^.!؟?]+[.!؟?]*/g)||[c[2]]).map(x=>x.trim()).filter(Boolean).forEach(sen=>sc.push([c[0],sen]));
  }else if(s.lang==="ar"){if(VISRE.test(c[2]))sc.push([c[0],c[1],"",c[2].replace(/<details[\s\S]*?<\/details>/g,""),c[1]+". "+speakable(c[2])]);else sc.push([c[0],c[1]+": "+speakable(c[2])])}
  else sc.push([c[0],c[1],strip(c[2])]);
 });
 sc.push(["⭐",s.lang==="ar"?"أحسنت! الآن راجع الشرح ثم حلّ التمارين.":"Bravo! Well done!",s.lang!=="ar"?"أحسنت! انتقل إلى التمارين":""]);
 return sc;
}
function paneVideo(p,s,l){
 const sc=scenesOf(s,l);let i=-1,playing=false,ended=false;
 p.innerHTML=`<div class="stage"><div class="scene" id="scene"></div><div class="tv-owl" id="tvowl">${logo(64)}</div><div class="vbar"><i id="vprog"></i></div></div>
 <div class="vctrl"><button class="cbtn" id="vprev">→ السابق</button><button class="cbtn main" id="vplay">▶ شغّل الدرس</button><button class="cbtn" id="vnext">التالي ←</button></div>
 <p class="hint" id="vhint"></p>`;
 const scene=$("#scene",p),prog=$("#vprog",p),play=$("#vplay",p),ow=$("#tvowl",p),hint=$("#vhint",p);
 scene.innerHTML=`<div class="em"><span>${l.icon}</span></div><div class="cap" dir="auto">${l.title}</div><div class="sub">اضغط ▶ لمشاهدة الدرس مع المعلّم</div>`;
 function show(n){i=Math.max(0,Math.min(sc.length-1,n));const [e,t,sub,vis]=sc[i];scene.parentNode.classList.toggle("tall",!!vis);if(vis){scene.innerHTML=`<div class="cap vcap" dir="auto">${e} ${t}</div><div class="vis" dir="auto">${vis}</div>`;prog.style.width=((i+1)/sc.length*100)+"%";return}
  scene.innerHTML=`<div class="em">${String(e).split(" ").map((x,k)=>`<span style="animation-delay:${k*0.18}s,${0.6+k*0.18}s">${x}</span>`).join("")}</div><div class="cap" dir="auto" style="${t.length>90?"font-size:clamp(16px,2.4vw,22px)":""}">${t}</div>${sub?`<div class="sub">${sub}</div>`:""}`;
  prog.style.width=((i+1)/sc.length*100)+"%";}
 async function checkVoice(){await voicesReady();hint.innerHTML=(SOUND&&"speechSynthesis" in window&&!voiceFor(s.lang))?`ℹ️ لا يوجد صوت ${LNAME[s.lang]||""} في هذا المتصفّح، لذلك يُعرض الدرس مكتوباً. <button class="pill" id="vh">كيف أُفعّل الصوت؟</button>`:"";const b=$("#vh",p);if(b)b.onclick=()=>voiceHelp(s.lang)}
 async function run(from){
  const tk=++TOKEN;hush();playing=true;ended=false;play.textContent="⏸ إيقاف مؤقّت";checkVoice();
  for(let k=from;k<sc.length;k++){
   if(TOKEN!==tk)return;show(k);ow.classList.add("talk");
   const ok=await say(sc[k][4]||sc[k][1],s.lang);ow.classList.remove("talk");
   if(TOKEN!==tk)return;await wait(ok?(sc[k][3]?1600:800):Math.max(3000,strip(sc[k][4]||sc[k][1]).length*80));
  }
  if(TOKEN!==tk)return;playing=false;ended=true;ST.watched[l.id]=1;save();
  scene.innerHTML=`<div class="em"><span>🎉</span></div><div class="cap">أحسنت! انتهى الفيديو</div><button class="cbtn main" id="gonext" style="margin-top:12px">📘 انتقل إلى الشرح</button>`;
  $("#gonext",p).onclick=()=>nextTab("learn");play.textContent="🔁 أعد المشاهدة";owl(rand(PRAISE));
 }
 function stop(){TOKEN++;hush();playing=false;ow.classList.remove("talk");play.textContent="▶ تابع"}
 play.onclick=()=>{if(playing)stop();else run(ended||i<0?0:i)};
 $("#vprev",p).onclick=()=>{const w=playing;stop();show(i-1);if(w)run(i)};
 $("#vnext",p).onclick=()=>{const w=playing;stop();show(i+1);if(w)run(i)};
}
function paneLearn(p,s,l){
 let html="";let cards=l.cards;
 if(l.kind==="قراءة"&&cards.length){const c=cards[0];html+=`<div class="textbox"><h3>${c[0]} ${c[1]}</h3><div dir="auto">${c[2]}</div><button class="spk" id="readall" style="margin-top:8px">🔊 اقرأ لي النص</button></div>`;cards=cards.slice(1)}
 html+=`<div class="cards">${cards.map(([e,h,t],k)=>`<div class="lcard" style="animation-delay:${k*0.1}s"><div class="lem">${e}</div><h3 dir="${DIR(h)}">${bidi(h)}</h3><div class="lp" dir="${DIR(t)}">${bidi(t)}</div><button class="spk" data-k="${k}">🔊 استمع</button></div>`).join("")}</div>
 <div class="center"><button class="cbtn main" id="toquiz">✏️ هيّا نتمرّن!</button></div>`;
 if(l.kind==="قراءة")html+=`<p class="note">📖 نص مشابه لنص الكتاب كتبه زمورة سكول بأسلوبه للتدرّب على القراءة والفهم.</p>`;
 p.innerHTML=html;
 const ra=$("#readall",p);if(ra)ra.onclick=()=>{if(ra.dataset.on){hush();ra.dataset.on="";ra.textContent="🔊 اقرأ لي النص";return}ra.dataset.on=1;ra.textContent="⏹ أوقف القراءة";say(l.cards[0][2],s.lang).then(()=>{ra.dataset.on="";ra.textContent="🔊 اقرأ لي النص"})};
 p.querySelectorAll(".lcard .spk").forEach(b=>b.onclick=()=>{const [,h,t]=cards[b.dataset.k];const txt=s.lang==="ar"?h+". "+speakable(t):h;say(txt,s.lang)});
 $("#toquiz",p).onclick=()=>nextTab("quiz");
}
function paneQuiz(p,s,l){
 const qs=buildQuiz(l);let k=0,score=0;
 if(!qs.length){p.innerHTML=`<div class="qbox center"><p>هذا الدرس نشاط عملي، انتقل إلى اللعبة 🎮</p><button class="cbtn main" id="togame">🎮 العب</button></div>`;$("#togame",p).onclick=()=>nextTab("game");return}
 function ask(){
  if(k>=qs.length)return end();const it=qs[k];
  p.innerHTML=`<div class="qbox"><div class="qtop"><span>السؤال ${k+1} من ${qs.length}</span><span>⭐ ${score}</span></div><div class="bar"><i style="width:${k/qs.length*100}%"></i></div>
  <h2 class="qq" dir="${DIR(it.q)}">${bidi(it.q)} ${it.sp?`<button class="spk" id="qsp">🔊 استمع</button>`:""}</h2>
  <div class="opts">${it.opts.map((o,j)=>`<button class="opt" data-j="${j}" dir="${DIR(o)}">${bidi(o)}</button>`).join("")}</div><div id="fb"></div></div>`;
  if(it.sp){const f=()=>say(it.sp,s.lang);$("#qsp",p).onclick=f;f()}else if(s.young){say(speakable(it.q),s.lang)}
  p.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{
   const good=it.opts[b.dataset.j]===it.ans;
   p.querySelectorAll(".opt").forEach(x=>{x.disabled=true;if(it.opts[x.dataset.j]===it.ans)x.classList.add("ok")});
   if(good){score++;tone(true);owl(rand(PRAISE))}else{b.classList.add("bad");tone(false);owl(rand(TRY))}
   $("#fb",p).innerHTML=`<div class="fb ${good?"g":"b"}">${good?"✅ إجابة صحيحة!":`❌ الإجابة الصحيحة: <bdi>${it.ans}</bdi>`}</div><button class="cbtn main" id="qn">${k+1<qs.length?"السؤال التالي ←":"اعرض النتيجة 🏁"}</button>`;
   $("#qn",p).onclick=()=>{k++;ask()};
  });
 }
 function end(){
  const r=score/qs.length,st=r>=0.9?3:r>=0.6?2:r>0?1:0;
  if(st>(ST.stars[l.id]||0)){ST.stars[l.id]=st;save()}
  if(st>=2)party();
  p.innerHTML=`<div class="qbox center"><div class="res">${["💪","👍","🥈","🏆"][st]}</div><h2>نتيجتك: ${score} من ${qs.length}</h2><div class="bigstars">${starsHtml(st)}</div><p>${st===3?"ممتاز! أنت بطل حقيقي!":st===2?"جيّد جداً! واصل التقدّم.":"لا بأس، شاهد الدرس مرّة أخرى ثم حاول من جديد."}</p><div class="row"><button class="cbtn" id="again">🔁 ${typeof l.quiz==="string"||l.review?"أسئلة جديدة":"أعد المحاولة"}</button><button class="cbtn main" id="togame">🎮 هيّا نلعب!</button></div></div>`;
  $("#again",p).onclick=()=>paneQuiz(p,s,l);$("#togame",p).onclick=()=>nextTab("game");
  const sp=$("#starpill");if(sp)sp.textContent="⭐ "+totalStars();
 }
 ask();
}

/* الألعاب */
const GTITLE={m:"🃏 لعبة الذاكرة: اقلب البطاقات وطابِق كل زوج",x:"🔗 لعبة التوصيل: اضغط على بطاقة ثم على ما يناسبها",s:"🧺 لعبة التصنيف: ضع كل بطاقة في السلّة المناسبة",o:"🔢 لعبة الترتيب: اضغط على البطاقات بالترتيب الصحيح",r:"⚡ سباق النجوم: أجب عن 6 أسئلة صحيحة قبل نهاية الوقت!",times:"⚡ تحدّي جدول الضرب: أجب بسرعة!",b:"🎈 فرقع البالون الذي يحمل الإجابة الصحيحة قبل أن يطير!",tf:"✅❌ صحيح أم خطأ؟ احكم بسرعة!",k:"🚀 أوصل الصاروخ إلى القمر بالإجابات الصحيحة",w:"🧩 ركّب الكلمة: اضغط على الحروف بالترتيب الصحيح"};
const GCARD={m:["🃏","لعبة الذاكرة"],x:["🔗","التوصيل"],s:["🧺","التصنيف"],o:["🔢","الترتيب"],times:["✖️","تحدّي الضرب"],r:["⚡","سباق النجوم"],b:["🎈","البالونات"],tf:["✅","صحيح أم خطأ"],k:["🚀","الصاروخ"],w:["🧩","ركّب الكلمة"]};
const hasQuiz=l=>typeof l.quiz==="string"||(l.quiz&&l.quiz.length>=2);
const untash=t=>String(t).replace(/[ً-ْٰـ]/g,"");
function wordBank(s,l){
 const out=[],seen={};
 const add=(w,h)=>{w=untash(strip(w)).trim();if(s.lang!=="ar")w=w.toLowerCase();
  const ok=s.lang==="ar"?/^[ء-ي]{3,8}$/.test(w):/^[a-zàâçéèêëîïôûùüœ]{3,9}$/.test(w);
  if(ok&&!seen[w]){seen[w]=1;out.push({w,h:strip(h)})}};
 if(Array.isArray(l.quiz))l.quiz.forEach(q=>add(q[1][0],q[0]));
 const g=l.game;if(g&&(g[0]==="m"||g[0]==="x"))g[1].forEach(([a,b])=>{add(a,b);add(b,a)});
 if(g&&g[0]==="s")g[2].forEach(([it,c])=>add(it,"من مجموعة: "+g[1][c]));
 return out;
}
function gameList(s,l){
 const L=[];if(l.game&&l.game[0]!=="r")L.push(l.game[0]);
 if(hasQuiz(l)){L.push("b","k","tf","r")}
 if(wordBank(s,l).length>=3)L.push("w");
 if(!L.length)L.push("r");
 return L;
}
function paneGame(p,s,l,pick){
 const list=gameList(s,l);
 if(!pick){
  p.innerHTML=`<div class="gbox"><h2 class="gt">🎮 اختر لعبتك</h2><div class="gmenu">${list.map(t=>`<button class="gcard ${ST.games[l.id+":"+t]?"done":""}" data-g="${t}"><span class="gi">${GCARD[t][0]}</span>${GCARD[t][1]}<small>${ST.games[l.id+":"+t]?"✅ فزت بها":"العب الآن"}</small></button>`).join("")}</div></div>`;
  p.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>{TOKEN++;hush();paneGame(p,s,l,b.dataset.g)});
  return;
 }
 const t=pick,g=l.game||["r"];
 const prompt=t==="o"?g[1]:"";
 p.innerHTML=`<div class="gbox">${list.length>1?`<button class="cbtn gback" id="gmenu">→ كلّ الألعاب</button>`:""}<h2 class="gt">${GTITLE[t]}</h2>${prompt?`<p class="gq" dir="auto">${prompt}</p>`:""}<div id="gArea"></div></div>`;
 const gm=$("#gmenu",p);if(gm)gm.onclick=()=>{TOKEN++;hush();paneGame(p,s,l)};
 const area=$("#gArea",p);
 const again=()=>paneGame(p,s,l,t);
 const win=extra=>{ST.games[l.id]=1;ST.games[l.id+":"+t]=1;save();party();tone(true);
  const others=list.filter(x=>x!==t&&!ST.games[l.id+":"+x]);
  area.innerHTML=`<div class="center winbox"><div class="res">🏆</div><h2>فزت! أحسنت يا ${esc(ST.name||"بطل")}</h2>${extra?`<p>${extra}</p>`:""}<div class="row"><button class="cbtn" id="replay">🔁 العب مرّة أخرى</button>${others.length?`<button class="cbtn main" id="nextg">${GCARD[others[0]][0]} العب: ${GCARD[others[0]][1]}</button>`:""}<button class="cbtn" id="back2">📚 الدروس</button></div></div>`;
  $("#replay",p).onclick=again;$("#back2",p).onclick=()=>go({v:"subject",s:s.id});const ng=$("#nextg",p);if(ng)ng.onclick=()=>paneGame(p,s,l,others[0])};
 if(t==="m")gMemory(area,s,g[1],win);
 else if(t==="x")gMatch(area,s,g[1],win);
 else if(t==="s")gSort(area,s,g[1],g[2],win);
 else if(t==="o")gOrder(area,s,g[2],win);
 else if(t==="times")gTimes(area,s,win);
 else if(t==="b")gBalloons(area,s,l,win,again);
 else if(t==="tf")gTF(area,s,l,win,again);
 else if(t==="k")gRocket(area,s,l,win);
 else if(t==="w")gWord(area,s,l,win);
 else gRace(area,s,l,win,again);
}
function lossBox(box,msg,score,goal,retry){box.innerHTML=`<div class="center winbox"><div class="res">💪</div><h2>${msg}</h2><p>جمعت ${score} من ${goal}. حاول مرّة أخرى!</p><button class="cbtn main" id="rt">🔁 العب من جديد</button></div>`;$("#rt",box).onclick=retry}
function gBalloons(box,s,l,win,retry){
 const GOAL=6,COLORS=["#ef4444","#f59e0b","#22c55e","#3b82f6","#a855f7","#ec4899"];let lives=3,score=0,bank=[],tk=TOKEN;
 const next=()=>{if(!bank.length)bank=buildQuiz(l,8);return bank.shift()};
 function round(){
  if(tk!==TOKEN||!document.body.contains(box))return;
  const it=next();let settled=false;
  const opts=it.opts.slice(0,4);if(!opts.includes(it.ans))opts[0]=it.ans;
  box.innerHTML=`<div class="race-top"><span>⭐ ${score} / ${GOAL}</span><span class="lives">${"❤️".repeat(lives)}${"🤍".repeat(3-lives)}</span></div><h2 class="qq" dir="auto">${it.q}</h2><div class="sky" id="sky"></div>`;
  if(it.sp)say(it.sp,s.lang);
  const sky=$("#sky",box),W=sky.clientWidth||600,n=opts.length,slot=W/n;
  shuffle(opts).forEach((o,k)=>{const b=document.createElement("button");b.className="balloon";b.setAttribute("dir","auto");b.innerHTML=o;
   b.style.left=Math.max(4,k*slot+(slot-118)/2+(Math.random()*20-10))+"px";b.style.background=COLORS[(k+score)%COLORS.length];
   b.style.setProperty("--d",(8+Math.random()*2.5)+"s");b.style.animationDelay=(k*0.35)+"s";
   b.onclick=()=>{if(settled)return;
    if(o===it.ans){settled=true;b.classList.add("pop");score++;tone(true);owl(rand(PRAISE));setTimeout(()=>{if(score>=GOAL)win("فرقعت كلّ البالونات الصحيحة!");else round()},500)}
    else{b.classList.add("pop");tone(false);lives--;owl(rand(TRY));if(lives<=0){settled=true;setTimeout(()=>lossBox(box,"انتهت المحاولات",score,GOAL,retry),500)}}};
   if(o===it.ans)b.addEventListener("animationend",e=>{if(e.animationName!=="rise"||settled)return;settled=true;lives--;tone(false);owl("طار البالون الصحيح! 🎈");
    setTimeout(()=>{if(lives<=0)lossBox(box,"طارت البالونات!",score,GOAL,retry);else round()},400)});
   sky.appendChild(b)});
 }
 round();
}
function gTF(box,s,l,win,retry){
 const N=8,NEED=6;let k=0,score=0,bank=[],tk=TOKEN,timer=null;
 const next=()=>{if(!bank.length)bank=buildQuiz(l,10);return bank.shift()};
 function ask(){
  clearInterval(timer);if(tk!==TOKEN||!document.body.contains(box))return;
  if(k>=N){if(score>=NEED)win(`حكمت صحيحاً على ${score} من ${N}`);else lossBox(box,"تحتاج إلى "+NEED+" إجابات صحيحة",score,N,retry);return}
  const it=next(),truth=Math.random()<.5,wrong=it.opts.filter(o=>o!==it.ans),shown=truth||!wrong.length?it.ans:rand(wrong),real=shown===it.ans;
  box.innerHTML=`<div class="race-top"><span>${k+1} / ${N}</span><span>✅ ${score}</span></div><div class="tbar"><i id="tb" style="width:100%"></i></div>
  <div class="tfq" dir="auto">${it.q}<br><span class="ans">← ${shown}</span></div><div class="tfbtns"><button class="t" data-v="1">✅ صحيح</button><button class="f" data-v="0">❌ خطأ</button></div><div id="fb"></div>`;
  let left=100,done=false;const tb=$("#tb",box);
  const answer=v=>{if(done)return;done=true;clearInterval(timer);const ok=v===real;
   if(ok){score++;tone(true)}else tone(false);
   $("#fb",box).innerHTML=`<div class="fb ${ok?"g":"b"}">${ok?"✅ أصبت!":v===null?"⏰ انتهى الوقت!":"❌ لا!"} الإجابة الصحيحة: <bdi>${it.ans}</bdi></div>`;
   setTimeout(()=>{k++;ask()},ok?900:1800)};
  box.querySelectorAll(".tfbtns button").forEach(b=>b.onclick=()=>answer(b.dataset.v==="1"));
  timer=setInterval(()=>{if(tk!==TOKEN||!document.body.contains(box))return clearInterval(timer);left-=1;tb.style.width=left+"%";if(left<=0)answer(null)},120);
 }
 ask();
}
function gRocket(box,s,l,win){
 const GOAL=8;let score=0,bank=[];
 const next=()=>{if(!bank.length)bank=buildQuiz(l,8);return bank.shift()};
 box.innerHTML=`<div class="rocketwrap"><div class="track"><div class="stars"></div><span class="moon">🌕</span><span class="rk" id="rk" style="bottom:4px">🚀</span></div><div class="rq" id="rq"></div></div>`;
 const rk=$("#rk",box),rq=$("#rq",box);
 const move=()=>{rk.style.bottom=(4+score/GOAL*270)+"px"};
 function ask(){
  const it=next();
  rq.innerHTML=`<div class="race-top"><span>🚀 ${score} / ${GOAL}</span></div><h2 class="qq" dir="auto">${it.q}</h2><div class="opts">${it.opts.map((o,j)=>`<button class="opt" data-j="${j}" dir="auto">${o}</button>`).join("")}</div>`;
  if(it.sp)say(it.sp,s.lang);
  rq.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{
   const ok=it.opts[b.dataset.j]===it.ans;rq.querySelectorAll(".opt").forEach(x=>{x.disabled=true;if(it.opts[x.dataset.j]===it.ans)x.classList.add("ok")});
   if(ok){score++;tone(true);move()}else{b.classList.add("bad");tone(false);rk.classList.add("shake");setTimeout(()=>rk.classList.remove("shake"),500)}
   setTimeout(()=>{if(score>=GOAL)win("وصل صاروخك إلى القمر! 🌕");else ask()},ok?700:1400);
  });
 }
 ask();
}
function gWord(box,s,l,win){
 const words=shuffle(wordBank(s,l)).slice(0,4);let k=0;
 box.style.setProperty("--dir",s.lang==="ar"?"rtl":"ltr");
 function show(){
  if(k>=words.length)return win("ركّبت كلّ الكلمات!");
  const {w,h}=words[k],letters=[...w];let pos=0;
  let order=shuffle(letters.map((c,i)=>({c,i})));if(order.every((x,j)=>x.i===j))order.reverse();
  box.innerHTML=`<div class="race-top"><span>🧩 ${k+1} / ${words.length}</span></div><div class="whint" dir="auto">💡 ${h}</div>
  <div class="wslots" id="ws">${letters.map(()=>"<span></span>").join("")}</div><div class="wletters" dir="ltr">${order.map((x,j)=>`<button data-j="${j}">${x.c}</button>`).join("")}</div>
  <div class="center" style="margin-top:12px"><button class="pill" id="wsay">🔊 استمع للكلمة</button></div>`;
  $("#wsay",box).onclick=()=>say(w,s.lang);
  const slots=box.querySelectorAll("#ws span");
  box.querySelectorAll(".wletters button").forEach(b=>b.onclick=()=>{
   const x=order[b.dataset.j];
   if(x.c===letters[pos]){slots[pos].textContent=x.c;b.classList.add("used");pos++;tone(true);
    if(pos===letters.length){box.querySelector("#ws").outerHTML=`<div class="wword" dir="auto">${w} ✅</div>`;say(w,s.lang);setTimeout(()=>{k++;show()},1300)}}
   else{tone(false);b.classList.add("shake");setTimeout(()=>b.classList.remove("shake"),500)}
  });
 }
 show();
}
function gMemory(box,s,pairs,win){
 const cards=shuffle(pairs.flatMap((pr,i)=>[{t:pr[0],id:i},{t:pr[1],id:i}]));
 box.innerHTML=`<div class="mem">${cards.map((c,j)=>`<button class="mc" data-j="${j}"><span class="f">❓</span><span class="b" dir="auto">${c.t}</span></button>`).join("")}</div>`;
 let open=[],lock=false,done=0;
 box.querySelectorAll(".mc").forEach(b=>b.onclick=()=>{
  if(lock||b.classList.contains("up"))return;b.classList.add("up");speakWord(cards[b.dataset.j].t,s);open.push(b);
  if(open.length===2){lock=true;const [a,c]=open;
   if(cards[a.dataset.j].id===cards[c.dataset.j].id){setTimeout(()=>{a.classList.add("ok");c.classList.add("ok");tone(true);open=[];lock=false;if(++done===pairs.length)setTimeout(win,500)},350)}
   else{setTimeout(()=>{a.classList.remove("up");c.classList.remove("up");open=[];lock=false},950)}}
 });
}
function gMatch(box,s,pairs,win){
 const L=shuffle(pairs.map((x,i)=>({t:x[0],i}))),R=shuffle(pairs.map((x,i)=>({t:x[1],i})));
 const btn=(x,side)=>`<button class="mi" data-side="${side}" data-i="${x.i}" dir="auto">${x.t}</button>`;
 box.innerHTML=`<div class="match"><div class="col">${L.map(x=>btn(x,"L")).join("")}</div><div class="col">${R.map(x=>btn(x,"R")).join("")}</div></div>`;
 let sel=null,done=0;
 box.querySelectorAll(".mi").forEach(b=>b.onclick=()=>{
  if(b.classList.contains("ok"))return;speakWord(b.textContent,s);
  if(!sel||sel.dataset.side===b.dataset.side){if(sel)sel.classList.remove("sel");sel=b;b.classList.add("sel");return}
  if(sel.dataset.i===b.dataset.i){sel.classList.remove("sel");sel.classList.add("ok");b.classList.add("ok");tone(true);sel=null;if(++done===pairs.length)setTimeout(win,500)}
  else{tone(false);const a=sel;[a,b].forEach(x=>{x.classList.add("shake");setTimeout(()=>x.classList.remove("shake"),500)});a.classList.remove("sel");sel=null;owl(rand(TRY))}
 });
}
function gSort(box,s,cats,items0,win){
 const items=shuffle(items0);let k=0;
 box.innerHTML=`<div class="sortitem" id="si" dir="auto"></div><div class="bins">${cats.map((c,j)=>`<div class="bin"><button class="binb" data-j="${j}">${c}</button><div class="binlist"></div></div>`).join("")}</div>`;
 const si=$("#si",box);
 function show(){if(k>=items.length){setTimeout(win,500);return}si.textContent=items[k][0];si.classList.remove("pop");void si.offsetWidth;si.classList.add("pop");speakWord(items[k][0],s)}
 box.querySelectorAll(".binb").forEach(b=>b.onclick=()=>{
  if(k>=items.length)return;
  if(items[k][1]===+b.dataset.j){tone(true);const t=document.createElement("span");t.className="tag";t.textContent=items[k][0];b.nextElementSibling.appendChild(t);k++;show()}
  else{tone(false);si.classList.add("shake");setTimeout(()=>si.classList.remove("shake"),500);owl(rand(TRY))}
 });
 show();
}
function gOrder(box,s,list,win){
 let items=shuffle(list.map((t,i)=>({t,i})));if(items.every((x,j)=>x.i===j))items=items.reverse();let k=0;
 box.innerHTML=`<div class="answer" id="ans"></div><div class="chips">${items.map(x=>`<button class="chip" data-i="${x.i}" dir="auto">${x.t}</button>`).join("")}</div>`;
 const ans=$("#ans",box);
 box.querySelectorAll(".chip").forEach(b=>b.onclick=()=>{
  if(+b.dataset.i===k){tone(true);b.classList.add("gone");const t=document.createElement("div");t.className="step";t.innerHTML=`<b>${k+1}</b><span dir="auto">${esc(b.textContent)}</span>`;ans.appendChild(t);speakWord(b.textContent,s);if(++k===list.length)setTimeout(win,600)}
  else{tone(false);b.classList.add("shake");setTimeout(()=>b.classList.remove("shake"),500);owl("ليس هذا! فكّر في الترتيب 🤔")}
 });
}
function gTimes(box,s,win){
 let k=0,score=0;const N=10,t0=Date.now();
 function ask(){
  if(k>=N)return win(`أجبت إجابة صحيحة عن ${score} من ${N} في ${Math.round((Date.now()-t0)/1000)} ثانية`);
  const it=makeQ("gen:mul");
  box.innerHTML=`<div class="qtop"><span>${k+1} / ${N}</span><span>✅ ${score}</span></div><div class="times">${it.q.replace(" = ؟","")} = ?</div><div class="opts four">${it.opts.map(o=>`<button class="opt" data-v="${o}">${o}</button>`).join("")}</div>`;
  box.querySelectorAll(".opt").forEach(x=>x.onclick=()=>{
   const ok=x.dataset.v===it.ans;box.querySelectorAll(".opt").forEach(y=>y.disabled=true);
   if(ok){score++;tone(true);x.classList.add("ok")}else{tone(false);x.classList.add("bad");box.querySelector(`[data-v="${it.ans}"]`).classList.add("ok")}
   setTimeout(()=>{k++;ask()},ok?650:1400);
  });
 }
 ask();
}
function gRace(box,s,l,win,retry){
 const GOAL=6;let lives=3,score=0,time=75,bank=[],timer=null,over=false;
 const next=()=>{if(!bank.length)bank=buildQuiz(l,8);return bank.shift()};
 function stop(){over=true;clearInterval(timer)}
 function lose(msg){stop();box.innerHTML=`<div class="center winbox"><div class="res">⏰</div><h2>${msg}</h2><p>جمعت ${score} من ${GOAL}. حاول مرّة أخرى!</p><button class="cbtn main" id="rt">🔁 أعد السباق</button></div>`;$("#rt",box).onclick=retry}
 function ask(){
  if(over)return;const it=next();
  box.innerHTML=`<div class="race-top"><span>⏱️ <b id="tm">${time}</b> ث</span><span>⭐ ${score} / ${GOAL}</span><span class="lives">${"❤️".repeat(lives)}${"🤍".repeat(3-lives)}</span></div><div class="bar"><i style="width:${score/GOAL*100}%"></i></div>
  <h2 class="qq" dir="auto">${it.q}</h2><div class="opts">${it.opts.map((o,j)=>`<button class="opt" data-j="${j}" dir="auto">${o}</button>`).join("")}</div>`;
  if(it.sp)say(it.sp,s.lang);
  box.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{
   if(over)return;const ok=it.opts[b.dataset.j]===it.ans;box.querySelectorAll(".opt").forEach(x=>{x.disabled=true;if(it.opts[x.dataset.j]===it.ans)x.classList.add("ok")});
   if(ok){score++;tone(true)}else{lives--;tone(false);b.classList.add("bad")}
   setTimeout(()=>{if(over)return;if(score>=GOAL){stop();win(`أنهيت السباق وبقي لك ${time} ثانية!`)}else if(lives<=0)lose("انتهت المحاولات 💔");else ask()},ok?500:1200);
  });
 }
 timer=setInterval(()=>{if(over)return clearInterval(timer);if(!document.body.contains(box))return stop();time--;const tm=$("#tm",box);if(tm)tm.textContent=time;if(time<=0)lose("انتهى الوقت!")},1000);
 ask();
}

/* التقدّم */
function renderProgress(app){
 app.innerHTML=topbar(true)+`<h1 class="ptitle">🏆 تقدّمي ومكافآتي ${ST.name?"— "+esc(ST.name):""}</h1>
 <div class="pstats"><div class="stat"><b>${totalStars()}</b><span>نجمة</span></div><div class="stat"><b>${Object.keys(ST.watched).length}</b><span>فيديو شاهدته</span></div><div class="stat"><b>${Object.keys(ST.games).length}</b><span>لعبة فزت بها</span></div></div>
 <h2 class="sec">🎖️ أوسمتي <small style="font-size:15px;color:var(--muted)">(تحصل على وسام المادّة عند إتمام 70% منها)</small></h2>
 <div class="badges">${subjs().map(s=>{const pr=subjProgress(s),got=pr>=70;return `<div class="badge ${got?"got":""}" style="--c:${s.color}"><div class="bic">${got?s.icon:"🔒"}</div><b>وسام ${s.name}</b><div class="bar"><i style="width:${pr}%"></i></div><small>${pr}%</small></div>`}).join("")}</div>
 <div class="center" style="margin-top:20px"><button class="cbtn" id="rename">✏️ تعديل ملفّي</button> <button class="cbtn" id="who2">🔄 تغيير المستخدم</button> <button class="cbtn" id="reset">🗑️ مسح التقدّم</button></div><div id="confirm"></div>`;
 bindTop(app,()=>go({v:"home"}));
 $("#rename").onclick=()=>profileForm(PROF);$("#who2").onclick=whoModal;
 $("#reset").onclick=()=>{$("#confirm").innerHTML=`<div class="confirm">هل تريد فعلاً مسح كل النجوم والأوسمة؟<br><button class="cbtn" id="yes">نعم، امسح</button><button class="cbtn" id="no">لا</button></div>`;
  $("#yes").onclick=()=>{ST.stars={};ST.games={};ST.watched={};save();render()};$("#no").onclick=()=>$("#confirm").innerHTML=""};
}
function askName(){profileForm(PROF)}
function useProfile(p){hush();PROF=p;DB.cur=p.id;ST=Object.assign(blankST(),p.st||{});ST.name=p.name;SOUND=ST.sound!==false;save();document.querySelectorAll(".modal").forEach(m=>m.remove());go({v:"home"})}
function whoModal(){
 document.querySelectorAll(".modal").forEach(m=>m.remove());
 const m=document.createElement("div");m.className="modal";
 const stars=p=>Object.values((p.st||{}).stars||{}).reduce((a,b)=>a+b,0);
 m.innerHTML=`<div class="mbox wide"><button class="mx" data-x>✕</button><div class="res">${logo(70)}</div><h2>من يتعلّم الآن؟ 👀</h2>
 <div class="plist">${DB.profiles.map(p=>`<div class="pcard ${PROF&&p.id===PROF.id?"cur":""}"><button class="pmain" data-use="${p.id}"><span class="pav">${p.avatar}</span><b>${esc(p.name)}</b><small>${gradeOf(p.grade).i} ${gradeOf(p.grade).n}</small><small>⭐ ${stars(p)}</small></button><div class="pact"><button data-ed="${p.id}" title="تعديل">✏️</button><button data-del="${p.id}" title="حذف">🗑️</button></div></div>`).join("")}
 <button class="pcard padd" data-add><span class="pav">➕</span><b>تلميذ جديد</b><small>أضف أخاً أو أختاً</small></button></div><div id="pconf"></div></div>`;
 document.body.appendChild(m);
 m.querySelector("[data-x]").onclick=()=>{if(PROF)m.remove()};
 m.querySelectorAll("[data-use]").forEach(b=>b.onclick=()=>useProfile(DB.profiles.find(p=>p.id===b.dataset.use)));
 m.querySelectorAll("[data-ed]").forEach(b=>b.onclick=()=>profileForm(DB.profiles.find(p=>p.id===b.dataset.ed)));
 m.querySelector("[data-add]").onclick=()=>profileForm(null);
 m.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{const p=DB.profiles.find(x=>x.id===b.dataset.del);
  m.querySelector("#pconf").innerHTML=`<div class="confirm">هل تريد حذف ملف <b>${esc(p.name)}</b> وكلّ نجومه؟ لا يمكن التراجع.<br><button class="cbtn" id="pyes">نعم، احذف</button><button class="cbtn" id="pno">لا</button></div>`;
  m.querySelector("#pno").onclick=()=>m.querySelector("#pconf").innerHTML="";
  m.querySelector("#pyes").onclick=()=>{DB.profiles=DB.profiles.filter(x=>x!==p);
   if(PROF===p){PROF=DB.profiles[0]||null;DB.cur=PROF?PROF.id:null;ST=PROF?Object.assign(blankST(),PROF.st):blankST()}
   save();if(!DB.profiles.length){m.remove();profileForm(null);render();return}whoModal();render()}});
}
function profileForm(p){
 document.querySelectorAll(".modal").forEach(m=>m.remove());
 const isNew=!p,first=!DB.profiles.length;
 const av=p?p.avatar:AVATARS[DB.profiles.length%AVATARS.length],gr=p?p.grade:(PROF?PROF.grade:"s1st");
 const m=document.createElement("div");m.className="modal";
 m.innerHTML=`<form class="mbox wide"><div class="res">${logo(80)}</div><h2>${first?"أهلاً بك في زمورة سكول 3! أنا روفيدة":isNew?"تلميذ جديد 🎈":"تعديل الملف ✏️"}</h2><p>ما اسمك؟</p><input id="nm" maxlength="20" placeholder="اكتب الاسم هنا" value="${esc(p?p.name:"")}">
 <button class="cbtn main">${isNew?"هيّا نبدأ! 🚀":"حفظ ✅"}</button>${first?"":`<button type="button" class="cbtn" id="pcancel">إلغاء</button>`}
 <p class="flab">اختر صورتك:</p><div class="avs">${AVATARS.map(a=>`<label><input type="radio" name="av" value="${a}" ${a===av?"checked":""}><span>${a}</span></label>`).join("")}</div>
 <p class="flab">في أيّ قسم تدرس؟</p><div class="grs">${GRADES.map(g=>`<label><input type="radio" name="gr" value="${g.id}" ${g.id===gr?"checked":""}><span>${g.i} ${g.n}${hasGrade(g.id)?"":" <small>(قريباً)</small>"}</span></label>`).join("")}</div></form>`;
 document.body.appendChild(m);
 const c=m.querySelector("#pcancel");if(c)c.onclick=()=>{m.remove();if(!PROF)whoModal()};
 m.querySelector("form").onsubmit=e=>{e.preventDefault();
  const name=m.querySelector("#nm").value.trim()||"بطل",a=(m.querySelector("[name=av]:checked")||{}).value||av,g=(m.querySelector("[name=gr]:checked")||{}).value||gr;
  if(isNew){const np={id:"p"+Date.now()+Math.floor(Math.random()*999),name,avatar:a,grade:g,st:Object.assign(blankST(),{name,voice:ST.voice,rate:ST.rate,sound:ST.sound})};DB.profiles.push(np);useProfile(np)}
  else{p.name=name;p.avatar=a;p.grade=g;if(p===PROF){ST.name=name;save();m.remove();go({v:"home"})}else{p.st=p.st||blankST();p.st.name=name;save();whoModal()}}};
 setTimeout(()=>m.querySelector("#nm").focus(),60);
}
window.appBack=function(){const m=document.querySelector(".modal");if(m){if(!m.querySelector("#nm")||PROF)m.remove();return true}
 if(VIEW.v==="lesson"){go({v:"subject",s:VIEW.s});return true}
 if(VIEW.v!=="home"){go({v:"home"});return true}
 return false};
render();
if(!PROF)profileForm(null);
