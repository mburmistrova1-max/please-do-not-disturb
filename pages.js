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
.idx ol{list-style:none;padding:0;margin:0;display:grid;gap:clamp(14px,2.2vw,30px)}
.idx li{position:relative}
.idx ol{position:relative}
.idx .band{position:absolute;left:50%;width:100vw;margin-left:-50vw;top:0;height:0;background:var(--ink);opacity:0;pointer-events:none;z-index:0;transition:transform .7s cubic-bezier(.22,1,.36,1),height .7s cubic-bezier(.22,1,.36,1),opacity .6s ease}
.idx .band.on{opacity:1}
.idx a{position:relative;z-index:1;display:inline-block;font:700 clamp(30px,3.6vw,56px)/1.02 var(--f);letter-spacing:-.035em;transition:color .35s ease}
.idx ol.dim a{color:#d6d6d6}
.idx ol.dim li.on a{color:#fff;transition-delay:.08s}
.idx .pv{position:absolute;top:50%;z-index:2;pointer-events:none;opacity:0;filter:blur(6px);transition:opacity .7s ease,filter .7s ease,transform 1.1s cubic-bezier(.22,1,.36,1)}
.idx .pv img,.idx .pv video{display:block;width:100%;height:100%;object-fit:cover;background:#222}
.idx .pv.l{right:100%;margin-right:clamp(16px,2vw,32px);width:clamp(90px,8vw,130px);aspect-ratio:3/4;transform:translateY(-50%) scale(.96)}
.idx .pv.r{left:100%;margin-left:clamp(16px,2vw,32px);width:clamp(130px,12vw,190px);aspect-ratio:16/10;transform:translateY(-50%) scale(.96)}
.idx li.on .pv{opacity:1;filter:none;transform:translateY(-50%) scale(1)}
@media(max-width:760px){.idx a{font-size:9.5vw}.idx .pv{display:none}}
`);
const second=w=>w.loop||(w.imgs||[]).find(x=>x!==cover(w))||cover(w);
const pv=(src,c)=>`<span class="pv ${c}" aria-hidden="true">${/\.mp4$/.test(src)?`<video src="${src}" muted loop playsinline preload="none"></video>`:`<img src="${src}" alt="" loading="lazy">`}</span>`;
app.innerHTML=`<nav class="idx" aria-label="Works"><ol>${WORKS.map(w=>`<li><a href="works.html?p=${w.id}" data-id="${w.id}">${pv(cover(w),"l")}${w.name}${pv(second(w),"r")}</a></li>`).join("")}</ol></nav>${foot}`;
const ol=app.querySelector(".idx ol"),band=document.createElement("div");band.className="band";ol.prepend(band);const links=[...ol.querySelectorAll("a")],touch=matchMedia("(hover:none)").matches;
let cur=null;const show=a=>{if(a===cur)return;if(cur){cur.parentNode.classList.remove("on");cur.querySelectorAll("video").forEach(v=>v.pause())}cur=a;
  if(!a){ol.classList.remove("dim");band.classList.remove("on");return}ol.classList.add("dim");a.parentNode.classList.add("on");const li=a.parentNode,pad=li.offsetHeight*.28,fresh=!band.classList.contains("on");if(fresh){band.style.transition="none";band.style.transform=`translateY(${li.offsetTop-pad}px)`;band.style.height=li.offsetHeight+pad*2+"px";band.offsetWidth;band.style.transition=""}band.style.transform=`translateY(${li.offsetTop-pad}px)`;band.style.height=li.offsetHeight+pad*2+"px";band.classList.add("on");a.querySelectorAll("video").forEach(v=>v.play().catch(()=>{}))};
links.forEach(a=>{a.addEventListener("pointerenter",e=>{if(e.pointerType!=="touch")show(a)});a.addEventListener("focus",()=>show(a))});
ol.addEventListener("pointerleave",e=>{if(e.pointerType!=="touch")show(null)});
if(touch){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)show(e.target)}),{rootMargin:"-45% 0px -45% 0px"});links.forEach(a=>io.observe(a))}
}else{ /* ============ a project ============ */
document.title=W.name+" — "+ME.name;UI({progress:true});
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
`);
const i=WORKS.indexOf(W),N=WORKS[(i+1)%WORKS.length];
const gal=(arr,cls="",sk)=>`<div class="car ${cls}" data-n="${arr.length}"><div class="tr">${arr.map((s,k)=>`<div class="sl"><img src="${s}" alt="${W.name}, ${k+1} of ${arr.length}" draggable="false" loading="lazy"></div>`).join("")}</div>${sk?`<div class="sk"><img alt="Sketch"></div>`:""}</div><p class="cc"><span><b class="ct">1 of ${arr.length}</b></span><span>${sk?"Click for the next look · hold to see the sketch":"Click for the next image"}</span></p>`;
const rest=W.imgs.filter(s=>s!==W.hero);
app.innerHTML=`<header class="hero">${media(W.loop||cover(W))}${W.full?`<button class="play">Play the film with sound</button>`:""}
 <div class="t"><h1>${W.name}</h1><p class="meta">${W.type}${W.year?" · "+W.year:""}<br>${W.role||""}</p></div></header>
 <section class="lead"><dl>${W.credits.map(c=>`<div><dt>${c[0]}</dt><dd>${c[1]}</dd></div>`).join("")}</dl>
 <div><p class="big">${W.lead}</p>${W.text.length||W.yt?`<div class="body">${W.text.map(t=>`<p>${t}</p>`).join("")}${W.yt?`<p><a href="${W.yt}" target="_blank" rel="noopener">Watch the full film ↗</a></p>`:""}</div>`:""}</div></section>
 ${W.cut?gal(W.cut,"cut",1):""}
 ${rest.length?gal(rest):""}
 <a class="next" href="works.html?p=${N.id}">${media(N.loop||cover(N))}<span class="t"><small>Next</small><b>${N.name}</b></span></a>${foot}`;
const pb=app.querySelector(".play");if(pb)pb.onclick=()=>{const h=app.querySelector(".hero");h.querySelector("video,img").remove();pb.remove();const v=document.createElement("video");v.src=W.full;v.controls=true;v.autoplay=true;v.playsInline=true;v.style.cssText="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#000;z-index:3";h.appendChild(v)};
app.querySelectorAll(".car").forEach(c=>{const tr=c.querySelector(".tr"),sl=[...tr.children],ct=c.nextElementSibling.querySelector(".ct"),n=sl.length;let k=0;
  const go=j=>{k=(j+n)%n;const s=sl[k];tr.style.transform=`translateX(${-(s.offsetLeft+s.offsetWidth/2)}px)`;ct.textContent=`${k+1} of ${n}`;sl.forEach((x,m)=>x.style.opacity=m===k?1:.25);
    const sk=c.querySelector(".sk img");if(sk&&W.sketch)sk.src=W.sketch[k%W.sketch.length]};
  sl.forEach(s=>s.querySelector("img").addEventListener("load",()=>go(k)));
  let x0=null,t0=0;c.addEventListener("pointerdown",e=>{x0=e.clientX;t0=Date.now()});
  c.addEventListener("pointerup",e=>{if(x0==null)return;const dx=e.clientX-x0;x0=null;if(Math.abs(dx)>40)go(k+(dx<0?1:-1));else if(Date.now()-t0<350){const r=c.getBoundingClientRect();go(k+(e.clientX<r.left+r.width*.3?-1:1))}});
  c.tabIndex=0;c.addEventListener("keydown",e=>{if(e.key==="ArrowRight")go(k+1);if(e.key==="ArrowLeft")go(k-1)});
  addEventListener("resize",()=>go(k));go(0)});
let ht;addEventListener("pointerdown",e=>{if(e.target.closest(".car.cut"))ht=setTimeout(()=>document.body.classList.add("hold"),380)});
const off=()=>{clearTimeout(ht);document.body.classList.remove("hold")};addEventListener("pointerup",off);addEventListener("pointercancel",off);
app.querySelectorAll(".car.cut").forEach(c=>c.addEventListener("contextmenu",e=>e.preventDefault()));
}
}
