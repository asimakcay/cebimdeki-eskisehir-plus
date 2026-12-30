/* ═══════════════ Cebimdeki Eskişehir+ v3 — bölümler, arama, nöbetçi eczane, erişilebilirlik ═══════════════ */
(function(){
"use strict";
const C=window.CEPLUS; if(!C) return;
const ic=C.ic, esc=C.esc;
const $=id=>document.getElementById(id);
const lang=()=>(typeof S!=="undefined"&&S.lang)||"tr";

/* ---------- Çeviriler (TR / EN / DE) ---------- */
const T={
 tr:{sections:"Tüm Bölümler",sectionsSub:"Aradığın her şey tek listede",search:"Ne arıyorsun? Durak, mekân, etkinlik…",searchAll:"Bölüm, durak, mekân, etkinlik ara…",favs:"Sık kullandıklarım",favHint:"Yıldıza dokunarak bölümleri buraya ekleyebilirsin.",noFav:"Henüz sık kullanılan yok. Aşağıdaki bölümlerin yanındaki yıldıza dokun.",all:"Tümü",results:"Arama sonuçları",noResult:"Sonuç bulunamadı. Farklı bir kelime dene.",
  stop:"Durak",place:"Mekân",event:"Etkinlik",news:"Haber",section:"Bölüm",clear:"Aramayı temizle",back:"Geri",star:"Sık kullanılanlara ekle",unstar:"Sık kullanılanlardan çıkar",
  pharmacy:"Nöbetçi Eczane",pharmToday:"Bugünün nöbetçileri",pharmSearch:"Eczane, ilçe veya mahalle ara…",call:"Ara",map:"Harita",directions:"Yol tarifi",official:"Eczacı Odası resmî listesini aç",
  pharmNote:"Liste Eskişehir Eczacı Odası'nın resmî nöbet listesinden 30 Aralık 2026'da alındı. Nöbetler her gün değişir; gitmeden önce resmî listeden kontrol et.",
  pharmStale:"Bu liste 30 Aralık 2026 nöbetine aittir. Bugünün nöbetçileri için resmî listeyi aç.",
  hospitals:"Hastaneler ve acil",hospNote:"Acil durumda 112'yi ara. Hastane konumları haritada açılır.",emergency:"Acil Çağrı",night:"Nöbet saatleri genellikle 18.30'da başlar, ertesi sabah biter.",
  a11y:"Erişilebilirlik",textSize:"Yazı boyutu",normal:"Normal",large:"Büyük",xlarge:"Çok büyük",contrast:"Yüksek kontrast",reduceMotion:"Hareketi azalt",preview:"Önizleme: Eskişehir, Porsuk Çayı kıyısında kurulmuş bir öğrenci şehridir.",
  upcoming:"Yaklaşan",past:"Geçmiş",today:"Bugün",thisWeek:"Bu hafta",thisMonth:"Bu ay",newsSearch:"Haber veya etkinlik ara…",newest:"Yeniden eskiye",eventsN:"etkinlik",noPast:"Geçmiş etkinlik kaydı yok.",ticket:"Bilet Al",details:"Detaylar",openMap:"Haritada aç",source:"Kaynak",sorted:"tarihe göre sıralı",allDates:"Tüm tarihler",
  gSehir:"Şehir",gGezi:"Gezi & Kültür",gYemek:"Yeme-İçme",gEtkinlik:"Etkinlik",gUlasim:"Ulaşım",gSaglik:"Sağlık & Acil",gOgrenci:"Öğrenci",gAile:"Aile",
  sBugun:"Bugün Eskişehir",sBugunD:"Hava durumu ve günün etkinliği",sHaber:"Haberler",sHaberD:"Şehirden güncel haberler",sBolum:"Tüm Bölümler",sBolumD:"Uygulamadaki bütün bölümler",
  sKesfet:"Kültürel Keşif",sKesfetD:"OtobEs26 hattında 15 durak",sRota:"Rotalar",sRotaD:"Öğrenci, kültür ve aile rotaları",sPasaport:"Pasaport",sPasaportD:"Durak damgaları ve rozetler",sRehber:"Şehir Rehberi",sRehberD:"Müzeler, kurumlar ve yararlı bağlantılar",sOyun:"Yol Oyunu",sOyunD:"Bilmece ve Eskişehir ağzı",
  sYemek:"Nerede Ne Yenir?",sYemekD:"Çibörek, balaban, tatlı ve kafeler",sYakin:"Yakınımda",sYakinD:"Konumuna en yakın mekânlar",sAvantaj:"Cebimdeki Avantajlar",sAvantajD:"Anlaşmalı mekânlar ve QR avantajları",
  sEtkinlik:"Etkinlik Takvimi",sEtkinlikD:"Konser, tiyatro, stand-up ve daha fazlası",sKonser:"Konserler",sKonserD:"Şehre gelen şarkıcılar ve gruplar",sTiyatro:"Tiyatrolar",sTiyatroD:"Şehir tiyatroları ve turne oyunları",sStandup:"Stand-up",sStandupD:"Komedi gösterileri",sCocuk:"Çocuk Etkinlikleri",sCocukD:"Çocuk oyunları ve konserleri",
  sUlasim:"Ulaşım",sUlasimD:"Tramvay haritası, hatlar ve duraklar",sEstram:"ESTRAM",sEstramD:"Resmî sefer saatleri ve otobüs bilgileri",sEczaneD:"Bugünün nöbetçi eczaneleri",sAcil:"Acil Numaralar",sAcilD:"112, 155, 110 ve diğerleri",
  sOgrenciD:"Öğrenci rotası: ekonomik lezzet ve çalışma kafeleri",sAileD:"Aile ve ziyaretçi rotaları",sAyar:"Ayarlar",sAyarD:"Dil, yazı boyutu ve erişilebilirlik"},
 en:{sections:"All Sections",sectionsSub:"Everything you need in one list",search:"What are you looking for? Stop, place, event…",searchAll:"Search sections, stops, places, events…",favs:"My favourites",favHint:"Tap the star to add sections here.",noFav:"No favourites yet. Tap the star next to a section below.",all:"All",results:"Search results",noResult:"No results. Try another word.",
  stop:"Stop",place:"Place",event:"Event",news:"News",section:"Section",clear:"Clear search",back:"Back",star:"Add to favourites",unstar:"Remove from favourites",
  pharmacy:"Pharmacies on Duty",pharmToday:"Today's duty pharmacies",pharmSearch:"Search pharmacy, district or neighbourhood…",call:"Call",map:"Map",directions:"Directions",official:"Open the official Chamber of Pharmacists list",
  pharmNote:"List taken from the official Eskişehir Chamber of Pharmacists duty list on 30 December 2026. Duties change daily; check the official list before going.",
  pharmStale:"This list is for the 30 December 2026 duty. Open the official list for today's pharmacies.",
  hospitals:"Hospitals & emergency",hospNote:"In an emergency call 112. Hospital locations open in maps.",emergency:"Emergency Call",night:"Duty usually starts at 18:30 and ends the next morning.",
  a11y:"Accessibility",textSize:"Text size",normal:"Normal",large:"Large",xlarge:"Extra large",contrast:"High contrast",reduceMotion:"Reduce motion",preview:"Preview: Eskişehir is a student city on the banks of the Porsuk River.",
  upcoming:"Upcoming",past:"Past",today:"Today",thisWeek:"This week",thisMonth:"This month",newsSearch:"Search news or events…",newest:"Newest first",eventsN:"events",noPast:"No past events recorded.",ticket:"Buy ticket",details:"Details",openMap:"Open map",source:"Source",sorted:"sorted by date",allDates:"All dates",
  gSehir:"City",gGezi:"Tours & Culture",gYemek:"Food & Drink",gEtkinlik:"Events",gUlasim:"Transport",gSaglik:"Health & Emergency",gOgrenci:"Students",gAile:"Families",
  sBugun:"Eskişehir Today",sBugunD:"Weather and today's event",sHaber:"News",sHaberD:"Latest city news",sBolum:"All Sections",sBolumD:"Every section of the app",
  sKesfet:"Cultural Tour",sKesfetD:"15 stops on the OtobEs26 line",sRota:"Routes",sRotaD:"Student, culture and family routes",sPasaport:"Passport",sPasaportD:"Stop stamps and badges",sRehber:"City Guide",sRehberD:"Museums, institutions and useful links",sOyun:"Road Game",sOyunD:"Riddles and Eskişehir dialect",
  sYemek:"Where to Eat",sYemekD:"Çibörek, balaban, desserts and cafés",sYakin:"Nearby",sYakinD:"Places closest to you",sAvantaj:"Cebimdeki Advantages",sAvantajD:"Partner venues and QR benefits",
  sEtkinlik:"Event Calendar",sEtkinlikD:"Concerts, theatre, stand-up and more",sKonser:"Concerts",sKonserD:"Singers and bands coming to town",sTiyatro:"Theatre",sTiyatroD:"City theatres and touring plays",sStandup:"Stand-up",sStandupD:"Comedy shows",sCocuk:"Kids' Events",sCocukD:"Children's plays and concerts",
  sUlasim:"Transport",sUlasimD:"Tram map, lines and stops",sEstram:"ESTRAM",sEstramD:"Official timetables and bus information",sEczaneD:"Pharmacies on duty today",sAcil:"Emergency Numbers",sAcilD:"112, 155, 110 and more",
  sOgrenciD:"Student route: budget food and study cafés",sAileD:"Family and visitor routes",sAyar:"Settings",sAyarD:"Language, text size and accessibility"},
 de:{sections:"Alle Bereiche",sectionsSub:"Alles, was du suchst, in einer Liste",search:"Was suchst du? Halt, Ort, Veranstaltung…",searchAll:"Bereiche, Halte, Orte, Veranstaltungen suchen…",favs:"Meine Favoriten",favHint:"Tippe auf den Stern, um Bereiche hier hinzuzufügen.",noFav:"Noch keine Favoriten. Tippe unten auf den Stern neben einem Bereich.",all:"Alle",results:"Suchergebnisse",noResult:"Keine Ergebnisse. Versuche ein anderes Wort.",
  stop:"Halt",place:"Ort",event:"Veranstaltung",news:"Nachricht",section:"Bereich",clear:"Suche löschen",back:"Zurück",star:"Zu Favoriten hinzufügen",unstar:"Aus Favoriten entfernen",
  pharmacy:"Notdienst-Apotheken",pharmacyShort:"Notdienst",pharmToday:"Heutige Notdienst-Apotheken",pharmSearch:"Apotheke, Bezirk oder Viertel suchen…",call:"Anrufen",map:"Karte",directions:"Route",official:"Offizielle Liste der Apothekerkammer öffnen",
  pharmNote:"Liste aus der offiziellen Notdienstliste der Apothekerkammer Eskişehir vom 30. Dezember 2026. Der Notdienst wechselt täglich; bitte vorher die offizielle Liste prüfen.",
  pharmStale:"Diese Liste gilt für den 30. Dezember 2026. Für heute bitte die offizielle Liste öffnen.",
  hospitals:"Krankenhäuser & Notfall",hospNote:"Im Notfall 112 anrufen. Krankenhausstandorte öffnen sich in der Karte.",emergency:"Notruf",night:"Der Notdienst beginnt meist um 18:30 und endet am nächsten Morgen.",
  a11y:"Barrierefreiheit",textSize:"Schriftgröße",normal:"Normal",large:"Groß",xlarge:"Sehr groß",contrast:"Hoher Kontrast",reduceMotion:"Bewegung reduzieren",preview:"Vorschau: Eskişehir ist eine Studentenstadt am Ufer des Porsuk.",
  upcoming:"Demnächst",past:"Vergangen",today:"Heute",thisWeek:"Diese Woche",thisMonth:"Dieser Monat",newsSearch:"Nachrichten oder Veranstaltungen suchen…",newest:"Neueste zuerst",eventsN:"Veranstaltungen",noPast:"Keine vergangenen Veranstaltungen.",ticket:"Tickets",details:"Details",openMap:"Karte öffnen",source:"Quelle",sorted:"nach Datum sortiert",allDates:"Alle Termine",
  gSehir:"Stadt",gGezi:"Touren & Kultur",gYemek:"Essen & Trinken",gEtkinlik:"Veranstaltungen",gUlasim:"Verkehr",gSaglik:"Gesundheit & Notfall",gOgrenci:"Studierende",gAile:"Familien",
  sBugun:"Eskişehir Heute",sBugunD:"Wetter und Veranstaltung des Tages",sHaber:"Nachrichten",sHaberD:"Aktuelle Stadtnachrichten",sBolum:"Alle Bereiche",sBolumD:"Alle Bereiche der App",
  sKesfet:"Kulturtour",sKesfetD:"15 Halte der Linie OtobEs26",sRota:"Routen",sRotaD:"Studenten-, Kultur- und Familienrouten",sPasaport:"Pass",sPasaportD:"Stempel und Abzeichen",sRehber:"Stadtführer",sRehberD:"Museen, Institutionen und nützliche Links",sOyun:"Straßenspiel",sOyunD:"Rätsel und Eskişehir-Dialekt",
  sYemek:"Wo essen?",sYemekD:"Çibörek, Balaban, Desserts und Cafés",sYakin:"In der Nähe",sYakinD:"Orte in deiner Nähe",sAvantaj:"Cebimdeki Vorteile",sAvantajD:"Partnerorte und QR-Vorteile",
  sEtkinlik:"Veranstaltungskalender",sEtkinlikShort:"Kalender",sEtkinlikD:"Konzerte, Theater, Stand-up und mehr",sKonser:"Konzerte",sKonserD:"Sänger und Bands in der Stadt",sTiyatro:"Theater",sTiyatroD:"Stadttheater und Gastspiele",sStandup:"Stand-up",sStandupD:"Comedy-Shows",sCocuk:"Kinderveranstaltungen",sCocukD:"Kinderstücke und -konzerte",
  sUlasim:"Verkehr",sUlasimD:"Straßenbahnkarte, Linien und Haltestellen",sEstram:"ESTRAM",sEstramD:"Offizielle Fahrpläne und Businformationen",sEczaneD:"Heutige Notdienst-Apotheken",sAcil:"Notrufnummern",sAcilD:"112, 155, 110 und mehr",
  sOgrenciD:"Studentenroute: günstiges Essen und Lerncafés",sAileD:"Familien- und Besucherrouten",sAyar:"Einstellungen",sAyarD:"Sprache, Schriftgröße und Barrierefreiheit"}
};
const favName=s=>{ const k=s.n+'Short'; const v=(T[lang()]||T.tr)[k]; return v||t(s.n); };
const t=k=>(T[lang()]||T.tr)[k]||T.tr[k]||k;
const norm=s=>String(s||"").toLocaleLowerCase("tr").replace(/ı/g,"i").replace(/ş/g,"s").replace(/ğ/g,"g").replace(/ü/g,"u").replace(/ö/g,"o").replace(/ç/g,"c").replace(/â/g,"a");

/* ---------- Erişilebilirlik ayarları ---------- */
const AKEY="ceplus.a11y.v1";
let A={fs:"normal",contrast:false,motion:false};
try{ Object.assign(A, JSON.parse(localStorage.getItem(AKEY)||"{}")); }catch(e){}
if(typeof S!=="undefined" && S.big && A.fs==="normal" && !localStorage.getItem(AKEY)) A.fs="large";
function saveA(){ try{ localStorage.setItem(AKEY, JSON.stringify(A)); }catch(e){} }
function applyA(){
  const h=document.documentElement;
  h.setAttribute("data-fs",A.fs);
  h.toggleAttribute("data-contrast", !!A.contrast);
  h.toggleAttribute("data-motion", !!A.motion);
  if(typeof S!=="undefined"){ const want=A.fs!=="normal"; if(!!S.big!==want){ S.big=want; document.body.classList.toggle("big",want); save(); } }
}
applyA();

/* ---------- Bölümler ---------- */
const SECTIONS=[
 {id:"bugun",g:["gSehir"],icon:"home",n:"sBugun",d:"sBugunD",go:"city"},
 {id:"haber",g:["gSehir","gEtkinlik"],icon:"newspaper",n:"sHaber",d:"sHaberD",go:"news",seg:"news"},
 {id:"bolumler",g:["gSehir"],icon:"grid",n:"sBolum",d:"sBolumD",go:"sections"},
 {id:"kesfet",g:["gGezi","gUlasim"],icon:"compass",n:"sKesfet",d:"sKesfetD",go:"explore"},
 {id:"rotalar",g:["gGezi","gAile","gOgrenci"],icon:"route",n:"sRota",d:"sRotaD",go:"routes"},
 {id:"pasaport",g:["gGezi"],icon:"stamp",n:"sPasaport",d:"sPasaportD",go:"passport"},
 {id:"rehber",g:["gGezi","gSehir"],icon:"info",n:"sRehber",d:"sRehberD",go:"guide"},
 {id:"oyun",g:["gGezi","gOgrenci"],icon:"bus",n:"sOyun",d:"sOyunD",go:"bus"},
 {id:"yemek",g:["gYemek"],icon:"utensils",n:"sYemek",d:"sYemekD",go:"food",food:"all"},
 {id:"yakin",g:["gYemek","gSehir"],icon:"pin",n:"sYakin",d:"sYakinD",go:"food",food:"near"},
 {id:"avantaj",g:["gYemek"],icon:"gift",n:"sAvantaj",d:"sAvantajD",go:"food",food:"partner"},
 {id:"etkinlik",g:["gEtkinlik"],icon:"calendar",n:"sEtkinlik",d:"sEtkinlikD",go:"news",seg:"events"},
 {id:"konser",g:["gEtkinlik"],icon:"music",n:"sKonser",d:"sKonserD",go:"news",seg:"events",ec:"konser"},
 {id:"tiyatro",g:["gEtkinlik"],icon:"mask",n:"sTiyatro",d:"sTiyatroD",go:"news",seg:"events",ec:"tiyatro"},
 {id:"standup",g:["gEtkinlik"],icon:"mic",n:"sStandup",d:"sStandupD",go:"news",seg:"events",ec:"standup"},
 {id:"cocuk",g:["gEtkinlik","gAile"],icon:"users",n:"sCocuk",d:"sCocukD",go:"news",seg:"events",ec:"cocuk"},
 {id:"ulasim",g:["gUlasim"],icon:"tram",n:"sUlasim",d:"sUlasimD",go:"transit"},
 {id:"estram",g:["gUlasim"],icon:"info",n:"sEstram",d:"sEstramD",url:"https://www.estram.com.tr/"},
 {id:"eczane",g:["gSaglik"],icon:"pill",n:"pharmacy",d:"sEczaneD",go:"pharmacy"},
 {id:"acil",g:["gSaglik"],icon:"phone",n:"sAcil",d:"sAcilD",go:"guide",anchor:"emergency"},
 {id:"ogrenci",g:["gOgrenci"],icon:"grad",n:"gOgrenci",d:"sOgrenciD",go:"routes",mode:"ogrenci"},
 {id:"aile",g:["gAile"],icon:"users",n:"gAile",d:"sAileD",go:"routes",mode:"aile"},
 {id:"ayar",g:["gSehir"],icon:"settings",n:"sAyar",d:"sAyarD",go:"me"}
];
const GROUPS=["gSehir","gGezi","gYemek","gEtkinlik","gUlasim","gSaglik","gOgrenci","gAile"];
const EXTRA_ICONS={
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
 mic:'<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v5M8 22h8"/>',
 mask:'<path d="M3 5c3 1 6 1 9 0 3 1 6 1 9 0v6c0 5-4 9-9 9s-9-4-9-9z"/><path d="M8 10h.01M16 10h.01M8.5 14.5c2 1.5 5 1.5 7 0"/>',
 settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
 star:'<path d="m12 3 2.8 5.8 6.2.9-4.5 4.4 1.1 6.3L12 17.4l-5.6 3 1.1-6.3L3 9.7l6.2-.9z"/>',
 hospital:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M12 7v6M9 10h6M10 21v-4h4v4"/>'
};
function icx(n){ return EXTRA_ICONS[n] ? '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">'+EXTRA_ICONS[n]+'</svg>' : ic(n); }
const FKEY="ceplus.favsections.v1";
let favs=[]; try{ favs=JSON.parse(localStorage.getItem(FKEY)||"[]"); }catch(e){ favs=[]; }
if(!favs.length && !localStorage.getItem(FKEY)) favs=["eczane","etkinlik","yemek"];
function saveFav(){ try{ localStorage.setItem(FKEY, JSON.stringify(favs)); }catch(e){} }

function openSection(s){
  if(s.url){ window.open(s.url,"_blank","noopener"); return; }
  if(s.seg) C.setNewsSeg(s.seg);
  if(s.mode) C.setMode(s.mode);
  if(s.food) C.setFood(s.food);
  if(s.ec) evCatSel=s.ec; else if(s.seg==="events") evCatSel="all";
  show(s.go);
  if(s.anchor){ const el=$(s.anchor); if(el) setTimeout(()=>el.scrollIntoView({block:"start"}),60); }
}
function secRow(s){
  const on=favs.includes(s.id);
  const inner='<span class="qi">'+icx(s.icon)+'</span><span class="sx-t"><b>'+esc(t(s.n))+'</b><span>'+esc(t(s.d))+'</span></span>';
  const main=s.url ? '<a class="sx-main" href="'+s.url+'" target="_blank" rel="noopener">'+inner+ic("ext")+'</a>' : '<button class="sx-main" data-sec="'+s.id+'">'+inner+ic("arrow")+'</button>';
  return '<div class="sx-row">'+main+'<button class="sx-star" data-star="'+s.id+'" aria-pressed="'+on+'" aria-label="'+esc(t(s.n)+": "+(on?t("unstar"):t("star")))+'">'+icx("star")+'</button></div>';
}
let secGroup="all", secQuery="";
function renderSections(){
  $("sxTitle").textContent=t("sections"); $("sxSub").textContent=t("sectionsSub");
  $("sxSearch").placeholder=t("searchAll"); $("sxSearch").setAttribute("aria-label",t("searchAll"));
  $("sxBack").setAttribute("aria-label",t("back"));
  const q=norm(secQuery.trim());
  let html="";
  if(q){
    const hits=searchAll(q);
    html='<div class="sec2"><h2>'+t("results")+'</h2></div>'+(hits.length?hits.map(hitHtml).join(""):'<div class="card">'+t("noResult")+'</div>');
  } else {
    const fv=favs.map(id=>SECTIONS.find(s=>s.id===id)).filter(Boolean);
    html+='<div class="sec2"><h2>'+icx("star")+' '+t("favs")+'</h2></div>';
    html+=fv.length?'<div class="fav-grid">'+fv.map(s=>'<button class="fav-tile" '+(s.url?'data-url="'+s.url+'"':'data-sec="'+s.id+'"')+'><span class="qi">'+icx(s.icon)+'</span><b>'+esc(favName(s))+'</b></button>').join("")+'</div>':'<p class="muted sx-hint">'+t("noFav")+'</p>';
    html+='<div class="chips2 sx-groups" role="group" aria-label="'+esc(t("sections"))+'"><button data-sg="all" aria-pressed="'+(secGroup==="all")+'">'+t("all")+'</button>'+GROUPS.map(g=>'<button data-sg="'+g+'" aria-pressed="'+(secGroup===g)+'">'+t(g)+'</button>').join("")+'</div>';
    GROUPS.filter(g=>secGroup==="all"||secGroup===g).forEach(g=>{
      const list=SECTIONS.filter(s=>s.g.includes(g) && s.id!=="bolumler");
      if(!list.length) return;
      html+='<div class="sx-group"><h3>'+t(g)+'</h3>'+list.map(secRow).join("")+'</div>';
    });
  }
  $("sxBody").innerHTML=html;
  bindSectionClicks($("sxBody"));
  $("sxBody").querySelectorAll("[data-sg]").forEach(b=>b.onclick=()=>{ if(b.dataset.sg==="gUlasim"){ show("transit"); return; } secGroup=b.dataset.sg; renderSections(); });
}
function bindSectionClicks(root){
  root.querySelectorAll("[data-sec]").forEach(b=>b.onclick=()=>{ const s=SECTIONS.find(x=>x.id===b.dataset.sec); if(s) openSection(s); });
  root.querySelectorAll("[data-url]").forEach(b=>b.onclick=()=>window.open(b.dataset.url,"_blank","noopener"));
  root.querySelectorAll("[data-star]").forEach(b=>b.onclick=()=>{ const id=b.dataset.star; favs=favs.includes(id)?favs.filter(x=>x!==id):favs.concat([id]); saveFav(); const y=window.scrollY; renderSections(); window.scrollTo(0,y); const nb=document.querySelector('[data-star="'+id+'"]'); if(nb) nb.focus(); });
  bindHits(root);
}

/* ---------- Genel arama ---------- */
function searchAll(q){
  const out=[];
  SECTIONS.forEach(s=>{ if(norm(t(s.n)+" "+t(s.d)).includes(q)) out.push({type:"section",label:t(s.n),sub:t(s.d),sec:s}); });
  DATA.stops.forEach(s=>{ const L=s[lang()]||s.tr; if(norm(L.name+" "+L.tag+" "+s.tr.name).includes(q)) out.push({type:"stop",label:L.name,sub:L.tag,stop:s}); });
  C.PLACES.forEach(p=>{ if(norm(p.name+" "+p.area+" "+p.desc).includes(q)) out.push({type:"place",label:p.name,sub:p.area+" · "+p.desc,place:p}); });
  C.upcomingEvents().forEach(e=>{ if(norm(e.title+" "+(e.who||"")+" "+e.place+" "+C.ECAT[e.cat]).includes(q)) out.push({type:"event",label:e.title,sub:C.fmtRange(e)+" · "+e.place,ev:e}); });
  C.NEWS.forEach(n=>{ if(norm(n.title+" "+n.sum).includes(q)) out.push({type:"news",label:n.title,sub:n.src+" · "+n.date,url:n.url}); });
  PHARM.forEach(p=>{ if(norm(p.name+" "+p.dist+" "+p.addr).includes(q)) out.push({type:"pharmacy",label:p.name,sub:p.dist+" · "+p.addr,ph:p}); });
  return out.slice(0,40);
}
const TYPE_ICON={section:"grid",stop:"compass",place:"utensils",event:"calendar",news:"newspaper",pharmacy:"pill"};
function hitHtml(h){
  const tag=h.type==="pharmacy"?t("pharmacy"):t(h.type);
  const attrs=h.url?'href="'+h.url+'" target="_blank" rel="noopener"':'href="#"';
  return '<a class="hit" '+attrs+' data-hit="'+h.type+'" data-key="'+esc(h.label)+'"><span class="qi">'+icx(TYPE_ICON[h.type]||"info")+'</span><span class="sx-t"><span class="hit-type">'+esc(tag)+'</span><b>'+esc(h.label)+'</b><span>'+esc(h.sub)+'</span></span>'+ic("arrow")+'</a>';
}
let lastHits=[];
function bindHits(root){
  root.querySelectorAll("[data-hit]").forEach(a=>a.onclick=ev=>{
    ev.preventDefault();
    const h=lastHits.find(x=>x.type===a.dataset.hit && x.label===a.dataset.key); if(!h) return;
    if(h.type==="section") openSection(h.sec);
    else if(h.type==="stop") openStop(h.stop);
    else if(h.type==="place"){ foodFocusSet(h.place.id); show("food"); }
    else if(h.type==="event"){ window.open(h.ev.url,"_blank","noopener"); }
    else if(h.type==="pharmacy"){ phQuery=h.ph.name; show("pharmacy"); }
  });
}
function foodFocusSet(id){ C.setFood("all"); const card=()=>document.querySelector('#placeList [data-pid="'+id+'"], #placeList [data-qr="'+id+'"]'); setTimeout(()=>{ const el=document.querySelector('#placeList .place2'); },0); window.__ceFocus=id; }

/* ---------- Nöbetçi eczane ---------- */
const PHARM_DATE="2026-12-30";
const PHARM_SRC="https://www.eskisehireo.org.tr/eskisehir-nobetci-eczaneler/";
const PHARM=[
 {name:"Nurselin Eczanesi",dist:"Odunpazarı",addr:"Akarbaşı Mah. Atatürk Bulv. 159/B Atatürk Bulvarı Migros Karşısı, Özel Elifana Çocuk Hastanesi Yanı",tel:"02222211955",lat:39.764475,lng:30.509935},
 {name:"Ertaş Eczanesi",dist:"Odunpazarı",addr:"Emek Mah. Ertaş Cad. No: 182/A",tel:"05415317448",lat:39.751506,lng:30.568305},
 {name:"Mucize Eczanesi",dist:"Odunpazarı",addr:"Vadişehir Mah. Yaşar Kemal Cad. C Blok No: 9/C Yeni Yapılan Mamuca Tokileri Karşısı",tel:"05544894826",lat:39.733669,lng:30.556481},
 {name:"Duygum Eczanesi",dist:"Odunpazarı",addr:"İstiklal Mah. Konuk Sok. No: 22/C İstiklal ASM Yanı, Kent Hamamı Arka Sokağı, Yumurtacılar Sokağı",tel:"02223243031",lat:39.772853,lng:30.516143},
 {name:"Batmaz Eczanesi",dist:"Tepebaşı",addr:"Uluönder Mah. Salih Bozok Sok. No: 23/2 SSK Hastanesi Yanı",tel:"02222333334",lat:39.787301,lng:30.488601},
 {name:"Koçak Eczanesi",dist:"Tepebaşı",addr:"Batıkent Mah. Orgeneral Kıvrıkoğlu Cad. No: 71/1A 2.Çağdaştan Sola Dönünce Sağda",tel:"02222051045",lat:39.794938,lng:30.442357},
 {name:"Şifa Eczanesi",dist:"Tepebaşı",addr:"Yenibağlar Mah. Prof. Dr. Yılmaz Büyükerşen Bulvarı No: 31/A",tel:"02223232363",lat:39.784846,lng:30.509906},
 {name:"Alpu Eczanesi",dist:"Alpu",addr:"Fatih Mah. Durak Sok. No: 26/A",tel:"02225113342",lat:39.773135,lng:30.967621},
 {name:"Derman Eczanesi",dist:"Beylikova",addr:"Yeni Mah. İnönü Cad. No: 69/C",tel:"02225313032",lat:39.689915,lng:31.205548},
 {name:"Demircan Eczanesi",dist:"Çifteler",addr:"Adlar Mah. Girne Cad. No: 9",tel:"02225422244",lat:39.375891,lng:31.038020},
 {name:"Güney Eczanesi",dist:"Mahmudiye",addr:"Işıklar Mah. Banka Cad. No: 6/C Mahmudiye Ziraat Bankası Karşısı",tel:"02226113310",lat:39.494506,lng:30.987730},
 {name:"Yeni Eczanesi",dist:"Mihalıççık",addr:"Medrese Mah. Cumhuriyet Meydanı No: 27",tel:"02226312502",lat:39.866430,lng:31.495924},
 {name:"Can Eczanesi",dist:"Seyitgazi",addr:"Yunus Mah. Kazım Sakarya Cad. No: 15/C",tel:"02226712001",lat:39.445704,lng:30.696069},
 {name:"Nilay Eczanesi",dist:"Sivrihisar",addr:"Karacalar Mah. Süleyman Demirel Cad. No: 10/D",tel:"02227112123",lat:39.448032,lng:31.536935},
];
const HOSPITALS=["Eskişehir Şehir Hastanesi","Eskişehir Osmangazi Üniversitesi Sağlık, Uygulama ve Araştırma Hastanesi","Yunus Emre Devlet Hastanesi"];
let phQuery="", phDist="all", userPos=null;
function distKm(a,b,c,d){ const R=6371, r=x=>x*Math.PI/180; const dl=r(c-a), dg=r(d-b); const h=Math.sin(dl/2)**2+Math.cos(r(a))*Math.cos(r(c))*Math.sin(dg/2)**2; return 2*R*Math.asin(Math.sqrt(h)); }
function fmtTel(tel){ const d=tel.replace(/\D/g,""); return d.length===11 ? d.slice(0,4)+" "+d.slice(4,7)+" "+d.slice(7,9)+" "+d.slice(9) : tel; }
function renderPharmacy(){
  $("phTitle").textContent=t("pharmacy"); $("phBack").setAttribute("aria-label",t("back"));
  $("phSearch").placeholder=t("pharmSearch"); $("phSearch").setAttribute("aria-label",t("pharmSearch"));
  if($("phSearch").value!==phQuery) $("phSearch").value=phQuery;
  const stale=C.todayIso()!==PHARM_DATE;
  const dists=["all"].concat([...new Set(PHARM.map(p=>p.dist))]);
  $("phDists").innerHTML=dists.map(d=>'<button data-pd="'+esc(d)+'" aria-pressed="'+(phDist===d)+'">'+esc(d==="all"?t("all"):d)+'</button>').join("");
  $("phDists").querySelectorAll("button").forEach(b=>b.onclick=()=>{ phDist=b.dataset.pd; renderPharmacy(); });
  const q=norm(phQuery.trim());
  let list=PHARM.filter(p=>(phDist==="all"||p.dist===phDist) && (!q || norm(p.name+" "+p.dist+" "+p.addr).includes(q)));
  if(userPos) list=list.slice().sort((a,b)=>distKm(userPos.lat,userPos.lng,a.lat,a.lng)-distKm(userPos.lat,userPos.lng,b.lat,b.lng));
  let html='<div class="ph-hero"><div><span class="v2-kicker">'+esc(t("pharmToday"))+'</span><h2>30 Aralık 2026</h2><p>'+esc(t("night"))+'</p></div><span class="ph-count">'+PHARM.length+'</span></div>';
  html+='<a class="btn '+(stale?"coral":"teal")+'" target="_blank" rel="noopener" href="'+PHARM_SRC+'">'+ic("ext")+esc(t("official"))+'</a>';
  html+='<p class="ph-note">'+(stale?'<b>'+esc(t("pharmStale"))+'</b> ':'')+esc(t("pharmNote"))+'</p>';
  html+='<div id="phList">'+list.map(p=>{
    const km=userPos?'<span class="ph-km">'+distKm(userPos.lat,userPos.lng,p.lat,p.lng).toFixed(1).replace(".",",")+' km</span>':"";
    return '<article class="ph-card"><div class="ph-top"><span class="ph-dist">'+esc(p.dist)+'</span>'+km+'</div><h3>'+esc(p.name)+'</h3><p class="ph-addr">'+ic("pin")+'<span>'+esc(p.addr)+'</span></p>'
     +'<div class="ph-acts"><a class="btn teal" href="tel:'+esc(p.tel)+'" aria-label="'+esc(p.name+" "+t("call")+" "+fmtTel(p.tel))+'">'+ic("phone")+esc(fmtTel(p.tel))+'</a>'
     +'<a class="btn ghost" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query='+p.lat+','+p.lng+'" aria-label="'+esc(p.name+" "+t("map"))+'">'+ic("map")+esc(t("map"))+'</a></div></article>';
  }).join("")+'</div>';
  if(!list.length) html+='<div class="card">'+t("noResult")+'</div>';
  html+='<div class="sec2"><h2>'+esc(t("hospitals"))+'</h2></div><a class="list-link" href="tel:112"><div class="qi">'+ic("phone")+'</div><div><b>'+esc(t("emergency"))+'</b><span>'+esc(t("hospNote"))+'</span></div><div class="rt">112</div></a>';
  html+=HOSPITALS.map(h=>'<a class="list-link" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(h+" Eskişehir")+'"><div class="qi">'+icx("hospital")+'</div><div><b>'+esc(h)+'</b><span>'+esc(t("map"))+'</span></div><div class="rt">'+ic("ext")+'</div></a>').join("");
  $("phBody").innerHTML=html;
}

/* ---------- Haberler ve etkinlikler (v3 görünümü) ---------- */
let evCatSel="all", evWhenSel="all", evTime="upcoming", newsCatSel="all", newsQuery="";
const NEWS_IMG={kultur:"odunpazari",ulasim:"tram",sehir:"porsuk",etkinlik:"haller",egitim:"gar"};
const TR_MON={Ocak:0,"Şubat":1,Mart:2,Nisan:3,"Mayıs":4,Haziran:5,Temmuz:6,"Ağustos":7,Eylül:8,Ekim:9,"Kasım":10,"Aralık":11};
function newsTime(n){ const m=String(n.date||"").match(/(\d+)\s+(\S+)\s+(\d{4})/); return m? new Date(+m[3],TR_MON[m[2]]||0,+m[1]).getTime() : 0; }
function newsCard(n){
  return '<a class="ncard" href="'+n.url+'" target="_blank" rel="noopener"><span class="ncard-img" style="background-image:url(assets/img/'+(NEWS_IMG[n.cat]||"porsuk")+'.webp)"><span class="cat2 '+n.cat+'">'+(C.CATNAME[n.cat]||n.cat)+'</span></span>'
   +'<span class="ncard-b"><b>'+esc(n.title)+'</b><span class="ncard-s">'+esc(n.sum)+'</span><span class="ncard-m"><span>'+esc(n.src)+'</span><span>'+esc(n.date)+'</span></span></span></a>';
}
function evBadge(e){
  const td=C.todayIso();
  if(C.evEnd(e)<td) return '<span class="evb past">'+t("past")+'</span>';
  if(e.d<=td && C.evEnd(e)>=td) return '<span class="evb today">'+t("today")+'</span>';
  if(e.d<=C.addDays(td,6)) return '<span class="evb week">'+t("thisWeek")+'</span>';
  return "";
}
function evCard3(e){
  let h=C.evCard(e);
  const b=evBadge(e);
  if(b) h=h.replace('<div class="evc-top">','<div class="evc-top"><span class="evc-badges">'+b+'</span>');
  if(lang()!=="tr"){
    h=h.replace(/>Bilet Al</g,">"+esc(t("ticket"))+"<").replace(/>Detaylar</g,">"+esc(t("details"))+"<").replace(/>Haritada aç</g,">"+esc(t("openMap"))+"<").replace(/Kaynak: /g, esc(t("source"))+": ");
  }
  return h;
}
function renderNews3(){
  $("newsSeg").querySelectorAll("button").forEach(b=>b.setAttribute("aria-selected", b.dataset.seg===C.getNewsSeg()));
  const box=$("newsTools");
  if(C.getNewsSeg()==="news"){
    const cats=[["all",lang()==="tr"?"Tümü":t("all")],["etkinlik",lang()==="tr"?"Etkinlikler":t("event")],["kultur",C.CATNAME.kultur],["ulasim",C.CATNAME.ulasim],["sehir",C.CATNAME.sehir],["egitim",C.CATNAME.egitim]];
    box.innerHTML='<div class="srch srch-in"><span aria-hidden="true">'+icx("search")+'</span><input type="search" id="newsSearch" placeholder="'+esc(t("newsSearch"))+'" aria-label="'+esc(t("newsSearch"))+'" value="'+esc(newsQuery)+'"></div>';
    $("newsFilter").innerHTML=cats.map(c=>'<button data-nc="'+c[0]+'" aria-pressed="'+(newsCatSel===c[0])+'">'+esc(c[1])+'</button>').join("");
    $("newsFilter").querySelectorAll("button").forEach(b=>b.onclick=()=>{ newsCatSel=b.dataset.nc; renderNews3(); });
    $("newsSearch").oninput=e=>{ newsQuery=e.target.value; drawNews(); };
    drawNews();
  } else {
    box.innerHTML="";
    const td=C.todayIso();
    const whens=[["all",t("allDates")],["week",t("thisWeek")],["month",t("thisMonth")]];
    const cats=[["all",t("all")]].concat(Object.keys(C.ECAT).map(k=>[k,C.ECAT[k]]));
    let head='<div class="evwhen" role="group" aria-label="'+esc(t("upcoming"))+'"><button data-et="upcoming" aria-pressed="'+(evTime==="upcoming")+'">'+t("upcoming")+'</button><button data-et="past" aria-pressed="'+(evTime==="past")+'">'+t("past")+'</button></div>';
    if(evTime==="upcoming") head+=whens.map(w=>'<button data-ew="'+w[0]+'" aria-pressed="'+(evWhenSel===w[0])+'">'+w[1]+'</button>').join("");
    $("newsFilter").innerHTML=head+cats.map(c=>'<button data-ec="'+c[0]+'" aria-pressed="'+(evCatSel===c[0])+'">'+esc(c[1])+'</button>').join("");
    $("newsFilter").querySelectorAll("[data-et]").forEach(b=>b.onclick=()=>{ evTime=b.dataset.et; renderNews3(); });
    $("newsFilter").querySelectorAll("[data-ew]").forEach(b=>b.onclick=()=>{ evWhenSel=b.dataset.ew; renderNews3(); });
    $("newsFilter").querySelectorAll("[data-ec]").forEach(b=>b.onclick=()=>{ evCatSel=b.dataset.ec; renderNews3(); });
    let list, html="";
    if(evTime==="past"){
      list=C.UPCOMING.filter(e=>C.evEnd(e)<td).sort((a,b)=>b.d.localeCompare(a.d));
      list=list.filter(e=>evCatSel==="all"||e.cat===evCatSel);
      html='<p class="evcount">'+list.length+' '+t("eventsN")+'</p>'+list.map(evCard3).join("");
      if(!list.length) html+='<div class="card">'+t("noPast")+'</div>';
    } else {
      list=C.upcomingEvents().filter(e=>evCatSel==="all"||e.cat===evCatSel);
      if(evWhenSel==="week"){ const lim=C.addDays(td,6); list=list.filter(e=>e.d<=lim); }
      if(evWhenSel==="month"){ const ym=td.slice(0,7); list=list.filter(e=>e.d.slice(0,7)===ym || (e.end && e.end.slice(0,7)===ym)); }
      html='<p class="evcount">'+list.length+' '+t("eventsN")+' · '+t("sorted")+'</p>';
      let lastMon="";
      const MONL=["Ocak","Şubat","Mart","Nisan","Mayıs","Haziran","Temmuz","Ağustos","Eylül","Ekim","Kasım","Aralık"];
      list.forEach(e=>{
        const ref=e.d<td?td:e.d; const m=ref.slice(0,7);
        if(m!==lastMon){ lastMon=m; html+='<div class="evmonth">'+MONL[Number(ref.slice(5,7))-1]+' '+ref.slice(0,4)+'</div>'; }
        html+=evCard3(e);
      });
      if(!list.length) html+='<div class="card">'+t("noResult")+'</div>';
    }
    html+='<p class="foot2">Etkinlik bilgileri bilet siteleri ve kaynak sayfalardan 30 Aralık 2026 itibarıyla derlendi. Tarih, saat ve fiyatlar değişebilir; güncel bilgi için bilet sayfasını kontrol edin.</p>';
    $("newsBody").innerHTML=html;
  }
}
function drawNews(){
  const q=norm(newsQuery.trim());
  const news=C.NEWS.filter(n=>(newsCatSel==="all"||n.cat===newsCatSel) && (!q || norm(n.title+" "+n.sum+" "+n.src).includes(q))).slice().sort((a,b)=>newsTime(b)-newsTime(a));
  let html="";
  if(newsCatSel==="all"||newsCatSel==="etkinlik"){
    const evs=C.eventNewsItems().filter(e=>!q || norm(e.title+" "+(e.who||"")+" "+e.place).includes(q));
    const cards=evs.map(e=>C.evNewsHtml(e));
    if(newsCatSel==="etkinlik") html=cards.join("")+news.map(newsCard).join("");
    else html=news.slice(0,1).map(newsCard).join("")+cards.slice(0,3).join("")+news.slice(1,3).map(newsCard).join("")+cards.slice(3,6).join("")+news.slice(3).map(newsCard).join("")+cards.slice(6).join("");
  } else html=news.map(newsCard).join("");
  if(!html) html='<div class="card">'+t("noResult")+'</div>';
  $("newsBody").innerHTML=html;
}

/* ---------- Ana ekran: arama + bölüm kısayolu ---------- */
let homeQuery="";
function setupHome(){
  const hero=document.querySelector("#s-city .hero-card");
  if(!$("homeSearch")){
    const d=document.createElement("div"); d.className="home-search";
    d.innerHTML='<div class="srch"><span aria-hidden="true">'+icx("search")+'</span><input type="search" id="homeSearch" autocomplete="off" enterkeyhint="search"><button class="srch-x" id="homeSearchX" type="button" hidden>✕</button></div>'
      +'<button class="home-sections" id="homeSections" type="button"><span class="qi">'+icx("grid")+'</span><span id="homeSectionsLbl"></span></button>'
      +'<div id="homeResults" class="home-results" hidden></div>';
    hero.after(d);
    $("homeSearch").oninput=e=>{ homeQuery=e.target.value; drawHomeResults(); };
    $("homeSearchX").onclick=()=>{ homeQuery=""; $("homeSearch").value=""; drawHomeResults(); $("homeSearch").focus(); };
    $("homeSections").onclick=()=>show("sections");
  }
  $("homeSearch").placeholder=t("search"); $("homeSearch").setAttribute("aria-label",t("search"));
  $("homeSearchX").setAttribute("aria-label",t("clear"));
  $("homeSectionsLbl").textContent=t("sections");
  $("homeSections").setAttribute("aria-label",t("sections"));
  // nöbetçi eczane kısayolu kendi ekranına
  document.querySelectorAll('#s-city .quick2 button').forEach(b=>{ if(/Nöbetçi|Pharmac|Apothek/.test(b.textContent)){ b.removeAttribute("data-go"); b.onclick=()=>show("pharmacy"); b.setAttribute("aria-label",t("pharmacy")); } });
  drawHomeResults();
}
function drawHomeResults(){
  const box=$("homeResults"); if(!box) return;
  const q=norm(homeQuery.trim());
  $("homeSearchX").hidden=!homeQuery;
  if(!q){ box.hidden=true; box.innerHTML=""; return; }
  lastHits=searchAll(q);
  box.hidden=false;
  box.innerHTML='<div class="sec2"><h2>'+t("results")+'</h2></div>'+(lastHits.length?lastHits.map(hitHtml).join(""):'<div class="card">'+t("noResult")+'</div>');
  bindHits(box);
}

/* ---------- Ayarlar: erişilebilirlik ---------- */
function setupSettings(){
  if($("a11yCard")) return;
  const card=document.createElement("div"); card.className="card"; card.id="a11yCard";
  const anchor=$("bigSw") ? $("bigSw").closest(".card") : null;
  if(anchor) anchor.after(card); else $("s-me").appendChild(card);
  const bigRow=$("bigSw") ? $("bigSw").closest(".toggle") : null; if(bigRow) bigRow.style.display="none";
  renderSettings();
}
function renderSettings(){
  const card=$("a11yCard"); if(!card) return;
  card.innerHTML='<h2 class="a11y-h" id="a11yH">'+esc(t("a11y"))+'</h2>'
   +'<p class="a11y-l" id="fsLbl">'+esc(t("textSize"))+'</p><div class="seg3" role="group" aria-labelledby="fsLbl">'+[["normal","normal"],["large","large"],["xlarge","xlarge"]].map(x=>'<button data-fs="'+x[0]+'" aria-pressed="'+(A.fs===x[0])+'">'+esc(t(x[1]))+'</button>').join("")+'</div>'
   +'<div class="toggle"><span id="hcLbl">'+esc(t("contrast"))+'</span><button class="sw" role="switch" id="hcSw" aria-checked="'+!!A.contrast+'" aria-labelledby="hcLbl"></button></div>'
   +'<div class="toggle"><span id="rmLbl">'+esc(t("reduceMotion"))+'</span><button class="sw" role="switch" id="rmSw" aria-checked="'+!!A.motion+'" aria-labelledby="rmLbl"></button></div>'
   +'<p class="a11y-prev">'+esc(t("preview"))+'</p>';
  card.querySelectorAll("[data-fs]").forEach(b=>b.onclick=()=>{ A.fs=b.dataset.fs; saveA(); applyA(); renderSettings(); const nb=card.querySelector('[data-fs="'+A.fs+'"]'); if(nb) nb.focus(); });
  $("hcSw").onclick=()=>{ A.contrast=!A.contrast; saveA(); applyA(); renderSettings(); $("hcSw").focus(); };
  $("rmSw").onclick=()=>{ A.motion=!A.motion; saveA(); applyA(); renderSettings(); $("rmSw").focus(); };
}

/* ---------- Ekranlar ve bağlantılar ---------- */
function addScreens(){
  if($("s-sections")) return;
  const mk=html=>{ const d=document.createElement("div"); d.innerHTML=html; return d.firstElementChild; };
  const nav=document.querySelector("nav");
  nav.before(mk('<section class="screen" id="s-sections" aria-labelledby="sxTitle"><div class="top"><button class="btn ghost sm" id="sxBack" data-go="city">←</button><div class="sx-head"><h1 id="sxTitle"></h1><p class="muted" id="sxSub"></p></div><span></span></div><div class="srch"><span aria-hidden="true">'+icx("search")+'</span><input type="search" id="sxSearch" autocomplete="off"></div><div id="sxBody"></div></section>'));
  nav.before(mk('<section class="screen" id="s-pharmacy" aria-labelledby="phTitle"><div class="top"><button class="btn ghost sm" id="phBack" data-go="city">←</button><h1 id="phTitle"></h1><span></span></div><div class="srch"><span aria-hidden="true">'+icx("search")+'</span><input type="search" id="phSearch" autocomplete="off"></div><div class="chips2" id="phDists" role="group"></div><div id="phBody"></div></section>'));
  $("sxSearch").oninput=e=>{ secQuery=e.target.value; renderSections(); };
  $("phSearch").oninput=e=>{ phQuery=e.target.value; renderPharmacy(); };
  const nf=$("newsFilter"); const tools=document.createElement("div"); tools.id="newsTools"; nf.before(tools);
  C.bindGo($("s-sections")); C.bindGo($("s-pharmacy"));
  $("newsSeg").querySelectorAll("button").forEach(b=>b.onclick=()=>{ C.setNewsSeg(b.dataset.seg); renderNews3(); });
  $("newsFilter").addEventListener("click",()=>{});
}
addScreens();
setupHome();
setupSettings();

const _show3=show;
show=function(id){
  _show3(id);
  if(id==="sections") renderSections();
  if(id==="pharmacy") renderPharmacy();
  if(id==="news") renderNews3();
  if(id==="me") renderSettings();
  if(id==="city"){ setupHome(); }
  if(["sections","pharmacy"].includes(id) && S.lastTab!==id){ S.lastTab=id; save(); }
};
// dil değişince yeni bölümleri yenile
const _applyLang=applyLang;
const NAVL={tr:["Bugün","Keşfet","Yakınımda","Gündem","Pasaport"],en:["Today","Explore","Nearby","What's on","Passport"],de:["Heute","Entdecken","In der Nähe","Aktuelles","Pass"]};
function navLang(){ const L=NAVL[lang()]||NAVL.tr; document.querySelectorAll("nav button[data-nav]").forEach((b,i)=>{ const sp=b.querySelector("span:last-child"); if(sp&&L[i]) sp.textContent=L[i]; }); }
applyLang=function(){ _applyLang(); navLang(); setupHome(); renderSettings(); const on=document.querySelector(".screen.on").id; if(on==="s-sections") renderSections(); if(on==="s-pharmacy") renderPharmacy(); if(on==="s-news") renderNews3(); if(on==="s-city") C.renderToday(); };
// ilk açılış
if(S.onboarded && ["sections","pharmacy"].includes(S.lastTab)) show(S.lastTab);
else { const on=document.querySelector(".screen.on").id; if(on==="s-news") renderNews3(); if(on==="s-city") setupHome(); }
navLang();
})();
