(function(){
function $(id){ return document.getElementById(id); }
function esc(s){ return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }
function delay(ms){ return new Promise(function(r){ setTimeout(r,ms); }); }

// ===== Герои и связи =====
var HEROES=[
  {id:"karelin",img:"g-karelin.webp",name:"Александр Карелин",nick:"Русский медведь",feat:"3× ОИ · 9× ЧМ по греко-римской",quote:"Сила без техники — это просто тяжесть. Техника без силы — пустой приём.",era:3},
  {id:"zass",img:"g-zass.webp",name:"Александр Засс",nick:"Железный Самсон",feat:"Силач · изометрия",quote:"Сила живёт не в мышцах, а в связках и сухожилиях.",era:1},
  {id:"sarychev",img:"g-sarychev.webp",name:"Кирилл Сарычев",nick:"Король жима",feat:"Жим 335 кг без экип.",quote:"Жим — это техника. Вес уходит, формат остаётся.",era:4},
  {id:"malanichev",img:"g-malanichev.webp",name:"Андрей Маланичев",nick:"Король тяги",feat:"Сумма 1100 кг RAW",quote:"Тяга — на технику и волю. Не на допинг и экипировку.",era:4},
  {id:"blud",img:"g-blud.webp",name:"Виктор Блуд",nick:"Сила хвата",feat:"Гнул гвозди и ключи",quote:"Хват — это первое, что ощущает мир, когда жмёшь руку.",era:4},
  {id:"yurkovets",img:"g-yurkovets.webp",name:"Никита Юрковец",nick:"Бобруйский Папай",feat:"CoC 3.5 обеими руками",quote:"Рекорды делаются на характере, а не на железе.",era:4},
  {id:"akimbo",img:"g-akimbo.webp",name:"Максим Битаров",nick:"Акимбо",feat:"Звезда армрестлинга",quote:"Пока машешь рукой — тебя слышат. Пока жмёшь — помнят.",era:4},
  {id:"denys",img:"g-denys.webp",name:"Денис Цыпленков",nick:"Машина",feat:"Многократный ЧМ",quote:"Рука помнит каждый захват, что ты сделал честно.",era:4},
  {id:"goga",img:"g-goga.webp",name:"Гога Тупурия",nick:"Король хвата",feat:"Сила хвата",quote:"Сжимай крепче — и мир начнёт слушаться.",era:4},
  {id:"lasha",img:"r-lasha.webp",name:"Лаша Талахадзе",nick:"Грузинский гигант",feat:"Рывок 225 · толчок 267",quote:"Штанга не слышит оправданий. Она слышит технику.",era:4},
  {id:"levan",img:"r-levan.webp",name:"Леван Сагинашвили",nick:"Грузинская акула",feat:"Армрестлинг 4:0",quote:"Захват один, но он должен быть железным.",era:4},
  {id:"john",img:"r-john.webp",name:"Джон Бженк",nick:"Король рук",feat:"ЧМ 20+ лет",quote:"Сильные руки — это репутация, которую не купишь.",era:4},
  {id:"hafthor",img:"r-hafthor.webp",name:"Хафтор Бьёрнссон",nick:"Гора",feat:"Тяга 505 кг",quote:"Каждый килограмм — это сомнение, которое ты поднимаешь.",era:4},
  {id:"eddie",img:"r-eddie.webp",name:"Эдди Холл",nick:"Зверь",feat:"Тяга 500 кг",quote:"Ты не поднимаешь штангу. Ты поднимаешь свой потолок.",era:4},
  {id:"mariusz",img:"r-mariusz.webp",name:"Мариуш Пудзяновски",nick:"Доминик",feat:"5× World's Strongest Man",quote:"Сильнейший человек мира — это тот, кто встаёт после падения.",era:3},
  {id:"mark",img:"r-mark.webp",name:"Марк Феликс",nick:"Сила хвата",feat:"Рекорды хвата",quote:"Хват — честный измеритель характера.",era:4},
  {id:"david",img:"r-david.webp",name:"Дэвид Хорн",nick:"Мастер хвата",feat:"World's Strongest Hands",quote:"Пока держишь — ты в игре.",era:4},
  {id:"jedd",img:"r-jedd.webp",name:"Джедд Джонсон",nick:"Rolla bar",feat:"Многократные рекорды",quote:"Пробуй новое — стань рекордсменом и для себя.",era:4},
  {id:"ray",img:"r-ray.webp",name:"Рэй Уильямс",nick:"Присёд",feat:"Присед 490 без экип.",quote:"Глубокий присед — это диалог с землёй.",era:4},
  {id:"hood",img:"r-hood.webp",name:"Джордж Худ",nick:"Планка",feat:"Планка 8ч 15м",quote:"Статика учит: удержать себя — уже подвиг.",era:3},
  {id:"jordan",img:"r-jordan.webp",name:"Джордан Барроуз",nick:"Борьба",feat:"6× ЧМ по вольной",quote:"Борьба прощает всё, кроме трусости в стойке.",era:4},
  {id:"charles",img:"r-charles.webp",name:"Чарльз Сервицио",nick:"46 001",feat:"46 001 отжимание в 24ч",quote:"Выносливость — это та же сила, только длинная.",era:4},
  {id:"stephen",img:"r-stephen.webp",name:"Стивен Хайленд",nick:"Подтягивания",feat:"Рекорды до 24 часов",quote:"Каждое подтягивание — это связь с небом.",era:4},
  {id:"paul",img:"r-paul.webp",name:"Пол Андерсон",nick:"Легенда",feat:"Силач 1950-х",quote:"Настоящая сила не стареет — она передаётся.",era:2}
];
var BY={}; HEROES.forEach(function(h){ BY[h.id]=h; });

// Связи преемственности: [от, к]
var LINKS=[
  ["zass","mariusz"],["zass","paul"],["zass","hood"],
  ["karelin","jordan"],["karelin","denys"],
  ["mariusz","hafthor"],["mariusz","eddie"],
  ["paul","lasha"],["paul","ray"],["lasha","sarychev"],
  ["mariusz","mark"],["mark","blud"],["blud","yurkovets"],
  ["jedd","goga"],["david","goga"],["levan","akimbo"],["john","denys"],
  ["ray","malanichev"],["hafthor","malanichev"],["eddie","malanichev"],
  ["charles","stephen"],["jordan","goga"]
];

// Цифры для дуэли — игровая условность на основе публичных рекордов
var STATS={
  karelin:{deadlift:200,bench:150,grip:82,pullup:22,arm:95,plank:5},
  zass:{deadlift:220,bench:160,grip:92,pullup:26,arm:88,plank:5},
  sarychev:{deadlift:330,bench:335,grip:86,pullup:15,arm:70,plank:3},
  malanichev:{deadlift:400,bench:230,grip:84,pullup:12,arm:66,plank:3},
  blud:{deadlift:190,bench:150,grip:90,pullup:32,arm:85,plank:4},
  yurkovets:{deadlift:180,bench:140,grip:96,pullup:36,arm:90,plank:5},
  akimbo:{deadlift:170,bench:155,grip:85,pullup:26,arm:93,plank:4},
  denys:{deadlift:175,bench:165,grip:89,pullup:22,arm:97,plank:4},
  goga:{deadlift:195,bench:155,grip:94,pullup:30,arm:88,plank:4},
  lasha:{deadlift:320,bench:210,grip:80,pullup:10,arm:76,plank:3},
  levan:{deadlift:185,bench:165,grip:91,pullup:16,arm:94,plank:3},
  john:{deadlift:175,bench:155,grip:92,pullup:20,arm:96,plank:4},
  hafthor:{deadlift:505,bench:250,grip:88,pullup:18,arm:82,plank:6},
  eddie:{deadlift:500,bench:245,grip:86,pullup:15,arm:80,plank:5},
  mariusz:{deadlift:380,bench:215,grip:84,pullup:26,arm:79,plank:5},
  mark:{deadlift:255,bench:185,grip:95,pullup:26,arm:86,plank:4},
  david:{deadlift:225,bench:175,grip:93,pullup:28,arm:84,plank:4},
  jedd:{deadlift:215,bench:165,grip:92,pullup:30,arm:82,plank:4},
  ray:{deadlift:355,bench:300,grip:81,pullup:10,arm:68,plank:3},
  hood:{deadlift:155,bench:125,grip:72,pullup:15,arm:60,plank:495},
  jordan:{deadlift:205,bench:175,grip:83,pullup:30,arm:90,plank:6},
  charles:{deadlift:145,bench:125,grip:76,pullup:60,arm:66,plank:15},
  stephen:{deadlift:155,bench:135,grip:79,pullup:88,arm:67,plank:12},
  paul:{deadlift:290,bench:205,grip:86,pullup:12,arm:85,plank:4}
};
var DISC=[
  {key:"deadlift",name:"Становая тяга",unit:"кг"},
  {key:"bench",name:"Жим лёжа",unit:"кг"},
  {key:"grip",name:"Сила хвата",unit:"кг"},
  {key:"pullup",name:"Подтягивания",unit:"раз"},
  {key:"arm",name:"Армрестлинг",unit:"очк"},
  {key:"plank",name:"Планка",unit:"мин"}
];

// ===== Звук (Web Audio, без файлов) =====
var AC=null;
function ac(){ if(!AC){ try{ AC=new (window.AudioContext||window.webkitAudioContext)(); }catch(e){} } if(AC&&AC.state==="suspended"){ try{AC.resume();}catch(e){} } return AC; }
function tone(freq,dur,type,gain){
  var a=ac(); if(!a) return;
  var o=a.createOscillator(), g=a.createGain();
  o.type=type||"sine"; o.frequency.value=freq;
  g.gain.value=gain||0.08;
  o.connect(g); g.connect(a.destination);
  var t=a.currentTime;
  g.gain.setValueAtTime(g.gain.value,t);
  g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
  o.start(t); o.stop(t+dur+0.02);
}
function noiseHit(gain){
  var a=ac(); if(!a) return;
  var len=Math.floor(a.sampleRate*0.22);
  var buf=a.createBuffer(1,len,a.sampleRate);
  var d=buf.getChannelData(0);
  for(var i=0;i<len;i++){ d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.5); }
  var src=a.createBufferSource(); src.buffer=buf;
  var g=a.createGain(); g.gain.value=gain||0.22;
  var f=a.createBiquadFilter(); f.type="lowpass"; f.frequency.value=600;
  src.connect(f); f.connect(g); g.connect(a.destination); src.start();
}
function sfxBell(){ tone(880,0.45,"sine",0.10); setTimeout(function(){ tone(1320,0.35,"sine",0.07); },70); }
function sfxHit(){ tone(70,0.28,"sawtooth",0.13); noiseHit(0.18); }
function sfxWin(){ [523,659,784,1046].forEach(function(f,i){ setTimeout(function(){ tone(f,0.35,"triangle",0.09); },i*110); }); }

// ===== 1. Древо преемственности (нативный SVG: портреты + плазменные нити) =====
function buildTorch(){
  var svg=$("torchSvg"); if(!svg) return;
  var NS="http://www.w3.org/2000/svg";
  var W=1200,H=720;
  svg.setAttribute("viewBox","0 0 "+W+" "+H);
  svg.setAttribute("preserveAspectRatio","xMidYMid meet");
  svg.innerHTML="";

  var defs=document.createElementNS(NS,"defs");
  defs.innerHTML=
    "<radialGradient id='haloGrad' cx='50%' cy='50%' r='50%'>"+
      "<stop offset='0%' stop-color='#f2c832' stop-opacity='.55'/>"+
      "<stop offset='100%' stop-color='#f2c832' stop-opacity='0'/></radialGradient>"+
    "<linearGradient id='flowGrad' x1='0' y1='0' x2='1' y2='1'>"+
      "<stop offset='0%' stop-color='#f2c832'/><stop offset='50%' stop-color='#fff4c2'/><stop offset='100%' stop-color='#f2c832'/></linearGradient>"+
    "<linearGradient id='linkGrad' x1='0' y1='0' x2='0' y2='1'>"+
      "<stop offset='0%' stop-color='#f2c832' stop-opacity='.85'/>"+
      "<stop offset='100%' stop-color='#ffd24a' stop-opacity='.25'/></linearGradient>"+
    "<radialGradient id='bgGlow' cx='50%' cy='18%' r='70%'>"+
      "<stop offset='0%' stop-color='#f2c832' stop-opacity='.08'/><stop offset='100%' stop-color='#f2c832' stop-opacity='0'/></radialGradient>"+
    "<clipPath id='clipPrt'><circle cx='0' cy='0' r='42'/></clipPath>"+
    "<filter id='softGlow' x='-70%' y='-70%' width='240%' height='240%'>"+
      "<feGaussianBlur stdDeviation='5' result='b'/><feMerge><feMergeNode in='b'/><feMergeNode in='SourceGraphic'/></feMerge></filter>";
  svg.appendChild(defs);

  var bg=document.createElementNS(NS,"rect");
  bg.setAttribute("x",0); bg.setAttribute("y",0); bg.setAttribute("width",W); bg.setAttribute("height",H);
  bg.setAttribute("fill","url(#bgGlow)");
  svg.appendChild(bg);

  // эры -> ряды
  var pos={}, eras=[[],[],[],[],[]];
  HEROES.forEach(function(h){ eras[h.era-1].push(h.id); });
  var ERAS=[
    {t:"ОСНОВАТЕЛИ · СУХОЖИЛИЯ",y:96},
    {t:"КЛАССИКА · ШТАНГА",y:222},
    {t:"ЭПОХА СИЛЫ",y:348},
    {t:"СОВРЕМЕННОСТЬ · РЕКОРДЫ",y:474},
    {t:"НОВОЕ ПОКОЛЕНИЕ",y:600}
  ];
  ERAS.forEach(function(e,ei){
    var ids=eras[ei], y=e.y;
    var lab=document.createElementNS(NS,"text");
    lab.setAttribute("x",20); lab.setAttribute("y",y-70); lab.setAttribute("class","era-label");
    lab.textContent=e.t;
    svg.appendChild(lab);
    ids.forEach(function(id,i){
      var x = ids.length===1 ? 640 : Math.round(150 + (W-300)*(i)/(ids.length-1));
      pos[id]={x:x,y:y};
    });
  });

  // нити преемственности
  var linkEls={};
  LINKS.forEach(function(l){
    var a=pos[l[0]], b=pos[l[1]]; if(!a||!b) return;
    var path=document.createElementNS(NS,"path");
    var ctrl=Math.abs(a.y-b.y)*0.55+30;
    path.setAttribute("d","M"+a.x+" "+a.y+" C"+a.x+" "+(a.y+ctrl)+","+b.x+" "+(b.y-ctrl)+","+b.x+" "+b.y);
    path.setAttribute("class","link");
    path.setAttribute("stroke","url(#linkGrad)");
    path.setAttribute("data-ids",l[0]+","+l[1]);
    svg.appendChild(path);
    linkEls[l[0]+","+l[1]]=path;
  });

  var R=42;
  HEROES.forEach(function(h){
    var p=pos[h.id]; if(!p) return;
    var g=document.createElementNS(NS,"g");
    g.setAttribute("class","node");
    g.setAttribute("data-id",h.id);
    g.setAttribute("transform","translate("+p.x+","+p.y+")");

    var halo=document.createElementNS(NS,"circle");
    halo.setAttribute("class","halo"); halo.setAttribute("cx",0); halo.setAttribute("cy",0); halo.setAttribute("r",80);
    halo.setAttribute("fill","url(#haloGrad)"); halo.setAttribute("opacity","0");

    var back=document.createElementNS(NS,"circle");
    back.setAttribute("cx",0); back.setAttribute("cy",0); back.setAttribute("r",R);
    back.setAttribute("fill","#10141b"); back.setAttribute("stroke","#2a2f38"); back.setAttribute("stroke-width","1");

    var ini=document.createElementNS(NS,"text");
    ini.setAttribute("x",0); ini.setAttribute("y",6); ini.setAttribute("text-anchor","middle");
    ini.setAttribute("class","ini"); ini.textContent=(h.name.split(" ").map(function(w){return w[0];}).join("")||"?");

    var img=document.createElementNS(NS,"image");
    img.setAttributeNS("http://www.w3.org/1999/xlink","href",h.img);
    img.setAttribute("href",h.img);
    img.setAttribute("x",-R); img.setAttribute("y",-R);
    img.setAttribute("width",R*2); img.setAttribute("height",R*2);
    img.setAttribute("preserveAspectRatio","xMidYMid slice");
    img.setAttribute("clip-path","url(#clipPrt)");
    img.setAttribute("class","prt");

    var ring=document.createElementNS(NS,"circle");
    ring.setAttribute("class","ring"); ring.setAttribute("cx",0); ring.setAttribute("cy",0); ring.setAttribute("r",R);
    ring.setAttribute("fill","none");

    var nm=document.createElementNS(NS,"text");
    nm.setAttribute("class","nname"); nm.setAttribute("x",0); nm.setAttribute("y",R+24); nm.setAttribute("text-anchor","middle");
    nm.textContent=h.nick||h.name;

    var ft=document.createElementNS(NS,"text");
    ft.setAttribute("class","nfeat"); ft.setAttribute("x",0); ft.setAttribute("y",R+40); ft.setAttribute("text-anchor","middle");
    ft.textContent=(h.feat.split("·")[0]||"").trim();

    g.appendChild(halo); g.appendChild(back); g.appendChild(ini); g.appendChild(img); g.appendChild(ring);
    g.appendChild(nm); g.appendChild(ft);
    g.addEventListener("click", function(){ selectNode(h.id); });
    g.addEventListener("mouseenter", function(){ if(!g.classList.contains("active")) g.classList.add("lit"); });
    g.addEventListener("mouseleave", function(){ g.classList.remove("lit"); });
    svg.appendChild(g);
  });

  function flame(a,b){
    var f=document.createElementNS(NS,"circle");
    f.setAttribute("class","flame"); f.setAttribute("r","7");
    f.setAttribute("fill","url(#flowGrad)");
    f.setAttribute("filter","url(#softGlow)");
    svg.appendChild(f);
    var t0=performance.now(), dur=1500;
    (function step(now){
      var t=Math.min(1,(now-t0)/dur), e=t*t*(3-2*t);
      f.setAttribute("cx", a.x+(b.x-a.x)*e);
      f.setAttribute("cy", a.y+(b.y-a.y)*e);
      if(t<1) requestAnimationFrame(step); else f.remove();
    })(t0);
  }

  function selectNode(id){
    svg.querySelectorAll(".node").forEach(function(n){ n.classList.remove("active","lit"); });
    Object.keys(linkEls).forEach(function(k){ linkEls[k].classList.remove("on"); linkEls[k].classList.add("dim"); });
    svg.querySelectorAll(".flame").forEach(function(f){ f.remove(); });
    var active=svg.querySelector(".node[data-id='"+id+"']");
    if(active) active.classList.add("active");
    var rel=[];
    LINKS.forEach(function(l){
      if(l[0]===id||l[1]===id){
        var el=linkEls[l[0]+","+l[1]];
        if(el){ el.classList.remove("dim"); el.classList.add("on"); }
        rel.push(l[0]===id?l[1]:l[0]);
        if(pos[l[0]]&&pos[l[1]]) flame(pos[l[0]],pos[l[1]]);
      }
    });
    var h=BY[id], note=$("torchNote");
    if(h){
      if(rel.length){
        var names=rel.map(function(r){ return BY[r]?(BY[r].nick||BY[r].name):r; }).join(", ");
        note.textContent="«"+h.nick+"» → "+names+" · одна нить, два поколения";
      } else {
        note.textContent="«"+h.nick+"» — корень древа. От него расходятся нити преемственности.";
      }
    }
  }
  window.selectNode=selectNode;
  selectNode("zass");
}
// ===== 2. Шёпот зала =====
function buildWhisper(){
  var grid=$("whisperGrid"); if(!grid) return;
  var synth=window.speechSynthesis;
  var voices=[];
  function loadVoices(){ try{ voices=synth?synth.getVoices():[]; }catch(e){ voices=[]; } }
  if(synth){ loadVoices(); synth.onvoiceschanged=loadVoices; }

  var bubble=$("sbubble"), sAuthor=$("sAuthor"), sText=$("sText");
  var current=null;

  HEROES.forEach(function(h){
    var d=document.createElement("div");
    d.className="whisper"; d.tabIndex=0;
    d.setAttribute("role","button");
    d.setAttribute("aria-label","Голос: "+h.name);
    d.innerHTML='<img src="'+h.img+'" alt="'+esc(h.name)+'" loading="lazy">'+
      '<div class="wcap">'+esc(h.nick)+'<small>'+esc(h.name)+'</small></div>'+
      '<span class="wlens">♪</span>';
    d.addEventListener("click", function(){ speak(h,d); });
    d.addEventListener("keydown", function(e){ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); speak(h,d); } });
    grid.appendChild(d);
  });

  function speak(h,card){
    current=h;
    grid.querySelectorAll(".whisper").forEach(function(c){ c.classList.remove("talking"); });
    if(card) card.classList.add("talking");
    sAuthor.textContent="— «"+h.name+"», "+h.nick;
    sText.textContent="«"+h.quote+"»";
    bubble.classList.add("show");
    if(!synth){ return; }
    synth.cancel();
    var u=new SpeechSynthesisUtterance(h.quote);
    var ru=voices.filter(function(v){ return /ru/i.test(v.lang); })[0];
    if(ru) u.voice=ru;
    u.lang="ru-RU"; u.rate=0.96; u.pitch=0.85;
    u.onend=function(){ if(card) card.classList.remove("talking"); };
    try{ synth.speak(u); }catch(e){}
  }
  $("sReplay").addEventListener("click", function(){ if(current) speak(current); });
  $("sStop").addEventListener("click", function(){ if(synth) synth.cancel(); grid.querySelectorAll(".whisper").forEach(function(c){ c.classList.remove("talking"); }); });
  $("sClose").addEventListener("click", function(){ if(synth) synth.cancel(); bubble.classList.remove("show"); grid.querySelectorAll(".whisper").forEach(function(c){ c.classList.remove("talking"); }); });
}

