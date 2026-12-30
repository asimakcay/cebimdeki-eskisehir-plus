/* Cebimdeki Eskişehir+ v4 — Ulaşım: OpenStreetMap tramvay hatları, OtobEs26 ve yol tarifi */
(function(){
"use strict";
const C=window.CEPLUS; if(!C) return;
const $=id=>document.getElementById(id), esc=C.esc;
const lang=()=> (typeof S!=="undefined" && ["tr","en","de"].includes(S.lang)) ? S.lang : "tr";
const TX={
tr:{
 title:"Ulaşım",sub:"Tramvay hatları, duraklar ve OtobEs26",back:"Geri",
 map:"Eskişehir tramvay ve OtobEs26 haritası",reset:"Tüm haritayı göster",
 showOto:"OtobEs26",
 search:"Hat numarası, hat adı veya durak ara…",lines:"Tramvay hatları",stops:"durak",line:"Hat",
 tramStop:"Tramvay durağı",noResult:"Bu aramayla eşleşen hat veya durak bulunamadı.",
 loading:"Ulaşım bilgileri yükleniyor…",loadErr:"Ulaşım bilgileri yüklenemedi. Bağlantınızı kontrol edip tekrar deneyin.",retry:"Tekrar dene",
 offline:"İnternet bağlantısı yok. Harita altlığı yüklenemiyor; hatlar ve duraklar cihazdaki verilerle gösteriliyor.",
 tileErr:"Harita altlığının bir bölümü yüklenemedi. Hatlar ve duraklar gösterilmeye devam ediyor.",
 nearest:"En yakın tramvay durağı",walk:"yürüme",directions:"Yol tarifi al",dirTo:"Google Haritalar ile toplu taşıma yol tarifi",
 openStop:"OtobEs26 durağını aç",showMap:"Haritada göster",direction:"Yön",
 derived:"Bu hattın durak sırası, OpenStreetMap'teki hat güzergâhından çıkarıldı.",
 noStops:"Bu hattın durak listesi kaynakta bulunmuyor.",
 official:"Otobüs hatları ve canlı sefer için",officialD:"Güncel otobüs hatlarını, hareket saatlerini ve canlı seferleri resmî kaynaklardan öğrenebilirsiniz.",
 estram:"ESTRAM resmî sitesi",mobil:"ESTRAM Mobil",bus:"ESTRAM hareket saatleri",
 note:"Bu ekran canlı sefer veya rota planlama sunmaz. Kartlardaki yürüme mesafeleri kuş uçuşu yaklaşık değerlerdir; gerçek mesafe daha uzun olabilir. Yol tarifi Google Haritalar'da açılır.",
 source:"Hat verisi: OpenStreetMap katkıcıları, Aralık 2026",
 more:"Diğer tramvay durakları",count:"{l} tramvay hattı · {s} tramvay durağı",
 zoomIn:"Yakınlaştır",zoomOut:"Uzaklaştır",noLine:"Kayıtlı hat bilgisi yok",
 details:"Ulaşım bilgisi",tour:"OtobEs26 turistik hattı",tourD:"Hafta sonları ve resmî tatillerde 08.00–20.00 arası."
},
en:{
 title:"Transport",sub:"Tram lines, stops and OtobEs26",back:"Back",
 map:"Map of Eskişehir trams and OtobEs26",reset:"Show entire map",
 showOto:"OtobEs26",
 search:"Search line number, line name or stop…",lines:"Tram lines",stops:"stops",line:"Line",
 tramStop:"Tram stop",noResult:"No line or stop matches your search.",
 loading:"Loading transport information…",loadErr:"Transport information could not be loaded. Check your connection and try again.",retry:"Try again",
 offline:"You are offline. The base map cannot load; lines and stops are shown from saved data.",
 tileErr:"Part of the base map could not be loaded. Lines and stops are still shown.",
 nearest:"Nearest tram stop",walk:"walk",directions:"Get directions",dirTo:"Public transport directions in Google Maps",
 openStop:"Open OtobEs26 stop",showMap:"Show on map",direction:"Direction",
 derived:"The stop order for this line was derived from its route in OpenStreetMap.",
 noStops:"The source does not list the stops for this line.",
 official:"For bus lines and live departures",officialD:"Find current bus lines, timetables and live departures from official sources.",
 estram:"Official ESTRAM website",mobil:"ESTRAM Mobile",bus:"ESTRAM timetables",
 note:"This screen does not provide live departures or route planning. Walking distances on cards are approximate straight-line distances; the actual walk may be longer. Directions open in Google Maps.",
 source:"Line data: OpenStreetMap contributors, December 2026",
 more:"Other tram stops",count:"{l} tram lines · {s} tram stops",
 zoomIn:"Zoom in",zoomOut:"Zoom out",noLine:"No line recorded",
 details:"Transport information",tour:"OtobEs26 tourist line",tourD:"Weekends and public holidays, 08:00–20:00."
},
de:{
 title:"Verkehr",sub:"Straßenbahnlinien, Haltestellen und OtobEs26",back:"Zurück",
 map:"Karte der Straßenbahnen und von OtobEs26 in Eskişehir",reset:"Gesamte Karte zeigen",
 showOto:"OtobEs26",
 search:"Linie, Linienname oder Haltestelle suchen…",lines:"Straßenbahnlinien",stops:"Haltestellen",line:"Linie",
 tramStop:"Straßenbahnhaltestelle",noResult:"Keine passende Linie oder Haltestelle gefunden.",
 loading:"Verkehrsinformationen werden geladen…",loadErr:"Verkehrsinformationen konnten nicht geladen werden. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.",retry:"Erneut versuchen",
 offline:"Sie sind offline. Die Hintergrundkarte kann nicht geladen werden; Linien und Haltestellen werden aus gespeicherten Daten angezeigt.",
 tileErr:"Ein Teil der Hintergrundkarte konnte nicht geladen werden. Linien und Haltestellen werden weiterhin angezeigt.",
 nearest:"Nächste Straßenbahnhaltestelle",walk:"zu Fuß",directions:"Route anzeigen",dirTo:"ÖPNV-Route in Google Maps",
 openStop:"OtobEs26-Haltestelle öffnen",showMap:"Auf der Karte zeigen",direction:"Richtung",
 derived:"Die Haltestellenreihenfolge dieser Linie wurde aus ihrem Streckenverlauf in OpenStreetMap abgeleitet.",
 noStops:"Die Quelle enthält keine Haltestellenliste für diese Linie.",
 official:"Für Buslinien und aktuelle Abfahrten",officialD:"Aktuelle Buslinien, Fahrpläne und Abfahrten finden Sie bei den offiziellen Anbietern.",
 estram:"Offizielle ESTRAM-Website",mobil:"ESTRAM Mobil",bus:"ESTRAM-Fahrpläne",
 note:"Hier werden keine Live-Abfahrten oder Routenplanung angeboten. Die Entfernungen auf den Karten sind ungefähre Luftlinien; der tatsächliche Fußweg kann länger sein. Routen öffnen sich in Google Maps.",
 source:"Liniendaten: OpenStreetMap-Mitwirkende, Dezember 2026",
 more:"Weitere Straßenbahnhaltestellen",count:"{l} Straßenbahnlinien · {s} Haltestellen",
 zoomIn:"Vergrößern",zoomOut:"Verkleinern",noLine:"Keine Linie erfasst",
 details:"Verkehrsinformationen",tour:"Touristische Linie OtobEs26",tourD:"Am Wochenende und an Feiertagen von 08:00 bis 20:00 Uhr."
}};
const t=k=>(TX[lang()]||TX.tr)[k]||TX.tr[k]||k;
const norm=s=>String(s||"").toLocaleLowerCase("tr").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ı/g,"i");

let TD=null,loading=null,map=null,tiles=null,layer=null,leafletP=null;
let query="",selected=null,showOto=true,backTo="city";
let active=document.querySelector(".screen.on")?.id.slice(2)||"city";
const opened=new Set(),dirs=new Map(),nearCache=new Map();

function meters(a,b){
 const R=6371000,r=x=>x*Math.PI/180,dl=r(b.lat-a.lat),dn=r(b.lng-a.lng);
 const h=Math.sin(dl/2)**2+Math.cos(r(a.lat))*Math.cos(r(b.lat))*Math.sin(dn/2)**2;
 return 2*R*Math.asin(Math.min(1,Math.sqrt(h)));
}
function nearest(p){
 if(!TD||!p) return null;
 const key=p.lat+","+p.lng;
 if(nearCache.has(key)) return nearCache.get(key);
 let best=null;
 TD.stops.forEach((s,i)=>(s.pts||[[s.lat,s.lng]]).forEach(pt=>{
   const d=meters(p,{lat:pt[0],lng:pt[1]});
   if(!best||d<best.d) best={s,i,d};
 }));
 nearCache.set(key,best); return best;
}
function fmtDist(d){
 const loc={tr:"tr-TR",en:"en-GB",de:"de-DE"}[lang()];
 if(d<995) return "~"+Math.max(10,Math.round(d/10)*10)+" m";
 return "~"+(d/1000).toLocaleString(loc,{minimumFractionDigits:1,maximumFractionDigits:1})+" km";
}
function dirLink(p,name){
 const u="https://www.google.com/maps/dir/?api=1&destination="+p.lat+","+p.lng+"&travelmode=transit";
 return '<a class="tr-dir" href="'+esc(u)+'" target="_blank" rel="noopener" aria-label="'+esc(t("directions")+": "+name+" — "+t("dirTo"))+'">'+C.ic("map")+'<span>'+esc(t("directions"))+'</span></a>';
}
function infoHtml(p,name){
 const n=nearest(p); if(!n) return "";
 return '<div class="tr-near" title="'+esc(t("note"))+'">'+C.ic("tram")+'<span>'+esc(t("nearest"))+': <b>'+esc(n.s.name)+'</b> · <span style="white-space:nowrap">'+esc(fmtDist(n.d)+" "+t("walk"))+'</span></span></div>'+dirLink(p,name);
}
function loadData(){
 if(TD) return Promise.resolve(TD);
 if(loading) return loading;
 loading=fetch("./assets/transit.json").then(r=>{ if(!r.ok) throw new Error("transit"); return r.json(); })
  .then(d=>{ TD=d; decorate(); return d; })
  .catch(e=>{ loading=null; throw e; });
 return loading;
}

/* ---------- Kartlara ulaşım bilgisi ---------- */
function stopBubble(box){
 box.addEventListener("click",e=>e.stopPropagation());
 box.addEventListener("keydown",e=>{ if(e.key==="Enter"||e.key===" ") e.stopPropagation(); });
}
function makeInfo(p,name){
 const box=document.createElement("div");
 box.className="tr-info"; box.dataset.tr="1";
 box.setAttribute("role","group"); box.setAttribute("aria-label",t("details")+": "+name);
 box.innerHTML=infoHtml(p,name); stopBubble(box);
 return box;
}
function refreshInfo(box){
 const k=box.dataset.kind, v=box.dataset.key;
 let p=null,name="";
 if(k==="stop"){ p=DATA.stops.find(s=>s.id===v); if(p) name=L(p).name; }
 if(k==="place"){ p=C.PLACES.find(s=>s.id===v); if(p) name=p.name; }
 if(k==="venue"){ p=TD.venues[v]; name=v; }
 if(p){ box.innerHTML=infoHtml(p,name); box.setAttribute("aria-label",t("details")+": "+name); }
}
function attach(parent,p,name,kind,key){
 const box=makeInfo(p,name); box.dataset.kind=kind; box.dataset.key=key; parent.appendChild(box); return box;
}
function convertCarousel(btn){
 const div=document.createElement("div");
 for(const a of Array.from(btn.attributes)) if(a.name!=="type") div.setAttribute(a.name,a.value);
 while(btn.firstChild) div.appendChild(btn.firstChild);
 const open=btn.onclick;
 div.classList.add("tr-carousel");
 div.style.width="260px";
 const h=div.querySelector("h3");
 if(h){
   const b=document.createElement("button"); b.type="button"; b.className="tr-open";
   b.textContent=h.textContent; b.onclick=e=>{ e.stopPropagation(); if(open) open.call(btn,e); };
   h.textContent=""; h.appendChild(b);
 }
 div.onclick=e=>{ if(open) open.call(btn,e); };
 btn.replaceWith(div);
 return div;
}
let decorating=false;
function decorate(){
 if(!TD||decorating) return;
 decorating=true;
 try{
  document.querySelectorAll("article.evc[data-venue]").forEach(el=>{
    if(el.querySelector(":scope > .tr-info")) return;
    const v=TD.venues[el.dataset.venue]; if(v) attach(el,v,el.dataset.venue,"venue",el.dataset.venue);
  });
  document.querySelectorAll("article.place2[data-pid]").forEach(el=>{
    const body=el.querySelector(":scope > .bd");
    if(!body||body.querySelector(":scope > .tr-info")) return;
    const p=C.PLACES.find(x=>x.id===el.dataset.pid); if(p) attach(body,p,p.name,"place",p.id);
  });
  document.querySelectorAll("#stopList > .stop").forEach(el=>{
    const name=(el.querySelector(".name")||{}).textContent;
    const s=el.dataset.sid?DATA.stops.find(x=>x.id===el.dataset.sid):DATA.stops.find(x=>L(x).name===name);
    if(!s) return;
    const wrap=document.createElement("div"); wrap.className="tr-stopwrap";
    el.before(wrap); wrap.appendChild(el);
    attach(wrap,s,L(s).name,"stop",s.id);
  });
  document.querySelectorAll("button.pcard").forEach(btn=>{
    let p=null,name="",kind="",key="";
    if(btn.dataset.stop && btn.parentElement?.id==="homeStops"){ p=DATA.stops.find(s=>s.id===btn.dataset.stop); if(p){name=L(p).name;kind="stop";key=p.id;} }
    else if(btn.dataset.pid && btn.parentElement?.id==="featPlaces"){ p=C.PLACES.find(s=>s.id===btn.dataset.pid); if(p){name=p.name;kind="place";key=p.id;} }
    if(!p) return;
    const div=convertCarousel(btn), body=div.querySelector(".bd");
    if(body) attach(body,p,name,kind,key);
  });
  if(typeof current!=="undefined" && current){
    let box=$("stopTransit");
    if(!box){
      box=document.createElement("div"); box.id="stopTransit"; box.className="tr-info tr-detail";
      const anchor=$("stopName").closest(".row"); anchor.after(box); stopBubble(box);
    }
    const sig=current.id+"|"+lang();
    if(box.dataset.sig!==sig){
      box.dataset.sig=sig; box.dataset.kind="stop"; box.dataset.key=current.id;
      box.innerHTML=infoHtml(current,L(current).name);
      box.setAttribute("role","group"); box.setAttribute("aria-label",t("details")+": "+L(current).name);
    }
  }
 }finally{ decorating=false; if(observer) observer.takeRecords(); }
}

/* ---------- Harita ---------- */
function loadLeaflet(){
 if(window.L && window.L.map) return Promise.resolve(window.L);
 if(leafletP) return leafletP;
 leafletP=new Promise((resolve,reject)=>{
   const s=document.createElement("script"); s.src="./assets/leaflet/leaflet.js";
   s.onload=()=>resolve(window.L);
   s.onerror=()=>{ leafletP=null; s.remove(); reject(new Error("leaflet")); };
   document.head.appendChild(s);
 });
 return leafletP;
}
function dark(){ return document.documentElement.getAttribute("data-theme")==="dark"; }
function reduced(){ return document.documentElement.hasAttribute("data-motion") || window.matchMedia("(prefers-reduced-motion: reduce)").matches; }
function lineColor(l){ return l.color; }
function notice(){
 const el=$("trNotice"); if(!el) return;
 const msg=!navigator.onLine?t("offline"):"";
 el.hidden=!msg; el.textContent=msg;
}
function setTiles(){
 if(!map) return;
 const Lf=window.L;
 if(navigator.onLine){
   if(!tiles){
     tiles=Lf.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{
       maxZoom:19,
       attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'
     });
     tiles.on("tileerror",()=>{ const el=$("trNotice"); if(el && el.hidden){ el.hidden=false; el.textContent=!navigator.onLine?t("offline"):t("tileErr"); } });
   }
   if(!map.hasLayer(tiles)) tiles.addTo(map);
 }else if(tiles && map.hasLayer(tiles)){ map.removeLayer(tiles); }
 notice();
}
function fit(points){
 if(!map||!points.length) return;
 map.fitBounds(window.L.latLngBounds(points),{padding:[24,24],maxZoom:16,animate:!reduced()});
}
function allPoints(){
 const pts=TD.stops.map(s=>[s.lat,s.lng]);
 DATA.stops.forEach(s=>pts.push([s.lat,s.lng]));
 return pts;
}
function linePoints(l){
 const pts=[];
 l.paths.forEach(p=>p.forEach(x=>pts.push(x)));
 l.directions.forEach(d=>d.stops.forEach(i=>pts.push([TD.stops[i].lat,TD.stops[i].lng])));
 return pts;
}
function badge(l){ return '<span class="tr-badge" style="--lc:'+esc(l.color)+'">'+esc(l.ref)+'</span>'; }
function popupStop(i){
 const s=TD.stops[i];
 const ls=s.lines.map(r=>TD.lines.find(l=>l.ref===r)).filter(Boolean);
 return '<div class="tr-pop"><small>'+esc(t("tramStop"))+'</small><b>'+esc(s.name)+'</b><div class="tr-pop-lines">'+(ls.length?ls.map(badge).join(""):esc(t("noLine")))+'</div>'+dirLink(s,s.name)+'</div>';
}
function draw(doFit){
 if(!map||!TD) return;
 const Lf=window.L;
 if(layer) layer.remove();
 layer=Lf.layerGroup().addTo(map);
 const visible=TD.lines.filter(l=>!selected||l.ref===selected);
 visible.forEach(l=>{
   if(l.paths.length){
     Lf.polyline(l.paths,{color:dark()?"#0B1419":"#FFFDF9",weight:selected?9:7,opacity:.85,interactive:false}).addTo(layer);
     const pl=Lf.polyline(l.paths,{color:l.color,weight:selected?6:4,opacity:.95});
     pl.bindTooltip(esc(t("line")+" "+l.ref+" · "+l.name.replace(" - "," – ")),{sticky:true});
     pl.addTo(layer);
   }
 });
 const set=new Set();
 if(selected){ const l=TD.lines.find(x=>x.ref===selected); l.directions.forEach(d=>d.stops.forEach(i=>set.add(i))); }
 TD.stops.forEach((s,i)=>{
   if(selected&&!set.has(i)) return;
   const l=selected?TD.lines.find(x=>x.ref===selected):null;
   const m=Lf.circleMarker([s.lat,s.lng],{radius:selected?5.5:4,color:l?l.color:"#14242D",weight:2,fillColor:"#FFFFFF",fillOpacity:1});
   m.bindPopup(()=>popupStop(i));
   m.on("add",()=>{ const p=m.getElement(); if(p){ p.setAttribute("aria-label",t("tramStop")+": "+s.name); p.setAttribute("role","button"); }});
   m.addTo(layer);
 });
 if(showOto){
   DATA.stops.forEach((s,i)=>{
     const icon=Lf.divIcon({className:"tr-oto-icon",html:'<span>'+(i+1)+'</span>',iconSize:[44,44],iconAnchor:[22,22],popupAnchor:[0,-14]});
     const m=Lf.marker([s.lat,s.lng],{icon,title:"OtobEs26: "+L(s).name,alt:"OtobEs26: "+L(s).name,zIndexOffset:1000});
     m.bindPopup(()=>'<div class="tr-pop"><small>OtobEs26 · '+(i+1)+' / '+DATA.stops.length+'</small><b>'+esc(L(s).name)+'</b><button type="button" class="tr-dir" data-tr-stop="'+esc(s.id)+'">'+esc(t("openStop"))+'</button>'+dirLink(s,L(s).name)+'</div>');
     m.addTo(layer);
   });
 }
 if(doFit){ const l=TD.lines.find(x=>x.ref===selected); fit(l?linePoints(l):allPoints()); }
}
function syncControls(){
 const chips=$("trChips"); if(!chips) return;
 chips.setAttribute("aria-label",t("lines"));
 chips.innerHTML='<button type="button" data-line="" aria-pressed="'+(!selected)+'">'+esc(t("allLinesFallback")!=="allLinesFallback"?t("allLinesFallback"):({tr:"Tüm hatlar",en:"All lines",de:"Alle Linien"}[lang()]))+'</button>'+
 TD.lines.map(l=>'<button type="button" data-line="'+esc(l.ref)+'" aria-pressed="'+(selected===l.ref)+'" aria-label="'+esc(t("line")+" "+l.ref+": "+l.name)+'"><i class="tr-dot" style="background:'+esc(l.color)+'" aria-hidden="true"></i>'+esc(l.ref)+'</button>').join("");
 chips.querySelectorAll("[data-line]").forEach(b=>b.onclick=()=>{ selected=b.dataset.line||null; syncControls(); draw(true); renderList(); });
 const o=$("trOto"); o.setAttribute("aria-pressed",String(showOto));
 o.setAttribute('aria-label',{tr:'OtobEs26 duraklarını göster',en:'Show OtobEs26 stops',de:'OtobEs26-Haltestellen anzeigen'}[lang()]); o.innerHTML='<i class="tr-oto-key" aria-hidden="true">1</i><span>'+esc(t("showOto"))+'</span>';
 const r=$("trReset"); r.textContent=t("reset");
}
function renderList(){
 const box=$("trList"); if(!box||!TD) return;
 const q=norm(query.trim());
 let html="",count=0;
 const matchedStops=new Set();
 TD.stops.forEach((s,i)=>{ if(q&&norm(s.name).includes(q)) matchedStops.add(i); });
 TD.lines.forEach(l=>{
   const di=dirs.get(l.ref)||0, d=l.directions[di];
   const lineMatch=!q||norm(l.ref).includes(q)||norm(l.name).includes(q)||l.directions.some(x=>norm(x.name).includes(q));
   const stopMatch=q&&l.directions.some(x=>x.stops.some(i=>matchedStops.has(i)));
   if(!lineMatch&&!stopMatch) return;
   count++;
   const isOpen=opened.has(l.ref)||!!(q&&stopMatch);
   const bodyId="tr-body-"+l.ref;
   html+='<article class="tr-line'+(selected===l.ref?" selected":"")+'" style="--lc:'+esc(l.color)+'">'
    +'<button type="button" class="tr-line-head" data-toggle="'+esc(l.ref)+'" aria-expanded="'+isOpen+'" aria-controls="'+bodyId+'">'
    +badge(l)+'<span class="tr-line-t"><b>'+esc(d.name)+'</b><span>'+esc(t("line")+" "+l.ref+" · "+d.stops.length+" "+t("stops"))+'</span></span>'
    +'<span class="tr-chev" aria-hidden="true">⌄</span></button>'
    +'<div class="tr-line-body" id="'+bodyId+'"'+(isOpen?"":" hidden")+'>';
   if(l.directions.length>1){
     html+='<div class="tr-dirs" role="group" aria-label="'+esc(t("direction"))+'">'+l.directions.map((x,j)=>'<button type="button" data-dir-line="'+esc(l.ref)+'" data-dir="'+j+'" aria-pressed="'+(j===di)+'">'+esc(x.name)+'</button>').join("")+'</div>';
   }
   html+='<button type="button" class="tr-dir tr-mapbtn" data-map="'+esc(l.ref)+'">'+C.ic("map")+'<span>'+esc(t("showMap"))+'</span></button>';
   if(d.derived) html+='<p class="tr-small">'+esc(t("derived"))+'</p>';
   if(d.stops.length){
     html+='<ol class="tr-stops">'+d.stops.map(i=>{ const s=TD.stops[i]; return '<li><button type="button" data-tram="'+i+'"'+(q&&matchedStops.has(i)?' class="match"':"")+' aria-label="'+esc(s.name+" — "+t("showMap"))+'">'+esc(s.name)+'</button></li>'; }).join("")+'</ol>';
   }else html+='<p>'+esc(t("noStops"))+'</p>';
   html+='</div></article>';
 });

 // OtobEs26
 const otoNorm=norm("OtobEs26 turistik touristisch tourist");
 const otoMatch=!q||otoNorm.includes(q);
 const otoStops=DATA.stops.map((s,i)=>({s,i})).filter(x=>otoMatch||norm(L(x.s).name+" "+x.s.tr.name).includes(q));
 let oto="";
 if(otoStops.length){
   count++;
   const isOpen=opened.has("otobes")||!!q;
   oto='<article class="tr-line tr-tour" style="--lc:#8E3C21"><button type="button" class="tr-line-head" data-toggle="otobes" aria-expanded="'+isOpen+'" aria-controls="tr-body-otobes"><span class="tr-badge tr-busbadge">'+C.ic("bus")+'</span><span class="tr-line-t"><b>'+esc(t("tour"))+'</b><span>'+DATA.stops.length+' '+esc(t("stops"))+'</span></span><span class="tr-chev" aria-hidden="true">⌄</span></button>'
    +'<div class="tr-line-body" id="tr-body-otobes"'+(isOpen?"":" hidden")+'><p class="tr-small">'+esc(t("tourD"))+'</p><ol class="tr-stops">'+otoStops.map(({s,i})=>'<li value="'+(i+1)+'"><button type="button" data-tr-stop="'+esc(s.id)+'">'+esc(L(s).name)+'</button></li>').join("")+'</ol></div></article>';
 }
 let extra="";
 const extras=[...matchedStops].filter(i=>!TD.lines.some(l=>l.directions.some(d=>d.stops.includes(i))));
 if(extras.length){
   count++;
   extra='<article class="tr-line"><div class="tr-line-body"><h3 class="tr-h3">'+esc(t("more"))+'</h3><ul class="tr-extra">'+extras.map(i=>'<li><button type="button" data-tram="'+i+'" aria-label="'+esc(TD.stops[i].name+" — "+t("showMap"))+'">'+esc(TD.stops[i].name)+'</button></li>').join("")+'</ul></div></article>';
 }
 box.innerHTML=count?html+extra+oto:'<div class="card">'+esc(t("noResult"))+'</div>';
 $("trStatus").textContent=q?(count?"":t("noResult")):"";
 box.querySelectorAll("[data-toggle]").forEach(b=>b.onclick=()=>{
   const k=b.dataset.toggle, now=b.getAttribute("aria-expanded")!=="true";
   if(now) opened.add(k); else opened.delete(k);
   b.setAttribute("aria-expanded",String(now));
   $(b.getAttribute("aria-controls")).hidden=!now;
 });
 box.querySelectorAll("[data-dir-line]").forEach(b=>b.onclick=()=>{ dirs.set(b.dataset.dirLine,Number(b.dataset.dir)); renderList(); const again=box.querySelector('[data-dir-line="'+b.dataset.dirLine+'"][data-dir="'+b.dataset.dir+'"]'); if(again) again.focus(); });
 box.querySelectorAll("[data-map]").forEach(b=>b.onclick=()=>{ selected=b.dataset.map; syncControls(); draw(true); renderList(); $("trMap").scrollIntoView({behavior:reduced()?"auto":"smooth",block:"center"}); });
}
function focusTram(i){
 const s=TD.stops[i]; if(!s||!map) return;
 selected=null; syncControls(); draw(false); renderList();
 $("trMap").scrollIntoView({behavior:reduced()?"auto":"smooth",block:"center"});
 map.setView([s.lat,s.lng],16,{animate:!reduced()});
 window.L.popup().setLatLng([s.lat,s.lng]).setContent(popupStop(i)).openOn(map);
}
function extLink(url,label){
 return '<a class="tr-official" href="'+url+'" target="_blank" rel="noopener"><span>'+esc(label)+'</span>'+C.ic("ext")+'</a>';
}
function renderStatic(){
 $("trTitle").textContent=t("title"); $("trSub").textContent=t("sub");
 $("trBack").setAttribute("aria-label",t("back"));
 const inp=$("trSearch"); inp.placeholder=t("search"); inp.setAttribute("aria-label",t("search"));
 $("trListTitle").textContent=t("lines");
 $("trMap").setAttribute("aria-label",t("map"));
 $("trLegend").innerHTML='<span><i class="tr-line-key" aria-hidden="true"></i>'+esc({tr:"Tramvay",en:"Tram",de:"Straßenbahn"}[lang()])+'</span><span><i class="tr-oto-key" aria-hidden="true">1</i>OtobEs26</span>';
 $("trOfficial").innerHTML='<h2>'+esc(t("official"))+'</h2><p>'+esc(t("officialD"))+'</p>'
   +extLink("https://www.estram.com.tr/",t("estram"))
   +extLink("https://www.estram.com.tr/sayfalar.php?sayfalar_id=23",t("mobil"))
   +extLink("https://www.estram.com.tr/hareket-saatleri.php?cat_icerik=4",t("bus"));
 $("trFoot").innerHTML='<p>'+esc(t("note"))+'</p><p class="tr-source"><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">'+esc(t("source"))+'</a></p>';
}
async function renderTransit(){
 renderStatic();
 try{ await loadData(); }
 catch(e){
   $("trList").innerHTML='<div class="card"><p>'+esc(t("loadErr"))+'</p><button type="button" class="tr-dir" id="trRetry">'+esc(t("retry"))+'</button></div>';
   $("trRetry").onclick=renderTransit; return;
 }
 $("trCount").textContent=t("count").replace("{l}",TD.lines.length).replace("{s}",TD.stops.length);
 syncControls(); renderList();
 try{
   const Lf=await loadLeaflet();
   if(active!=="transit") return;
   if(!map){
     map=Lf.map("trMap",{zoomControl:false,scrollWheelZoom:false,zoomAnimation:!reduced(),fadeAnimation:!reduced(),markerZoomAnimation:!reduced()});
     setTiles(); layer=null; draw(true);
   }
   const old=document.querySelector("#trMap .leaflet-control-zoom");
   if(old) map.removeControl(map._trZoom);
   map._trZoom=Lf.control.zoom({zoomInTitle:t("zoomIn"),zoomOutTitle:t("zoomOut")}).addTo(map);
   setTiles();
   map.invalidateSize();
   draw(false);
   requestAnimationFrame(()=>{ if(map) map.invalidateSize(); });
 }catch(e){
   const el=$("trNotice"); el.hidden=false; el.textContent=t("loadErr");
 }
}

