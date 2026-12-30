
/* ═══════════════ Cebimdeki Eskişehir+ v2 ═══════════════ */
(function(){
"use strict";
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const IMG="assets/img/";

/* ---------- İkonlar (Lucide tarzı, yerel SVG) ---------- */
const P={
 home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
 compass:'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
 utensils:'<path d="M4 3v7a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2V3"/><path d="M6.5 12v9"/><path d="M18 3c-1.7 1.3-2.5 3.4-2.5 6 0 1.7.8 3 2.5 3v9"/>',
 newspaper:'<path d="M4 5h13v15H5a1 1 0 0 1-1-1z"/><path d="M17 9h3v9a2 2 0 0 1-2 2"/><path d="M7 9h7M7 13h7M7 17h5"/>',
 stamp:'<path d="M9 3h6l-1 7c2 .6 3.5 2 4 4H6c.5-2 2-3.4 4-4z"/><path d="M5 18h14v3H5z"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
 moon:'<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
 pill:'<path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/>',
 tram:'<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M9 17l-2 4M15 17l2 4M8 14h.01M16 14h.01M12 3V1"/>',
 pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
 phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
 gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13"/><path d="M12 8S10.5 3 8 3a2.5 2.5 0 0 0 0 5M12 8s1.5-5 4-5a2.5 2.5 0 0 1 0 5"/>',
 route:'<circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M8.5 19H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/>',
 landmark:'<path d="M3 21h18M4 10h16M12 3 3 8h18z"/><path d="M6 10v8M10 10v8M14 10v8M18 10v8"/>',
 bus:'<rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 11h16M8 18v3M16 18v3M8 14.5h.01M16 14.5h.01"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
 arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
 ext:'<path d="M14 4h6v6M20 4l-9 9"/><path d="M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/>',
 qr:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14h1M14 20h3M20 18v3"/>',
 map:'<path d="m9 4-6 2v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
 sun2:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
 cloud:'<path d="M17.5 19a4.5 4.5 0 0 0 .4-9A6 6 0 0 0 6.3 11.5 3.8 3.8 0 0 0 7 19z"/>',
 cloudsun:'<path d="M12 3v1.5M5.6 5.6l1 1M3 12h1.5M18.4 5.6l-1 1"/><path d="M8.5 10.5a3.5 3.5 0 0 1 6.8.8"/><path d="M17 20a3.5 3.5 0 0 0 .3-7 5 5 0 0 0-9.6 1.3A3 3 0 0 0 8 20z"/>',
 rain:'<path d="M17.5 16a4.5 4.5 0 0 0 .4-9A6 6 0 0 0 6.3 8.5 3.8 3.8 0 0 0 7 16z"/><path d="M8 19v2M12 19v2M16 19v2"/>',
 snow:'<path d="M17.5 16a4.5 4.5 0 0 0 .4-9A6 6 0 0 0 6.3 8.5 3.8 3.8 0 0 0 7 16z"/><path d="M8 19h.01M12 20h.01M16 19h.01"/>',
 fog:'<path d="M17.5 14a4.5 4.5 0 0 0 .4-9A6 6 0 0 0 6.3 6.5 3.8 3.8 0 0 0 7 14z"/><path d="M5 18h14M7 21h10"/>',
 storm:'<path d="M17.5 15a4.5 4.5 0 0 0 .4-9A6 6 0 0 0 6.3 7.5 3.8 3.8 0 0 0 7 15z"/><path d="m13 14-3 5h4l-3 4"/>',
 refresh:'<path d="M20 11a8 8 0 0 0-14.9-3M4 4v4h4"/><path d="M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4"/>',
 grad:'<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',
 users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c1-3.5 3.5-5.5 6.5-5.5s5.5 2 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.8c2 .8 3.2 2.6 3.7 5.2"/>',
 camera:'<path d="M4 8h3l2-3h6l2 3h3v12H4z"/><circle cx="12" cy="13.5" r="3.5"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
 heart:'<path d="M12 20s-7.5-4.6-7.5-10A4.2 4.2 0 0 1 12 7.3 4.2 4.2 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
 check:'<path d="m5 12 5 5 9-10"/>'
};
function ic(n,cls){ return '<svg class="ic '+(cls||"")+'" viewBox="0 0 24 24" aria-hidden="true">'+(P[n]||P.info)+'</svg>'; }

/* ---------- Tema ---------- */
function applyTheme(th){
  document.documentElement.setAttribute("data-theme",th);
  const m=document.querySelector('meta[name="theme-color"]'); if(m) m.content = th==="dark" ? "#0F1A20" : "#F5F0E7";
  document.querySelectorAll("[data-theme-btn]").forEach(b=>{ b.innerHTML=ic(th==="dark"?"sun":"moon"); b.setAttribute("aria-label", th==="dark"?"Açık temaya geç":"Koyu temaya geç"); });
}
let theme = localStorage.getItem("ceplus.theme");
if(!theme) theme = (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches) ? "dark" : "light";
applyTheme(theme);
document.addEventListener("click",e=>{ const b=e.target.closest("[data-theme-btn]"); if(!b) return; theme = theme==="dark"?"light":"dark"; localStorage.setItem("ceplus.theme",theme); applyTheme(theme); });

/* ---------- Veri: mekânlar (koordinatlar OpenStreetMap) ---------- */
const CATL={ciborek:"Çibörek",balaban:"Balaban & Kebap",tatli:"Tatlı & Helva",kafe:"Kafe & Kahvaltı",yemek:"Yemek & Börek"};
const PLACES=[
 {id:"papagan",name:"Papağan Çiğbörek",cat:"ciborek",area:"Köprübaşı",lat:39.77498,lng:30.51891,img:"koprubasi",addr:"Arifiye Mah. Köprübaşı Cad. Yalbı Sok. No:5",desc:"1975'ten beri hizmet veren, çibörek denince Eskişehir'de ilk akla gelen adreslerden.",partner:true,deal:"Çibörek yanında çay ikramı",code:"AVANTAJ-PAPAGAN"},
 {id:"karakedi",name:"Karakedi Bozacısı",cat:"tatli",area:"Köprübaşı",lat:39.77799,lng:30.51624,img:"koprubasi",addr:"İsmet İnönü 1 Bulvarı, Hoşnudiye",desc:"1925'ten beri süregelen aile geleneğiyle üretilen Eskişehir bozası; kış aylarının simge lezzeti.",partner:true,deal:"Boza yanında leblebi ikramı",code:"AVANTAJ-BOZA"},
 {id:"taninmis",name:"Tanınmış Helvacı (1875)",cat:"tatli",area:"Köprübaşı",lat:39.77362,lng:30.52067,img:"koprubasi",addr:"Deliklitaş Mah. Değirmen Sk. No:34/B",desc:"1875'ten beri helva üreten köklü işletme; Eskişehir'in meşhur met helvası için bilinen adres.",partner:true,deal:"Met helvası alışverişinde haşhaşlı çörek ikramı",code:"AVANTAJ-METHELVA"},
 {id:"koftes",name:"Köfte's Balaban",cat:"balaban",area:"Odunpazarı",lat:39.76585,lng:30.52445,img:"odunpazari2",addr:"Akcami Mah. Atatürk Blv. No:9",desc:"Odunpazarı müzeler bölgesinin girişinde balaban köfte ve balaban kebap.",partner:true,deal:"Cebimdeki Eskişehir+ kullanıcılarına %10 indirim",code:"AVANTAJ-BALABAN10"},
 {id:"abdusselam",name:"Abdüsselam Balaban Kebap",cat:"balaban",area:"Köprübaşı",lat:39.77184,lng:30.51959,img:"koprubasi",addr:"Özger Sokak, Arifiye",desc:"Eskişehir'in bilinen balaban kebap salonlarından."},
 {id:"sehabettin",name:"Köfteci Şehabettin",cat:"balaban",area:"Köprübaşı",lat:39.77172,lng:30.51928,img:"koprubasi",addr:"Özger Sokak, Arifiye",desc:"Köprübaşı çarşısında köfte salonu."},
 {id:"kirimtatar",name:"Kırım Tatar Çibörek Evi",cat:"ciborek",area:"Odunpazarı",lat:39.76341,lng:30.52574,img:"odunpazari2",addr:"Şeyh Şemsettin Sokak, Paşa Mah.",desc:"Odunpazarı'nın tarihi atmosferinde geleneksel çibörek."},
 {id:"ozkirim",name:"Öz Kırım Tatar",cat:"ciborek",area:"Odunpazarı",lat:39.76463,lng:30.52477,img:"odunpazari2",addr:"Beyler Sokak No:3, Paşa Mah.",desc:"Odunpazarı evlerinin arasındaki Beyler Sokak'ta Kırım Tatar mutfağı."},
 {id:"ciborekevi",name:"Eskişehir Çibörek Evi",cat:"ciborek",area:"Odunpazarı",lat:39.76478,lng:30.51592,img:"odunpazari",addr:"Akyıl Sokak, Akarbaşı Mah.",desc:"Yöresel lezzetler; kıymalının yanında farklı çibörek seçenekleri."},
 {id:"kirimsazova",name:"Kırım Çibörek Evi (Sazova)",cat:"ciborek",area:"Sazova",lat:39.76062,lng:30.47219,img:"sazova",addr:"Ulusal Egemenlik Bulvarı, Sazova",desc:"Sazova Parkı çevresinde çibörek."},
 {id:"atazer",name:"Ata Zer Tarihi Lezzetler",cat:"yemek",area:"Odunpazarı",lat:39.76421,lng:30.52271,img:"odunpazari2",addr:"Atatürk Bulvarı, Şarkiye Mah.",desc:"Odunpazarı girişinde yöresel lezzetler."},
 {id:"teraskafe",name:"Teras Kafe",cat:"kafe",area:"Odunpazarı",lat:39.76368,lng:30.52361,img:"odunpazari2",addr:"Kurşunlu Cami Sokak, Paşa Mah.",desc:"Kurşunlu Külliyesi ve Atlıhan çevresinde kafe."},
 {id:"bozan",name:"Meşhur Bozan Çorbacısı",cat:"yemek",area:"Köprübaşı",lat:39.77199,lng:30.51628,img:"koprubasi",addr:"Reşadiye Esnafı Sokak, İstiklal",desc:"Köprübaşı tarafında çorbacı."},
 {id:"degirmenci",name:"Değirmencioğlu Lokanta",cat:"yemek",area:"Köprübaşı",lat:39.77830,lng:30.51635,img:"koprubasi",addr:"Vural Sokak No:4, Hoşnudiye",desc:"Esnaf lokantası."},
 {id:"izol",name:"İzol Börek",cat:"yemek",area:"Adalar",lat:39.77711,lng:30.51757,img:"adalar",addr:"Porsuk Bulvarı, Hoşnudiye",desc:"Porsuk kıyısında börekçi."},
 {id:"puga",name:"Puga Coffee",cat:"kafe",area:"Adalar",lat:39.77700,lng:30.51640,img:"adalar",addr:"Porsuk Bulvarı, İstiklal",desc:"Adalar'da kahve molası."},
 {id:"paris",name:"Cafe de Paris",cat:"kafe",area:"Adalar",lat:39.77738,lng:30.51654,img:"adalar",addr:"Porsuk Bulvarı, Hoşnudiye",desc:"Porsuk kıyısında, Adalar'da kafe."},
 {id:"kim",name:"Kim Coffee & Theatre",cat:"kafe",area:"Adalar",lat:39.77681,lng:30.51419,img:"adalar",addr:"Metin Bey Sokak, İstiklal",desc:"Adalar'da kahve ve tiyatro."},
 {id:"arabica",name:"% Arabica",cat:"kafe",area:"Adalar",lat:39.77765,lng:30.51416,img:"adalar",addr:"Porsuk Bulvarı, İstiklal",desc:"Adalar'da kahve."},
 {id:"dengi",name:"Cafe Dengi",cat:"kafe",area:"Adalar",lat:39.77701,lng:30.51268,img:"gondol",addr:"Porsuk Bulvarı, İstiklal",desc:"Porsuk kıyısında kafe."},
 {id:"yosun",name:"Yosun Cafe",cat:"kafe",area:"Haller",lat:39.78141,lng:30.51326,img:"haller",addr:"Üniversite Caddesi, Haller Gençlik Merkezi",desc:"Haller Gençlik Merkezi içinde butik kafe: kahvaltı, gözleme ve tatlılar."},
 {id:"herkul",name:"Herkül Tost Cafe",cat:"kafe",area:"Haller",lat:39.78135,lng:30.51334,img:"haller",addr:"Üniversite Caddesi, Eskibağlar",desc:"Haller çevresinde öğrenci dostu tost ve kafe."},
 {id:"kahvedunyasi",name:"Kahve Dünyası",cat:"kafe",area:"Haller",lat:39.78212,lng:30.50939,img:"haller",addr:"Cidde Sokak No:25, Eskibağlar",desc:"Haller ve üniversite çevresinde kahve."},
 {id:"muzekafe",name:"Müze Kafe",cat:"kafe",area:"Eti",lat:39.76599,lng:30.51342,img:"wax",addr:"Müze Sokak, Akarbaşı",desc:"Eti Arkeoloji Müzesi yakınında kafe."},
 {id:"yasamkafe",name:"EBB Yaşam Kafe",cat:"kafe",area:"Sazova",lat:39.76274,lng:30.46228,img:"sazova2",addr:"Fuar Sokak, Sazova",desc:"Sazova Parkı içinde belediye kafesi."},
 {id:"kahvevi",name:"KahvEvi",cat:"kafe",area:"Sazova",lat:39.76131,lng:30.47121,img:"sazova",addr:"Ulusal Egemenlik Bulvarı, Sazova",desc:"Sazova çevresinde kafe."},
 {id:"operacay",name:"Opera Çay ve Kahvaltı Salonu",cat:"kafe",area:"Opera",lat:39.78107,lng:30.52591,img:"porsuk",addr:"Eracar Sokak, Mamure",desc:"Opera durağı yakınında çay ve kahvaltı."},
 {id:"palmkahve",name:"Palm Kahve Co.",cat:"kafe",area:"Vişnelik",lat:39.76455,lng:30.50465,img:"kanlikavak",addr:"Atatürk Bulvarı No:169, Vişnelik",desc:"Vişnelik'te kahve."},
 {id:"yemen",name:"Yemen Kahvesi",cat:"kafe",area:"Vişnelik",lat:39.76459,lng:30.50529,img:"kanlikavak",addr:"Atatürk Bulvarı No:165/B, Vişnelik",desc:"Vişnelik'te kahve."}
];
const byId=id=>PLACES.find(p=>p.id===id);
const CREDITS=["Fotoğraflar Wikimedia Commons'tan, açık lisanslarla kullanılmıştır:",
"Porsuk River flowing through Eskişehir — Raicem · CC0","Porsuk Çayı, Eskişehir 02 — Zeynel Cebeci · CC BY-SA 4.0",
"Eskişehir, Adalar nehri edited — P. Awab · CC BY-SA 4.0","Köprübaşı, Eskişehir 02 — Zeynel Cebeci · CC BY-SA 4.0",
"Eskişehir Along River gondola in 2018 — Dosseman · CC BY-SA 4.0","Eskişehir Odunpazarı tour in 2018 (8476) — Dosseman · CC BY-SA 4.0",
"Eskişehir Odunpazarı tour in 2018 (8484) — Dosseman · CC BY-SA 4.0","Eskişehir Sazova Dream Château — Nedim Ardoğa · CC BY-SA 4.0",
"Sazova Park, Eskişehir, Turkey 12 — Murat Özsoy 1958 · CC BY-SA 4.0","Kentpark göleti, Eskişehir — BIG-K006 · CC BY 4.0",
"The pond in Eskisehir Kentpark during sunset — Raicem · CC0","Eskişehir Haller Gençlik Merkezi — Ozlmktv · CC BY-SA 4.0",
"Eskişehir Gar — Emin Başar ÖZDEMİR · CC BY 3.0","Eskisehir Otogar — Aycan · CC BY-SA 3.0","Devrim car in Eskişehir — Nedim Ardoğa · CC BY-SA 4.0",
"Eskişehir, Lovers Island — Spigidbe83 · CC BY-SA 3.0","Yılmaz Büyükerşen Wax Museum — CeeGee · CC BY-SA 4.0",
"Reşadiye Camii, Eskişehir — Kadı Kadı · CC BY-SA 2.0","A View of Porsuk River from Kanlıkavak Park — Raicem · CC BY 4.0",
"Mekân konumları: OpenStreetMap katkıcıları · ODbL"];

/* ---------- Haberler & etkinlikler (kaynak bağlantılı) ---------- */
const NEWS=[
 {cat:"etkinlik",title:"Eskişehir'deki Yılbaşı Pazarı Çevre İllerden Ziyaretçi Çekti",sum:"Hicri Sezen Meydanı'ndaki Yeni Yıl Pazarı ve Lületaşı Festivali'ne çevre illerden ziyaretçiler geldi; program 31 Aralık Perşembe 17.00'ye kadar sürecek.",date:"29 Aralık 2026",src:"Milli İrade",url:"https://www.milliirade.com/eskisehirdeki-yilbasi-pazari-cevre-illerden-ziyaretci-cekti"},
 {cat:"kultur",title:"Odunpazarı'nda yeni yıl coşkusu meydanlara taştı",sum:"Yeni Yıl Pazarı ve 2. Uluslararası Odunpazarı Lületaşı Festivali; 85 stant, el emeği ürünler, atölyeler ve konserlerle ziyaretçilerini ağırlıyor.",date:"29 Aralık 2026",src:"Eskişehir.net",url:"https://www.eskisehir.net/odunpazarinda-yeni-yil-coskusu-meydanlara-tasti"},
 {cat:"egitim",title:"TEKNOFEST 2026'da dereceye giren öğrencilerden İl Millî Eğitim Müdürü Aydın'a ziyaret",sum:"Farklı kategorilerde Türkiye dereceleri elde eden Eskişehirli öğrenciler, projelerini İl Millî Eğitim Müdürü Sinan Aydın ile paylaştı.",date:"29 Aralık 2026",src:"İHA",url:"https://www.iha.com.tr/eskisehir-haberleri/teknofest-2026da-dereceye-giren-ogrencilerden-il-milli-egitim-muduru-aydina-ziyaret-1000023216"},
 {cat:"kultur",title:"2026 Eskişehir Yılı'nda kültür ve sanatla dolu bir yıl",sum:"Büyükşehir Belediyesi Senfoni Orkestrası yıl boyunca 43 konserle 42 bin 577 dinleyiciye ulaştı.",date:"18 Aralık 2026",src:"İHA",url:"https://www.iha.com.tr/eskisehir-haberleri/2026-eskisehir-yilinda-kultur-ve-sanatla-dolu-bir-yil-1000015090"},
 {cat:"ulasim",title:"Eskişehir'e yeni tramvay: İhale tarihi belli oldu",sum:"Büyükşehir Belediye Meclisi'nde 8 yeni tramvay alımı için 31 Aralık'ta ihaleye çıkılacağı açıklandı.",date:"14 Aralık 2026",src:"Sonhaber",url:"https://www.sonhaber.com.tr/eskisehire-yeni-tramvay-mujdesi-ihale-tarihi-belli-oldu"},
 {cat:"sehir",title:"Eskişehir Büyükşehir Belediyesinden 2026'da sosyal belediyecilik seferberliği",sum:"Eğitimden sağlığa, sosyal yardımlardan kültür ve sanat etkinliklerine uzanan çalışmalarla binlerce kişiye ulaşıldı.",date:"21 Aralık 2026",src:"İHA",url:"https://www.iha.com.tr/eskisehir-haberleri/eskisehir-buyuksehir-belediyesinden-2026da-sosyal-belediyecilik-seferberligi-1000017025"}
];
const CATNAME={kultur:"Kültür & Sanat",ulasim:"Ulaşım",sehir:"Şehir",etkinlik:"Etkinlik",egitim:"Eğitim"};

/* ---------- v3: Yaklaşan etkinlikler (bilet siteleri ve kaynak sayfalardan doğrulandı, 30 Aralık 2026) ---------- */
const BI="https://biletinial.com/tr-tr/", BU="https://www.bubilet.com.tr/eskisehir/etkinlik/";
const UPCOMING=[
 {d:"2026-12-30",t:"17:00",cat:"sergi",title:"Lületaşı Yontu Yarışması Sergisi açılışı",who:"2. Uluslararası Odunpazarı Lületaşı Festivali",place:"Ataol Behramoğlu Kitaplığı ve Edebiyat Müzesi",desc:"Yarışmada hazırlanan 30 eser sanatseverlerle buluşuyor.",src:"Eskişehir.net",url:"https://www.eskisehir.net/odunpazarinda-yeni-yil-coskusu-meydanlara-tasti"},
 {d:"2026-12-30",end:"2026-12-31",cat:"festival",title:"Yeni Yıl Pazarı ve Lületaşı Festivali",who:"Odunpazarı Belediyesi",place:"Hicri Sezen Meydanı, Odunpazarı",desc:"Yaklaşık 85 stant, atölyeler, konserler ve buz pateni alanı; 31 Aralık 17.00'ye kadar.",src:"Milli İrade",url:"https://www.milliirade.com/eskisehirdeki-yilbasi-pazari-cevre-illerden-ziyaretci-cekti"},
 {d:"2027-01-02",t:"20:00",cat:"tiyatro",title:"Kendime Kıyamam",who:"Eskişehir Büyükşehir Belediyesi Şehir Tiyatroları",place:"Büyükşehir Belediyesi Sanat ve Kültür Merkezi (Opera)",desc:"Şehir Tiyatroları'nın yeni yılın ilk oyunu; 3 Ocak saat 18.00'de yeniden sahneleniyor.",src:"2 Eylül",url:"https://www.2eylul.com.tr/sehir-tiyatrolarinda-ocak-programi-belli-oldu"},
 {d:"2027-01-03",t:"13:00",cat:"cocuk",title:"Ağustos Böceği ile Karınca",who:"Çocuk oyunu",place:"Artcorner Sahne",price:"448 ₺",src:"Biletinial",url:BI+"tiyatro/agustos-bocegi-ile-karinca-onc",ticket:1},
 {d:"2027-01-05",t:"18:00",cat:"soylesi",title:"İz Bırakanlar Söyleşisi: Celal Şengör",who:"Prof. Dr. Celal Şengör",place:"EBB Şehir Tiyatroları Genco Erkal Sahnesi",desc:"Büyükşehir Belediyesi ve Kent Konseyi Gençlik Meclisi iş birliğiyle.",src:"Eskişehir.net",url:"https://www.eskisehir.net/celal-sengor-eskisehire-geliyor-soylesinin-tarihi-belli-oldu"},
 {d:"2027-01-05",t:"20:00",cat:"tiyatro",title:"Karanlıktan Bahsetmek Yok",who:"Eskişehir Büyükşehir Belediyesi Şehir Tiyatroları",place:"Haldun Dormen Sahnesi, Haller Gençlik Merkezi",desc:"5, 6 ve 7 Ocak tarihlerinde saat 20.00'de.",src:"2 Eylül",url:"https://www.2eylul.com.tr/sehir-tiyatrolarinda-ocak-programi-belli-oldu"},
 {d:"2027-01-07",t:"10:30",cat:"cocuk",title:"Hep İyi Ol",who:"Odunpazarı Belediye Tiyatrosu · çocuk oyunu",place:"Hasan Polatkan Kültür Merkezi",price:"75 ₺",src:"Biletinial",url:BI+"tiyatro/hep-iyi-ol",ticket:1},
 {d:"2027-01-08",t:"20:30",cat:"soylesi",title:"Meksika Açmazı – İyi Misin?",who:"Meksika Açmazı (çekimli talk-show)",place:"Hasan Polatkan Kültür Merkezi",price:"1.250 ₺",src:"Biletinial",url:BI+"tiyatro/meksika-acmazi-talk-show",ticket:1},
 {d:"2027-01-08",t:"21:00",cat:"konser",title:"JOKER Konseri",who:"Joker",place:"Holly Garden Eskişehir",price:"455 ₺'den itibaren",src:"Bubilet",url:BU+"joker-konseri",ticket:1},
 {d:"2027-01-09",cat:"sergi",title:"Elif Deneç Kişisel Sergisi",who:"Elif Deneç",place:"Opus XI, Odunpazarı",desc:"Bağımsız kültür-sanat alanı Opus XI'in 2026-2027 sezon programında.",src:"Sonhaber",url:"https://www.sonhaber.com.tr/eskisehirde-sanat-dolu-yeni-sezon-opus-xiin-etkinlik-takvimi-belli-oldu"},
 {d:"2027-01-09",t:"20:00",cat:"tiyatro",title:"Kederli Kadınlar Kulübü",who:"Odunpazarı Belediye Tiyatrosu",place:"Yunus Emre Kültür ve Sanat Merkezi",price:"150 ₺",src:"Biletinial",url:BI+"tiyatro/kederli-kadinlar-kulubu-odunpazari-bel",ticket:1},
 {d:"2027-01-10",t:"19:30",cat:"konser",title:"Kalben Konseri",who:"Kalben · “Kayıp Aşıklar Ülkesi”",place:"Holly Stone Performance Hall Eskişehir",price:"791 ₺'den itibaren",src:"Bubilet",url:BU+"kalben-konseri",ticket:1},
 {d:"2027-01-10",cat:"sergi",title:"Eskişehir Antika Pazarı",who:"Eskişehir Antikacılar Derneği",place:"Espark Açık Otopark",desc:"Antika, koleksiyon ve nostaljik objeler. 2027'de her ayın ikinci pazarı: 14 Şubat, 14 Mart…",src:"Eskişehir.net",url:"https://www.eskisehir.net/eskisehirde-2027-yili-boyunca-her-ay-antika-pazari-kurulacak"},
 {d:"2027-01-13",t:"20:00",cat:"standup",title:"Tahsin Hasoğlu Stand-up",who:"Tahsin Hasoğlu",place:"Hasan Polatkan Kültür Merkezi",price:"1.000 ₺'den itibaren",src:"Bubilet",url:BU+"tahsin-hasoglu",ticket:1},
 {d:"2027-01-14",t:"13:30",cat:"cocuk",title:"Pablo (Prömiyer)",who:"Odunpazarı Belediye Tiyatrosu · çocuk oyunu",place:"Hasan Polatkan Kültür Merkezi",price:"75 ₺",desc:"Diğer gösterimler: 21 Ocak 10.30 ve 31 Ocak 13.00 (karne hediyesi, ücretsiz).",src:"Biletinial",url:BI+"tiyatro/pablo-odunpazari-bb",ticket:1},
 {d:"2027-01-15",t:"20:00",cat:"tiyatro",title:"Özel Bir Rica",who:"Turne tiyatro oyunu · komedi",place:"Vehbi Koç Kongre Merkezi",price:"1.305 ₺'den itibaren",src:"Bubilet",url:BU+"ozel-bir-rica",ticket:1},
 {d:"2027-01-15",t:"20:00",cat:"tiyatro",title:"İçimizdeki Şeytan",who:"Turne tiyatro oyunu",place:"Hasan Polatkan Kültür Merkezi",price:"858 ₺",src:"Biletinial",url:BI+"tiyatro/icimizdeki-seytan",ticket:1},
 {d:"2027-01-15",t:"21:00",cat:"konser",title:"PERMA Konseri",who:"PERMA · PERMAVERSE turnesi",place:"Holly Stone Performance Hall Eskişehir",src:"Bubilet",url:BU+"perma",ticket:1},
 {d:"2027-01-16",t:"20:00",cat:"tiyatro",title:"Fabrika / Doğaçlama Vardiyası (Prömiyer)",who:"Odunpazarı Belediye Tiyatrosu · doğaçlama",place:"Yunus Emre Kültür ve Sanat Merkezi",price:"150 ₺",desc:"23 Ocak 20.00'de yeniden sahneleniyor.",src:"Biletinial",url:BI+"tiyatro/fabrika-dogaclama-vardiyasi-odunpazari-bb",ticket:1},
 {d:"2027-01-16",t:"20:30",cat:"standup",title:"Fazla Omzu Olan Var Mı?",who:"Yasemin Sakallıoğlu",place:"Vehbi Koç Kongre Merkezi",price:"1.500 ₺'den itibaren",src:"Biletinial",url:BI+"tiyatro/yasemin-sakallioglu-fazla-omzu-olan-var-mi",ticket:1},
 {d:"2027-01-16",t:"21:30",cat:"konser",title:"Ayna Konseri",who:"Ayna",place:"Milyon Performance Hall Eskişehir",price:"560 ₺",src:"Bubilet",url:BU+"ayna-konseri",ticket:1},
 {d:"2027-01-17",t:"19:00",cat:"tiyatro",title:"1984",who:"Turne tiyatro oyunu",place:"Hasan Polatkan Kültür Merkezi",price:"1.008 ₺",src:"Biletinial",url:BI+"tiyatro/1984-cikinti",ticket:1},
 {d:"2027-01-17",t:"20:00",cat:"konser",title:"HiraiZerdüş Konseri",who:"HiraiZerdüş",place:"Vehbi Koç Kongre Merkezi",price:"1.250 ₺'den itibaren",src:"Bubilet",url:BU+"hiraizerdus-konseri",ticket:1},
 {d:"2027-01-17",end:"2027-02-05",cat:"sergi",title:"“RUSH” Sergisi",who:"Açık çağrıyla seçilen sanatçılar",place:"Opus XI, Odunpazarı",desc:"17 Ocak – 5 Şubat 2027 arasında ziyaret edilebilir.",src:"Sonhaber",url:"https://www.sonhaber.com.tr/eskisehirde-sanat-dolu-yeni-sezon-opus-xiin-etkinlik-takvimi-belli-oldu"},
 {d:"2027-01-19",t:"20:00",cat:"tiyatro",title:"Düş Payı",who:"Murat Akkoyunlu ve Fatih Koyunoğlu",place:"Vehbi Koç Kongre Merkezi",price:"1.206 ₺",desc:"Bir Sait Faik / Orhan Kemal buluşması.",src:"Biletinial",url:BI+"tiyatro/dus-payi",ticket:1},
 {d:"2027-01-21",t:"20:00",cat:"standup",title:"Berkan Aytekin Tek Kişilik Stand Up",who:"Berkan Aytekin",place:"Mahfil Sahne",price:"500 ₺'den itibaren",src:"Bubilet",url:BU+"berkan-aytekin-tek-kisilik-stand-up",ticket:1},
 {d:"2027-01-21",t:"20:00",cat:"tiyatro",title:"Yeraltından Notlar",who:"Turne tiyatro oyunu",place:"Hasan Polatkan Kültür Merkezi",price:"450 ₺",src:"Biletinial",url:BI+"tiyatro/yeraltindan-notlar-tiyatro-gosterisi",ticket:1},
 {d:"2027-01-22",t:"20:30",cat:"konser",title:"Erdal Erzincan & Aşk-ı Muhabbet",who:"Erdal Erzincan ve Aşk-ı Muhabbet",place:"Vehbi Koç Kongre Merkezi",price:"1.500 ₺'den itibaren",src:"Bubilet",url:BU+"erdal-erzincan-ask-i-muhabbet",ticket:1},
 {d:"2027-01-22",t:"20:30",cat:"konser",title:"Cevdet Bağca Konseri",who:"Cevdet Bağca",place:"Yunus Emre Kültür ve Sanat Merkezi",price:"850 ₺'den itibaren",src:"Bubilet",url:BU+"cevdet-bagca-konseri",ticket:1},
 {d:"2027-01-22",t:"22:00",cat:"konser",title:"Yedinci Ev Konseri",who:"Yedinci Ev",place:"SPR Pub Eskişehir",price:"250 ₺'den itibaren",src:"Bubilet",url:BU+"yedinci-ev-konseri",ticket:1},
 {d:"2027-01-22",t:"22:30",cat:"konser",title:"Yüksek Sadakat Konseri",who:"Yüksek Sadakat",place:"Holly Stone Performance Hall Eskişehir",price:"560 ₺'den itibaren",src:"Bubilet",url:BU+"yuksek-sadakat-konseri",ticket:1},
 {d:"2027-01-23",t:"18:00",cat:"tiyatro",title:"Ballı Süt",who:"Turne tiyatro oyunu",place:"Vehbi Koç Kongre Merkezi",price:"1.261 ₺",src:"Biletinial",url:BI+"tiyatro/balli-sut",ticket:1},
 {d:"2027-01-23",t:"20:30",cat:"standup",title:"Pınar Fidan Stand Up",who:"Pınar Fidan",place:"Hasan Polatkan Kültür Merkezi",price:"840 ₺",src:"Biletinial",url:BI+"tiyatro/pinar-fidan-stand-up-modasahne",ticket:1},
 {d:"2027-01-23",t:"21:45",cat:"konser",title:"Başar Keklik Konseri",who:"Başar Keklik",place:"Holly Stone Performance Hall Eskişehir",price:"499 ₺",src:"Biletinial",url:BI+"muzik/basar-keklik",ticket:1},
 {d:"2027-01-23",t:"22:00",cat:"konser",title:"Flört Konseri",who:"Flört",place:"İzole",price:"350 ₺'den itibaren",src:"Bubilet",url:BU+"flort-konseri",ticket:1},
 {d:"2027-01-27",cat:"konser",title:"Emrah Koçak Klasik Gitar Konseri",who:"Emrah Koçak",place:"Opus XI, Odunpazarı",src:"Sonhaber",url:"https://www.sonhaber.com.tr/eskisehirde-sanat-dolu-yeni-sezon-opus-xiin-etkinlik-takvimi-belli-oldu"},
 {d:"2027-01-28",t:"21:45",cat:"konser",title:"“Düş Sokağı Sakini” Murat Çelik Konseri",who:"Murat Çelik",place:"SPR Pub Eskişehir",price:"525 ₺'den itibaren",src:"Bubilet",url:BU+"murat-celik-konseri",ticket:1},
 {d:"2027-01-29",t:"20:00",cat:"tiyatro",title:"Pasta Yesinler ya da Marie Antoinette",who:"Baba Sahne · turne",place:"Eskişehir Atatürk Kültür Sanat ve Kongre Merkezi",price:"2.005 ₺'den itibaren",src:"Bubilet",url:BU+"pasta-yesinler",ticket:1},
 {d:"2027-01-29",t:"20:00",cat:"standup",title:"Yunus Emre Gündüz – 4. Gösteri",who:"Yunus Emre Gündüz",place:"Fakülte Osmangazi",price:"496 ₺'den itibaren",src:"Bubilet",url:BU+"yunus-emre-gunduz-4-gosteri-stand-up",ticket:1},
 {d:"2027-01-31",t:"13:00",cat:"cocuk",title:"Pablo (Karne Hediyesi · Ücretsiz)",who:"Odunpazarı Belediye Tiyatrosu · çocuk oyunu",place:"Hasan Polatkan Kültür Merkezi",price:"Ücretsiz",src:"Biletinial",url:BI+"tiyatro/pablo-odunpazari-bb",ticket:1},
 {d:"2027-01-31",t:"20:00",cat:"tiyatro",title:"Mahşer-i Cümbüş",who:"Turne tiyatro oyunu",place:"Hasan Polatkan Kültür Merkezi",price:"1.120 ₺",src:"Biletinial",url:BI+"tiyatro/mahseri-cumbus-sanart",ticket:1},
 {d:"2027-01-31",cat:"konser",title:"“Diyaloglar”: Flüt ve Arp Konseri",who:"Aslıhan And Say (flüt) ve Ece Yavaş (arp)",place:"Opus XI, Odunpazarı",desc:"20. yüzyıl Fransız ve İtalyan oda müziği.",src:"Sonhaber",url:"https://www.sonhaber.com.tr/eskisehirde-sanat-dolu-yeni-sezon-opus-xiin-etkinlik-takvimi-belli-oldu"},
 {d:"2027-02-03",end:"2027-02-07",cat:"festival",title:"Eskişehir Dans Festivali (EDF Turkey) 2027",who:"14. EDF Turkey",place:"Tasigo Hotel Eskişehir",desc:"3–7 Şubat: on dans türü, uluslararası eğitmenler, 100'den fazla atölye ve partiler.",src:"Biletix",url:"https://www.biletix.com/etkinlik/6ZG00/TURKIYE/tr",ticket:1},
 {d:"2027-02-05",t:"20:30",cat:"konser",title:"Kıraç Konseri",who:"Kıraç",place:"Eskişehir Atatürk Kültür Sanat ve Kongre Merkezi",price:"2.100 ₺'den itibaren",src:"Bubilet",url:BU+"kirac-konseri",ticket:1},
 {d:"2027-02-05",t:"20:30",cat:"konser",title:"Candles and Echoes: Sezen Aksu Şarkıları",who:"Candles and Echoes",place:"Vehbi Koç Kongre Merkezi",price:"445 ₺'den itibaren",src:"Bubilet",url:BU+"candles-and-echoes-sezen-aksu-sarkilari",ticket:1},
 {d:"2027-02-05",t:"21:30",cat:"konser",title:"Kum Konseri – Son Turne",who:"Kum",place:"Holly Garden Eskişehir",price:"250 ₺'den itibaren",src:"Bubilet",url:BU+"-kum-konseri-",ticket:1},
 {d:"2027-02-07",t:"15:00",cat:"cocuk",title:"Burak Onurlu Oyunlu Şarkılar Çocuk Konseri",who:"Burak Onurlu",place:"Odunpazarı Belediyesi 100. Yıl Kültür Merkezi",price:"840 ₺'den itibaren",src:"Bubilet",url:BU+"burak-onurlu-oyunlu-sarkilar-cocuk-konseri",ticket:1},
 {d:"2027-02-14",t:"20:00",cat:"konser",title:"Ferman Akgül Akustik Konser",who:"Ferman Akgül (maNga) · Sevgililer Günü Özel",place:"Vehbi Koç Kongre Merkezi",price:"540 ₺'den itibaren",src:"Bubilet",url:BU+"ferman-akgul-solo-konser-",ticket:1},
 {d:"2027-02-16",t:"21:00",cat:"standup",title:"Özgür Turhan – Yepyenisi",who:"Özgür Turhan",place:"Hasan Polatkan Kültür Merkezi",price:"1.232 ₺",src:"Biletinial",url:BI+"tiyatro/ozgur-turhan-yepyenisi",ticket:1},
 {d:"2027-02-23",t:"21:00",cat:"standup",title:"Ali Congun – Adliye Çayı Stand Up",who:"Ali Congun",place:"Hasan Polatkan Kültür Merkezi",price:"1.120 ₺",src:"Biletinial",url:BI+"tiyatro/ali-congun-adliye-cayi-stand-up",ticket:1},
 {d:"2027-02-24",t:"20:30",cat:"tiyatro",title:"Etekler ve Pantolonlar",who:"Turne tiyatro oyunu · komedi",place:"Hasan Polatkan Kültür Merkezi",price:"1.500 ₺",src:"Biletinial",url:BI+"tiyatro/etekler-ve-pantolonlar",ticket:1},
 {d:"2027-02-25",t:"21:00",cat:"tiyatro",title:"Kirli Sepeti",who:"Turne gösterisi",place:"Vehbi Koç Kongre Merkezi",price:"1.000 ₺'den itibaren",src:"Biletinial",url:BI+"tiyatro/kirli-sepeti",ticket:1},
 {d:"2027-02-27",t:"20:30",cat:"standup",title:"Fazlı Polat – Şaka Şaka",who:"Fazlı Polat",place:"Odunpazarı Belediyesi 100. Yıl Kültür Merkezi",price:"1.000 ₺",src:"Biletinial",url:BI+"tiyatro/fazli-polat-saka-saka-stand-up",ticket:1},
 {d:"2027-03-01",t:"20:00",cat:"tiyatro",title:"Kaç Baba Kaç",who:"Turne tiyatro oyunu",place:"Vehbi Koç Kongre Merkezi",price:"1.315 ₺",src:"Biletinial",url:BI+"tiyatro/kac-baba-kac-tiyatro-oyunu",ticket:1},
 {d:"2027-03-02",t:"20:00",cat:"tiyatro",title:"Oradan Bakınca Mutluyuz",who:"Turne tiyatro oyunu",place:"Eskişehir Büyükşehir Belediyesi (Opera Binası)",price:"1.620 ₺",src:"Biletinial",url:BI+"tiyatro/oradan-bakinca-mutluyuz",ticket:1},
 {d:"2027-03-16",t:"20:30",cat:"tiyatro",title:"Veda Yemeği",who:"Turne tiyatro oyunu",place:"Hasan Polatkan Kültür Merkezi",price:"1.300 ₺",src:"Biletinial",url:BI+"tiyatro/veda-yemegi",ticket:1},
 {d:"2027-03-23",t:"20:30",cat:"tiyatro",title:"ONE MORE",who:"Giray Altınok, Kerem Özdoğan ve Doğan Akdoğan",place:"Eskişehir Atatürk Kültür Sanat ve Kongre Merkezi",price:"1.400 ₺'den itibaren",desc:"Polisiye komedi.",src:"Bubilet",url:BU+"one-more",ticket:1},
 {d:"2027-03-25",t:"20:30",cat:"standup",title:"Ersin Korkut – Ben mi Yapmışım?",who:"Ersin Korkut",place:"Hasan Polatkan Kültür Merkezi",price:"800 ₺",src:"Biletinial",url:BI+"tiyatro/ben-mi-yapmisim",ticket:1},
 {d:"2027-03-26",t:"20:00",cat:"konser",title:"Tolga Çandar – Maksat Muhabbet",who:"Tolga Çandar",place:"Hasan Polatkan Kültür Merkezi",price:"900 ₺",src:"Biletinial",url:BI+"muzik/tolga-candar-maksat-muhabbet",ticket:1},
 {d:"2027-03-26",t:"21:30",cat:"konser",title:"Pinhani Konseri",who:"Pinhani",place:"Holly Stone Performance Hall Eskişehir",price:"800 ₺",src:"Bubilet",url:BU+"-pinhani-konseri",ticket:1},
 {d:"2027-03-26",t:"21:30",cat:"konser",title:"Yaşlı Amca Konseri",who:"Yaşlı Amca",place:"Milyon Performance Hall Eskişehir",price:"560 ₺",src:"Bubilet",url:BU+"yasli-amca",ticket:1},
 {d:"2027-03-27",t:"20:30",cat:"konser",title:"Soner Arıca Konseri",who:"Soner Arıca",place:"Vehbi Koç Kongre Merkezi",price:"1.500 ₺'den itibaren",src:"Bubilet",url:BU+"soner-arica-konseri-",ticket:1},
 {d:"2027-03-28",t:"20:30",cat:"konser",title:"Emre Aydın Konseri",who:"Emre Aydın",place:"Eskişehir Atatürk Kültür Sanat ve Kongre Merkezi",price:"1.200 ₺'den itibaren",src:"Bubilet",url:BU+"emre-aydin-konseri",ticket:1}
];

const ECAT={konser:"Konser",tiyatro:"Tiyatro",standup:"Stand-up",soylesi:"Söyleşi",festival:"Festival",cocuk:"Çocuk",sergi:"Sergi"};
const MONS=["Oca","Şub","Mar","Nis","May","Haz","Tem","Ağu","Eyl","Eki","Kas","Ara"];
const MONL=["Ocak","Şubat","Mart","Nisan","Mayıs","Haziran","Temmuz","Ağustos","Eylül","Ekim","Kasım","Aralık"];
const DAYS=["Pazar","Pazartesi","Salı","Çarşamba","Perşembe","Cuma","Cumartesi"];
function isoOf(dt){ return dt.getFullYear()+"-"+String(dt.getMonth()+1).padStart(2,"0")+"-"+String(dt.getDate()).padStart(2,"0"); }
function todayIso(){ return isoOf(new Date()); }
function addDays(iso,n){ const p=iso.split("-").map(Number); return isoOf(new Date(p[0],p[1]-1,p[2]+n)); }
function dObj(iso){ const p=iso.split("-").map(Number); return new Date(p[0],p[1]-1,p[2]); }
function evEnd(e){ return e.end||e.d; }
function upcomingEvents(){ const t=todayIso(); const k=e=>e.d<t?t:e.d; return UPCOMING.filter(e=>evEnd(e)>=t).sort((a,b)=>k(a).localeCompare(k(b)) || (a.t||"99:99").localeCompare(b.t||"99:99")); }
function fmtDay(iso){ const d=dObj(iso); return d.getDate()+" "+MONL[d.getMonth()]+" "+DAYS[d.getDay()]; }
function fmtRange(e){ if(!e.end) return fmtDay(e.d)+(e.t?" · "+e.t:""); const a=dObj(e.d), b=dObj(e.end); return a.getDate()+(a.getMonth()===b.getMonth()?"":" "+MONL[a.getMonth()])+"–"+b.getDate()+" "+MONL[b.getMonth()]; }
function dateBox(e){ const a=dObj(e.d); const day=e.end ? a.getDate()+"–"+dObj(e.end).getDate() : String(a.getDate()); return '<div class="datebox"><b style="font-size:'+(day.length>2?"1.05rem":"1.6rem")+'">'+day+'</b><span>'+MONS[a.getMonth()]+'</span></div>'; }
function venueMap(place){ return "https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(place.replace(/,.*$/,"")+" Eskişehir"); }
function evCard(e){
  return '<article class="evc">'+dateBox(e)+'<div class="evc-b">'
   +'<div class="evc-top"><span class="cat2 ec-'+e.cat+'">'+ECAT[e.cat]+'</span>'+(e.price?'<span class="evc-price">'+esc(e.price)+'</span>':"")+'</div>'
   +'<h3>'+esc(e.title)+'</h3>'
   +(e.who?'<p class="evc-who">'+esc(e.who)+'</p>':"")
   +'<p class="evc-meta">'+ic("calendar")+'<span>'+esc(fmtRange(e))+'</span></p>'
   +'<p class="evc-meta">'+ic("pin")+'<span>'+esc(e.place)+'</span></p>'
   +(e.desc?'<p class="evc-desc">'+esc(e.desc)+'</p>':"")
   +'<div class="evc-acts"><a class="btn coral" href="'+e.url+'" target="_blank" rel="noopener">'+ic("ext")+(e.ticket?"Bilet Al":"Detaylar")+'</a>'
   +'<a class="btn ghost" href="'+venueMap(e.place)+'" target="_blank" rel="noopener">'+ic("map")+'Haritada aç</a></div>'
   +'<p class="evc-src">Kaynak: '+esc(e.src)+'</p>'
   +'</div></article>';
}
function locSuffix(place){
  const p=place.toLocaleLowerCase("tr");
  if(/merkezi|merkezii/.test(p)) return "'nde";
  return "'de";
}
function evNewsHtml(e){
  const t=todayIso();
  const when = e.d<=addDays(t,6) ? "Eskişehir'de bu hafta" : "Eskişehir'de yakında";
  let kind = {konser:" konseri",tiyatro:" oyunu",standup:" stand-up gösterisi"}[e.cat]||"";
  if(kind && e.title.toLocaleLowerCase("tr").includes("stand-up")) kind="";
  const name = e.cat==="konser" ? e.title.replace(/ Konseri$/,"") : e.title;
  const venue=e.place.replace(/,.*$/,"");
  const title = when+": "+name+kind+" "+venue+locSuffix(venue);
  const sum = fmtRange(e)+" · "+e.place+(e.who?" · "+e.who:"")+(e.price?" · "+e.price:"");
  return '<a class="news2 evnews" href="'+e.url+'" target="_blank" rel="noopener"><span><span class="cat2 ec-'+e.cat+'">'+ECAT[e.cat]+'</span> <span class="cat2 etkinlik">Etkinlik</span></span><h3>'+esc(title)+'</h3><p>'+esc(sum)+'</p><div class="meta"><span>'+esc(e.src)+(e.ticket?" · Bilet ve detaylar":"")+'</span><span>'+(e.ticket?"Bilet Al →":"Detaylar →")+'</span></div></a>';
}
function eventNewsItems(){
  const list=upcomingEvents().filter(e=>e.ticket);
  const out=[], perDay={};
  for(const e of list){ if(out.length>=8) break; perDay[e.d]=(perDay[e.d]||0)+1; if(perDay[e.d]>2) continue; out.push(e); }
  return out;
}

/* ---------- Hava durumu ---------- */
const WX_URL="https://api.open-meteo.com/v1/forecast?latitude=39.7767&longitude=30.5206&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Europe%2FIstanbul&forecast_days=4";
const WX_KEY="ceplus.wx";
function wmo(c){
  if(c===0) return ["sun2","Açık"]; if(c===1) return ["cloudsun","Az bulutlu"]; if(c===2) return ["cloudsun","Parçalı bulutlu"]; if(c===3) return ["cloud","Kapalı"];
  if(c===45||c===48) return ["fog","Sisli"];
  if([71,73,75,77,85,86].includes(c)) return ["snow","Karlı"];
  if([95,96,99].includes(c)) return ["storm","Gök gürültülü"];
  if([51,53,55,56,57,61,63,65,66,67,80,81,82].includes(c)) return ["rain","Yağmurlu"];
  return ["cloud","—"];
}
function wxTip(cur,d){
  const c=cur.weather_code,t=cur.temperature_2m,rain=(d.precipitation_probability_max||[])[0]||0;
  if([71,73,75,77,85,86].includes(c)) return "Kar var: Odunpazarı'nın tarihi evleri karda çok güzel; sağlam ayakkabı giyin.";
  if([95,96,99].includes(c)) return "Fırtına bekleniyor: Açık hava yerine müzeleri tercih edin.";
  if([51,53,55,56,57,61,63,65,66,67,80,81,82].includes(c)||rain>=60) return "Yağış ihtimali yüksek: Şemsiyenizi alın; Odunpazarı Modern Müze iyi bir seçenek.";
  if(cur.wind_speed_10m>=30) return "Rüzgâr sert: Porsuk kıyısında yürürken rüzgârlık alın.";
  if(t<=3) return "Hava soğuk: Sıkı giyinin, gezi arasında sıcak bir boza molası iyi gelir.";
  if(t>=28) return "Hava sıcak: Şapka ve su alın, gezinizi sabah ya da akşamüstü yapın.";
  if([0,1,2].includes(c)) return "Odunpazarı yürüyüşü ve Porsuk kıyısı için ideal bir hava.";
  return "Gezmek için uygun: OtobEs26 duraklarını keşfetmeye başlayın.";
}
function renderWx(data,info){
  const cur=data.current,d=data.daily; const [wi,wt]=wmo(cur.weather_code);
  $("wxNow").innerHTML='<div class="t">'+Math.round(cur.temperature_2m)+'°</div><div class="d"><b>'+esc(wt)+'</b><br>Hissedilen '+Math.round(cur.apparent_temperature)+'° · Nem %'+Math.round(cur.relative_humidity_2m)+' · Rüzgâr '+Math.round(cur.wind_speed_10m)+' km/sa</div>'+ic(wi,"wic");
  $("wxTip").textContent=wxTip(cur,d);
  $("wxDays").innerHTML=(d.time||[]).map((iso,i)=>{
    const name=i===0?"Bugün":new Date(iso+"T12:00:00").toLocaleDateString("tr-TR",{weekday:"short"});
    return '<div><span>'+esc(name)+'</span>'+ic(wmo(d.weather_code[i])[0])+'<b>'+Math.round(d.temperature_2m_max[i])+'°</b><span>'+Math.round(d.temperature_2m_min[i])+'°</span></div>';
  }).join("");
  $("wxInfo").textContent=info||"";
}
function wxFallback(){
  let s=null; try{ s=JSON.parse(localStorage.getItem(WX_KEY)||"null"); }catch(e){}
  if(s&&s.current&&s.daily){ const w=new Date(s._savedAt||Date.now()).toLocaleString("tr-TR",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}); renderWx(s,"Çevrimdışı · son güncelleme "+w); return; }
  $("wxNow").innerHTML='<div class="d"><b>Hava durumu şu an alınamıyor</b><br>Bağlantı geldiğinde otomatik güncellenir.</div>'+ic("cloud","wic");
  $("wxTip").textContent="Kış aylarında Eskişehir soğuk olur; kalın giyinmeyi unutmayın.";
  $("wxDays").innerHTML=""; $("wxInfo").textContent="";
}
async function loadWx(){
  if(!navigator.onLine){ wxFallback(); return; }
  try{
    const ctl=new AbortController(); const to=setTimeout(()=>ctl.abort(),9000);
    const r=await fetch(WX_URL,{signal:ctl.signal,cache:"no-store"}); clearTimeout(to);
    if(!r.ok) throw new Error("http");
    const data=await r.json(); if(!data.current||!data.daily) throw new Error("veri");
    data._savedAt=Date.now(); try{ localStorage.setItem(WX_KEY,JSON.stringify(data)); }catch(e){}
    renderWx(data,"");
  }catch(e){ wxFallback(); }
}
window.addEventListener("online",loadWx);

/* ---------- Yardımcılar ---------- */
const mapsUrl=p=>"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(p.name+" Eskişehir");
function distLabel(p,from){ if(!from) return ""; const m=dist(from,p); return m<1000?Math.round(m)+" m":(m/1000).toFixed(1)+" km"; }
function refPoint(){ return pos || null; }
function placeCard(p,from){
  const dl=distLabel(p,from);
  return '<article class="place2'+(p.partner?" partner":"")+'" data-pid="'+p.id+'">'
   +'<div class="ph" style="background-image:url('+IMG+p.img+'.jpg)">'+(p.partner?'<span class="anl">'+ic("gift").replace('class="ic','style="width:13px;height:13px" class="ic')+' Anlaşmalı Mekân</span>':"")+(dl?'<span class="dist">'+dl+'</span>':"")+'</div>'
   +'<div class="bd"><h3>'+esc(p.name)+'</h3><div class="sub">'+esc(CATL[p.cat])+' · '+esc(p.area)+(p.addr?" · "+esc(p.addr):"")+'</div>'
   +'<p class="desc">'+esc(p.desc)+'</p>'
   +(p.partner?'<div class="adv">'+ic("gift")+'<span><small style="display:block;font-size:.68rem;letter-spacing:.08em;text-transform:uppercase;color:var(--gold)">Cebimdeki Avantaj</small>'+esc(p.deal)+'</span></div>':"")
   +'<div class="acts">'+(p.partner?'<button class="btn teal" data-qr="'+p.id+'">'+ic("qr")+' Avantaj QR</button>':"")+'<a class="btn ghost" target="_blank" rel="noopener" href="'+mapsUrl(p)+'">'+ic("map")+' Yol tarifi</a></div>'
   +'</div></article>';
}
function bindQr(root){ root.querySelectorAll("[data-qr]").forEach(b=>b.onclick=()=>showQr(b.dataset.qr)); }
function qrSvg(text){
  if(typeof qrcode!=="function") return "";
  const q=qrcode(0,"M"); q.addData(text); q.make();
  return q.createSvgTag({cellSize:6,margin:2,scalable:true});
}
function showQr(id){
  const p=byId(id); if(!p) return;
  const payload="CEBIMDEKI AVANTAJ | "+p.code+" | "+p.name.normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/ı/g,"i").replace(/İ/g,"I");
  modal('<div style="text-align:center"><span class="anl-badge">'+ic("gift").replace('class="ic','style="width:13px;height:13px" class="ic')+' Anlaşmalı Mekân</span><h2 style="margin-top:10px">'+esc(p.name)+'</h2><p class="muted" style="margin-top:4px">'+esc(p.deal)+'</p></div><div class="qr-wrap">'+qrSvg(payload)+'</div><div class="code2">'+esc(p.code)+'</div><p class="small muted" style="margin-top:10px;text-align:center">Cebimdeki Avantajınızı kullanmak için kasada bu kodu gösterin.</p><button class="btn ghost" style="margin-top:12px" id="qrClose">Kapat</button>');
  $("qrClose").onclick=closeModal;
}

/* ---------- Ana ekran ---------- */
function renderToday(){
  const h=new Date().getHours();
  const g=h<6?"İyi geceler":h<12?"Günaydın":h<18?"İyi günler":"İyi akşamlar";
  $("greet").textContent=g+(S.name?", "+S.name:"");
  $("todayDate").textContent=new Date().toLocaleDateString("tr-TR",{weekday:"long",day:"numeric",month:"long"});
  if(!$("wxNow").dataset.loaded){ $("wxNow").dataset.loaded="1"; loadWx(); }
  renderEventToday();
  renderFeat();
  renderHomeNews();
  renderHomeStops();
}
function renderEventToday(){
  const t=todayIso();
  const list=upcomingEvents();
  const box=$("eventToday");
  if(!list.length){ box.innerHTML=""; return; }
  const ev=list[0];
  const label = ev.d<=t ? "Günün etkinliği" : "Yaklaşan etkinlik";
  box.innerHTML='<div class="sec2"><h2>'+label+'</h2><button data-go="news" data-seg="events">Tüm etkinlikler</button></div>'+evCard(ev);
  bindGo(box);
}
function renderFeat(){
  $("featPlaces").innerHTML=PLACES.filter(p=>p.partner).map(p=>'<button class="pcard" data-pid="'+p.id+'"><div class="ph" style="background-image:url('+IMG+p.img+'.jpg)"><span class="tag">Anlaşmalı Mekân</span></div><div class="bd"><h3>'+esc(p.name)+'</h3><p>'+esc(p.deal)+'</p></div></button>').join("");
  $("featPlaces").querySelectorAll("[data-pid]").forEach(b=>b.onclick=()=>{ foodFocus=b.dataset.pid; show("food"); });
}
function newsHtml(n){
  return '<a class="news2" href="'+n.url+'" target="_blank" rel="noopener"><span><span class="cat2 '+n.cat+'">'+(CATNAME[n.cat]||n.cat)+'</span></span><h3>'+esc(n.title)+'</h3><p>'+esc(n.sum)+'</p><div class="meta"><span>'+esc(n.src)+'</span><span>'+esc(n.date)+'</span></div></a>';
}
function renderHomeNews(){ const evs=eventNewsItems().slice(0,2).map(evNewsHtml); $("homeNews").innerHTML=evs.join("")+NEWS.slice(0,3).map(newsHtml).join(""); }
const STOP_IMG={otogar:"otogar",kentpark:"kentpark",opera:"porsuk",adalar:"adalar",haller:"haller",vecihi:"kanlikavak",gar:"gar",devrim:"devrim",sazova:"sazova",aktif:"sazova2",ugur:"kentpark2",eti:"wax",odunpazari:"odunpazari2",akm:"resadiye",askadasi:"askadasi"};
function renderHomeStops(){
  $("homeStops").innerHTML=DATA.stops.map((s,i)=>'<button class="pcard" data-stop="'+s.id+'" style="width:190px"><div class="ph" style="height:120px;background-image:url('+IMG+(STOP_IMG[s.id]||"porsuk")+'.jpg)"><span class="tag">'+(i+1)+' / 15</span></div><div class="bd"><h3>'+esc(L(s).name)+'</h3><p>'+esc(L(s).tag)+'</p></div></button>').join("");
  $("homeStops").querySelectorAll("[data-stop]").forEach(b=>b.onclick=()=>{ const s=DATA.stops.find(x=>x.id===b.dataset.stop); if(s) openStop(s); });
}

/* ---------- Ne Yenir / Yakınımda ---------- */
const FOOD_CATS=[["all","Tümü"],["near","Sana en yakın"],["partner","Anlaşmalı"],["ciborek","Çibörek"],["balaban","Balaban & Kebap"],["tatli","Tatlı & Helva"],["kafe","Kafe & Kahvaltı"],["yemek","Yemek & Börek"]];
const AREAS=[["all","Tüm semtler"],["Odunpazarı","Odunpazarı"],["Adalar","Adalar"],["Haller","Haller"],["Köprübaşı","Köprübaşı"],["Sazova","Sazova"]];
let foodCat="all", foodArea="all", foodFocus=null;
function renderFood(){
  $("foodCats").innerHTML=FOOD_CATS.map(([k,l])=>'<button data-fc="'+k+'" aria-pressed="'+(foodCat===k)+'">'+l+'</button>').join("");
  $("foodAreas").innerHTML=AREAS.map(([k,l])=>'<button data-fa="'+k+'" aria-pressed="'+(foodArea===k)+'">'+l+'</button>').join("");
  $("foodCats").querySelectorAll("button").forEach(b=>b.onclick=()=>{ foodCat=b.dataset.fc; foodFocus=null; renderFood(); });
  $("foodAreas").querySelectorAll("button").forEach(b=>b.onclick=()=>{ foodArea=b.dataset.fa; foodFocus=null; renderFood(); });
  const from=refPoint();
  $("foodLoc").textContent = from ? (S.sim?"Seçilen konuma göre mesafeler gösteriliyor.":"Konumunuza göre mesafeler gösteriliyor.") : "Mesafeleri görmek için konum izni verin.";
  let list=PLACES.filter(p=>(foodArea==="all"||p.area===foodArea));
  if(foodCat==="partner") list=list.filter(p=>p.partner);
  else if(foodCat!=="all"&&foodCat!=="near") list=list.filter(p=>p.cat===foodCat);
  if(from && (foodCat==="near"||true)) list=list.slice().sort((a,b)=> foodCat==="near" ? dist(from,a)-dist(from,b) : 0);
  if(foodCat!=="near") list=list.slice().sort((a,b)=> (b.partner?1:0)-(a.partner?1:0) || (from?dist(from,a)-dist(from,b):0));
  if(foodFocus){ const f=byId(foodFocus); if(f) list=[f].concat(list.filter(p=>p.id!==f.id)); }
  $("placeList").innerHTML=list.length?list.map(p=>placeCard(p,from)).join(""):'<div class="empty"><p>Bu filtrede mekân yok.</p></div>';
  bindQr($("placeList"));
  $("placeCount").textContent=PLACES.length+" mekân";
}

/* ---------- Durak kartında yakındaki mekânlar ---------- */
function renderStopNearby(s){
  let box=$("stopNearby");
  if(!box){ box=document.createElement("div"); box.id="stopNearby"; $("stopSource").parentNode.insertBefore(box,$("stopSource")); }
  const near=PLACES.map(p=>({p,d:dist(s,p)})).sort((a,b)=>a.d-b.d).slice(0,4);
  box.innerHTML='<div class="sec2"><h2>Yakındaki lezzetler</h2><button data-go="food">Tümü</button></div>'
   +near.map(({p,d})=>'<div class="near-row" data-pid="'+p.id+'" role="button" tabindex="0"><div class="th" style="background-image:url('+IMG+p.img+'.jpg)"></div><div><div class="nm">'+esc(p.name)+(p.partner?' <span class="anl-badge" style="font-size:.6rem">Anlaşmalı</span>':"")+'</div><div class="sm">'+esc(CATL[p.cat])+' · '+esc(p.area)+'</div></div><div class="dd">'+(d<1000?Math.round(d)+" m":(d/1000).toFixed(1)+" km")+'</div></div>').join("");
  box.querySelectorAll(".near-row").forEach(r=>{ r.onclick=()=>{ foodFocus=r.dataset.pid; show("food"); }; });
  bindGo(box);
  // hero image
  const hero=$("stopHero");
  if(!hero.querySelector("img")){ hero.style.backgroundImage="url("+IMG+(STOP_IMG[s.id]||"porsuk")+".jpg)"; }
  else hero.style.backgroundImage="";
}
function decorateStops(){
  document.querySelectorAll("#stopList .stop").forEach(el=>{
    if(el.querySelector(".thumb")) return;
    const name=(el.querySelector(".name")||{}).textContent;
    const idx=DATA.stops.findIndex(s=>L(s).name===name); if(idx<0) return;
    const s=DATA.stops[idx];
    const ph=S.photos[s.id+".place"];
    const num=el.querySelector(".num"); const lp=el.querySelector(".list-photo");
    const img=document.createElement("img"); img.className="thumb"; img.alt=""; img.loading="lazy";
    img.src= ph || (IMG+(STOP_IMG[s.id]||"porsuk")+".jpg");
    if(lp) lp.replaceWith(img); else if(num){ num.before(img); } else el.prepend(img);
  });
}

/* ---------- Haberler / Etkinlik ---------- */
let newsSeg="news", newsCat="all", evCat="all", evWhen="all";
function renderNewsScreen(){
  $("newsSeg").querySelectorAll("button").forEach(b=>b.setAttribute("aria-selected", b.dataset.seg===newsSeg));
  if(newsSeg==="news"){
    const cats=[["all","Tümü"],["etkinlik","Etkinlikler"],["kultur","Kültür & Sanat"],["ulasim","Ulaşım"],["sehir","Şehir"],["egitim","Eğitim"]];
    $("newsFilter").innerHTML=cats.map(c=>'<button data-nc="'+c[0]+'" aria-pressed="'+(newsCat===c[0])+'">'+c[1]+'</button>').join("");
    $("newsFilter").querySelectorAll("button").forEach(b=>b.onclick=()=>{ newsCat=b.dataset.nc; renderNewsScreen(); });
    const evNews=eventNewsItems();
    let html="";
    if(newsCat==="etkinlik"){ html=evNews.map(evNewsHtml).join("")+NEWS.filter(n=>n.cat==="etkinlik").map(newsHtml).join(""); }
    else if(newsCat==="all"){
      const news=NEWS.slice();
      html=news.slice(0,1).map(newsHtml).join("")+evNews.slice(0,3).map(evNewsHtml).join("")+news.slice(1,3).map(newsHtml).join("")+evNews.slice(3,6).map(evNewsHtml).join("")+news.slice(3).map(newsHtml).join("")+evNews.slice(6).map(evNewsHtml).join("");
    } else html=NEWS.filter(n=>n.cat===newsCat).map(newsHtml).join("");
    $("newsBody").innerHTML=html;
  } else {
    const t=todayIso();
    const all=upcomingEvents();
    const whens=[["all","Yaklaşan"],["week","Bu hafta"],["month","Bu ay"]];
    const cats=[["all","Tümü"]].concat(Object.keys(ECAT).map(k=>[k,ECAT[k]]));
    $("newsFilter").innerHTML='<div class="evwhen" role="group" aria-label="Tarih aralığı">'+whens.map(w=>'<button data-ew="'+w[0]+'" aria-pressed="'+(evWhen===w[0])+'">'+w[1]+'</button>').join("")+'</div>'
      +cats.map(c=>'<button data-ec="'+c[0]+'" aria-pressed="'+(evCat===c[0])+'">'+c[1]+'</button>').join("");
    $("newsFilter").querySelectorAll("[data-ew]").forEach(b=>b.onclick=()=>{ evWhen=b.dataset.ew; renderNewsScreen(); });
    $("newsFilter").querySelectorAll("[data-ec]").forEach(b=>b.onclick=()=>{ evCat=b.dataset.ec; renderNewsScreen(); });
    let list=all.filter(e=>evCat==="all"||e.cat===evCat);
    if(evWhen==="week"){ const lim=addDays(t,6); list=list.filter(e=>e.d<=lim); }
    if(evWhen==="month"){ const ym=t.slice(0,7); list=list.filter(e=>e.d.slice(0,7)===ym || (e.end && e.end.slice(0,7)===ym)); }
    let html='<p class="evcount">'+list.length+' etkinlik · tarihe göre sıralı</p>';
    let lastMon="";
    list.forEach(e=>{
      const ref=e.d<t?t:e.d; const m=ref.slice(0,7);
      if(m!==lastMon){ lastMon=m; html+='<div class="evmonth">'+MONL[Number(ref.slice(5,7))-1]+' '+ref.slice(0,4)+'</div>'; }
      html+=evCard(e);
    });
    if(!list.length) html+='<div class="card small muted">Bu seçimde yaklaşan etkinlik bulunmuyor. “Yaklaşan” ile tüm takvimi görebilirsiniz.</div>';
    html+='<p class="foot2">Etkinlik bilgileri bilet siteleri ve kaynak sayfalardan 30 Aralık 2026 itibarıyla derlendi. Tarih, saat ve fiyatlar değişebilir; güncel bilgi için bilet sayfasını kontrol edin.</p>';
    $("newsBody").innerHTML=html;
  }
}
$("newsSeg").querySelectorAll("button").forEach(b=>b.onclick=()=>{ newsSeg=b.dataset.seg; renderNewsScreen(); });

/* ---------- Rehber ---------- */
function renderGuide(){
  const tiles=[
   ["pill","Nöbetçi Eczane","Eskişehir Eczacı Odası resmî listesi","https://www.eskisehireo.org.tr/eskisehir-nobetci-eczaneler/"],
   ["tram","ESTRAM Tramvay","Hatlar ve seferler · estram.com.tr","https://www.estram.com.tr/"],
   ["landmark","Büyükşehir Belediyesi","eskisehir.bel.tr","https://www.eskisehir.bel.tr/"],
   ["landmark","Odunpazarı Belediyesi","odunpazari.bel.tr","https://www.odunpazari.bel.tr/"]
  ];
  $("guideTiles").innerHTML=tiles.map(([i,t,s,u])=>'<a class="guide-tile" href="'+u+'" target="_blank" rel="noopener"><div class="qi">'+ic(i)+'</div><b>'+t+'</b><span>'+s+'</span></a>').join("");
  const em=[["112","Acil Çağrı Merkezi","Ambulans, itfaiye, polis, jandarma"],["155","Polis İmdat",""],["110","İtfaiye",""],["156","Jandarma",""],["153","Büyükşehir Belediyesi Çözüm Merkezi",""]];
  $("emergency").innerHTML=em.map(([n,t,s])=>'<a class="list-link" href="tel:'+n+'"><div class="qi">'+ic("phone")+'</div><div><b>'+t+'</b>'+(s?'<span>'+s+'</span>':"")+'</div><div class="rt">'+n+'</div></a>').join("");
  const oto=DATA.stops.find(s=>s.id==="otogar");
  $("otobesInfo").textContent=oto?oto.tr.fact:"";
  const mus=[
   ["odunpazari","Odunpazarı Evleri","Tarihi ahşap evler ve müzeler bölgesi"],
   ["eti","Eti Arkeoloji Müzesi","Frig ve antik dönem eserleri"],
   ["devrim","TÜRASAŞ Devrim Arabaları Müzesi","Türkiye'nin ilk yerli otomobili Devrim"],
   ["sazova","Sazova Bilim Kültür ve Sanat Parkı","Masal Şatosu ve Korsan Gemisi"],
   ["kentpark","Kentpark","Yapay plaj, gölet ve yürüyüş yolları"],
   ["askadasi","Aşk Adası","Porsuk üzerindeki ada"]
  ];
  $("musList").innerHTML=mus.map(([id,n,s])=>'<button class="near-row" style="width:100%;text-align:left" data-stop="'+id+'"><div class="th" style="background-image:url('+IMG+(STOP_IMG[id]||"porsuk")+'.jpg)"></div><div><div class="nm">'+n+'</div><div class="sm">'+s+'</div></div><div class="dd">'+ic("arrow")+'</div></button>').join("");
  let cb=$("creditsBox");
  if(!cb){ cb=document.createElement("div"); cb.id="creditsBox"; $("musList").after(cb); }
  cb.innerHTML='<div class="sec2"><h2>Görsel kaynakları</h2></div><div class="card small muted" style="line-height:1.7">'+CREDITS.map(c=>esc(c)).join("<br>")+'</div>';
  $("musList").querySelectorAll("[data-stop]").forEach(b=>b.onclick=()=>{ const s=DATA.stops.find(x=>x.id===b.dataset.stop); if(s) openStop(s); });
}

/* ---------- Rotalar ---------- */
const ROUTES={
 ogrenci:{title:"Öğrenci Modu",img:"haller",intro:"Ekonomik lezzetler ve ders çalışmaya uygun kafeler.",routes:[
  {name:"Haller & Adalar kafe rotası",img:"haller",stops:[["haller","Haller Gençlik Merkezi","Yosun Cafe ve çevresindeki kafeler"],["adalar","Adalar","Porsuk kıyısında kahve molası"],["puga","Puga Coffee",""],["herkul","Herkül Tost Cafe",""]]},
  {name:"Ekonomik lezzet rotası",img:"koprubasi",stops:[["bozan","Meşhur Bozan Çorbacısı","Sıcak bir çorba"],["izol","İzol Börek",""],["papagan","Papağan Çiğbörek","Anlaşmalı mekân: çay ikramı"],["karakedi","Karakedi Bozacısı","Kışın sıcak boza"]]}
 ]},
 aile:{title:"Aile & Ziyaretçi",img:"sazova",intro:"Bir günde ve hafta sonunda Eskişehir.",routes:[
  {name:"1 günde Eskişehir",img:"odunpazari2",stops:[["odunpazari","Odunpazarı Evleri","Sabah tarihi sokaklarda yürüyüş"],["koftes","Köfte's Balaban","Öğle: balaban köfte"],["eti","Eti Arkeoloji Müzesi",""],["adalar","Adalar & Porsuk","Gondol turu ve kıyı yürüyüşü"],["sazova","Sazova Parkı","Masal Şatosu, ailece akşamüstü"]]},
  {name:"Hafta sonu rotası",img:"kentpark",stops:[["otogar","OtobEs26 ile başla","Hafta sonu 08:00–20:00"],["kentpark","Kentpark","Plaj ve gölet"],["gar","Tren Garı & Devrim Arabası",""],["aktif","Sazova & Aktif Yaşam Parkı",""],["askadasi","Aşk Adası","Gün batımı"]]}
 ]},
 kultur:{title:"Kültür Rotası",img:"odunpazari2",intro:"Müzeler, tarihi yapılar ve Eskişehir ağzı.",routes:[
  {name:"Odunpazarı kültür rotası",img:"odunpazari2",stops:[["odunpazari","Odunpazarı Evleri","Kurşunlu Külliyesi ve Atlıhan"],["kirimtatar","Kırım Tatar Çibörek Evi","Mola"],["eti","Eti Arkeoloji Müzesi",""],["akm","AKM",""]]},
  {name:"Cumhuriyet ve ulaşım mirası",img:"devrim",stops:[["gar","Tren Garı",""],["devrim","Devrim Arabası",""],["opera","Opera","Cumhuriyet dönemi yapıları"]]}
 ]}
};
let mode="aile";
function renderRoutes(){
  $("modeTabs").querySelectorAll("button").forEach(b=>b.setAttribute("aria-selected",b.dataset.mode===mode));
  const M=ROUTES[mode];
  const stopName=id=>{ const s=DATA.stops.find(x=>x.id===id); if(s) return L(s).name; const p=byId(id); return p?p.name:id; };
  $("routeList").innerHTML='<p class="muted" style="margin-bottom:12px">'+esc(M.intro)+'</p>'+M.routes.map(r=>'<div class="route"><div class="ph" style="background-image:url('+IMG+r.img+'.jpg)"><h3>'+esc(r.name)+'</h3></div><div class="bd"><ol>'
    +r.stops.map(([id,n,d])=>'<li><div>'+esc(n||stopName(id))+(d?'<small>'+esc(d)+'</small>':"")+'</div></li>').join("")
    +'</ol><button class="btn teal sm" style="margin-top:10px" data-start="'+r.stops[0][0]+'">Rotaya başla</button></div></div>').join("");
  $("routeList").querySelectorAll("[data-start]").forEach(b=>b.onclick=()=>{ const id=b.dataset.start; const s=DATA.stops.find(x=>x.id===id); if(s) openStop(s); else if(byId(id)){ foodFocus=id; show("food"); } else show("explore"); });
}
$("modeTabs").querySelectorAll("button").forEach(b=>b.onclick=()=>{ mode=b.dataset.mode; renderRoutes(); });

/* ---------- Navigasyon ---------- */
function bindGo(root){
  root.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>{ if(b.dataset.seg) newsSeg=b.dataset.seg; if(b.dataset.mode) mode=b.dataset.mode; if(b.dataset.food) foodCat=b.dataset.food; show(b.dataset.go); });
}
bindGo(document);
const NAVMAP={city:"city",explore:"explore",stop:"explore",food:"food",news:"news",guide:"news",routes:"city",passport:"passport",bus:"explore",me:"city"};
const _show=show;
show=function(id){
  _show(id);
  document.querySelectorAll("nav button").forEach(b=>b.toggleAttribute("aria-current",false));
  const nb=document.querySelector('nav button[data-nav="'+(NAVMAP[id]||id)+'"]'); if(nb) nb.setAttribute("aria-current","page");
  if(id==="city") renderToday();
  if(id==="food") renderFood();
  if(id==="news") renderNewsScreen();
  if(id==="guide") renderGuide();
  if(id==="routes") renderRoutes();
  if(id==="explore") decorateStops();
  if(id==="stop" && current) renderStopNearby(current);
  if(["city","food","news","guide","routes"].includes(id) && S.lastTab!==id){ S.lastTab=id; save(); }
};
document.querySelectorAll("nav button").forEach(b=>b.onclick=()=>show(b.dataset.nav));
const _renderExplore=renderExplore;
renderExplore=function(){ _renderExplore(); decorateStops(); };
const _renderStop=renderStop;
renderStop=function(s){ _renderStop(s); renderStopNearby(s); };

window.CEPLUS={NEWS:NEWS,UPCOMING:UPCOMING,PLACES:PLACES,ECAT:ECAT,CATNAME:CATNAME,STOP_IMG:STOP_IMG,ic:ic,esc:esc,
  upcomingEvents:upcomingEvents,todayIso:todayIso,addDays:addDays,fmtRange:fmtRange,evCard:evCard,evNewsHtml:evNewsHtml,newsHtml:newsHtml,eventNewsItems:eventNewsItems,evEnd:evEnd,
  venueMap:venueMap,bindGo:bindGo,renderToday:renderToday,
  getNewsSeg:function(){return newsSeg;}, setNewsSeg:function(v){newsSeg=v;},
  setMode:function(v){mode=v;}, setFood:function(v){foodCat=v;}};
// ilk açılış
document.title="Cebimdeki Eskişehir+";
if(S.onboarded){
  const tab=S.lastTab||"city";
  if(["city","food","news","guide","routes"].includes(tab)) show(tab);
  else if(document.querySelector(".screen.on").id==="s-city") renderToday();
} else {
  renderToday();
}
const _finishOb=finishOb;
finishOb=function(){ _finishOb(); show("city"); };
})();
