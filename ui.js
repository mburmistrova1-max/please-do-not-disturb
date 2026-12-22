/* Injects the System-style bar + menu. opts: {mid:"Works", midHref:"works.html", right:"About", rightHref:"works.html#about", progress:el|false} */
window.UI=function(o={}){
  const bar=document.createElement("div");bar.className="bar";
  bar.innerHTML=`<button data-menu>${ME.name}</button><a class="mid" href="${o.midHref||"works.html"}"><i></i><span>${o.mid||"Works"}</span></a><a href="${o.rightHref||"works.html#about"}">${o.right||"About"}</a>`;
  document.body.appendChild(bar);
  const m=document.createElement("div");m.className="menu";m.setAttribute("aria-hidden","true");
  m.innerHTML=`<div class="who">${ME.name}</div><nav><a href="index.html">The room</a><a href="works.html">Works</a><a href="works.html#about">About</a><a href="mailto:${ME.mail}">Contact</a><a href="${ME.ig}" target="_blank" rel="noopener">Instagram</a><a href="${ME.li}" target="_blank" rel="noopener">LinkedIn</a></nav><button class="close">Close</button>`;
  document.body.appendChild(m);
  const open=v=>{m.classList.toggle("open",v);m.setAttribute("aria-hidden",!v)};
  bar.querySelector("[data-menu]").onclick=()=>open(true);m.querySelector(".close").onclick=()=>open(false);
  addEventListener("keydown",e=>{if(e.key==="Escape")open(false)});
  if(o.progress){const fill=bar.querySelector(".mid i");const el=o.progress===true?document.documentElement:o.progress;
    const f=()=>{const t=el===document.documentElement?scrollY:el.scrollTop,h=(el.scrollHeight-(el===document.documentElement?innerHeight:el.clientHeight))||1;fill.style.width=Math.min(100,t/h*100)+"%"};
    (el===document.documentElement?window:el).addEventListener("scroll",f,{passive:true});f()}
  return {bar,setMid:(t)=>{bar.querySelector(".mid span").textContent=t}};
};
