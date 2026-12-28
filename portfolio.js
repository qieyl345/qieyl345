(() => {
  "use strict";
  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  const github = "https://github.com/qieyl345/";
  const market = github + "Web-Based_Book_E-Marketplace_with_Data_Visualization_for_Uitm";
  const costs = github + "MyCost-Tracker";
  const grid = github + "aethergrid-logistics-os";
  const data = github + "DataJejak";
  const projects = {
    omniai: {
      tag:"OmniAI / Windows coding assistant", headline:"We edited the same file.",
      copy:"I saved a change while OmniAI was working. Review mode caught the conflict and kept my version. I’m building this private project for solo developers.",
      stack:["Python","Streamlit","SQLite","Git"],
      links:[["My development journey","#journey"]],
      evidence:[[241,"automated tests passed"],[20,"offline scenarios","/20"],[110,"acceptance checks","/110"]],
      notes:"Phase 1 used scripted model responses and disposable workspaces. I ran 20 scenarios twice, with matching results across both runs. They covered edit review, task recovery and model routing. These checks measure the assistant’s behaviour in controlled conditions. Live model performance is a separate question.",
      action:"Replay review",file:"theme.py",
      steps:[
        [["My file","light"],["OmniAI proposes","auto"],["Review","Pending","wait"]],
        [["I saved","night","ok"],["OmniAI proposes","auto"],["Review","File changed","wait"]],
        [["My file","night"],["OmniAI proposes","auto"],["Outdated edit","Blocked","ok"]]
      ]
    },
    marketplace: {
      tag:"UiTM / Book e-Marketplace",headline:"Why did RM5 become RM8?",
      copy:"The dashboard counted a failed payment as earned commission. I kept both attempts in the history and counted only the completed sale.",
      stack:["JavaScript","Firebase","Chart.js","Node.js"],
      links:[["Repository",market],["Reporting fix",market+"/commit/5c87e82c47690dca75c2609bf4c5ef97c9e3d328"],["Tests",market+"/blob/main/tests/admin-revenue.test.js"]],
      evidence:[[8,"admin charts"],[54,"documented test cases"],[11,"regression tests passed"]],
      notes:"My final-year project uses Firebase Authentication and Realtime Database. Students and staff can search by subject code, negotiate and track warranty returns. Payments are simulated. I tested the reporting fix across date ranges, refunds, CSV exports, seller totals and printed reports. The written cases and automated tests are separate sets.",
      action:"Replay fix",file:"Commission",
      steps:[
        [["Completed","RM5"],["Failed","RM3","bad"],["Reported","RM8","bad"]],
        [["Completed","RM5"],["Failed","Excluded","wait"],["Recalculating","RM8 − RM3","wait"]],
        [["Completed","RM5"],["Failed","RM0"],["Earned","RM5","ok"]]
      ]
    },
    mycost: {
      tag:"MyCost Tracker / Malaysian prices",headline:"One feed went offline.",
      copy:"Both consumer price indices still load. When a saved fuel price is available, MyCost labels it so readers know it may be out of date.",
      stack:["TypeScript","Next.js","React","Recharts","Vitest"],
      links:[["Repository",costs],["Preview",costs+"/blob/main/docs/screenshots/dashboard.png"],["CI results",costs+"/actions/runs/45282136038/job/138069042659"]],
      evidence:[[3,"public datasets"],[13,"tests passed in CI"],[3,"test files"]],
      notes:"The dashboard compares national and state CPI with weekly fuel prices. I isolated the feeds so one API error doesn’t blank the entire page. The client can fall back to a previous result if one exists. Tests cover failures and cached data. The CI run also checked types, linting and the production build.",
      action:"Replay outage",file:"Data sources",
      steps:[
        [["National CPI","Loaded"],["State CPI","Loaded"],["Fuel prices","Loading","wait"]],
        [["National CPI","Loaded"],["State CPI","Loaded"],["Fuel prices","Offline","bad"]],
        [["National CPI","Loaded"],["State CPI","Loaded"],["Fuel prices","Cached","wait"]]
      ]
    },
    aethergrid: {
      tag:"AetherGrid / Logistics dashboard",headline:"Was it really 0°C?",
      copy:"An absent temperature looked like a freezing day. I fixed the weather panel so it keeps real zeroes and flags missing readings.",
      stack:["JavaScript","HTML","CSS","Open-Meteo"],
      links:[["Live dashboard","https://qieyl345.github.io/aethergrid-logistics-os/"],["Repository",grid],["Validation fix",grid+"/commit/8f65a9036f7ffe660c9936aeb1b369bdbe08be01"]],
      evidence:[[524,"simulated shipments"],[10,"weather hubs"],[1,"batched weather request"]],
      notes:"The logistics dashboard supports route inspection, filtering and CSV export. Shipment data is simulated. Weather comes from Open-Meteo. I check the type and range of weather values before displaying them so a missing value cannot silently become zero.",
      action:"Replay fix",file:"Temperature",
      steps:[
        [["Reading of 0","0°C"],["Missing value","0°C","bad"],["Result","Same display","bad"]],
        [["Reading of 0","Number"],["Missing value","Null"],["Result","Checking","wait"]],
        [["Reading of 0","0°C"],["Missing value","Unavailable"],["Result","Distinct","ok"]]
      ]
    },
    datajejak: {
      tag:"DataJejak / Official Malaysian data",headline:"The same month, a new figure.",
      copy:"A published number can change after its first release. I compare snapshots so I can identify which period changed and by how much.",
      stack:["Python","SQLite","Next.js","OpenDOSM"],
      links:[["Repository",data],["How it works",data+"#readme"]],
      evidence:[[3,"registered datasets"],[2,"OpenDOSM API feeds"],[1,"official CSV feed"]],
      notes:"DataJejak checks field names, dates, duplicate keys and numeric values before writing data. It records successful runs without duplicating unchanged snapshots. The registry covers trade, labour force and industrial production. The example uses invented numbers to illustrate a revision.",
      action:"Replay revision",file:"Sample index",
      steps:[
        [["Initial value","105.2"],["Latest value","—"],["Snapshot","Saved","ok"]],
        [["Initial value","105.2"],["Latest value","105.6"],["Comparison","Checking","wait"]],
        [["Initial value","105.2"],["Latest value","105.6"],["Revision","+0.4","ok"]]
      ]
    }
  };
  const prefersStill = matchMedia("(prefers-reduced-motion: reduce)");
  let moving = !prefersStill.matches;
  try {if (localStorage.getItem("aqil-motion")==="pause") moving=false;}catch{}
  const reduced = () => !moving;
  const motionBtn = $("#motion"), title=$("#typed"), hero=$("#hills"),tree=$("#tree");
  const scenes=$$("[data-scene]"), chapters=$$(".timeline li"),growth=$("#grow");
  const tabs=$$("[data-project]"),rows=$$(".row"),steps=$$("#steps button");
  let demoKey="omniai",step=2,demoTimer=0,countFrame=0,typingTimer=0;
  function element(name,txt) {
    const el=document.createElement(name);
    el.textContent=txt;return el;
  }
  function enter(el,delta=9) {
    if(moving&&el.animate)el.animate([{opacity:.4,transform:"translateY("+delta+"px)"},{opacity:1,transform:"none"}],{duration:315,easing:"ease-out"});
  }
  function showStep(index) {
    step=index;
    const values=projects[demoKey].steps[step];
    steps.forEach((button,i)=>button.setAttribute("aria-pressed",String(i===index)));
    rows.forEach((row,i)=>{
      const [label,value,state]=values[i];
      const field=row.querySelector("strong"),changed=field.textContent!==value;
      row.querySelector("span").textContent=label;
      field.textContent=value;row.dataset.state=state||"";
      if(changed)enter(field,4);
    });
  }
  function replay(){
    clearTimeout(demoTimer);
    if(reduced()){showStep((step+1)%3);return;}
    showStep(0);
    demoTimer=setTimeout(()=>{showStep(1);demoTimer=setTimeout(()=>showStep(2),1350);},1300);
  }
  function renderMetrics(animate) {
    cancelAnimationFrame(countFrame);
    const metrics=$("#metrics"),values=projects[demoKey].evidence;
    const labels=values.map(([n,label,suffix])=>{
      const box=document.createElement("div"),num=element("strong",n+(suffix||""));
      box.setAttribute("aria-label",n+(suffix||"")+" "+label);
      num.setAttribute("aria-hidden","true");box.append(num,element("span",label));
      return box;
    });
    metrics.replaceChildren(...labels);
    if(!animate||!moving)return;
    const start=performance.now();
    function update(now){
      const p=Math.min(1,Math.max(0,(now-start)/680));
      labels.forEach((node,i)=>{
        const [n,,suffix]=values[i];
        node.firstChild.textContent=Math.round((1-(1-p)**3)*n)+(suffix||"");
      });
      if(p<1)countFrame=requestAnimationFrame(update);
    }
    countFrame=requestAnimationFrame(update);
  }
  function renderProject(key,animate=false) {
    if(!Object.hasOwn(projects,key))return;
    demoKey=key;
    clearTimeout(demoTimer);
    const p=projects[key];
    tabs.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.project===key)));
    for(const prop of ["tag","headline","copy","file"])$("#"+prop).textContent=p[prop];
    $("#technical").textContent=p.notes;$("#more").open=false;
    $("#stack").replaceChildren(...p.stack.map(name=>element("li",name)));
    $("#project-links").replaceChildren(...p.links.map(([name,href])=>{
      const link=element("a",name+(href.startsWith("#")?" ↓":" ↗"));link.href=href;return link;
    }));
    $(".replay span").textContent=moving?p.action:"Next step";
    renderMetrics(animate);
    if(animate&&moving){enter($(".feature"));replay();}else showStep(2);
  }
  $(".replay").addEventListener("click",replay);
  steps.forEach((b,i)=>b.addEventListener("click",()=>{clearTimeout(demoTimer);showStep(i);}));
  tabs.forEach(tab=>tab.addEventListener("click",()=>{
    renderProject(tab.dataset.project,true);
    history.replaceState(null,"","#"+demoKey);
  }));
  function route(animate) {
    const id=location.hash.slice(1);
    if(Object.hasOwn(projects,id)){
      renderProject(id,animate);
      $("#projects").scrollIntoView({behavior:animate&&moving?"smooth":"instant"});
    }
  }
  window.addEventListener("hashchange",()=>route(true));
  $$("a[href^='#']").forEach(link=>link.addEventListener("click",()=>{
    if(link.hash===location.hash)route(true);
  }));
  renderProject("omniai");
  route(false);
  const observer=new IntersectionObserver(items=>{
    if(items[0].isIntersecting){renderMetrics(true);observer.disconnect();}
  },{threshold:.3});
  observer.observe($("#metrics"));

  // The sky and ground redraw only when the size or the tree changes.
  class Artwork {
    constructor(el,mode,value) {
      this.canvas=el;this.ctx=el.getContext("2d");this.mode=mode;
      this.back=document.createElement("canvas");this.front=document.createElement("canvas");
      this.value=value;this.target=value;this.last=-100;this.visible=true;this.burst=-20;
      this.resize();
      new ResizeObserver(()=>this.resize()).observe(el);
      new IntersectionObserver(([entry])=>{this.visible=entry.isIntersecting;if(this.visible)this.paint();}).observe(el);
    }
    resize(){
      const h=156,w=Math.max(100,Math.round(h*this.canvas.clientWidth/Math.max(1,this.canvas.clientHeight)));
      for(const layer of [this.canvas,this.back,this.front]){
        layer.width=w;layer.height=h;
      }
      Ipoh.backdrop(this.back.getContext("2d"),this.mode);
      this.last=-100;this.paint();
    }
    paint(){
      const f=Math.round(this.value*80)/80;
      if(this.last!==f){
        const fg=this.front.getContext("2d");
        fg.clearRect(0,0,this.front.width,this.front.height);
        Ipoh.earth(fg,this.mode);
        Ipoh.tree(fg,this.mode,f);
        this.last=f;
      }
      const w=this.canvas.width;
      this.ctx.drawImage(this.back,0,0);
      Ipoh.train(this.ctx,this.mode,((w*.37+143+seconds*15)%(w+158))-143);
      this.ctx.drawImage(this.front,0,0);
      if(moving)Ipoh.particles(this.ctx,this.mode,seconds,f,seconds-this.burst);
    }
    update(dt){
      if(!this.visible)return;
      const delta=this.target-this.value;
      this.value+=Math.sign(delta)*Math.min(Math.abs(delta),dt*(this.mode==="garden"?1.05:.43));
      this.paint();
    }
    change(v) {
      this.target=v;
      if(!moving){this.value=v;this.paint();}
    }
  }
  let seconds=0,lastTime=0,frame=0,scene="both",chapter=0;
  const topArt=new Artwork(hero,"both",moving?.47:1),garden=new Artwork(tree,"garden",.08);
  topArt.target=1;
  function loop(now) {
    if(reduced()||document.hidden)return;
    if(now-lastTime>46) {
      const dt=lastTime?Math.min(.35,(now-lastTime)/1000):0;
      seconds+=dt;lastTime=now;
      topArt.update(dt);garden.update(dt);
    }
    frame=requestAnimationFrame(loop);
  }
  function resume(){
    cancelAnimationFrame(frame);lastTime=0;
    if(moving&&!document.hidden)frame=requestAnimationFrame(loop);
  }
  document.addEventListener("visibilitychange",resume);
  function typeTitle(){
    clearTimeout(typingTimer);
    const text=scene==="city"?"Coding in Ipoh":scene==="garden"?"Growing with each build":"Building OmniAI";
    if(reduced()){title.textContent=text;return;}
    let pos=0;
    function tick(){title.textContent=text.slice(0,++pos);if(pos<text.length)typingTimer=setTimeout(tick,63);}
    tick();
  }
  scenes.forEach(button=>button.addEventListener("click",()=>{
    scene=button.dataset.scene;
    scenes.forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
    topArt.mode=scene==="garden"?"bloom":scene;
    topArt.value=moving?.08:1;topArt.target=1;topArt.resize();
    hero.setAttribute("aria-label",({city:"The Ipoh skyline and a moving train",garden:"A tree blooming beside the mountains",both:"A train crossing Ipoh at dusk beside a flowering tree"})[scene]);
    typeTitle();enter(hero,0);
  }));
  function showGrowth(index){
    chapter=index;growth.value=String(index+1);
    $("#stage").textContent=(index+1)+" / 5";
    growth.setAttribute("aria-valuetext",(index+1)+" of 5, "+chapters[index].querySelector("h3").textContent);
    chapters.forEach((el,i)=>{el.classList.toggle("reached",i<=index);el.classList.toggle("active",i===index);});
    garden.change([.08,.32,.55,.764,1][index]);
    $(".petals span").textContent=index===4?(moving?"Scatter petals":"Start again"):"Make it bloom";
  }
  growth.addEventListener("input",()=>showGrowth(growth.valueAsNumber-1));
  $(".petals").addEventListener("click",()=>{
    if(chapter===4&&!moving){showGrowth(0);return;}
    showGrowth(4);garden.burst=seconds;
    if(!garden.visible||matchMedia("(max-height:620px)").matches)$(".garden").scrollIntoView({block:"center"});
  });
  let queued=false,prevStory=-1;
  const sections=$$("main section[id]"),links=$$("#nav a");
  function scrollProgress(){
    queued=false;
    const height=window.innerHeight;
    const maxScroll=document.documentElement.scrollHeight-height;
    $("#progress").style.transform="scaleX("+Math.min(1,Math.max(0,window.scrollY/Math.max(1,maxScroll)))+")";
    const offset=window.innerWidth<=760?Math.max(height*.58,Math.min(height*.9,$(".garden").getBoundingClientRect().bottom+90)):height*.62;
    let stage=0;
    chapters.forEach((el,i)=>{if(el.getBoundingClientRect().top<offset)stage=i;});
    if(stage!==prevStory){prevStory=stage;showGrowth(stage);}
    let active="";
    sections.forEach(el=>{if(el.getBoundingClientRect().top<height*.4)active="#"+el.id;});
    if(maxScroll-window.scrollY<5)active="#contact";
    links.forEach(a=>a.hash===active?a.setAttribute("aria-current","location"):a.removeAttribute("aria-current"));
  }
  function schedule(){if(!queued){queued=true;requestAnimationFrame(scrollProgress);}}
  window.addEventListener("scroll",schedule,{passive:true});
  window.addEventListener("resize",schedule);
  const nav=$("#nav"),menu=$("#menu");
  function toggleNav(open){nav.classList.toggle("open",open);menu.setAttribute("aria-expanded",String(open));}
  menu.addEventListener("click",()=>{
    const open=!nav.classList.contains("open");
    toggleNav(open);
    if(open)links[0].focus({preventScroll:true});
  });
  document.addEventListener("focusin",e=>{
    if(e.target!==menu&&!nav.contains(e.target))toggleNav(false);
  });
  document.addEventListener("click",e=>{if(!menu.contains(e.target))toggleNav(false);});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&nav.classList.contains("open")){toggleNav(false);menu.focus();}});
  const memes=$$(".reaction img");
  memes.forEach(img=>{
    img.dataset.still=img.src;
    img.addEventListener("error",()=>{
      if(img.src!==img.dataset.still)img.src=img.dataset.still;
    });
  });
  function motion(on){
    moving=on;
    const label=on?"Pause motion":"Play motion";
    document.documentElement.classList.toggle("still",!on);
    motionBtn.setAttribute("aria-label",label);
    motionBtn.querySelector("span").textContent=label;
    motionBtn.querySelector("use").setAttribute("href",on?"#pause":"#play");
    memes.forEach(img=>{img.src=on?img.dataset.still.replace("_s.gif",".gif"):img.dataset.still;});
    if(!moving){
      document.getAnimations().forEach(a=>a.cancel());
      clearTimeout(demoTimer);renderMetrics(false);
      topArt.change(1);garden.change(garden.target);
    }
    $(".replay span").textContent=moving?projects[demoKey].action:"Next step";
    $(".replay use").setAttribute("href",moving?"#redo":"#play");
    showGrowth(chapter);typeTitle();resume();
  }
  motionBtn.addEventListener("click",()=>{
    motion(!moving);
    try{localStorage.setItem("aqil-motion",moving?"play":"pause");}catch{}
  });
  prefersStill.addEventListener("change",e=>{if(e.matches)motion(false);});
  motion(moving);scrollProgress();

  const purrs=["One purr. The bug is still there.","The cat has requested a code review.","Approved, with a paw print.","The night shift is on a snack break."];
  let pats=0;
  $("#cat").addEventListener("click",()=>{
    $("#cat-message").textContent=purrs[pats++%purrs.length];
    if(!moving)return;
    const box=memes[1].parentElement;
    for(let i=0;i<6;i++){
      const heart=element("span","♥");heart.className="heart";heart.setAttribute("aria-hidden","true");box.append(heart);
      const anim=heart.animate([{transform:"scale(.3)",opacity:0},{opacity:1,offset:.25},{transform:"translate("+(i-2.5)*25+"px, -94px) scale(1)",opacity:0}],{delay:i*56,duration:1100});
      anim.onfinish=anim.oncancel=()=>heart.remove();
    }
  });
})();