// ===== 3. Дуэль — полноэкранный бой =====
function buildDuel(){
  var selA=null, selB=null;
  var roster=$("duelRoster");
  if(!roster) return;

  HEROES.forEach(function(h){
    var b=document.createElement("button");
    b.type="button"; b.className="roster-card"; b.setAttribute("data-id",h.id);
    b.innerHTML='<img src="'+h.img+'" alt="" loading="lazy"><span>'+esc(h.nick)+'</span>';
    b.addEventListener("click", function(){ assign(h.id); });
    roster.appendChild(b);
  });

  function bars(id){
    var s=STATS[id]; if(!s) return "";
    return '<div class="st-bars">'+DISC.map(function(d){
      var max={deadlift:505,bench:335,grip:96,pullup:88,arm:97,plank:495}[d.key]||100;
      var pct=Math.max(6,Math.min(100,Math.round(s[d.key]/max*100)));
      return '<div class="st-row"><span>'+esc(d.name.split(" ")[0])+'</span><div class="st-bar"><i style="width:'+pct+'%"></i></div><b>'+s[d.key]+'</b></div>';
    }).join("")+'</div>';
  }
  function slotHtml(id, tag){
    if(!id) return '<div class="slot-inner"><span class="slot-ph">'+tag+'</span></div>';
    var h=BY[id];
    return '<div class="slot-inner"><img src="'+h.img+'" alt="'+esc(h.name)+'">'+
      '<div class="slot-name">'+esc(h.nick)+'</div>'+
      '<div class="slot-sub">'+esc(h.feat)+'</div>'+bars(id)+'</div>';
  }
  function render(){
    $("slotA").innerHTML=slotHtml(selA,"Боец 1");
    $("slotB").innerHTML=slotHtml(selB,"Боец 2");
    $("slotA").classList.toggle("filled", !!selA);
    $("slotB").classList.toggle("filled", !!selB);
    roster.querySelectorAll(".roster-card").forEach(function(c){
      var id=c.getAttribute("data-id");
      c.classList.toggle("pickA", id===selA);
      c.classList.toggle("pickB", id===selB);
    });
    $("duelGo").disabled=!(selA&&selB) || selA===selB;
  }
  function assign(id){
    if(selA===id){ selA=null; }
    else if(selB===id){ selB=null; }
    else if(!selA){ selA=id; }
    else if(!selB){ selB=id; }
    else { selA=selB; selB=id; }
    render();
  }
  $("slotA").addEventListener("click", function(){ if(selA){ selA=null; render(); } });
  $("slotB").addEventListener("click", function(){ if(selB){ selB=null; render(); } });
  $("duelGo").addEventListener("click", function(){ if(selA&&selB&&selA!==selB) startFight(selA,selB); });

  var overlay=$("duelOverlay"), token=0, busy=false;
  function wins(){ try{ return JSON.parse(localStorage.getItem("svm_wins")||"{}"); }catch(e){ return {}; } }
  function addWin(id){ var w=wins(); w[id]=(w[id]||0)+1; try{ localStorage.setItem("svm_wins",JSON.stringify(w)); }catch(e){} }
  function showWins(id){ var w=wins(); return w[id]||0; }

  function confetti(el){
    for(var i=0;i<10;i++){
      var s=document.createElement("span");
      s.className="spark-dot";
      s.style.left=(20+Math.random()*60)+"%";
      s.style.animationDelay=(Math.random()*0.4)+"s";
      el.appendChild(s);
      (function(sp){ setTimeout(function(){ sp.remove(); },1600); })(s);
    }
  }

  function countUp(el,to,dur){
    return new Promise(function(res){
      var t0=Date.now();
      var iv=setInterval(function(){
        var t=Math.min(1,(Date.now()-t0)/dur), e=1-Math.pow(1-t,3);
        el.textContent=Math.round(to*e);
        if(t>=1){ clearInterval(iv); el.textContent=to; res(); }
      },30);
    });
  }

  async function startFight(idA,idB){
    if(busy) return;
    busy=true;
    var my=++token;
    var A=BY[idA], B=BY[idB];
    var sa=STATS[idA], sb=STATS[idB];

    $("afA").src=A.img; $("afA").alt=A.name;
    $("afB").src=B.img; $("afB").alt=B.name;
    $("sfLimg").src=A.img; $("sfLimg").alt=A.name;
    $("sfRimg").src=B.img; $("sfRimg").alt=B.name;
    $("anA").textContent=A.nick; $("anB").textContent=B.nick;
    $("awA").textContent=showWins(A.id); $("awB").textContent=showWins(B.id);
    $("hpA").style.width="100%"; $("hpB").style.width="100%";
    $("sfLval").textContent="—"; $("sfRval").textContent="—";
    $("sfL").classList.remove("champ","hit","active");
    $("sfR").classList.remove("champ","hit","active");
    $("arenaComment").textContent="";
    $("arenaScore").textContent="0 : 0";
    $("arenaBanner").classList.remove("show");
    overlay.classList.add("show");
    overlay.setAttribute("aria-hidden","false");

    var wa=0, wb=0, need=3;
    var pool=DISC.slice();

    await delay(240);
    if(my!==token){ busy=false; return; }
    $("roundNum").textContent="КЛИНЧ";
    $("arenaBanner").textContent="К БОЮ"; $("arenaBanner").classList.add("show");
    sfxBell();
    await delay(900);
    $("arenaBanner").classList.remove("show");

    var round=0;
    while(wa<need && wb<need && round<8){
      if(my!==token){ busy=false; return; }
      round++;
      if(!pool.length) pool=DISC.slice();
      var d=pool.splice(Math.floor(Math.random()*pool.length),1)[0];

      $("roundNum").textContent="РАУНД "+round;
      $("arenaComment").textContent=d.name;
      $("sfLval").textContent="—"; $("sfRval").textContent="—"; sfxBell();

      $("arenaBanner").textContent=d.name.toUpperCase()+" · 3";
      $("arenaBanner").classList.add("show");
      for(var c=3;c>=1;c--){
        if(my!==token){ busy=false; return; }
        $("arenaBanner").textContent=d.name.toUpperCase()+" · "+c;
        tone(440,0.07,"square",0.04);
        await delay(280);
      }
      $("arenaBanner").classList.remove("show");

      var va=Math.max(1, Math.round(sa[d.key]*(0.94+Math.random()*0.12)));
      var vb=Math.max(1, Math.round(sb[d.key]*(0.94+Math.random()*0.12)));
      await Promise.all([countUp($("sfLval"),va,820), countUp($("sfRval"),vb,820)]);
      if(my!==token){ busy=false; return; }
      $("sfLval").textContent=va+" "+d.unit;
      $("sfRval").textContent=vb+" "+d.unit;

      if(va>vb){
        wa++; $("sfL").classList.add("hit"); sfxHit();
        setTimeout(function(){ $("sfL").classList.remove("hit"); },380);
      } else if(vb>va){
        wb++; $("sfR").classList.add("hit"); sfxHit();
        setTimeout(function(){ $("sfR").classList.remove("hit"); },380);
      }
      $("hpA").style.width=Math.max(0,100-(wb/need*100))+"%";
      $("hpB").style.width=Math.max(0,100-(wa/need*100))+"%";
      $("arenaScore").textContent=wa+" : "+wb;
      $("arenaComment").textContent="Счёт: "+wa+" : "+wb;
      await delay(1200);
    }

    if(my!==token){ busy=false; return; }

    var winner = wa>wb ? A : (wb>wa ? B : null);
    if(!winner){
      // решающий раунд: становая
      $("roundNum").textContent="РЕШАЮЩИЙ";
      $("arenaBanner").textContent="СТАНОВАЯ ТЯГА"; $("arenaBanner").classList.add("show");
      await delay(700);
      var va2=Math.round(sa.deadlift*(0.95+Math.random()*0.1));
      var vb2=Math.round(sb.deadlift*(0.95+Math.random()*0.1));
      await Promise.all([countUp($("sfLval"),va2,800), countUp($("sfRval"),vb2,800)]);
      $("sfLval").textContent=va2+" кг"; $("sfRval").textContent=vb2+" кг";
      winner = va2>=vb2 ? A : B;
    }

    $("roundNum").textContent="ФИНАЛ";
    $("arenaBanner").textContent="ПОБЕДИТЕЛЬ: "+winner.nick.toUpperCase();
    $("arenaBanner").classList.add("show");
    var win=winner.id===A.id?$("sfL"):$("sfR");
    win.classList.add("champ"); confetti(win);
    $("arenaComment").innerHTML='<b style="color:var(--gold)">'+esc(winner.name)+'</b> · '+esc(winner.feat);
    addWin(winner.id);
    $("awA").textContent=showWins(A.id); $("awB").textContent=showWins(B.id);
    sfxWin();
    busy=false;
  }

  $("arenaClose").addEventListener("click", closeArena);
  $("arenaExit").addEventListener("click", closeArena);
  function closeArena(){
    token++; busy=false;
    overlay.classList.remove("show"); overlay.setAttribute("aria-hidden","true");
    $("sfL").classList.remove("champ","hit"); $("sfR").classList.remove("champ","hit");
  }
  $("arenaAgain").addEventListener("click", function(){
    if(selA&&selB){ token++; busy=false; startFight(selA,selB); }
  });

  render();
}