const nav=document.querySelector("nav");
const section=document.createElement("section");
section.className="screen"; section.id="s-transit"; section.setAttribute("aria-labelledby","trTitle");
section.innerHTML='<div class="top"><button type="button" class="btn ghost sm" id="trBack">←</button><div class="sx-head"><h1 id="trTitle"></h1><p class="muted" id="trSub"></p></div></div>'
 +'<p class="tr-count" id="trCount"></p>'
 +'<div id="trChips" class="chips2" role="group"></div>'
 +'<div id="trMap" class="tr-map" role="region"></div>'
 +'<p id="trNotice" class="tr-notice" role="status" hidden></p>'
 +'<div id="trLegend" class="tr-legend"></div>'
 +'<div class="tr-tools"><button type="button" id="trOto" class="tr-toggle" aria-pressed="true"></button><button type="button" id="trReset" class="tr-toggle"></button></div>'
 +'<div class="sec2"><h2 id="trListTitle"></h2></div>'
 +'<div class="srch"><span aria-hidden="true"><svg class="ic" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg></span><input type="search" id="trSearch" autocomplete="off" enterkeyhint="search" aria-controls="trList"></div>'
 +'<p id="trStatus" class="tr-sr" role="status" aria-live="polite"></p><div id="trList"></div>'
 +'<div id="trOfficial" class="card tr-officials"></div><div id="trFoot" class="tr-foot"></div>';
