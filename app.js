const MAP = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
const days = [
  {date:"WED · 16 DEC", title:"Bengaluru → Ho Chi Minh City", area:"Departure day", tag:"FLIGHT DAY", events:[
    ["Before leaving","Carry printed e-visas + vouchers","Every traveller: printed e-visa (entry port must say Tân Sơn Nhất / SGN), passport, hotel vouchers, VinWonders ticket. Some VND cash for the first day."],
    ["20:30","Reach Bengaluru airport","Arrive around 3 hours before departure. Check in at Terminal 2."],
    ["23:35","VietJet VJ1802","Depart Bengaluru (BLR T2). Arrive Ho Chi Minh City (SGN T2) on 17 Dec at 06:00."]
  ], links:[["Kempegowda International Airport · T2",MAP("Kempegowda International Airport Terminal 2 Bengaluru")]]},
  {date:"THU · 17 DEC", title:"Arrive in Phú Quốc", area:"Island arrival, sunset in the south", tag:"PHÚ QUỐC", events:[
    ["06:00","Arrive at Ho Chi Minh City","SGN Terminal 2. Immigration (show e-visa), then collect checked bags."],
    ["By 08:00","Walk T2 → T1 and re-check bags","Domestic T1 is next door, about 5–10 min on foot. Be at the VietJet counters by 08:00; counters close well before the 09:30 departure. Check the terminal on the VietJet app the night before."],
    ["09:30–10:30","VietJet VJ321","Fly SGN Terminal 1 → Phú Quốc (PQC)."],
    ["~11:00","Luggage drop, lunch, nap","Bungalow Dong Xuân Hồng. Normal check-in is ~14:00, so ask for early luggage drop. Rest after the overnight flight."],
    ["16:00","Sao Beach","White-sand beach in the south. Short swim/photos, then head to Sunset Town."],
    ["17:30","Sunset Town (An Thới)","Sunset at the Kiss Bridge. Optional ticketed night show (Kiss of the Sea); check timing and tickets on the day."]
  ], links:[["Sao Beach",MAP("Sao Beach Phu Quoc Vietnam")],["Sunset Town",MAP("Sunset Town Phu Quoc Vietnam")]]},
  {date:"FRI · 18 DEC", title:"VinWonders Phú Quốc", area:"Full day at the theme park", tag:"BOOKED ACTIVITY", events:[
    ["Full day","VinWonders Phú Quốc","Ticket booked for 5 adults. Total ₹19,558.42 · non-refundable · coupon FORYOU2K26 applied. It is in the far north (Gành Dầu), so book a 7-seater Grab both ways."],
    ["Evening","Grand World or Dương Đông Night Market","Grand World is next door to VinWonders (free entry, evening lights). Or stop at Dương Đông Night Market for dinner on the way back."]
  ], links:[["VinWonders Phú Quốc",MAP("VinWonders Phu Quoc Vietnam")],["Grand World Phú Quốc",MAP("Grand World Phu Quoc Vietnam")],["Dương Đông Night Market",MAP("Duong Dong Night Market Phu Quoc Vietnam")]]},
  {date:"SAT · 19 DEC", title:"Phú Quốc → Đà Nẵng", area:"Fly north · Dragon Bridge show tonight", tag:"FLIGHT + HOTEL", events:[
    ["~08:30","Check out & go to PQC","Leave for the airport around 08:30."],
    ["10:20–12:05","VietJet VJ716","Fly Phú Quốc (PQC) → Đà Nẵng (DAD T1). Hotel is about 10 min from the airport."],
    ["After arrival","Check in · Mường Thanh Luxury Sông Hàn","Stay 19 Dec check-in, 21 Dec check-out. The hotel is at the west end of Dragon Bridge."],
    ["Afternoon","Sơn Trà peninsula & Lady Buddha","Linh Ứng Pagoda and sea views, about 30 min by Grab. Optional; skip if tired."],
    ["21:00","Dragon Bridge fire & water show","Runs Fri/Sat/Sun at 21:00 (free). Reach by 20:30; the best fire view is near the dragon head on the east (Trần Hưng Đạo) side."]
  ], links:[["Mường Thanh Luxury Sông Hàn","https://maps.app.goo.gl/bhJBX8NwrWrNHDEZ6"],["Lady Buddha · Linh Ứng Pagoda",MAP("Linh Ung Pagoda Son Tra Da Nang Vietnam")],["Dragon Bridge",MAP("Dragon Bridge Da Nang Vietnam")]]},
  {date:"SUN · 20 DEC", title:"A day in Đà Nẵng", area:"Beach + one big outing (group to pick)", tag:"ĐÀ NẴNG", events:[
    ["Morning","My Khe Beach","Beach time, cafés and a relaxed start."],
    ["Afternoon · pick one","Option A: Marble Mountains + Hội An evening","Marble Mountains (caves and pagodas), then Hội An Ancient Town for the lanterns. About 45 min from Đà Nẵng, back by ~22:00."],
    ["Afternoon · pick one","Option B: Bà Nà Hills / Golden Bridge","Full-day outing (needs an early start; costs extra). Can be foggy and cold in December, so check the forecast."],
    ["21:00","Option C: easy city evening","Han River walk and a second Dragon Bridge show (Sunday 21:00). Early night: tomorrow's flight is at 07:55."]
  ], links:[["My Khe Beach",MAP("My Khe Beach Da Nang Vietnam")],["Marble Mountains",MAP("Marble Mountains Da Nang Vietnam")],["Hội An Ancient Town",MAP("Hoi An Ancient Town Vietnam")],["Bà Nà Hills",MAP("Ba Na Hills Da Nang Vietnam")]]},
  {date:"MON · 21 DEC", title:"Đà Nẵng → Hanoi", area:"Early flight & Hanoi arrival", tag:"FLIGHT DAY", events:[
    ["05:30","Check out, Grab to DAD","Order a 7-seater (or 2 cars) at 05:30; reach the airport ~05:55. Check out the night before if the desk allows it."],
    ["07:55–09:15","VietJet VJ528","Fly Đà Nẵng (DAD T1) → Hanoi (HAN T1). Airport to Old Quarter is about 45 min."],
    ["Late morning","Tung Trang Hotel · bag drop","Drop bags (check-in is usually 14:00). Ask the hotel to keep your big bags 22–24 Dec, and take only a small overnight bag to Sa Pa."],
    ["Afternoon","Hoàn Kiếm Lake & Old Quarter","Ngọc Sơn Temple, the Old Quarter streets, egg coffee."],
    ["Evening","Water puppet show","Thăng Long Water Puppet Theatre by the lake; book seats in advance."]
  ], links:[["Đà Nẵng International Airport · T1",MAP("Da Nang International Airport Terminal 1")],["Hoàn Kiếm Lake",MAP("Hoan Kiem Lake Hanoi Vietnam")],["Thăng Long Water Puppet Theatre",MAP("Thang Long Water Puppet Theatre Hanoi")]]},
  {date:"TUE · 22 DEC", title:"Hanoi → Sa Pa", area:"Limousine bus to the mountains", tag:"BUS TO BOOK", events:[
    ["~06:30–07:00","Limousine bus to Sa Pa (book 5 seats)","Options: Sapa Express, EcoSapa or Inter Bus Lines (cabin). About US$19–25 per seat, free Old Quarter hotel pickup, ~5.5–6 h. Book on the operator site, 12Go or Vexere, and confirm pickup and drop-off in writing."],
    ["~13:00","Arrive Sa Pa · check in","Mountain View Station Restaurant & Homestay. Confirm how far it is from the bus drop-off."],
    ["Afternoon","Cát Cát village","Walk down from town (~3 km, ticketed); take a taxi back up."],
    ["Evening","Sa Pa town & night market","Street BBQ and hot drinks; it gets cold after dark."]
  ], links:[["Sa Pa Town",MAP("Sa Pa Town Lao Cai Vietnam")],["Cát Cát Village",MAP("Cat Cat Village Sa Pa Vietnam")],["Mountain View Station Restaurant & Homestay",MAP("Mountain View Station Restaurant Homestay Sa Pa Vietnam")]]},
  {date:"WED · 23 DEC", title:"Discover Sa Pa", area:"Fansipan & valley views", tag:"SA PA", events:[
    ["Early morning","Fansipan cable car","Start early for clear views. Route: Sun Plaza → Mường Hoa funicular → cable car → summit steps. The summit can be near 0°C, so wear all your layers. Check the forecast and operating status that morning."],
    ["Afternoon","Mường Hoa Valley","Lao Chải / Tả Van villages and rice terraces. Walk or take a taxi; trekking is optional."]
  ], links:[["Sun World Fansipan Legend",MAP("Sun World Fansipan Legend Sa Pa Vietnam")],["Mường Hoa Valley",MAP("Muong Hoa Valley Sa Pa Vietnam")],["Lao Chải & Tả Van",MAP("Lao Chai Ta Van Sa Pa Vietnam")]]},
  {date:"THU · 24 DEC", title:"Sa Pa → Hanoi", area:"Back for Christmas Eve", tag:"BUS TO BOOK", events:[
    ["Morning","Slow Sa Pa morning","Sa Pa Lake, the Stone Church and the market. Check out."],
    ["~13:00–14:00","Limousine back to Hanoi (book 5 seats)","Arrives ~19:00–20:00. Ask for an Old Quarter drop near Tung Trang Hotel."],
    ["Evening","Christmas Eve · St. Joseph's Cathedral","10 min walk from Hoàn Kiếm Lake. Very crowded on the 24th, so keep phones and wallets close."],
    ["Night","Tung Trang Hotel","Collect stored bags. Stay 24 Dec, ideally 25 Dec too (see Stays)."]
  ], links:[["St. Joseph's Cathedral",MAP("St Joseph's Cathedral Hanoi Vietnam")],["Tung Trang Hotel",MAP("Tung Trang Hotel Hanoi Vietnam")]]},
  {date:"FRI · 25 DEC", title:"A flexible day in Hanoi", area:"Sightseeing, shopping & early night", tag:"HOTEL TO BOOK", events:[
    ["Morning","Temple of Literature","Then Hỏa Lò Prison museum nearby. Note: the Ho Chi Minh Mausoleum is closed on Mondays and Fridays, so it doesn't fit this trip."],
    ["Afternoon","Old Quarter & shopping","Cafés, souvenirs, local food. Settle the group expenses in the Money tab."],
    ["Evening","Pack & early night","Confirm the 04:00 airport van with the hotel (5 people + 5 big bags won't fit one 7-seater; book a 16-seater or 2 cars)."]
  ], links:[["Temple of Literature",MAP("Temple of Literature Hanoi Vietnam")],["Hỏa Lò Prison",MAP("Hoa Lo Prison Hanoi Vietnam")],["Hanoi Old Quarter",MAP("Hanoi Old Quarter Vietnam")]]},
  {date:"SAT · 26 DEC", title:"Hanoi → Delhi → Bengaluru", area:"Journey home", tag:"RETURN FLIGHTS", events:[
    ["04:00","Leave hotel for Noi Bai T2","~35–45 min at that hour. Reach ~04:45, 3 h before the 07:45 flight."],
    ["07:45–11:00","Air India AI2391","Fly Hanoi (HAN T2) → Delhi (DEL T3)."],
    ["11:00–20:30","Delhi layover · 9h 30m","Both legs are on one booking. Ask at Hanoi check-in whether bags are tagged to BLR. Delhi is the first Indian airport, so you still collect bags for customs and re-drop them at the domestic transfer counter."],
    ["20:30–23:25","Air India AI2809","Fly Delhi (DEL T3) → Bengaluru (BLR T2). Arrive at 23:25."]
  ], links:[["Noi Bai International Airport · T2",MAP("Noi Bai International Airport Terminal 2 Hanoi")],["Indira Gandhi International Airport · T3",MAP("Indira Gandhi International Airport Terminal 3 Delhi")]]}
];

