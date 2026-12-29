/* The bar — the same on every page: Works · name (home) · About. Side buttons equal, the name centred.
   opts: {progress:true} fills the name cell as you read. */
window.UI=function(o={}){
  const bar=document.createElement("nav");bar.className="bar";bar.setAttribute("aria-label","Main");
  bar.innerHTML=`<a href="works.html">Works</a>${o.home?`<span class="mid"><i></i><span>${ME.name}</span></span>`:`<a class="mid" href="index.html"><i></i><span>${ME.name}</span></a>`}<a href="works.html#about">About</a>`;
  document.body.appendChild(bar);
  if(o.progress){const fill=bar.querySelector(".mid i");
    const f=()=>{const h=(document.documentElement.scrollHeight-innerHeight)||1;fill.style.width=Math.min(100,scrollY/h*100)+"%"};
    addEventListener("scroll",f,{passive:true});f()}
  return {bar};
};
