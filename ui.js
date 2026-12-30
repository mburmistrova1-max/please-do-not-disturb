/* The bar — the same on every page: Works · name (home) · About. Side buttons equal, the name centred.
   opts: {progress:true} fills the name cell as you read.
         {project:"Name"} on a project page: once you scroll past the top, the bar turns into  ← Back · Name,
         and the name cell fills to the end of the page. */
window.UI=function(o={}){
  const bar=document.createElement("nav");bar.className="bar";bar.setAttribute("aria-label","Main");
  bar.innerHTML=`<a href="works.html">Works</a>${o.home?`<span class="mid"><i></i><span>${ME.name}</span></span>`:`<a class="mid" href="index.html"><i></i><span>${ME.name}</span></a>`}<a href="about.html">About</a>`;
  document.body.appendChild(bar);
  let pbar=null;
  if(o.project){pbar=document.createElement("nav");pbar.className="bar pbar off";pbar.setAttribute("aria-label","Project");
    pbar.innerHTML=`<a href="works.html" class="back">← Back</a><span class="mid"><i></i><span>${o.project}</span></span>`;
    document.body.appendChild(pbar)}
  const fills=[...document.querySelectorAll(".bar .mid i")];
  const f=()=>{const h=(document.documentElement.scrollHeight-innerHeight)||1,p=Math.min(100,scrollY/h*100);
    if(o.progress)fills.forEach(i=>i.style.width=p+"%");
    if(pbar){const on=scrollY>innerHeight*.55;pbar.classList.toggle("off",!on);bar.classList.toggle("off",on)}};
  addEventListener("scroll",f,{passive:true});addEventListener("resize",f);f();
  return {bar};
};
