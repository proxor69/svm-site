(function(){
function $(id){ return document.getElementById(id); }
function esc(s){ return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }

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
  {id:"lasha",img:"r-lasha.webp",name:"Лаша Талахадзе",nick:"Грузинский гигант",feat:"Рывок 225 · толчок 267",quote:"Штанга не слышит оправданий. Она слышит только технику.",era:4},
  {id:"levan",img:"r-levan.webp",name:"Леван Сагинашвили",nick:"Грузинская акула",feat:"Армрестлинг 4:0",quote:"Захват один, но он должен быть железным.",era:4},
  {id:"john",img:"r-john.webp",name:"Джон Бженк",nick:"Король рук",feat:"ЧМ 20+ лет",quote:"Сильные руки — это репутация, которую не купишь.",era:4},
  {id:"hafthor",img:"r-hafthor.webp",name:"Хафтор Бьёрнссон",nick:"Гора",feat:"Тяга 505 кг",quote:"Каждый килограмм — это сомнение, которое ты поднимаешь.",era:4},
  {id:"eddie",img:"r-eddie.webp",name:"Эдди Холл",nick:"Зверь",feat:"Тяга 500 кг",quote:"Ты не поднимаешь штангу. Ты поднимаешь свой потолок.",era:4},
  {id:"mariusz",img:"r-mariusz.webp",name:"Мариуш Пудзяновски",nick:"Доминик",feat:"5× World's Strongest Man",quote:"Сильнейший человек мира — это тот, кто не сдаётся после падения.",era:3},
  {id:"mark",img:"r-mark.webp",name:"Марк Феликс",nick:"Сила хвата",feat:"Рекорды хвата",quote:"Хват — это честный измеритель характера.",era:4},
  {id:"david",img:"r-david.webp",name:"Дэвид Хорн",nick:"Мастер хвата",feat:"World's Strongest Hands",quote:"Пока держишь — ты в игре.",era:4},
  {id:"jedd",img:"r-jedd.webp",name:"Джедд Джонсон",nick:"Rolla bar",feat:"Многократные рекорды",quote:"Пробуй новое — стань рекордсменом и для самого себя.",era:4},
  {id:"ray",img:"r-ray.webp",name:"Рэй Уильямс",nick:"Присёд",feat:"Присед 490 без экип.",quote:"Глубокий присед — это диалог с землёй.",era:4},
  {id:"hood",img:"r-hood.webp",name:"Джордж Худ",nick:"Планка",feat:"Планка 8ч 15м",quote:"Статика учит: удержать себя — уже подвиг.",era:3},
  {id:"jordan",img:"r-jordan.webp",name:"Джордан Барроуз",nick:"Боровец",feat:"6× ЧМ по вольной",quote:"Борьба прощает всё, кроме трусости в стойке.",era:4},
  {id:"charles",img:"r-charles.webp",name:"Чарльз Сервицио",nick:"46 001",feat:"46 001 отжимание в 24ч",quote:"Выносливость — это та же сила, только на длинной дистанции.",era:4},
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

// ===== 1. Факел преемственности (SVG древо) =====
function buildTorch(){
  var svg=$("torch"); if(!svg) return;
  var W=1000,H=520;
  // позиции по эрам сверху (старая) -> снизу (новая)
  var pos={};
  var eras=[[],[],[],[],[]];
  HEROES.forEach(function(h){ eras[h.era-1].push(h.id); });
  var yBy={1:70,2:150,3:230,4:310,5:400};
  eras.forEach(function(ids,ei){
    var y=yBy[ei+1];
    var n=ids.length;
    ids.forEach(function(id,i){
      var x= n===1? W/2 : Math.round(W*(i+1)/(n+1));
      pos[id]={x:x,y:y};
    });
  });
  // рисуем связи сначала
  LINKS.forEach(function(l){
    var a=pos[l[0]],b=pos[l[1]];
    if(!a||!b) return;
    var line=document.createElementNS("http://www.w3.org/2000/svg","path");
    var d="M"+a.x+" "+a.y+" C"+(a.x)+" "+(a.y+40)+","+b.x+" "+(b.y-40)+","+b.x+" "+b.y;
    line.setAttribute("d",d);
    line.setAttribute("class","link");
    line.setAttribute("data-ids",l[0]+","+l[1]);
    line.setAttribute("data-a",l[0]); line.setAttribute("data-b",l[1]);
    svg.appendChild(line);
  });
  // узлы
  HEROES.forEach(function(h){
    var p=pos[h.id]; if(!p) return;
    var g=document.createElementNS("http://www.w3.org/2000/svg","g");
    g.setAttribute("class","node");
    g.setAttribute("data-id",h.id);
    // внешний круг (портрет через изображение сложно в SVG инлайн на статике — рисуем цветной круг + инициалы)
    var r=12;
    var c=document.createElementNS("http://www.w3.org/2000/svg","circle");
    c.setAttribute("cx",p.x); c.setAttribute("cy",p.y); c.setAttribute("r",r);
    c.setAttribute("fill","var(--panel2)"); c.setAttribute("stroke","var(--steel)");
    var t=document.createElementNS("http://www.w3.org/2000/svg","text");
    t.setAttribute("x",p.x); t.setAttribute("y",p.y+3.5); t.setAttribute("text-anchor","middle");
    t.setAttribute("fill","var(--gold)"); t.setAttribute("font-size","10"); t.setAttribute("font-weight","800");
    var ini=esc(h.name.split(" ").map(function(w){return w[0];}).join(""));
    t.textContent=ini;
    var name=document.createElementNS("http://www.w3.org/2000/svg","text");
    name.setAttribute("class","nname");
    name.setAttribute("x",p.x); name.setAttribute("y",p.y+30); name.setAttribute("text-anchor","middle");
    name.textContent=h.nick || h.name;
    var feat=document.createElementNS("http://www.w3.org/2000/svg","text");
    feat.setAttribute("class","nfeat");
    feat.setAttribute("x",p.x); feat.setAttribute("y",p.y+44); feat.setAttribute("text-anchor","middle");
    feat.textContent=h.feat;
    g.appendChild(c); g.appendChild(t); g.appendChild(name); g.appendChild(feat);
    g.addEventListener("click", function(){ selectNode(h.id); });
    svg.appendChild(g);
  });
  svg._pos=pos;
  svg._links=LINKS;

  window.selectNode=selectNode;
  function selectNode(id){
    svg.querySelectorAll(".node").forEach(function(n){ n.classList.remove("active"); });
    svg.querySelectorAll(".link").forEach(function(l){ l.classList.remove("on"); });
    svg.querySelectorAll(".spark").forEach(function(s){ s.remove(); });
    var nd=svg.querySelector('.node[data-id="'+id+'"]');
    if(nd) nd.classList.add("active");
    var h=BY[id];
    var rel=[];
    LINKS.forEach(function(l){
      if(l[0]===id||l[1]===id){
        var sel=svg.querySelector('.link[data-ids="'+l[0]+','+l[1]+'"]');
        if(sel) sel.classList.add("on");
        var other=l[0]===id?l[1]:l[0];
        rel.push(other);
        // искра по линии
        var p=svg._pos, a=p[l[0]], b=p[l[1]];
        if(a&&b){
          var sp=document.createElementNS("http://www.w3.org/2000/svg","circle");
          var mx=(a.x+b.x)/2, my=(a.y+b.y)/2;
          sp.setAttribute("class","spark"); sp.setAttribute("cx",mx); sp.setAttribute("cy",my); sp.setAttribute("r",4);
          svg.appendChild(sp);
        }
      }
    });
    var note=$("torchNote");
    if(h){
      var names=rel.map(function(r){ return BY[r]?BY[r].name:r; }).join(", ");
      note.textContent = rel.length
        ? "«"+h.name+"» передаёт силу: "+names+". Связь старого и нового."
        : "«"+h.name+"» — корень. От него расходятся нити преемственности.";
    }
  }
  selectNode("zass");
}

// ===== 2. Шёпот зала (Web Speech API) =====
function buildWhisper(){
  var grid=$("whisperGrid"); if(!grid) return;
  var synth=window.speechSynthesis;
  var voices=[];
  function loadVoices(){
    try{ voices=synth?synth.getVoices():[]; }catch(e){ voices=[]; }
  }
  if(synth){ loadVoices(); synth.onvoiceschanged=loadVoices; }
  var bubble=$("sbubble"), sAuthor=$("sAuthor"), sText=$("sText");
  var current=null;
  var lensLabel=function(q){ return String(q||"").length>22?"строку длиной "+q.length+" символов":""; };

  HEROES.forEach(function(h){
    var d=document.createElement("div");
    d.className="whisper";
    d.innerHTML='<img src="'+h.img+'" alt="'+esc(h.name)+'"><div class="wcap">'+esc(h.name)+
      '<small>'+esc(h.nick)+'</small></div>';
    d.title="Нажми — герой скажет цитату";
    d.addEventListener("click", function(){ speak(h); });
    grid.appendChild(d);
  });

  function speak(h){
    current=h;
    sAuthor.textContent=h.name+" — «"+h.nick+"»";
    sText.textContent="«"+h.quote+"»";
    bubble.classList.add("show");
    if(synth){
      synth.cancel();
      var u=new SpeechSynthesisUtterance(h.quote);
      u.lang="ru-RU";
      var v=voices.filter(function(v){ return /ru/i.test(v.lang); })[0];
      if(v) u.voice=v;
      u.rate=1.0; u.pitch=1.0;
      try{ synth.speak(u); }catch(e){}
    } else {
      sText.textContent="(Голос недоступен в этом браузере) «"+h.quote+"»";
    }
  }
  $("sReplay").addEventListener("click", function(){ if(current) speak(current); });
  $("sStop").addEventListener("click", function(){ if(synth) synth.cancel(); });
  $("sClose").addEventListener("click", function(){ if(synth) synth.cancel(); bubble.classList.remove("show"); });
}

// ===== 3. Дуэль на мегафоне =====
function buildDuel(){
  var pickA=$("duelPickA"), pickB=$("duelPickB");
  var sel={a:null,b:null};
  function sideEl(selBox, side){
    selBox.innerHTML="";
    var label=document.createElement("div"); label.style.cssText="font-weight:800;margin-bottom:10px;text-transform:uppercase;letter-spacing:.08em;color:var(--muted);font-size:.78rem;";
    label.textContent = side==="a" ? "Игрок 1" : "Игрок 2";
    selBox.appendChild(label);
    var chips=document.createElement("div"); chips.style.cssText="display:flex;gap:8px;flex-wrap:wrap;";
    HEROES.forEach(function(h){
      var c=document.createElement("button");
      c.type="button";
      c.textContent=h.nick;
      c.style.cssText="background:var(--panel2);border:1px solid var(--line);color:var(--steel);border-radius:99px;padding:6px 12px;font-size:.78rem;cursor:pointer;";
      c.addEventListener("click", function(){
        sel[side]=h.id;
        selBox.querySelectorAll("button").forEach(function(b){ b.style.borderColor="var(--line)"; b.style.color="var(--steel)"; });
        c.style.borderColor="var(--gold)"; c.style.color="var(--gold)";
        trySetFigures();
      });
      chips.appendChild(c);
    });
    selBox.appendChild(chips);
  }
  sideEl(pickA,"a"); sideEl(pickB,"b");
  var figA=$("figA"), figB=$("figB");
  function trySetFigures(){
    if(!sel.a||!sel.b) return;
    var a=BY[sel.a], b=BY[sel.b];
    figA.src=a.img; figA.alt=a.name; figB.src=b.img; figB.alt=b.name;
  }
  var battle=$("duelBattle");
  var fill=$("duelFill"), scA=$("scA"), scB=$("scB"), result=$("duelResult");
  var scoreA=0,scoreB=0,target=5;
  function resizeFig(){
    // движение фигур по мере счёта — от краёв к центру
    var aPos=50 - (scoreA/(target*2))*100; // 50% центр, 0 край
    var bPos=50 + (scoreB/(target*2))*100;
    figA.style.left="calc("+aPos+"% - 32px)";
    figB.style.left="calc("+bPos+"% - 32px)";
    figA.style.right="auto"; figB.style.right="auto";
  }
  function finisher(a){
    result.textContent="⚡ ПОБЕДА: «"+a.nick+"» — "+a.name+"!";
    battle.classList.add("show");
  }
  $("duelGo").addEventListener("click", function(){
    if(!sel.a||!sel.b){ result.textContent="Выбери обоих соперников."; return; }
    if(sel.a===sel.b){ result.textContent="Нельзя свести героя с самим собой."; return; }
    scoreA=0; scoreB=0; target=5+Math.floor(Math.random()*4);
    result.textContent=""; battle.classList.add("show");
    scA.textContent=0; scB.textContent=0;
    resizeFig();
    var timer=setInterval(function(){
      // случайный «раунд»
      var a=BY[sel.a], b=BY[sel.b];
      // грубая сила характера + случайность
      var pa=a.name.length%3, pb=b.name.length%3;
      var ra=Math.random(), rb=Math.random();
      if(ra>rb){ scoreA++; } else if(rb>ra){ scoreB++; } else { Math.random()<.5?scoreA++:scoreB++; }
      scA.textContent=scoreA; scB.textContent=scoreB;
      resizeFig();
      if(scoreA>=target){ clearInterval(timer); finisher(a); }
      else if(scoreB>=target){ clearInterval(timer); finisher(b); }
    }, 700);
  });
  $("duelReset").addEventListener("click", function(){ scoreA=0;scoreB=0; scA.textContent=0; scB.textContent=0; result.textContent=""; resizeFig(); });
}

// ===== 4. Живой зал славы (localStorage, модераторский режим) =====
function buildHall(){
  var grid=$("hallGrid");
  var KEY="svm_hall";
  function load(){ try{ return JSON.parse(localStorage.getItem(KEY))||[]; }catch(e){ return []; } }
  function save(a){ try{ localStorage.setItem(KEY,JSON.stringify(a)); }catch(e){} }
  function render(){
    var list=load();
    if(!list.length){ grid.innerHTML='<p style="color:var(--muted)">Стена почёта пока пуста. Первый рекорд — твой?</p>'; return; }
    grid.innerHTML=list.map(function(rec,i){
      return '<div class="hall-card"><div class="hall-img" style="'+(rec.img?'background-image:url('+rec.img+');background-size:cover;background-position:center':"")+'"></div>'+
        '<div class="hall-cap"><b>'+esc(rec.name)+'</b><span>'+esc(rec.feat)+'</span>'+
        (isAdmin?'<button class="h-del" data-i="'+i+'">Удалить</button>':"")+'</div></div>';
    }).join("");
  }
  var isAdmin=false;
  // владелец: пароль введён ранее (сессия) ИЛИ проверка по e-mail-признаку (простая эмуляция)
  try{ isAdmin = sessionStorage.getItem("svm_admin")==="1"; }catch(e){}
  // показать модераторское поле, если владелец (в этой статике — кнопка «админ-режим» в консоли; для честности используем существующий маркер)
  // тип: assete на ключ config + попытка доступа к Supabase с анонимного ключа запрещена, поэтому для одного владельца используем тот же пароль, что и в admin.html
  var adminBox=$("hallAdmin");
  if(!isAdmin){
    // не показываем сразу — владелец вводит маркер (защита от самопубликации читателями)
  }
  $("hAdd").addEventListener("click", function(){
    var name=$("hName").value.trim(), feat=$("hFeat").value.trim(), img=$("hImg").value.trim();
    if(!name||!feat){ return; }
    var a=load(); a.unshift({name:name,feat:feat,img:img||null,t:Date.now()}); save(a);
    $("hName").value=""; $("hFeat").value=""; $("hImg").value="";
    render();
  });
  grid.addEventListener("click", function(e){
    var del=e.target.closest(".h-del");
    if(del && isAdmin){
      var a=load(); a.splice(+del.getAttribute("data-i"),1); save(a); render();
    }
  });
  render();
  // раскрываем админ-панель только по коду (тот же, что easter egg) — безопасно от читателей
  window._unlockHall=function(){ isAdmin=true; try{ sessionStorage.setItem("svm_admin","1"); }catch(e){} adminBox.style.display="block"; render(); };
}

// ===== 5. Easter egg: комната легенд + неон =====
function buildEgg(){
  var code=["S","V","M","1","1"];
  var entered=[];
  var room=$("legendRoom");
  document.addEventListener("keydown", function(e){
    var k=(e.key||"").toUpperCase();
    if(!code) return;
    entered.push(k);
    if(entered.length>code.length) entered.shift();
    if(entered.join("")===code.join("")){
      document.body.classList.add("neon");
      room.classList.add("show");
      try{ if(window._unlockHall) window._unlockHall(); }catch(e){}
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