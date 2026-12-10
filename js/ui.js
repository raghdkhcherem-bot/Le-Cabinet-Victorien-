export function announce(msg){const l=document.getElementById("live");if(!l)return;l.textContent="";setTimeout(()=>{l.textContent=msg},60)}
export function initNav(){
 const nav=document.querySelector(".site-nav"),btn=document.getElementById("menu-btn");if(!nav||!btn)return;
 const set=o=>{nav.dataset.open=o;btn.setAttribute("aria-expanded",o)};
 btn.addEventListener("click",()=>set(btn.getAttribute("aria-expanded")!=="true"));
 nav.addEventListener("keydown",e=>{if(e.key==="Escape"&&btn.getAttribute("aria-expanded")==="true"){set(false);btn.focus()}});
}
export function initTheme(){
 const b=document.getElementById("theme-btn");if(!b)return;
 let saved=null;try{saved=localStorage.getItem("theme")}catch(e){}
 const dark=saved?saved==="dark":matchMedia("(prefers-color-scheme: dark)").matches;
 const apply=d=>{document.documentElement.dataset.theme=d?"dark":"light";b.setAttribute("aria-pressed",d)};apply(dark);
 b.addEventListener("click",()=>{const d=b.getAttribute("aria-pressed")!=="true";apply(d);try{localStorage.setItem("theme",d?"dark":"light")}catch(e){}announce(d?"Thème sombre activé":"Thème clair activé")});
}