nav.before(section);
$("trBack").onclick=()=>show(backTo&&backTo!=="transit"?backTo:"city");
$("trSearch").oninput=e=>{ query=e.target.value; renderList(); };
$("trOto").onclick=()=>{ showOto=!showOto; if(TD){ syncControls(); draw(false); } };
$("trReset").onclick=()=>{ selected=null; if(TD){ syncControls(); draw(true); renderList(); } };
section.addEventListener("click",e=>{
 const st=e.target.closest("[data-tr-stop]");
 if(st){ const s=DATA.stops.find(x=>x.id===st.dataset.trStop); if(s) openStop(s); return; }
 const tr=e.target.closest("[data-tram]");
 if(tr) focusTram(Number(tr.dataset.tram));
});

function homeQuick(){
 document.querySelectorAll("#s-city .quick2 button").forEach(b=>{
   if(b.dataset.transit==="1" || b.textContent.trim()==="Ulaşım"){
     b.dataset.transit="1"; b.removeAttribute("data-go");
     const sp=b.querySelector("span:last-child"); if(sp) sp.textContent=t("title");
     b.setAttribute("aria-label",t("title"));
     b.onclick=()=>show("transit");
   }
 });
}
window.addEventListener("offline",setTiles);
window.addEventListener("online",()=>{ setTiles(); });