// ===== 4. Живой зал славы (Supabase + локальный фолбэк) =====
function loadSupabase(){
  return new Promise(function(res){
    if(!(window.SUPABASE_URL && window.SUPABASE_ANON)){ res(null); return; }
    function mk(){
      var C=window.supabaseCreateClient||(window.supabase&&window.supabase.createClient);
      return C?C(window.SUPABASE_URL,window.SUPABASE_ANON):null;
    }
    var c=mk(); if(c){ res(c); return; }
    var s=document.createElement("script");
    s.src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
    s.onload=function(){ var v=mk(); res(v||null); };
    s.onerror=function(){ res(null); };
    document.head.appendChild(s);
  });
}

function buildHall(){
  var grid=$("hallGrid"); if(!grid) return;
  var status=$("hallStatus"), modeLabel=$("hallMode");
  var sb=null, online=false;
  var KEY="svm_hall_local";
  function localGet(){ try{ return JSON.parse(localStorage.getItem(KEY))||[]; }catch(e){ return []; } }
  function localSet(a){ try{ localStorage.setItem(KEY,JSON.stringify(a)); }catch(e){} }

  function card(rec){
    var img=rec.image_url||rec.img||"";
    return '<div class="hall-card">'+
      '<div class="hall-img" style="'+(img?'background-image:url('+esc(img)+');background-size:cover;background-position:center':"")+'">'+
        (img?"":'<span class="hall-initial">'+esc((rec.athlete||rec.name||"?").charAt(0))+'</span>')+
      '</div>'+
      '<div class="hall-cap"><b>'+esc(rec.athlete||rec.name)+'</b><span>'+esc(rec.record||rec.feat)+'</span></div></div>';
  }
  function render(list){
    if(!list.length){
      grid.innerHTML='<p class="hall-empty">Стена почёта пока пуста. Первый рекорд — твой.</p>';
      return;
    }
    grid.innerHTML=list.map(card).join("");
  }

  async function refresh(){
    if(online){
      var r=await sb.from("hall_of_fame").select("*").order("created_at",{ascending:false}).limit(120);
      if(!r.error){ render(r.data||[]); return; }
      online=false;
    }
    render(localGet());
  }

  (async function init(){
    status.textContent="";
    sb=await loadSupabase();
    if(sb){
      var probe=await sb.from("hall_of_fame").select("id").limit(1);
      if(!probe.error){ online=true; }
    }
    modeLabel.textContent = online ? "· для всех" : "· на этом устройстве";
    refresh();
  })();

  $("hAdd").addEventListener("click", async function(){
    var name=$("hName").value.trim(), feat=$("hFeat").value.trim();
    if(!name || !feat){
      status.className="hall-status err"; status.textContent="Заполните имя и достижение.";
      return;
    }
    $("hAdd").disabled=true;
    status.className="hall-status"; status.textContent="Отправляю…";
    if(online){
      var r=await sb.from("hall_of_fame").insert([{athlete:name, record:feat}]);
      if(r.error){
        status.className="hall-status err";
        status.textContent="Не удалось отправить: "+r.error.message;
        $("hAdd").disabled=false;
        return;
      }
    } else {
      var a=localGet(); a.unshift({athlete:name, record:feat, created_at:new Date().toISOString()}); localSet(a);
    }
    $("hName").value=""; $("hFeat").value="";
    status.className="hall-status ok";
    status.textContent="Записано. Твоя вершина на стене.";
    await refresh();
    $("hAdd").disabled=false;
  });
}

// ===== 5. Easter egg =====
function buildEgg(){
  var code=["S","V","M","1","1"];
  var entered=[];
  var room=$("legendRoom");
  document.addEventListener("keydown", function(e){
    var k=(e.key||"").toUpperCase();
    if(k.length!==1) return;
    entered.push(k);
    if(entered.length>code.length) entered.shift();
    if(entered.join("")===code.join("")){
      document.body.classList.add("neon");
      if(room) room.classList.add("show");
      entered=[];
    }
  });
}

document.addEventListener("DOMContentLoaded", function(){
  buildTorch();
  buildWhisper();
  buildDuel();
  buildHall();
  buildEgg();
});
})();