const flights = [
  {date:"16 Dec → 17 Dec",airline:"VietJet",code:"VJ1802",route:"Bengaluru → Ho Chi Minh City",time:"23:35 → 06:00 (+1)",terminal:"BLR T2 → SGN T2",map:MAP("Kempegowda International Airport Terminal 2")},
  {date:"17 Dec",airline:"VietJet",code:"VJ321",route:"Ho Chi Minh City → Phú Quốc",time:"09:30 → 10:30",terminal:"SGN T1 → PQC",map:MAP("Tan Son Nhat International Airport Terminal 1"),alert:"Self-transfer at SGN: collect bags at T2, walk 5–10 min to T1, be at the VietJet counter by 08:00."},
  {date:"19 Dec",airline:"VietJet",code:"VJ716",route:"Phú Quốc → Đà Nẵng",time:"10:20 → 12:05",terminal:"PQC → DAD T1",map:MAP("Phu Quoc International Airport")},
  {date:"21 Dec",airline:"VietJet",code:"VJ528",route:"Đà Nẵng → Hanoi",time:"07:55 → 09:15",terminal:"DAD T1 → HAN T1",map:MAP("Da Nang International Airport Terminal 1")},
  {date:"26 Dec",airline:"Air India",code:"AI2391",route:"Hanoi → Delhi",time:"07:45 → 11:00",terminal:"HAN T2 → DEL T3",map:MAP("Noi Bai International Airport Terminal 2"),alert:"Delhi: collect bags at customs and re-drop at the domestic transfer counter (9h 30m layover)."},
  {date:"26 Dec",airline:"Air India",code:"AI2809",route:"Delhi → Bengaluru",time:"20:30 → 23:25",terminal:"DEL T3 → BLR T2",map:MAP("Indira Gandhi International Airport Terminal 3")}
];

