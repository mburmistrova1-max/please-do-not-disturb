{
const app=document.getElementById("app"),pid=new URLSearchParams(location.search).get("p"),W=WORKS.find(w=>w.id===pid);
const media=(src,cls="")=>/\.mp4$/.test(src)?`<video class="${cls}" src="${src}" autoplay muted loop playsinline></video>`:`<img class="${cls}" src="${src}" alt="">`;
const foot=`<footer><div>${ME.city}<br><a href="mailto:${ME.mail}">${ME.mail}</a></div><div class="big">${ME.name}</div><div class="r"><a href="${ME.ig}" target="_blank" rel="noopener">Instagram</a> · <a href="${ME.li}" target="_blank" rel="noopener">LinkedIn</a><br><a href="index.html">Back to the room</a></div></footer>`;
const css=t=>{const s=document.createElement("style");s.textContent=t;document.head.appendChild(s)};

if(!W&&window.PAGE==="about"){ /* ============ about ============ */
document.title="About — "+ME.name;document.body.classList.add("light");UI({progress:true});
css(`
body.light{--bg:#fff;--ink:#0b0b0b;--dim:#8a8a8a;--line:#e4e4e4}
html:has(body.light){background:#fff}
.about{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1fr);gap:clamp(24px,6vw,90px);align-items:end;max-width:1240px;margin:0 auto;padding:clamp(110px,16vh,170px) 24px 0}
.about img{width:100%;aspect-ratio:3/4;object-fit:cover;filter:grayscale(1)}
.about h1{font:700 clamp(44px,6vw,92px)/.9 var(--f);letter-spacing:-.05em;margin-bottom:28px}
.about p{font-size:clamp(17px,1.4vw,20px);line-height:1.45;max-width:36em}
.about p+p{margin-top:.8em}
.about .now{color:var(--dim);font-size:15px}
.contact{display:flex;flex-wrap:wrap;gap:10px;margin-top:28px}
.contact a{border:1px solid var(--ink);padding:10px 16px;font-size:14px;transition:background .2s,color .2s}
.contact a:hover{background:var(--ink);color:var(--bg)}
@media(max-width:760px){.about{grid-template-columns:1fr}}
`);
app.innerHTML=`<section class="about"><img src="img/about_glass.jpg" alt="Mariia Burmistrova">
<div><h1>About</h1>
<p>I’m Mariia — an art director from Moscow, based in Barcelona, working across art direction, graphic design and motion.</p>
<p>I’m interested in images, concepts and the process behind them — from the first idea and the moodboard to the shoot and the final frame.</p>
<p class="now">Now: IED Barcelona, Graphic Design &amp; Motion. Before: Fine Arts at IED Madrid, Film &amp; Video Art at HSE Moscow. Open to art direction internships, shoots and brand films — 2027. EN / ES / RU.</p>
<div class="contact"><a href="mailto:${ME.mail}">${ME.mail}</a><a href="${ME.ig}" target="_blank" rel="noopener">Instagram ${ME.igName}</a><a href="${ME.li}" target="_blank" rel="noopener">LinkedIn</a></div></div></section>${foot}`;
}else if(!W){ /* ============ index: only the names, System-style ============ */
document.body.classList.add("light");UI({progress:true});
css(`
body.light{--bg:#fff;--ink:#0b0b0b;--dim:#8a8a8a;--line:#e4e4e4}
html:has(body.light){background:#fff}
.idx{padding:clamp(130px,20vh,200px) 16px 26vh;text-align:center}
.idx ol{list-style:none;padding:0;margin:0;display:grid;gap:clamp(22px,3vw,40px)}
.idx small{display:block;margin-top:.55em;font:400 clamp(13px,1vw,15px)/1.2 var(--f);letter-spacing:.01em;opacity:0;transition:opacity .12s ease}
.idx a.on small{opacity:1}
.idx small i{font-style:normal;margin-left:.9em}
.idx a{position:relative;display:inline-block;color:var(--ink);transition:color .12s ease;font:700 clamp(30px,3.6vw,56px)/1.02 var(--f);letter-spacing:-.035em}
.idx ol.dim a{color:#d4d4d4}
.idx ol.dim a.on{color:var(--ink);z-index:2}
.idx .pv{position:absolute;top:50%;transform:translateY(-50%);pointer-events:none;opacity:0;transition:opacity .12s ease}
.idx .pv img,.idx .pv video{display:block;width:100%;height:100%;object-fit:cover;background:#eee}
.idx .pv.l{right:100%;margin-right:clamp(20px,2.4vw,40px);width:clamp(90px,8vw,130px);aspect-ratio:3/4}
.idx .pv.r{left:100%;margin-left:clamp(20px,2.4vw,40px);width:clamp(130px,12vw,190px);aspect-ratio:16/10}
.idx a.on .pv{opacity:1}
@media(max-width:760px){.idx a{font-size:9.5vw}.idx .pv{display:none}}
`);
const second=w=>w.loop||(w.imgs||[]).find(x=>x!==cover(w))||cover(w);
const pv=(src,c)=>`<span class="pv ${c}" aria-hidden="true">${/\.mp4$/.test(src)?`<video src="${src}" muted loop playsinline preload="none"></video>`:`<img src="${src}" alt="" loading="lazy">`}</span>`;
app.innerHTML=`<nav class="idx" aria-label="Works"><ol>${WORKS.map(w=>`<li><a href="works.html?p=${w.id}" data-id="${w.id}">${pv(cover(w),"l")}${w.name}${pv(second(w),"r")}<small>${w.type}${w.year?`<i>${w.year}</i>`:""}</small></a></li>`).join("")}</ol></nav>${foot}`;
const ol=app.querySelector(".idx ol"),links=[...ol.querySelectorAll("a")],touch=matchMedia("(hover:none)").matches;
let cur=null;const show=a=>{if(a===cur)return;if(cur){cur.classList.remove("on");cur.querySelectorAll("video").forEach(v=>v.pause())}cur=a;if(!a){ol.classList.remove("dim");return}ol.classList.add("dim");a.classList.add("on");a.querySelectorAll("video").forEach(v=>v.play().catch(()=>{}))};
let lt;links.forEach(a=>{a.addEventListener("pointerenter",e=>{if(e.pointerType==="touch")return;clearTimeout(lt);show(a)});a.addEventListener("pointerleave",e=>{if(e.pointerType==="touch")return;clearTimeout(lt);lt=setTimeout(()=>show(null),60)});a.addEventListener("focus",()=>show(a));a.addEventListener("blur",()=>show(null))});
let sy=scrollY;addEventListener("scroll",()=>{if(!touch&&cur&&!cur.matches(":hover"))show(null)},{passive:true});
if(touch){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)show(e.target)}),{rootMargin:"-45% 0px -45% 0px"});links.forEach(a=>io.observe(a))}
}else{ /* ============ a project ============ */
document.title=W.name+" — "+ME.name;UI({progress:true,project:W.name});
css(`
.hero{position:relative;height:100svh;min-height:520px;overflow:hidden;background:#000}
.hero>img,.hero>video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.82;animation:kb 18s ease-out both}
@keyframes kb{from{transform:scale(1.08)}to{transform:scale(1)}}
.hero::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(8,9,12,.25) 0%,transparent 30%,transparent 55%,var(--bg) 100%)}
.hero .t{position:absolute;left:24px;right:24px;bottom:26px;z-index:2;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:24px;align-items:end}
.hero h1{font:700 clamp(52px,10vw,170px)/.86 var(--f);letter-spacing:-.065em}
.hero .meta{font-size:13px;line-height:1.5;text-align:right;color:#d8d5cf}
.play{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:2;border:1px solid var(--ink);color:var(--ink);background:rgba(8,9,12,.35);backdrop-filter:blur(6px);padding:12px 18px;font-size:13px;transition:background .2s,color .2s}
.play:hover{background:var(--ink);color:var(--bg)}
.lead{max-width:1240px;margin:12vh auto 0;padding:0 24px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:clamp(24px,5vw,80px)}
.lead dl{display:grid;gap:14px;font-size:13px;align-content:start;border-top:1px solid var(--line);padding-top:14px}
.lead dt{color:var(--dim)}.lead dd{margin:2px 0 0}
.lead .big{font:500 clamp(24px,2.6vw,38px)/1.18 var(--f);letter-spacing:-.025em}
.lead .body{margin-top:32px;max-width:36em;font-size:17px;color:#cfccc6}
.lead .body p+p{margin-top:.9em}
.lead .body a{border-bottom:1px solid var(--dim)}
@media(max-width:760px){.lead{grid-template-columns:1fr}.lead dl{order:2}.hero .t{grid-template-columns:1fr}.hero .meta{text-align:left}}
/* gallery: click to go on, as in System */
.car{margin:14vh 0 0;position:relative;height:min(80vh,820px);overflow:hidden;cursor:e-resize;touch-action:pan-y;user-select:none}
.car .tr{position:absolute;top:0;bottom:0;left:50%;display:flex;gap:2.4vw;transition:transform .7s cubic-bezier(.3,.7,.2,1)}
.car .sl{flex:0 0 auto;height:100%;display:flex;align-items:center;transition:opacity .5s}
.car .sl img{height:100%;width:auto;max-width:76vw;object-fit:contain}
.car.cut{background:#f1efea;height:min(84vh,860px)}
.car.cut .sl img{height:94%}
.cc{display:flex;justify-content:space-between;max-width:1240px;margin:14px auto 0;padding:0 24px;font-size:13px;color:var(--dim)}
.cc b{color:var(--ink);font-weight:500}
.car .sk{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .25s;background:#f1efea}
.car .sk img{height:92%;width:auto}
body.hold .car.cut .sk{opacity:1}
/* next */
.next{display:block;position:relative;height:70vh;margin-top:18vh;overflow:hidden;background:#000}
.next>img,.next>video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.5;transition:opacity .6s,transform 1.2s}
.next:hover>*:first-child{opacity:.75;transform:scale(1.03)}
.next .t{position:absolute;left:24px;bottom:24px;z-index:1}
.next small{display:block;font-size:13px;color:#d8d5cf;margin-bottom:8px}
.next b{font:700 clamp(44px,8vw,130px)/.86 var(--f);letter-spacing:-.065em}
.car .sl.on img{cursor:zoom-in}
/* blocks: a laid-out project page */
.blk{max-width:1400px;margin:0 auto;padding:0 24px}
.blk .it{margin-top:clamp(40px,8vh,96px)}
.blk .it img,.blk .it video{width:100%;height:auto;cursor:zoom-in;background:#000}
.blk .row{display:grid;gap:clamp(10px,1.6vw,24px);align-items:end}
.blk .narrow{max-width:760px;margin-left:auto;margin-right:auto}
.blk .cap{font-size:13px;color:var(--dim);margin-top:10px}
.blk .vw{position:relative}
.blk .snd{position:absolute;right:12px;bottom:12px;font-size:12px;border:1px solid rgba(255,255,255,.5);color:#fff;background:rgba(0,0,0,.35);backdrop-filter:blur(6px);padding:7px 10px}
.sec{max-width:1400px;margin:clamp(90px,18vh,200px) auto 0;padding:0 24px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:clamp(24px,5vw,80px);border-top:1px solid var(--line);padding-top:16px}
.sec h2{font:500 13px/1.4 var(--f);color:var(--dim);letter-spacing:.02em;text-transform:uppercase}
.sec p{font:500 clamp(19px,1.7vw,24px)/1.3 var(--f);letter-spacing:-.015em;max-width:30em}
/* process: loose cut-outs; click one and it turns */
.col{position:relative;max-width:1400px;margin:6vh auto 0;height:clamp(900px,120vw,1500px)}
.col .pc{position:absolute;cursor:pointer;transition:transform .7s cubic-bezier(.2,.8,.2,1.2),filter .4s;will-change:transform;user-select:none}
.col .pc img{width:100%;height:auto;display:block;pointer-events:none}
.col .pc.ph img{box-shadow:0 14px 30px rgba(0,0,0,.45)}
.col .pc.png img{filter:drop-shadow(0 14px 20px rgba(0,0,0,.45))}
.col .pc:hover{filter:brightness(1.08)}
@media(max-width:760px){.sec{grid-template-columns:1fr}.col{height:1300px}}
/* laptop on black */
.lap{background:#000;margin-top:5vh;padding:clamp(40px,9vh,110px) 24px clamp(30px,6vh,70px)}
.lap .mb{width:min(1080px,100%);margin:0 auto}
.lap .scr{background:#0d0d0f;border:1px solid #2a2a2e;border-radius:18px 18px 4px 4px;padding:2.2% 2.2% 3.2%;position:relative}
.lap .scr::before{content:"";position:absolute;top:.9%;left:50%;width:5px;height:5px;border-radius:50%;background:#26262a;transform:translateX(-50%)}
.lap .scr video{width:100%;aspect-ratio:16/10;object-fit:cover;object-position:top;display:block;border-radius:2px;background:#0b0b0b}
.lap .base{height:clamp(10px,1.4vw,18px);margin:0 -7%;background:linear-gradient(#cfd0d4,#8d8f95 60%,#5b5d62);border-radius:0 0 18px 18px;position:relative}
.lap .base::before{content:"";position:absolute;left:50%;top:0;width:14%;height:45%;transform:translateX(-50%);background:#a6a8ad;border-radius:0 0 8px 8px}
.lap .ln{text-align:center;margin-top:clamp(30px,5vh,56px);font-size:14px;color:#cfccc6}
.lap .ln a{border-bottom:1px solid #6d6a65;padding-bottom:2px}
.lap .ln a:hover{color:#fff;border-color:#fff}
/* lightbox */
.lb{position:fixed;inset:0;z-index:300;background:rgba(6,6,8,.96);display:flex;align-items:center;justify-content:center;opacity:0;pointer-events:none;transition:opacity .25s}
.lb.on{opacity:1;pointer-events:auto}
.lb .st{max-width:88vw;max-height:86vh;display:flex}
.lb .st img,.lb .st video{max-width:88vw;max-height:86vh;width:auto;height:auto;object-fit:contain}
.lb .nv{position:absolute;top:0;bottom:0;width:12vw;min-width:56px;display:flex;align-items:center;justify-content:center;font-size:28px;color:#fff;opacity:.55;transition:opacity .2s}
.lb .nv:hover{opacity:1}
.lb .pv{left:0}.lb .nx{right:0}
.lb .x{position:absolute;top:16px;right:20px;font-size:13px;color:#fff;opacity:.7}
.lb .ct{position:absolute;bottom:18px;left:0;right:0;text-align:center;font-size:12px;color:#aaa}
`);
const i=WORKS.indexOf(W),N=WORKS[(i+1)%WORKS.length];
const gal=(arr,cls="",sk)=>`<div class="car ${cls}" data-n="${arr.length}"><div class="tr">${arr.map((s,k)=>`<div class="sl"><img src="${s}" alt="${W.name}, ${k+1} of ${arr.length}" draggable="false" loading="lazy"></div>`).join("")}</div>${sk?`<div class="sk"><img alt="Sketch"></div>`:""}</div><p class="cc"><span><b class="ct">1 of ${arr.length}</b></span><span>${sk?"Click for the next look · hold to see the sketch":"Click for the next image"}</span></p>`;
const rest=(W.imgs||[]).filter(s=>s!==W.hero);
const isV=s=>/\.mp4$/.test(s);
const vid=(s,extra="")=>`<div class="vw"><video src="${s}" muted loop playsinline preload="metadata" ${extra}></video><button class="snd" type="button">Sound on</button></div>`;
const one=b=>b.v?vid(b.v):`<img src="${b.i}" alt="${W.name}" loading="lazy">`;
const blocks=W.blocks?W.blocks.map(b=>{
  if(b.h)return `<section class="sec"><h2>${b.h}</h2>${b.p?`<p>${b.p}</p>`:"<p></p>"}</section>`;
  if(b.collage)return `<div class="col">${b.collage.map(s=>`<div class="pc ${/\.png$/.test(s)?"png":"ph"}"><img src="${s}" alt="" loading="lazy" draggable="false"></div>`).join("")}</div>`;
  if(b.site)return `<div class="lap"><div class="mb"><div class="scr"><video src="${b.site}" muted loop playsinline autoplay></video></div><div class="base"></div></div><p class="ln"><a href="${b.link}" target="_blank" rel="noopener">${b.link.replace(/^https?:\/\//,"").replace(/\/$/,"")} ↗</a></p></div>`;
  if(b.row)return `<div class="blk"><div class="it row" style="grid-template-columns:${b.cols||b.row.map(()=>"1fr").join(" ")}">${b.row.map(x=>`<div>${one(x)}${x.cap?`<p class="cap">${x.cap}</p>`:""}</div>`).join("")}</div></div>`;
  return `<div class="blk"><div class="it ${b.narrow?"narrow":""}">${one(b)}${b.cap?`<p class="cap">${b.cap}</p>`:""}</div></div>`}).join(""):"";
app.innerHTML=`<header class="hero">${media(W.loop||cover(W))}${W.full?`<button class="play">Play the film with sound</button>`:""}
 <div class="t"><h1>${W.name}</h1><p class="meta">${W.type}${W.year?" · "+W.year:""}<br>${W.role||""}</p></div></header>
 <section class="lead"><dl>${W.credits.map(c=>`<div><dt>${c[0]}</dt><dd>${c[1]}</dd></div>`).join("")}</dl>
 <div><p class="big">${W.lead}</p>${W.text.length||W.yt?`<div class="body">${W.text.map(t=>`<p>${t}</p>`).join("")}${W.yt?`<p><a href="${W.yt}" target="_blank" rel="noopener">Watch the full film ↗</a></p>`:""}</div>`:""}</div></section>
 ${W.cut?gal(W.cut,"cut",1):""}
 ${W.blocks?blocks:rest.length?gal(rest):""}
 ${foot}`;
const pb=app.querySelector(".play");if(pb)pb.onclick=()=>{const h=app.querySelector(".hero");h.querySelector("video,img").remove();pb.remove();const v=document.createElement("video");v.src=W.full;v.controls=true;v.autoplay=true;v.playsInline=true;v.style.cssText="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#000;z-index:3";h.appendChild(v)};
app.querySelectorAll(".car").forEach(c=>{const tr=c.querySelector(".tr"),sl=[...tr.children],ct=c.nextElementSibling.querySelector(".ct"),n=sl.length;let k=0;
  const go=j=>{k=(j+n)%n;const s=sl[k];tr.style.transform=`translateX(${-(s.offsetLeft+s.offsetWidth/2)}px)`;ct.textContent=`${k+1} of ${n}`;sl.forEach((x,m)=>x.style.opacity=m===k?1:.25);
    const sk=c.querySelector(".sk img");if(sk&&W.sketch)sk.src=W.sketch[k%W.sketch.length]};
  sl.forEach(s=>s.querySelector("img").addEventListener("load",()=>go(k)));
  let x0=null,t0=0;c.addEventListener("pointerdown",e=>{x0=e.clientX;t0=Date.now()});
  c.addEventListener("pointerup",e=>{if(x0==null)return;const dx=e.clientX-x0;x0=null;c.dataset.moved=Math.abs(dx)>8?"1":"0";if(Math.abs(dx)>40)go(k+(dx<0?1:-1));else if(Date.now()-t0<350){const s=e.target.closest(".sl");if(s&&sl.indexOf(s)===k&&!c.classList.contains("cut"))return;const r=c.getBoundingClientRect();go(k+(e.clientX<r.left+r.width*.5?-1:1))}});
  c.tabIndex=0;c.addEventListener("keydown",e=>{if(e.key==="ArrowRight")go(k+1);if(e.key==="ArrowLeft")go(k-1)});
  addEventListener("resize",()=>go(k));go(0)});
/* lightbox: click a picture to see it full screen; sides step through, empty space closes */
const lb=document.createElement("div");lb.className="lb";lb.innerHTML=`<div class="st"></div><button class="nv pv" type="button" aria-label="Previous">←</button><button class="nv nx" type="button" aria-label="Next">→</button><button class="x" type="button">Close</button><p class="ct"></p>`;document.body.appendChild(lb);
let L=[],li=0;const st=lb.querySelector(".st");
const show=j=>{li=(j+L.length)%L.length;const s=L[li];st.innerHTML=isV(s)?`<video src="${s}" controls autoplay playsinline></video>`:`<img src="${s}" alt="">`;lb.querySelector(".ct").textContent=L.length>1?`${li+1} / ${L.length}`:"";lb.querySelectorAll(".nv").forEach(b=>b.style.display=L.length>1?"":"none")};
const openLB=(list,j)=>{L=list;show(j);lb.classList.add("on");document.querySelectorAll(".blk video").forEach(v=>v.pause())};
const closeLB=()=>{lb.classList.remove("on");st.innerHTML="";vis.forEach(v=>v.play().catch(()=>{}))};
lb.addEventListener("click",e=>{if(e.target.closest(".pv"))show(li-1);else if(e.target.closest(".nx"))show(li+1);else if(!e.target.closest(".st"))closeLB()});
addEventListener("keydown",e=>{if(!lb.classList.contains("on"))return;if(e.key==="Escape")closeLB();if(e.key==="ArrowRight")show(li+1);if(e.key==="ArrowLeft")show(li-1)});
/* carousels: the picture in the middle opens, the others step */
app.querySelectorAll(".car").forEach(c=>{const list=[...c.querySelectorAll(".sl img")].map(i=>i.getAttribute("src"));
  c.addEventListener("click",e=>{const s=e.target.closest(".sl");if(s&&s.style.opacity==="1"&&!c.classList.contains("cut")&&c.dataset.moved!=="1")openLB(list,[...s.parentNode.children].indexOf(s))},true)});
/* blocks: every picture and film opens; films play only on screen */
const media2=[...app.querySelectorAll(".blk img,.blk video")];const srcs=media2.map(m=>m.getAttribute("src"));
media2.forEach((m,k)=>m.addEventListener("click",()=>openLB(srcs,k)));
const vis=new Set();const io=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting){vis.add(v);v.play().catch(()=>{})}else{vis.delete(v);v.pause()}}),{threshold:.25});
app.querySelectorAll(".blk video,.lap video").forEach(v=>io.observe(v));
app.querySelectorAll(".snd").forEach(b=>b.addEventListener("click",e=>{e.stopPropagation();const v=b.previousElementSibling;v.muted=!v.muted;b.textContent=v.muted?"Sound on":"Sound off";if(!v.muted)app.querySelectorAll(".blk video").forEach(o=>{if(o!==v){o.muted=true;o.nextElementSibling.textContent="Sound on"}})}));
/* process cut-outs: scattered, a click turns them a little */
app.querySelectorAll(".col").forEach(col=>{let seed=7;const r=()=>(seed=(seed*9301+49297)%233280)/233280;const ps=[...col.children],n=ps.length,mob=innerWidth<760;
  ps.forEach((pc,k)=>{const w=(mob?28:13)+r()*(mob?18:11),row=Math.floor(k/(mob?3:5)),rows=Math.ceil(n/(mob?3:5));
    pc.style.width=w+"%";pc.style.left=Math.max(0,Math.min(100-w,((k%(mob?3:5))/(mob?3:5))*100+(r()-.5)*10))+"%";pc.style.top=(row/rows)*86+(r()-.5)*5+"%";
    let a=(r()-.5)*14;pc.style.transform=`rotate(${a}deg)`;pc.style.zIndex=k;
    pc.addEventListener("click",()=>{a+=(r()<.5?-1:1)*(8+r()*14);pc.style.transform=`rotate(${a}deg) scale(1.04)`;pc.style.zIndex=100+(++top);setTimeout(()=>pc.style.transform=`rotate(${a}deg)`,350)})})});
let top=0;
let ht;addEventListener("pointerdown",e=>{if(e.target.closest(".car.cut"))ht=setTimeout(()=>document.body.classList.add("hold"),380)});
const off=()=>{clearTimeout(ht);document.body.classList.remove("hold")};addEventListener("pointerup",off);addEventListener("pointercancel",off);
app.querySelectorAll(".car.cut").forEach(c=>c.addEventListener("contextmenu",e=>e.preventDefault()));
}
}