let observer=new MutationObserver(()=>decorate());
const _show4=show;
show=function(id){
 const prev=active;
 if(id==="transit"&&prev!=="transit") backTo=prev||"city";
 active=id;
 _show4(id);
 homeQuick();
 if(id==="transit"){
   document.querySelectorAll("nav button").forEach(b=>b.toggleAttribute("aria-current",false));
   const b=document.querySelector('nav button[data-nav="city"]'); if(b) b.setAttribute("aria-current","page");
   renderTransit();
 }
 decorate();
};
const _apply4=applyLang;
applyLang=function(){
 _apply4(...arguments);
 homeQuick();
 if(TD){ document.querySelectorAll(".tr-info").forEach(refreshInfo); const x=$("stopTransit"); if(x&&current) x.dataset.sig=current.id+"|"+lang(); }
 if(active==="transit") renderTransit();
};
observer.observe(document.body,{childList:true,subtree:true});
new MutationObserver(()=>{ if(map) draw(false); }).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
homeQuick();
loadData().then(()=>{ if(active==="transit") renderTransit(); }).catch(()=>{});
if(!document.querySelector("#s-city") ) return;
window.CEPLUS_TRANSIT={get data(){return TD;},load:loadData,search:q=>{
 if(!TD) return [];
 const n=norm(q); if(!n) return [];
 const out=[];
 TD.lines.forEach(l=>{ if(norm(l.ref+" "+l.name).includes(n)) out.push(l.ref); });
 return out;
},open:q=>{ query=q||""; $("trSearch").value=query; show("transit"); }};
})();