const stays = [
  {dates:"17–18 DEC",place:"Phú Quốc",name:"Bungalow Dong Xuân Hồng",detail:"Exact address not supplied; check the voucher for the pin. Ask for early luggage drop ~11:00 on 17 Dec (normal check-in is ~14:00).",status:"VERIFY VOUCHER",url:MAP("Bungalow Dong Xuan Hong Phu Quoc Vietnam"),kind:"search"},
  {dates:"19–21 DEC",place:"Đà Nẵng",name:"Khách sạn Mường Thanh Luxury Sông Hàn",detail:"115 Nguyễn Văn Linh, St, Hải Châu, Đà Nẵng 550000, Vietnam · Walking distance to Dragon Bridge. Early checkout on 21 Dec (leave 05:30 for the 07:55 flight).",price:"4,205,538 VND · approx. ₹15,000",status:"DETAILS PROVIDED",url:"https://maps.app.goo.gl/bhJBX8NwrWrNHDEZ6",kind:"provided"},
  {dates:"21 & 24 DEC",place:"Hanoi",name:"Tung Trang Hotel",detail:"Confirm both nights (21 & 24 Dec) are booked. Ask them to store big bags 22–24 Dec while you're in Sa Pa.",status:"VERIFY DATES",url:MAP("Tung Trang Hotel Hanoi Vietnam"),kind:"search"},
  {dates:"22–23 DEC",place:"Sa Pa",name:"Mountain View Station Restaurant & Homestay",detail:"Check the exact address and distance from the bus drop-off. Ask whether rooms have heaters or electric blankets (Sa Pa nights near 0°C).",status:"VERIFY VOUCHER",url:MAP("Mountain View Station Restaurant Homestay Sa Pa Vietnam"),kind:"search"},
  {dates:"25 DEC",place:"Hanoi",name:"Extend Tung Trang Hotel (recommended)",detail:"Simplest fix: add 25 Dec to the Tung Trang booking (24→26 Dec), so no hotel change on the last day. Old Quarter → Noi Bai T2 is ~35–45 min at 4 AM; book a 04:00 van through the hotel. Pick an airport hotel only if Tung Trang is full.",status:"TO BOOK",url:MAP("Tung Trang Hotel Hanoi Vietnam"),kind:"todo"}
];

