/* Cebimdeki Eskişehir+ v5 — tasarım cilası: ikonlar, boş durumlar, görsel tembelliği */
(function(){
"use strict";
const C=window.CEPLUS;
const SVG={
 bus:'<rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 11h16M8 18v3M16 18v3M8 7h8"/>',
 stamp:'<path d="M7 3h10v5a3 3 0 0 0 1.5 2.6A3 3 0 0 1 20 13v2H4v-2a3 3 0 0 1 1.5-2.4A3 3 0 0 0 7 8z"/><path d="M4 19h16"/>',
 pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
 star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
 check:'<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.7 2.7L16 9.5"/>',
 repeat:'<path d="M17 2l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>'
};
function svg(n){ return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+SVG[n]+'</svg>'; }
const EMOJI={"🚌":"bus","🎫":"stamp","📍":"pin","★":"star","🎉":"check","🔁":"repeat"};

/* Tanıtım ekranındaki emojiyi çizgisel ikonla değiştir */
function fixOb(){
  const p=document.querySelector("#obBody > p");
  if(!p||p.dataset.v5) return;
  const k=EMOJI[p.textContent.trim()];
  if(!k) return;
  p.dataset.v5="1"; p.className="v5-ob-ic"; p.removeAttribute("style"); p.setAttribute("aria-hidden","true");
  p.innerHTML=svg(k);
}
/* Boş durumlardaki emojiyi ikonla değiştir */
function fixEmpty(root){
  (root||document).querySelectorAll(".empty > span:first-child").forEach(sp=>{
    if(sp.dataset.v5) return;
    const k=EMOJI[sp.textContent.trim()];
    if(!k) return;
    sp.dataset.v5="1"; sp.classList.add("v5-empty-ic"); sp.setAttribute("aria-hidden","true");
    sp.innerHTML=svg(k);
  });
}
/* Pasaport: damgasız yuvalarda soluk daire yerine durak numarası */
function fixStamps(){
  const g=document.getElementById("stampGrid"); if(!g) return;
  Array.from(g.children).forEach((el,i)=>{
    if(!el.classList.contains("stamp")||el.classList.contains("done")||el.classList.contains("half")) return;
    const first=el.querySelector("span");
    if(first && !first.classList.contains("v5-slot") && first.textContent.trim()==="○"){
      first.classList.add("v5-slot"); first.setAttribute("aria-hidden","true"); first.removeAttribute("style");
      first.textContent=String(i+1);
    }
  });
}
/* Hava durumu yüklenirken alan ayır */
function fixWx(){
  const w=document.getElementById("wxNow"); if(!w) return;
  w.classList.toggle("v5-wx-loading",/yükleniyor|loading|wird geladen|lädt/i.test(w.textContent));
}

/* Ekran dışındaki arka plan görsellerini yaklaşınca yükle */
const pending=new WeakSet();
let io=null;
function reveal(el){
  const bg=el.dataset.v5bg; if(!bg) return;
  el.style.backgroundImage=bg; delete el.dataset.v5bg;
}
function setupIO(){
  if(io||!("IntersectionObserver" in window)) return;
  io=new IntersectionObserver(es=>{ es.forEach(e=>{ if(e.isIntersecting){ reveal(e.target); io.unobserve(e.target); } }); },{rootMargin:"600px 400px"});
}
function lazyBg(root){
  setupIO();
  const vh=window.innerHeight||800;
  (root||document).querySelectorAll('[style*="background-image"]').forEach(el=>{
    if(el.dataset.v5bg) return;
    const bg=el.style.backgroundImage;
    if(!bg||bg.indexOf("assets/img/")<0) return;
    if(!io) return;
    const scr=el.closest(".screen");
    const r=el.getBoundingClientRect();
    const visible=(!scr||scr.classList.contains("on")) && r.height>0 && r.top<vh+600 && r.bottom>-100;
    if(visible) return;
    el.dataset.v5bg=bg; el.style.backgroundImage="none"; io.observe(el);
  });
}
function revealScreen(id){
  const s=document.getElementById("s-"+id); if(!s) return;
  s.querySelectorAll("[data-v5bg]").forEach(el=>{
    const r=el.getBoundingClientRect();
    if(r.top<(window.innerHeight||800)+600 && r.bottom>-600){ reveal(el); if(io) io.unobserve(el); }
  });
}

let busy=false;
function run(){
  if(busy) return; busy=true;
  try{ fixOb(); fixEmpty(); fixStamps(); fixWx(); lazyBg(); }
  finally{ busy=false; if(mo) mo.takeRecords(); }
}
const mo=new MutationObserver(()=>run());
mo.observe(document.body,{childList:true,subtree:true,characterData:true});

if(typeof show==="function"){
  const _s=show;
  show=function(id){ _s.apply(this,arguments); run(); revealScreen(id); };
}
if(typeof renderOb==="function"){
  const _o=renderOb;
  renderOb=function(){ _o.apply(this,arguments); fixOb(); };
}
run();
/* Dikey kaydırma: görünen ekrandaki, dikeyde yaklaşan görselleri aç (yatay şeritte sağda kalanlar dahil) */
let tick=false;
window.addEventListener("scroll",()=>{
  if(tick) return; tick=true;
  requestAnimationFrame(()=>{
    tick=false;
    const on=document.querySelector(".screen.on"); if(!on) return;
    const vh=window.innerHeight||800;
    on.querySelectorAll("[data-v5bg]").forEach(el=>{
      const r=el.getBoundingClientRect();
      if(r.top<vh+600 && r.bottom>-600){ reveal(el); if(io) io.unobserve(el); }
    });
  });
},{passive:true});
})();