const places = [
  ["Phú Quốc","Island base",MAP("Phu Quoc Vietnam")],
  ["Bungalow Dong Xuân Hồng","Accommodation · verify pin",MAP("Bungalow Dong Xuan Hong Phu Quoc")],
  ["VinWonders Phú Quốc","Booked activity",MAP("VinWonders Phu Quoc")],
  ["Sao Beach","Beach",MAP("Sao Beach Phu Quoc")],
  ["Sunset Town","Sightseeing",MAP("Sunset Town Phu Quoc")],
  ["Dương Đông Night Market","Food & evening",MAP("Duong Dong Night Market Phu Quoc")],
  ["Mường Thanh Luxury Sông Hàn","Đà Nẵng hotel · exact pin", "https://maps.app.goo.gl/bhJBX8NwrWrNHDEZ6"],
  ["My Khe Beach","Đà Nẵng",MAP("My Khe Beach Da Nang")],
  ["Dragon Bridge","Đà Nẵng",MAP("Dragon Bridge Da Nang")],
  ["Hanoi Old Quarter","Hanoi",MAP("Hanoi Old Quarter")],
  ["Hoàn Kiếm Lake","Hanoi",MAP("Hoan Kiem Lake Hanoi")],
  ["Tung Trang Hotel","Hanoi accommodation · verify pin",MAP("Tung Trang Hotel Hanoi")],
  ["Sa Pa Town","Sa Pa",MAP("Sa Pa Town Vietnam")],
  ["Mountain View Station Restaurant & Homestay","Sa Pa accommodation · verify pin",MAP("Mountain View Station Restaurant Homestay Sa Pa")],
  ["Sun World Fansipan Legend","Sa Pa",MAP("Sun World Fansipan Legend")],
  ["Mường Hoa Valley","Sa Pa",MAP("Muong Hoa Valley Vietnam")],
  ["Lao Chải & Tả Van","Sa Pa",MAP("Lao Chai Ta Van Sa Pa")],
  ["Temple of Literature","Hanoi",MAP("Temple of Literature Hanoi")],
  ["Noi Bai International Airport · T2","Return flight",MAP("Noi Bai International Airport Terminal 2")],
  ["Grand World Phú Quốc","Next to VinWonders · evening",MAP("Grand World Phu Quoc")],
  ["Lady Buddha · Linh Ứng Pagoda","Đà Nẵng · Sơn Trà",MAP("Linh Ung Pagoda Son Tra Da Nang")],
  ["Marble Mountains","Đà Nẵng · optional 20 Dec",MAP("Marble Mountains Da Nang")],
  ["Hội An Ancient Town","Optional evening 20 Dec",MAP("Hoi An Ancient Town")],
  ["Thăng Long Water Puppet Theatre","Hanoi · 21 Dec evening",MAP("Thang Long Water Puppet Theatre Hanoi")],
  ["Cát Cát Village","Sa Pa · 22 Dec afternoon",MAP("Cat Cat Village Sa Pa")],
  ["St. Joseph's Cathedral","Hanoi · Christmas Eve",MAP("St Joseph's Cathedral Hanoi")],
  ["Hỏa Lò Prison","Hanoi · 25 Dec",MAP("Hoa Lo Prison Hanoi")]
];

const tasks = [
  ["🚨 Vietnam e-visa (all 5), apply now","Only on evisa.gov.vn · US$25 · ~3–5 working days · entry: Tân Sơn Nhất (SGN), exit: Nội Bài (HAN)","Today"],
  ["Travel insurance","All 5 travellers","Before departure"],
  ["Hanoi → Sa Pa limousine","5 seats · ~07:00 Old Quarter pickup · Sapa Express / EcoSapa / Inter Bus Lines","22 Dec"],
  ["Sa Pa → Hanoi limousine","5 seats · ~13:00–14:00 · drop near Tung Trang","24 Dec"],
  ["Extend Tung Trang Hotel for 25 Dec","Plus bag storage 22–24 Dec and a 04:00 airport van on 26 Dec","This week"],
  ["Confirm all hotel vouchers","Names, dates, exact addresses & phone numbers","Before departure"],
  ["Plan early airport runs","21 Dec 05:30 Đà Nẵng · 26 Dec 04:00 Hanoi (van for 5 + bags)","Before departure"],
  ["Pack to 20 kg per person","VietJet allows 20 kg checked; Air India return allows 25 kg","Before packing"],
  ["Download tickets, vouchers, offline maps & Grab","Each traveller · keep e-visa printouts","Before departure"],
  ["VND cash + forex card, eSIM/SIM","Pay in VND on card machines; carry a backup card","Before departure"],
  ["Warm layers for Sa Pa & Fansipan","0–12°C, summit near freezing · jacket, thermals, gloves","Before packing"],
  ["Check weather & attraction hours","Fansipan, beaches, Dragon Bridge (Fri–Sun 21:00)","1–2 days before each stop"]
];

function safeLink(url,label="Open in Google Maps ↗") {
  return `<a class="map-link" href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
}
function renderDays(){
  const host=document.getElementById("day-list");
  host.innerHTML=days.map((d,i)=>`<article class="day-card ${i===0?"expanded":""}">
    <button class="day-trigger" aria-expanded="${i===0}" aria-controls="day-${i}">
      <span class="day-index">${String(i+1).padStart(2,"0")}</span>
      <span class="day-main"><span class="day-date">${d.date}</span><strong>${d.title}</strong><small>${d.area}</small></span>
      <span class="day-tag">${d.tag}</span><span class="chevron">⌄</span>
    </button>
    <div class="day-content" id="day-${i}">${d.events.map(e=>`<div class="event-row"><time>${e[0]}</time><div><strong>${e[1]}</strong><p>${e[2]}</p></div></div>`).join("")}
    ${d.links?.length?`<div class="day-links">${d.links.map(l=>safeLink(l[1],l[0]+" ↗")).join("")}</div>`:""}</div>
  </article>`).join("");
  host.querySelectorAll(".day-trigger").forEach(btn=>btn.addEventListener("click",()=>{const card=btn.closest(".day-card");const open=card.classList.toggle("expanded");btn.setAttribute("aria-expanded",String(open));}));
}
function renderFlights(){
  document.getElementById("flight-list").innerHTML=flights.map(f=>`<article class="flight-card">
    <div class="flight-top"><span>${f.date}</span><span class="airline">${f.airline}</span></div>
    <div class="flight-code">${f.code}</div><h3>${f.route}</h3>
    <div class="flight-time">${f.time}</div><div class="flight-terminal">${f.terminal}</div>
    <div class="flight-bottom"><span>🔒 PNR in group chat</span>${safeLink(f.map,"Airport map ↗")}</div>
    ${f.alert?`<p class="flight-alert">⚠ ${f.alert}</p>`:""}
  </article>`).join("");
}
function renderStays(){
  document.getElementById("stay-list").innerHTML=stays.map(s=>`<article class="stay-card">
    <div class="stay-top"><span class="stay-date">${s.dates}</span><span class="status ${s.kind}">${s.status}</span></div>
    <span class="stay-place">${s.place}</span><h3>${s.name}</h3><p>${s.detail}</p>
    ${s.price?`<div class="stay-price">${s.price}</div>`:""}
    ${safeLink(s.url,"Open property in Google Maps ↗")}
  </article>`).join("");
}
function renderPlaces(){
  document.getElementById("place-list").innerHTML=places.map(p=>`<article class="place-card"><div><strong>${p[0]}</strong><small>${p[1]}</small></div>${safeLink(p[2],"Maps ↗")}</article>`).join("");
}
function renderTasks(){
  const host=document.getElementById("task-list");
  host.innerHTML=tasks.map((t,i)=>`<label class="task-row"><input type="checkbox" data-task="${i}"><span class="checkmark"></span><span class="task-copy"><strong>${t[0]}</strong><small>${t[1]} · ${t[2]}</small></span></label>`).join("");
  host.querySelectorAll("input").forEach(input=>{
    const key="vietnam-trip-2026-v2-task-"+input.dataset.task;
    input.checked=localStorage.getItem(key)==="1";
    input.closest(".task-row").classList.toggle("done",input.checked);
    input.addEventListener("change",()=>{localStorage.setItem(key,input.checked?"1":"0");input.closest(".task-row").classList.toggle("done",input.checked);updateProgress();});
  });
  updateProgress();
}
function updateProgress(){
  const boxes=[...document.querySelectorAll("#task-list input")],done=boxes.filter(x=>x.checked).length,pct=Math.round(done/boxes.length*100);
  document.getElementById("progress-label").textContent=`${done} of ${boxes.length} completed`;
  document.getElementById("progress-percent").textContent=pct+"%";
  document.getElementById("progress-fill").style.width=pct+"%";
}
document.querySelectorAll(".tab").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b===btn));
  document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id===btn.dataset.tab));
  window.scrollTo({top:0,behavior:"smooth"});
}));
renderDays();renderFlights();renderStays();renderPlaces();renderTasks();
if("serviceWorker" in navigator) window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));


// Money tools: indicative FX rate, two-way converter and local group expense log.
const FALLBACK_INR_VND = 280.61; // Reference snapshot from 8 Dec 2026; refreshed online when possible.
let inrToVnd = Number(localStorage.getItem("vietnam-trip-inr-vnd")) || FALLBACK_INR_VND;
let moneyDirection = "INR";
const moneyFmt = new Intl.NumberFormat("en-IN",{maximumFractionDigits:0});
const inrFmt = new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0});
const getEl = id => document.getElementById(id);
function renderQuickRates(){
  const values=[50000,100000,200000,500000,1000000];
  getEl("quick-rates").innerHTML=values.map(v=>`<div><span>₫${moneyFmt.format(v)}</span><strong>${inrFmt.format(v/inrToVnd)}</strong></div>`).join("");
  getEl("rate-line").textContent=`1 INR = ${inrToVnd.toFixed(2)} VND · 1 VND = ₹${(1/inrToVnd).toFixed(5)}`;
}
function updateConverter(source){
  const inr=getEl("inr-amount"),vnd=getEl("vnd-amount");
  if(source==="INR"){
    const value=Number(inr.value);
    vnd.value=inr.value===""?"":(value*inrToVnd).toFixed(0);
  }else{
    const value=Number(vnd.value);
    inr.value=vnd.value===""?"":(value/inrToVnd).toFixed(2);
  }
}
async function refreshFxRate(){
  const status=getEl("rate-status"),button=getEl("refresh-rate");
  status.textContent="Updating…";button.disabled=true;
  try{
    const response=await fetch("https://api.frankfurter.dev/v1/latest?base=INR&symbols=VND",{cache:"no-store"});
    if(!response.ok)throw new Error("Rate service unavailable");
    const data=await response.json(),rate=Number(data.rates?.VND);
    if(!Number.isFinite(rate)||rate<=0)throw new Error("Invalid rate");
    inrToVnd=rate;localStorage.setItem("vietnam-trip-inr-vnd",String(rate));
    status.textContent=`Updated ${data.date||"today"}`;status.classList.add("is-live");
  }catch(e){
    status.textContent="Using saved rate";status.classList.remove("is-live");
  }finally{
    button.disabled=false;renderQuickRates();updateConverter(moneyDirection);
  }
}
getEl("inr-amount").addEventListener("input",()=>{moneyDirection="INR";updateConverter("INR")});
getEl("vnd-amount").addEventListener("input",()=>{moneyDirection="VND";updateConverter("VND")});
getEl("swap-currency").addEventListener("click",()=>{
  moneyDirection=moneyDirection==="INR"?"VND":"INR";
  const a=getEl("inr-amount").value,b=getEl("vnd-amount").value;
  getEl("inr-amount").value=b? (Number(b)/inrToVnd).toFixed(2):"";
  getEl("vnd-amount").value=a? (Number(a)*inrToVnd).toFixed(0):"";
});
getEl("refresh-rate").addEventListener("click",refreshFxRate);

function readExpenses(){try{return JSON.parse(localStorage.getItem("vietnam-trip-expenses")||"[]")}catch{return []}}
function saveExpenses(items){localStorage.setItem("vietnam-trip-expenses",JSON.stringify(items));}
function expenseInr(item){return item.currency==="INR"?item.amount:item.amount/inrToVnd}
function renderExpenses(){
  const items=readExpenses(),total=items.reduce((s,x)=>s+expenseInr(x),0);
  getEl("expense-total").textContent=inrFmt.format(total);
  getEl("expense-per-person").textContent=inrFmt.format(total/5);
  getEl("expense-list").innerHTML=items.length?items.slice().reverse().map((x,idx)=>`<div class="expense-item"><div><strong>${escapeHtml(x.description)}</strong><small>${escapeHtml(x.paidBy||"Payer not noted")} · split ${x.split} ways</small></div><div class="expense-amount"><b>${x.currency==="INR"?"₹":"₫"}${moneyFmt.format(x.amount)}</b><small>${inrFmt.format(expenseInr(x))} · ${inrFmt.format(expenseInr(x)/x.split)}/person</small></div><button class="remove-expense" data-remove="${items.length-1-idx}" aria-label="Remove expense">×</button></div>`).join(""):`<p class="empty-expenses">No expenses added yet. Add your first group spend above.</p>`;
  getEl("expense-list").querySelectorAll("[data-remove]").forEach(btn=>btn.addEventListener("click",()=>{const list=readExpenses();list.splice(Number(btn.dataset.remove),1);saveExpenses(list);renderExpenses()}));
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
getEl("add-expense").addEventListener("click",()=>{
  const description=getEl("expense-desc").value.trim(),amount=Number(getEl("expense-amount").value);
  if(!description||!Number.isFinite(amount)||amount<=0){alert("Enter an expense description and a valid amount.");return;}
  const items=readExpenses();items.push({description,amount,currency:getEl("expense-currency").value,paidBy:getEl("expense-paidby").value.trim(),split:Number(getEl("expense-split").value),createdAt:new Date().toISOString()});saveExpenses(items);
  getEl("expense-desc").value="";getEl("expense-amount").value="";renderExpenses();
});
getEl("clear-expenses").addEventListener("click",()=>{if(confirm("Delete all expenses saved on this device?")){saveExpenses([]);renderExpenses()}});
renderQuickRates();updateConverter("INR");renderExpenses();refreshFxRate();
