/* D2W Gigs — personal prototype. All data, including the profile, lives in localStorage on this device. */
(() => {
'use strict';

// ---------- Catalogue ----------
const SKILLS = {
  delivery:    { label: 'Delivery',    ico: '🛵', pay: [300, 800],  hrs: [3, 6], jobs: ['Parcel run (12 drops)', 'Medicine delivery shift', 'Office docs courier', 'Bakery order drops', 'Pharmacy route (8 drops)'] },
  driving:     { label: 'Driving',     ico: '🚗', pay: [700, 1600], hrs: [4, 9], jobs: ['Day driver (owner car)', 'Airport drop & pickup', 'Wedding car driver', 'Tempo driver – shifting'] },
  electrician: { label: 'Electrician', ico: '💡', pay: [450, 1200], hrs: [2, 5], jobs: ['Fan & light fitting', 'Switchboard repair', 'Inverter wiring', 'MCB replacement', 'Decor lights setup'] },
  plumbing:    { label: 'Plumbing',    ico: '🔧', pay: [400, 1100], hrs: [1, 4], jobs: ['Leaking tap fix', 'Bathroom fitting', 'Tank cleaning', 'Geyser installation'] },
  itnet:       { label: 'IT networking', ico: '🌐', pay: [700, 2000], hrs: [2, 6], jobs: ['Office LAN cabling', 'Wi-Fi mesh setup', 'Router & firewall config', 'CCTV network setup', 'Server rack patching'] },
  pcinstall:   { label: 'PC installation', ico: '🖥️', pay: [400, 1200], hrs: [1, 4], jobs: ['Desktop assembly (3 units)', 'Printer & PC setup', 'Lab PC installation', 'Laptop OS install'] },
  appdev:      { label: 'App development', ico: '📱', pay: [1500, 5000], hrs: [4, 8], jobs: ['Fix Android app bugs', 'Landing page build', 'Flutter screen build', 'API integration task', 'Shop billing app tweaks'] },
  swupgrade:   { label: 'Software upgrade', ico: '⬆️', pay: [400, 1100], hrs: [1, 4], jobs: ['Windows upgrade (5 PCs)', 'Tally / ERP update', 'Antivirus rollout', 'Office suite migration'] },
  socialmedia: { label: 'Social media marketing', ico: '📣', pay: [800, 2500], hrs: [3, 6], jobs: ['Instagram reels for café', 'Shop page setup & posts', 'Ad campaign setup', 'Festival offer creatives'] },
  photography: { label: 'Photography', ico: '📷', pay: [1200, 4000], hrs: [3, 7], jobs: ['Product shoot (40 items)', 'Birthday event shoot', 'Restaurant menu photos', 'Property listing photos'] },
  databackup:  { label: 'Data backup', ico: '💾', pay: [500, 1500], hrs: [2, 5], jobs: ['Office NAS backup setup', 'Phone & laptop backup', 'Cloud backup migration', 'Disk recovery attempt'] },
  packing:     { label: 'Packing & unpacking', ico: '📦', pay: [400, 1000], hrs: [3, 7], jobs: ['House shifting – packing', 'Unpacking & arranging', 'Office move packing', 'Kitchen items packing', 'E-commerce returns packing', 'Showroom unpacking'] },
  loading:     { label: 'Loading & unloading', ico: '🚚', pay: [500, 1400], hrs: [3, 7], jobs: ['Truck unloading (1 truck)', 'Warehouse loading shift', 'Cement bag unloading', 'Furniture loading – shifting', 'Godown stock unloading', 'Container destuffing helper'] },
  graphic:     { label: 'Graphic work', ico: '🖌️', pay: [800, 2500], hrs: [2, 6], jobs: ['Logo & visiting card', 'Menu card design', 'Banner & flex design', 'Wedding invite design'] },
  dataentry:   { label: 'Data entry',  ico: '⌨️', pay: [400, 900],  hrs: [3, 6], jobs: ['Invoice typing (200 rows)', 'Shop inventory entry', 'Survey form digitising'] },
  acrepair:    { label: 'AC & appliance', ico: '❄️', pay: [500, 1500], hrs: [1, 4], jobs: ['AC servicing (2 units)', 'Washing machine repair', 'Fridge gas refill'] },
  security:    { label: 'Security guard', ico: '🛡️', pay: [550, 1000], hrs: [8, 12], jobs: ['Night guard – warehouse', 'Event gate security', 'Society guard shift', 'Parking attendant'] },
  events:      { label: 'Event helper', ico: '🎪', pay: [450, 1100], hrs: [4, 8], jobs: ['Wedding catering staff', 'Tent & stage setup', 'Concert crowd staff'] },
  cooking:     { label: 'Cooking',     ico: '🍳', pay: [500, 1300], hrs: [3, 7], jobs: ['Party cook (30 guests)', 'Cloud kitchen night cook', 'Canteen day cook'] },
  cleaning:    { label: 'Cleaning',    ico: '🧽', pay: [350, 900],  hrs: [2, 5], jobs: ['Full home deep clean', 'Office floor cleaning', 'Post-party cleanup'] },
  carpentry:   { label: 'Carpentry',   ico: '🪚', pay: [550, 1300], hrs: [2, 7], jobs: ['Furniture assembly', 'Wardrobe repair', 'Modular kitchen helper'] },
  painting:    { label: 'Painting',    ico: '🎨', pay: [600, 1400], hrs: [5, 8], jobs: ['Room wall painting', 'Gate & grill painting', 'Putty & primer work'] },
  masonry:     { label: 'Masonry',     ico: '🧱', pay: [650, 1300], hrs: [6, 9], jobs: ['Tile laying', 'Plaster patchwork', 'Site helper (day)'] },
  gardening:   { label: 'Gardening',   ico: '🌿', pay: [350, 850],  hrs: [2, 5], jobs: ['Lawn mowing', 'Terrace garden setup', 'Society garden upkeep'] },
  tailoring:   { label: 'Tailoring',   ico: '🧵', pay: [350, 900],  hrs: [2, 6], jobs: ['Blouse alterations batch', 'Curtain stitching', 'Boutique helper'] },
};
// Proxy delivery: one short order at a time, paid ₹30–60 per order (text labels only, no logos).
const PARTNERS = [
  { name: 'Zomato proxy',    jobs: ['Food order drop', 'Dinner rush order drop', 'Biryani order drop', 'Late-night food order drop', 'Café order drop'] },
  { name: 'Swiggy proxy',    jobs: ['Food order drop', 'Lunch rush order drop', 'Dessert order drop', 'Late-night food order drop', 'Instamart order drop'] },
  { name: 'Blinkit proxy',   jobs: ['Grocery order drop', '10-min essentials drop', 'Fruits & veg order drop', 'Dairy & bread order drop', 'Late-night snacks drop'] },
  { name: 'Zepto proxy',     jobs: ['Quick grocery drop', 'Snacks & beverages drop', 'Household items drop', 'Baby care order drop', 'Late-night essentials drop'] },
  { name: 'Warehouse proxy', jobs: ['Dark store order picking', 'Order packing batch', 'Rack restock task', 'Inward scan & shelve', 'Returns sorting task'] },
];
const PROXY_PAY = [30, 60];
const NO_NIGHT = ['gardening', 'painting', 'masonry', 'tailoring'];

// Service cities and the localities offers come from
const CITIES = {
  Bengaluru: { lat: 12.9716, lon: 77.5946, areas: ['Banashankari 2nd Stage', 'Banashankari 3rd Stage', 'Jayanagar 4th Block', 'Jayanagar 9th Block', 'JP Nagar 6th Phase', 'Basavanagudi', 'Padmanabhanagar', 'Kumaraswamy Layout', 'Uttarahalli', 'Kathriguppe', 'Girinagar', 'Hosakerehalli', 'Koramangala 5th Block', 'HSR Layout Sector 2', 'BTM Layout 2nd Stage', 'Bannerghatta Road', 'Indiranagar', 'Domlur', 'Whitefield', 'Brookefield', 'Marathahalli', 'Bellandur', 'Sarjapur Road', 'Electronic City Phase 1', 'Bommanahalli', 'Rajajinagar', 'Vijayanagar', 'Malleshwaram', 'Yeshwanthpur', 'Peenya Industrial Area', 'Hebbal', 'RT Nagar', 'Yelahanka New Town', 'Kalyan Nagar', 'HBR Layout', 'KR Puram', 'Ulsoor', 'Shivajinagar', 'Chickpet', 'KR Market', 'Majestic', 'Basaveshwaranagar', 'Nagarbhavi', 'RR Nagar', 'Kengeri'] },
  Mumbai:    { lat: 19.0760, lon: 72.8777, areas: ['Andheri East', 'Bandra West', 'Powai', 'Dadar', 'Lower Parel', 'Goregaon', 'Malad', 'Borivali', 'Kurla', 'Chembur', 'Colaba', 'Vile Parle'] },
  Hyderabad: { lat: 17.3850, lon: 78.4867, areas: ['Gachibowli', 'HITEC City', 'Madhapur', 'Kondapur', 'Banjara Hills', 'Jubilee Hills', 'Ameerpet', 'Begumpet', 'Kukatpally', 'Secunderabad', 'Miyapur'] },
};
const SERVICE = Object.keys(CITIES);
const SERVICE_KM = 45;
// Other places, only used to name where you are when you're outside the service cities
const OTHER = [['Mysuru',12.2958,76.6394],['Mandya',12.5218,76.8951],['Tumakuru',13.3379,77.1173],['Hosur',12.7409,77.8253],['Kolar',13.1360,78.1292],['Hassan',13.0072,76.0962],['Mangaluru',12.9141,74.8560],['Udupi',13.3409,74.7421],['Shivamogga',13.9299,75.5681],['Davanagere',14.4644,75.9218],['Hubballi',15.3647,75.1240],['Belagavi',15.8497,74.4977],['Ballari',15.1394,76.9214],['Kalaburagi',17.3297,76.8343],['Chennai',13.0827,80.2707],['Vellore',12.9165,79.1325],['Coimbatore',11.0168,76.9558],['Ooty',11.4102,76.6950],['Madurai',9.9252,78.1198],['Kochi',9.9312,76.2673],['Thiruvananthapuram',8.5241,76.9366],['Kozhikode',11.2588,75.7804],['Tirupati',13.6288,79.4192],['Vijayawada',16.5062,80.6480],['Visakhapatnam',17.6868,83.2185],['Warangal',17.9689,79.5941],['Kurnool',15.8281,78.0373],['Pune',18.5204,73.8567],['Nashik',19.9975,73.7898],['Thane',19.2183,72.9781],['Navi Mumbai',19.0330,73.0297],['Panaji',15.4909,73.8278],['Nagpur',21.1458,79.0882],['Aurangabad',19.8762,75.3433],['Surat',21.1702,72.8311],['Ahmedabad',23.0225,72.5714],['Delhi',28.7041,77.1025],['Jaipur',26.9124,75.7873],['Kolkata',22.5726,88.3639],['Lucknow',26.8467,80.9462]];

const CLIENTS = ['Verified homeowner', 'Local shop owner', 'Housing society', 'Small business', 'Event company', 'Warehouse partner', 'Repeat client', 'Office manager', 'Startup team', 'Café owner'];
const FREQ = { chill: [10, 25], normal: [3, 9], rush: [1.5, 5], nonstop: [1, 2.5] };
const OFFER_SECS = 20;
const SIM_SEC_PER_HR = 20; // work timer is fast-forwarded: 1 hour of work = 20 seconds

// ---------- State ----------
const KEY = 'd2w-state-v1';
const blankProfile = () => ({ fullName: '', since: '', phone: '', area: '', kyc: { aadhaar: false, pan: false, dl: false }, rating: 4.8, work: 'Night', base: { accepted: 0, completed: 0, ongoing: 0, hours: 0 } });
const defaults = () => ({
  onboarded: false, name: '', skills: [], online: false, sound: true, freq: 'normal', goal: 1500,
  theme: 'auto', nightFirst: true, locMode: 'gps', loc: null, city: 'Bengaluru', gigFilter: 'all', offersOn: true, tone: 'alarm', toneRepeat: true, seen: {}, shiftIn: null, shifts: [],
  wallet: 0, cashedOut: 0, lifetime: 0, rating: 4.8, ratings: 0, hoursDone: 0,
  accepted: 0, declined: 0, since: Date.now(), profile: blankProfile(),
  tx: [], jobs: [], feed: [], inbox: [], seq: 1,
});
let S;
try { S = Object.assign(defaults(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { S = defaults(); }
S.profile = Object.assign(blankProfile(), S.profile || {});
// older saved gigs have no city: drop them so every gig has a place and time
S.feed = (S.feed || []).filter(g => g.city); S.inbox = (S.inbox || []).filter(g => g.city);
S.skills = (S.skills || []).filter(k => k in SKILLS);
if (!S.seen || typeof S.seen !== 'object') S.seen = {};
if (typeof S.offersOn !== 'boolean') S.offersOn = true;
S.inbox.forEach(x => delete x.queued);
S.feed = S.feed.filter(g => !g.partner || PARTNERS.some(p => p.name === g.partner)); S.inbox = S.inbox.filter(g => !g.partner || PARTNERS.some(p => p.name === g.partner));
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };

// ---------- Helpers ----------
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const rnd = (a, b) => a + Math.random() * (b - a);
const ri = (a, b) => Math.floor(rnd(a, b + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const dayKey = t => { const d = new Date(t); return d.getFullYear() + '-' + d.getMonth() + '-' + d.getDate(); };
const ago = t => { const s = (Date.now() - t) / 1000; if (s < 60) return 'just now'; if (s < 3600) return Math.floor(s / 60) + ' min ago'; if (s < 86400) return Math.floor(s / 3600) + ' hr ago'; return new Date(t).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }); };
const clock = t => new Date(t).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true }).replace(' ', ' ').toUpperCase();
const km = (a, b, c, d) => { const R = 6371, r = Math.PI / 180, x = (c - a) * r, y = (d - b) * r; const h = Math.sin(x / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin(y / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(h)); };
const isNightNow = () => { const h = new Date().getHours(); return h >= 19 || h < 6; };

// ---------- Theme ----------
function applyTheme() {
  const dark = S.theme === 'night' || (S.theme === 'auto' && isNightNow());
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  $('meta[name=theme-color]').setAttribute('content', dark ? '#0e1116' : '#f3f5ef');
  $('#theme-btn').textContent = dark ? '☀️' : '🌙';
  $('#theme-btn').setAttribute('aria-label', dark ? 'Switch to day mode' : 'Switch to night mode');
}
$('#theme-btn').onclick = () => { S.theme = document.documentElement.dataset.theme === 'dark' ? 'day' : 'night'; save(); applyTheme(); if (curTab === 'profile') renderProfile(); };
setInterval(() => { if (S.theme === 'auto') applyTheme(); }, 60000);

// ---------- Location ----------
// S.loc = { city, inService, at }
function cityFromCoords(lat, lon) {
  let best = null;
  for (const c of SERVICE) { const d = km(lat, lon, CITIES[c].lat, CITIES[c].lon); if (d <= SERVICE_KM) return { city: c, inService: true }; }
  for (const [n, a, b] of OTHER) { const d = km(lat, lon, a, b); if (!best || d < best.d) best = { n, d }; }
  for (const c of SERVICE) { const d = km(lat, lon, CITIES[c].lat, CITIES[c].lon); if (d < best.d) best = { n: 'outskirts of ' + c, d }; }
  return { city: best && best.d < 120 ? best.n : 'an area outside our cities', inService: false };
}
function locate(force) {
  return new Promise(resolve => {
    if (S.locMode !== 'gps') { S.loc = { city: S.locMode, inService: SERVICE.includes(S.locMode), at: Date.now() }; save(); renderLoc(); syncFeed(); return resolve(S.loc); }
    if (!force && S.loc && S.loc.mode === 'gps' && Date.now() - S.loc.at < 5 * 60000) return resolve(S.loc);
    if (!('geolocation' in navigator)) { S.loc = { error: 'unsupported', at: Date.now(), mode: 'gps' }; renderLoc(); return resolve(S.loc); }
    navigator.geolocation.getCurrentPosition(p => {
      S.loc = Object.assign(cityFromCoords(p.coords.latitude, p.coords.longitude), { at: Date.now(), mode: 'gps' });
      save(); renderLoc(); syncFeed(); resolve(S.loc);
    }, err => {
      S.loc = { error: err.code === 1 ? 'denied' : 'unavailable', at: Date.now(), mode: 'gps' };
      renderLoc(); resolve(S.loc);
    }, { enableHighAccuracy: false, timeout: 12000, maximumAge: 5 * 60000 });
  });
}
function renderLoc() {
  const el = $('#loc-strip'), t = $('#loc-txt'), L = S.loc;
  el.classList.remove('bad', 'ok');
  if (!L) t.textContent = '📍 Checking location…';
  else if (L.error) { t.textContent = L.error === 'denied' ? '📍 Location off · tap to allow' : '📍 Location unavailable · tap to retry'; el.classList.add('bad'); }
  else if (L.inService) { t.textContent = '📍 ' + L.city + ' · in service zone'; el.classList.add('ok'); }
  else { t.textContent = '📍 ' + L.city + ' · out of service zone'; el.classList.add('bad'); }
}
$('#loc-strip').onclick = () => { $('#loc-txt').textContent = '📍 Checking location…'; locate(true); };
// Keep the feed to gigs in the city you're in
function syncFeed() {
  if (!S.onboarded) return;
  const before = S.feed.length;
  S.feed = S.feed.filter(g => g.city === S.city);
  while (S.feed.length < 6) S.feed.push(makeGig());
  if (S.feed.length !== before) save();
  if (!$('#main').classList.contains('hidden')) render();
}
const gigCityNow = () => S.city || 'Bengaluru';

// ---------- Gigs ----------
function nightStart() {
  // next start between 9:00 PM and 11:30 PM, or very soon if it's already night
  const now = new Date(), h = now.getHours();
  if (h >= 21 || h < 1) return Date.now() + pick([0, 0, 10, 20, 30]) * 60000;
  const d = new Date(now); d.setHours(21, pick([0, 15, 30, 45, 60, 90, 120, 150]), 0, 0);
  return d.getTime();
}
// Every gig is a unique (job, area) combination; seen ones aren't offered again until all are used.
function combos(city, f) {
  const out = [];
  const skills = S.skills.length ? S.skills : Object.keys(SKILLS);
  const partnerF = PARTNERS.find(p => p.name === f);
  for (const k of skills) {
    if (SKILLS[f] && k !== f) continue;
    if (partnerF && k !== 'delivery') continue;
    if (f === 'night' && NO_NIGHT.includes(k)) continue;
    const lists = k === 'delivery' ? [[null, SKILLS.delivery.jobs], ...PARTNERS.map(p => [p.name, p.jobs])] : [[null, SKILLS[k].jobs]];
    for (const [partner, jobs] of lists) {
      if (partnerF && partner !== f) continue;
      jobs.forEach(t => CITIES[city].areas.forEach(a => out.push({ k, partner, title: t, area: a, key: city + '|' + k + '|' + (partner || '') + '|' + t + '|' + a })));
    }
  }
  return out;
}
function freshCount(f) { return combos(gigCityNow(), f).filter(c => !S.seen[c.key]).length; }
function makeGig(filter, _night) {
  const f = filter || S.gigFilter || 'all';
  const city = gigCityNow();
  let all = combos(city, f);
  if (!all.length) all = combos(city, 'all');
  let fresh = all.filter(c => !S.seen[c.key]);
  if (!fresh.length) { all.forEach(c => delete S.seen[c.key]); fresh = all; }
  const c = pick(fresh); S.seen[c.key] = 1;
  const k = c.k, sk = SKILLS[k], partner = c.partner;
  const nightBias = f === 'night' ? 1 : S.nightFirst ? (isNightNow() ? 0.7 : 0.5) : 0.25;
  const hNow = new Date().getHours();
  // proxy orders start right away, so they only count as night work between 9 PM and 4 AM
  const night = partner ? (hNow >= 21 || hNow < 4) : !NO_NIGHT.includes(k) && Math.random() < nightBias;
  const tags = [];
  let hrs, pay, startAt;
  if (partner) {
    hrs = pick([15, 20, 25, 30, 35, 40, 45]) / 60;
    pay = night ? ri(42, PROXY_PAY[1]) : ri(PROXY_PAY[0], PROXY_PAY[1]);
    startAt = Date.now();
    if (night) tags.push(['night', '🌙 Night rate']);
    tags.push(['blue', 'Per order']);
  } else {
    hrs = ri(sk.hrs[0], sk.hrs[1]);
    pay = rnd(sk.pay[0], sk.pay[1]);
    if (night) {
      startAt = nightStart();
      const s0 = new Date(startAt), end4 = new Date(s0); end4.setHours(4, 0, 0, 0); if (end4 <= s0) end4.setDate(end4.getDate() + 1);
      const maxHrs = Math.max(2, Math.floor((end4 - s0) / 3600000));
      hrs = Math.min(Math.max(hrs, 3), maxHrs);
      const mult = rnd(1.4, 1.8);
      pay = pay * mult * (hrs / ((sk.hrs[0] + sk.hrs[1]) / 2)) ** 0.5;
      tags.push(['night', '🌙 Night +' + Math.round((mult - 1) * 100) + '%']);
    } else startAt = Date.now() + pick([0, 0, 15, 30, 45, 60, 90, 120]) * 60000;
    pay = Math.round(pay / 10) * 10;
    if (k === 'loading') pay = Math.max(pay, 500);
    const roll = Math.random();
    if (roll < 0.15) { pay = Math.round(pay * 1.3 / 10) * 10; tags.push(['surge', 'Surge 1.3×']); }
    else if (roll < 0.32) tags.push(['hot', 'Urgent']);
    if (Math.random() < 0.22) tags.push(['blue', 'Tip likely']);
    if (Math.random() < 0.18) tags.push(['blue', 'Repeat client']);
  }
  return {
    id: 'g' + (S.seq++) + '-' + Date.now().toString(36),
    skill: k, title: c.title, ico: sk.ico, pay, hrs, night, partner, startAt,
    city, area: c.area, dist: +rnd(0.3, partner ? 3.5 : 7.5).toFixed(1),
    client: partner ? partner.replace(' proxy', '') + ' partner app' : pick(CLIENTS),
    tags, created: Date.now(),
  };
}
const dur = g => g.hrs < 1 ? Math.round(g.hrs * 60) + ' min' : g.hrs + ' hr' + (g.hrs > 1 ? 's' : '');
const slot = g => {
  const soon = g.startAt - Date.now() < 5 * 60000;
  const end = g.startAt + g.hrs * 3600000;
  return (soon && !g.night ? 'Start now' : clock(g.startAt)) + ' – ' + clock(soon && !g.night ? Date.now() + g.hrs * 3600000 : end);
};

function gigCard(g, mode) {
  const sk = SKILLS[g.skill] || { label: g.skill };
  const tags = g.tags.map(([c, t]) => `<span class="pill ${c}">${esc(t)}</span>`).join('');
  return `<div class="gig ${g.night ? 'night' : ''}" data-id="${g.id}">
    <div class="gig-top">
      <div class="gig-ico">${g.night ? '🌙' : g.ico}</div>
      <div class="gig-main">
        <div class="gig-title">${esc(g.title)}</div>
        <div class="gig-sub">${esc(sk.label)} · ${esc(g.area)}, ${esc(g.city)} · ${g.dist} km</div>
        <div class="gig-sub">${esc(g.client)} · ${dur(g)}</div>
        <div class="gig-slot">${g.night ? 'Night shift · ' : ''}${slot(g)}</div>
      </div>
      <div class="gig-pay"><b>${inr(g.pay)}</b><span>${g.partner ? 'per order' : inr(g.pay / g.hrs) + '/hr'}</span></div>
    </div>
    <div class="gig-meta">${g.partner ? `<span class="pill partner">${esc(g.partner)}</span>` : ''}<span class="pill inst">⚡ Instant pay</span>${tags}</div>
    ${mode === 'feed' ? `<div class="gig-actions"><button class="btn ghost" data-act="skip">Skip</button><button class="btn primary" data-act="take">Accept</button></div>` : ''}
    ${mode === 'inbox' ? `<div class="gig-actions"><button class="btn ghost" data-act="ibx-del">Dismiss</button><button class="btn primary" data-act="ibx-take">Accept</button></div>` : ''}
  </div>`;
}
const sortFeed = list => S.nightFirst ? list.slice().sort((a, b) => (b.night - a.night) || (b.pay / b.hrs - a.pay / a.hrs)) : list;

// ---------- Toasts / sound / alert ----------
function toast(msg, cls = '') {
  const el = document.createElement('div');
  el.className = 'toast ' + cls; el.textContent = msg;
  $('#toasts').appendChild(el);
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 300); }, 2600);
}
function showAlert(ico, title, body) {
  $('#al-ico').textContent = ico; $('#al-title').textContent = title; $('#al-body').textContent = body;
  $('#alert').classList.remove('hidden');
  if (navigator.vibrate) try { navigator.vibrate([80, 60, 80]); } catch {}
}
$('#al-ok').onclick = () => $('#alert').classList.add('hidden');
// ---------- Sounds (generated in-app, no files) ----------
// Each tone: list of [freq Hz, start s, length s, wave, volume]
const TONES = {
  alarm:   { label: 'Gig alarm',     notes: [[988,0,.12,'square',.18],[1319,.14,.12,'square',.18],[988,.28,.12,'square',.18],[1319,.42,.22,'square',.18]] },
  siren:   { label: 'Rush siren',    sweep: true },
  digital: { label: 'Digital beep',  notes: [[2093,0,.07,'square',.14],[2093,.12,.07,'square',.14],[2093,.24,.07,'square',.14],[2637,.40,.16,'square',.14]] },
  marimba: { label: 'Marimba',       notes: [[523,0,.25,'triangle',.4],[659,.13,.25,'triangle',.4],[784,.26,.25,'triangle',.4],[1047,.39,.4,'triangle',.4]] },
  chime:   { label: 'Soft chime',    notes: [[880,0,.2,'sine',.25],[1175,.12,.2,'sine',.25],[880,.24,.2,'sine',.25]] },
};
const MONEY = [[1319,0,.08,'square',.12],[1568,.09,.08,'square',.12],[2093,.18,.3,'triangle',.3]];
let actx;
function ac() {
  actx = actx || new (window.AudioContext || window.webkitAudioContext)();
  if (actx.state === 'suspended') actx.resume();
  return actx;
}
// Phones only allow sound after a tap: unlock audio on the first touch.
['pointerdown', 'keydown'].forEach(ev => addEventListener(ev, () => { try { ac(); } catch {} }, { once: true, capture: true }));
function playNotes(notes) {
  const c = ac(), t0 = c.currentTime + 0.02;
  notes.forEach(([f, st, len, type, vol]) => {
    const o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.value = f;
    const t = t0 + st;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + len + 0.02);
  });
}
function playSiren() {
  const c = ac(), t = c.currentTime + 0.02, o = c.createOscillator(), g = c.createGain();
  o.type = 'sawtooth'; o.frequency.setValueAtTime(700, t);
  for (let i = 0; i < 3; i++) { o.frequency.linearRampToValueAtTime(1400, t + i * 0.3 + 0.15); o.frequency.linearRampToValueAtTime(700, t + i * 0.3 + 0.3); }
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.12, t + 0.02); g.gain.setValueAtTime(0.12, t + 0.85); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.95);
  o.connect(g).connect(c.destination); o.start(t); o.stop(t + 1);
}
function playTone(key) {
  const T = TONES[key] || TONES.alarm;
  try { T.sweep ? playSiren() : playNotes(T.notes); } catch {}
}
function chime(kind = 'offer') {
  if (!S.sound) return;
  try { kind === 'money' ? playNotes(MONEY) : playTone(S.tone); } catch {}
  try { if (navigator.vibrate) navigator.vibrate(kind === 'money' ? [60, 40, 60] : [300, 100, 300, 100, 300]); } catch {}
}

// ---------- Navigation ----------
let curTab = 'home';
function go(tab) {
  curTab = tab;
  $$('.tab').forEach(t => t.classList.toggle('hidden', t.dataset.tab !== tab));
  $$('#tabbar button').forEach(b => b.classList.toggle('on', b.dataset.goto === tab));
  window.scrollTo(0, 0);
  render();
}
document.addEventListener('click', e => { const g = e.target.closest('[data-goto]'); if (g) go(g.dataset.goto); });

// ---------- Onboarding ----------
function skillChips(sel) {
  return Object.entries(SKILLS).map(([k, s]) => `<button class="chip ${sel.includes(k) ? 'on' : ''}" data-k="${k}">${s.ico} ${esc(s.label)}</button>`).join('');
}
function renderOnboard() {
  $('#onboard').classList.remove('hidden');
  const sel = [];
  $('#ob-skills').innerHTML = skillChips(sel);
  $('#ob-skills').onclick = e => { const c = e.target.closest('.chip'); if (c) c.classList.toggle('on'); };
  $('#reg-form').onsubmit = e => {
    e.preventDefault();
    // Invite-only: every request needs approval, and none are being approved right now.
    $('#reg-form').classList.add('hidden'); $('#reg-result').classList.remove('hidden');
    window.scrollTo(0, 0);
  };
  $('#reg-back').onclick = () => { $('#reg-result').classList.add('hidden'); $('#reg-form').classList.remove('hidden'); };
  $('#ob-signin').onclick = () => {
    const P = decodeSetup($('#ob-code').value);
    if (!P) return toast("That code didn't work");
    applySetup(P); signIn();
  };
}
function signIn() {
  if (!S.skills.length) S.skills = ['delivery', 'loading', 'packing', 'itnet', 'pcinstall', 'swupgrade', 'databackup'];
  S.onboarded = true; S.since = S.since || Date.now(); S.city = S.city || 'Bengaluru';
  save(); $('#onboard').classList.add('hidden'); boot();
  toast('Signed in as ' + firstName());
}
const firstName = () => (S.profile.fullName || S.name || '').split(' ')[0];

// ---------- Render ----------
// ---------- Shifts (real time) ----------
const shiftMs = (from = 0) => S.shifts.reduce((a, x) => a + Math.max(0, x.out - Math.max(x.in, from)) * (x.out > from ? 1 : 0), 0) + (S.shiftIn ? Date.now() - Math.max(S.shiftIn, from) : 0);
const hms = ms => { const t = Math.floor(ms / 1000); return [Math.floor(t / 3600), Math.floor(t / 60) % 60, t % 60].map(v => String(v).padStart(2, '0')).join(':'); };
const hm = ms => { const m = Math.round(ms / 60000); return Math.floor(m / 60) + 'h ' + String(m % 60).padStart(2, '0') + 'm'; };
const startOfDay = (d = new Date()) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x.getTime(); };
function startShift() {
  S.shiftIn = Date.now(); S.online = true; save(); render();
  toast('Shift started at ' + clock(S.shiftIn) + ' · offers incoming');
  if ('Notification' in window && Notification.permission === 'default') Notification.requestPermission().then(updateNotifBtn).catch(() => {});
  locate(true);
}
function endShift() {
  if (S.shiftIn) S.shifts.push({ in: S.shiftIn, out: Date.now() });
  const len = S.shiftIn ? Date.now() - S.shiftIn : 0;
  S.shiftIn = null; S.online = false; S.shifts = S.shifts.slice(-300); save(); render();
  toast('Shift ended · ' + hm(len) + ' logged');
}
setInterval(() => {
  if (!S.shiftIn) return;
  const el = $('#shift-clock'); if (el) el.textContent = hms(Date.now() - S.shiftIn);
  const lv = document.querySelector('[data-live-shift]'); if (lv) lv.textContent = hms(Date.now() - S.shiftIn);
}, 1000);

function stats() {
  const today = dayKey(Date.now());
  let todayEarn = 0, week = 0;
  const weekAgo = Date.now() - 7 * 86400000;
  S.tx.forEach(t => { if (t.amt > 0) { if (dayKey(t.at) === today) todayEarn += t.amt; if (t.at > weekAgo) week += t.amt; } });
  const done = S.jobs.filter(j => j.status === 'paid').length;
  const open = S.jobs.filter(j => j.status !== 'paid').length;
  const b = S.profile.base;
  return { todayEarn, week, done, open,
    accepted: (+b.accepted || 0) + S.accepted, completed: (+b.completed || 0) + done,
    ongoing: (+b.ongoing || 0) + open, hours: (+b.hours || 0) + shiftMs() / 3600000 };
}

function render() {
  const st = stats();
  const nm = S.profile.fullName || S.name;
  const initial = (nm || '?')[0].toUpperCase();
  $('#tb-avatar').textContent = initial; $('#p-avatar').textContent = initial;
  const h = new Date().getHours();
  $('#tb-hello').textContent = (h < 5 ? 'Night shift, ' : h < 12 ? 'Good morning, ' : h < 17 ? 'Good afternoon, ' : h < 21 ? 'Good evening, ' : 'Night shift, ') + firstName();
  $('#tb-dot').classList.toggle('live', S.offersOn);
  $('#tb-status').textContent = (S.shiftIn ? 'On shift' : 'Off shift') + ' · ' + (S.offersOn ? 'offers on' : 'offers paused');
  const bb = $('#bell-badge'); bb.textContent = S.inbox.length; bb.classList.toggle('hidden', !S.inbox.length);
  const openJobs = S.jobs.filter(j => j.status !== 'paid');
  const jb = $('#jobs-badge'); jb.textContent = openJobs.length; jb.classList.toggle('hidden', !openJobs.length);

  if (curTab === 'home') {
    renderLoc();
    const on = !!S.shiftIn;
    $('#online-card').classList.toggle('live', on);
    $('#shift-btn').textContent = on ? 'End shift' : 'Start shift';
    $('#shift-btn').classList.toggle('end', on);
    $('#oc-title').textContent = on ? 'On shift since ' + clock(S.shiftIn) : 'Off shift';
    $('#oc-sub').textContent = (on ? 'Logging your hours' : 'Today: ' + hm(shiftMs(startOfDay())) + ' worked') + ' · offers ' + (S.offersOn ? 'on for ' + S.city + ', ' + filterLabel() : 'paused');
    const perm = 'Notification' in window ? Notification.permission : 'unsupported';
    $('#notif-banner').classList.toggle('hidden', perm === 'granted');
    $('#nb-text').textContent = perm === 'denied' ? 'Phone notifications are blocked. Allow them for D2W in your phone settings.' : perm === 'unsupported' ? 'This browser can\'t show phone notifications. On iPhone, open D2W from the Home Screen icon.' : 'Turn on phone notifications so offers pop up on your phone.';
    $('#nb-btn').classList.toggle('hidden', perm !== 'default');
    $('#shift-clock').classList.toggle('hidden', !on);
    if (on) $('#shift-clock').textContent = hms(Date.now() - S.shiftIn);
    $('#h-balance').textContent = inr(S.wallet);
    $('#h-today').textContent = inr(st.todayEarn);
    $('#h-done').textContent = st.completed;
    $('#h-rating').textContent = S.rating.toFixed(1) + '★';
    $('#h-goal-txt').textContent = inr(st.todayEarn) + ' / ' + inr(S.goal);
    $('#h-goal-bar').style.width = Math.min(100, st.todayEarn / S.goal * 100) + '%';
    const act = openJobs.slice(0, 2);
    $('#h-active').innerHTML = act.length ? act.map(jobCard).join('') : `<div class="empty">No active jobs. Accept an offer to start earning.</div>`;
    const top = sortFeed(S.feed).slice(0, 3);
    $('#h-matches').innerHTML = top.length ? top.map(g => gigCard(g, 'feed')).join('') : `<div class="empty">No gigs right now. Pull fresh ones from the Gigs tab.</div>`;
  }
  if (curTab === 'gigs') renderGigs();
  if (curTab === 'jobs') renderJobs();
  if (curTab === 'wallet') renderWallet();
  if (curTab === 'profile') renderProfile();
}

function filterLabel(f = S.gigFilter) {
  if (f === 'all') return 'all your skills';
  if (f === 'night') return 'night jobs';
  if (SKILLS[f]) return SKILLS[f].label;
  return f;
}
function renderGigs() {
  const f = S.gigFilter;
  $('#city-filter').innerHTML = SERVICE.map(c => `<button class="chip ${S.city === c ? 'on' : ''}" data-c="${c}">📍 ${c}</button>`).join('');
  $('#gig-filter').innerHTML = `<button class="chip ${f === 'all' ? 'on' : ''}" data-f="all">All matches</button>` +
    `<button class="chip ${f === 'night' ? 'on' : ''}" data-f="night">🌙 Night jobs</button>` +
    (S.skills.includes('delivery') ? PARTNERS.map(p => `<button class="chip ${f === p.name ? 'on' : ''}" data-f="${p.name}">${esc(p.name)}</button>`).join('') : '') +
    S.skills.map(k => `<button class="chip ${f === k ? 'on' : ''}" data-f="${k}">${SKILLS[k].ico} ${esc(SKILLS[k].label)}</button>`).join('');
  const list = sortFeed(S.feed.filter(matchesFilter));
  $('#gig-count').textContent = freshCount(f).toLocaleString('en-IN') + ' more unique gigs in ' + S.city + ' for this filter. Offers follow the filter you pick here.';
  $('#gig-list').innerHTML = list.length ? list.map(g => gigCard(g, 'feed')).join('') : `<div class="empty">Nothing here yet. Tap Refresh.</div>`;
}
const matchesFilter = g => g.city === S.city && (S.gigFilter === 'all' || (S.gigFilter === 'night' ? g.night : g.skill === S.gigFilter || g.partner === S.gigFilter));
$('#gig-filter').addEventListener('click', e => {
  const c = e.target.closest('.chip'); if (!c) return;
  S.gigFilter = c.dataset.f; save();
  if (S.feed.filter(matchesFilter).length < 4) { for (let i = 0; i < 6; i++) S.feed.unshift(makeGig()); S.feed = S.feed.slice(0, 40); save(); }
  renderGigs(); toast('Offers now: ' + filterLabel());
});
$('#city-filter').addEventListener('click', e => {
  const c = e.target.closest('.chip'); if (!c) return;
  S.city = c.dataset.c; save(); syncFeed(); renderGigs();
});
$('#refresh-gigs').onclick = () => {
  const n = ri(4, 6);
  for (let i = 0; i < n; i++) S.feed.unshift(makeGig());
  S.feed = S.feed.slice(0, 40); save(); renderGigs(); toast(n + ' new gigs found');
};

let jobsFilter = 'open';
function jobCard(j) {
  const g = j.gig;
  const base = gigCard(g, 'none').replace(/<\/div>\s*$/, '');
  let extra = '';
  if (j.status === 'accepted') extra = `<div class="gig-actions"><button class="btn ghost" data-act="cancel" data-j="${j.id}">Cancel</button><button class="btn primary" data-act="start" data-j="${j.id}">Start work</button></div>`;
  else if (j.status === 'working') {
    const p = progress(j);
    extra = p >= 1
      ? `<div class="gig-actions"><button class="btn primary" data-act="collect" data-j="${j.id}">Mark done · collect ${inr(g.pay)}</button></div>`
      : `<div class="progress"><div style="width:${p * 100}%"></div></div><div class="tiny muted" data-eta="${j.id}">Working… ${Math.ceil(remaining(j))}s left (fast-forward)</div>`;
  } else if (j.status === 'paid') extra = `<div class="tiny muted">Paid ${inr(g.pay)} · ${ago(j.paidAt)}${j.stars ? ' · rated ' + j.stars + '★' : ''}</div>`;
  return base + extra + '</div>';
}
const progress = j => Math.min(1, (Date.now() - j.startedAt) / (j.gig.hrs * SIM_SEC_PER_HR * 1000));
const remaining = j => Math.max(0, j.gig.hrs * SIM_SEC_PER_HR - (Date.now() - j.startedAt) / 1000);
function renderShifts() {
  const today = startOfDay(), week = startOfDay() - 6 * 86400000;
  const rows = S.shifts.slice().reverse().slice(0, 60).map(x => {
    const d = new Date(x.in).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
    return `<div class="shift-row"><span>${d}<br><span class="muted tiny">${clock(x.in)} – ${clock(x.out)}</span></span><b>${hm(x.out - x.in)}</b></div>`;
  }).join('');
  $('#jobs-list').innerHTML = `<div class="stats3"><div><span class="muted">Today</span><b>${hm(shiftMs(today))}</b></div><div><span class="muted">Last 7 days</span><b>${hm(shiftMs(week))}</b></div><div><span class="muted">Shifts logged</span><b>${S.shifts.length + (S.shiftIn ? 1 : 0)}</b></div></div>` +
    (S.shiftIn ? `<div class="shift-row live"><span>On shift now<br><span class="muted tiny">Started ${clock(S.shiftIn)}</span></span><b data-live-shift>${hms(Date.now() - S.shiftIn)}</b></div>` : '') +
    (rows || (S.shiftIn ? '' : `<div class="empty">No shifts yet. Tap Start shift on Home when you begin work.</div>`));
}
function renderJobs() {
  $$('#jobs-seg button').forEach(b => b.classList.toggle('on', b.dataset.f === jobsFilter));
  if (jobsFilter === 'done') { $('#jobs-list').innerHTML = `<div class="empty"><b>Completed jobs: N/A</b><br>History cleared.</div>`; return; }
  if (jobsFilter === 'shifts') { renderShifts(); return; }
  const list = S.jobs.filter(j => j.status !== 'paid').slice().reverse();
  $('#jobs-list').innerHTML = list.length ? list.map(jobCard).join('') : `<div class="empty">No jobs yet. Start a shift and accept an offer.</div>`;
}
$('#jobs-seg').onclick = e => { const b = e.target.closest('button'); if (b) { jobsFilter = b.dataset.f; renderJobs(); } };

function renderWallet() {
  const st = stats();
  $('#w-balance').textContent = inr(S.wallet);
  $('#w-week').textContent = inr(st.week);
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - i);
    const k = dayKey(d.getTime());
    const sum = S.tx.filter(t => t.amt > 0 && dayKey(t.at) === k).reduce((a, t) => a + t.amt, 0);
    days.push({ lbl: i === 0 ? 'Today' : d.toLocaleDateString('en-IN', { weekday: 'short' }), sum, today: i === 0 });
  }
  const max = Math.max(1, ...days.map(d => d.sum));
  $('#w-chart').innerHTML = days.map(d => `<div class="col ${d.today ? 'today' : ''}" title="${inr(d.sum)}"><div class="b" style="height:${d.sum / max * 85}%"></div><span>${d.lbl}</span></div>`).join('');
  $('#w-tx').innerHTML = S.tx.length ? S.tx.slice().reverse().slice(0, 40).map(t => `
    <div class="tx"><div class="ti ${t.amt < 0 ? 'out' : ''}">${t.amt < 0 ? '↗' : '+'}</div>
      <div class="tm"><div>${esc(t.label)}</div><div>${ago(t.at)}</div></div>
      <div class="ta ${t.amt > 0 ? 'plus' : ''}">${t.amt > 0 ? '+' : '−'}${inr(Math.abs(t.amt))}</div></div>`).join('')
    : `<div class="empty">Your earnings will appear here.</div>`;
}


// ---------- Profile ----------
const sinceText = () => {
  const p = S.profile.since;
  if (p && /^\d{4}-\d{2}$/.test(p)) { const [y, m] = p.split('-'); return new Date(+y, +m - 1, 1).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }); }
  return new Date(S.since).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
};
function renderProfile() {
  const P = S.profile, st = stats();
  $('#p-name').textContent = P.fullName || S.name;
  $('#p-meta').textContent = 'Working since ' + sinceText() + ' · ' + S.rating.toFixed(1) + '★';
  const K = [['aadhaar', 'Aadhaar'], ['pan', 'PAN'], ['dl', 'DL']];
  const any = K.some(([k]) => P.kyc[k]);
  $('#p-kyc').innerHTML = any ? '<span>KYC verified</span>' + K.map(([k, l]) => `<span class="${P.kyc[k] ? '' : 'no'}">${P.kyc[k] ? '✓' : '–'} ${l}</span>`).join('') : '<span class="no">KYC not added</span>';
  const rows = [['Phone', P.phone || '–'], ['Area', P.area || '–'], ['Working since', sinceText()], ['Star rating', S.rating.toFixed(1) + ' ★'], ['Major worktime', (P.work === 'Night' ? '🌙 ' : '') + P.work]];
  $('#p-info').innerHTML = rows.map(([a, b]) => `<div><span class="muted">${a}</span><b>${esc(b)}</b></div>`).join('');
  const n = v => Math.round(v).toLocaleString('en-IN');
  const tot = st.accepted + S.declined;
  $('#p-stats').innerHTML = [
    ['Accepted', n(st.accepted)], ['Completed', n(st.completed)], ['Ongoing', n(st.ongoing)],
    ['Hours worked', n(st.hours)], ['Worktime', P.work, true], ['Accept rate', tot ? Math.round(st.accepted / tot * 100) + '%' : '–'],
  ].map(([a, b, hl]) => `<div class="${hl ? 'hl' : ''}">${a}<b>${esc(b)}</b></div>`).join('');
  $('#p-skills').innerHTML = skillChips(S.skills);
  $$('#freq-seg button').forEach(b => b.classList.toggle('on', b.dataset.v === S.freq));
  $$('#theme-seg button').forEach(b => b.classList.toggle('on', b.dataset.v === S.theme));
  $('#sound-toggle').classList.toggle('on', S.sound);
  $('#night-toggle').classList.toggle('on', S.nightFirst);
  $('#offers-toggle').classList.toggle('on', S.offersOn);
  $('#tone-sel').value = S.tone || 'alarm';
  $('#repeat-toggle').classList.toggle('on', S.toneRepeat);
  $('#goal-sel').value = String(S.goal);
  $('#loc-sel').value = S.locMode;
  updateNotifBtn();
  $('#invite-note').textContent = (S.invites ? S.invites + ' invite' + (S.invites > 1 ? 's' : '') + ' sent · ' : '') + 'New registrations need approval before they can work.';
}
$('#p-skills').onclick = e => {
  const c = e.target.closest('.chip'); if (!c) return;
  const k = c.dataset.k;
  if (S.skills.includes(k) && S.skills.length === 1) return toast('Keep at least one skill');
  S.skills = S.skills.includes(k) ? S.skills.filter(x => x !== k) : [...S.skills, k];
  if (S.gigFilter !== 'all' && SKILLS[S.gigFilter] && !S.skills.includes(S.gigFilter)) S.gigFilter = 'all';
  save(); renderProfile();
};
$('#freq-seg').onclick = e => { const b = e.target.closest('button'); if (b) { S.freq = b.dataset.v; save(); renderProfile(); scheduleOffer(true); toast('Offer frequency: ' + b.textContent); } };
$('#theme-seg').onclick = e => { const b = e.target.closest('button'); if (b) { S.theme = b.dataset.v; save(); applyTheme(); renderProfile(); } };
$('#sound-toggle').onclick = () => { S.sound = !S.sound; save(); renderProfile(); };
$('#offers-toggle').onclick = () => { S.offersOn = !S.offersOn; save(); renderProfile(); render(); if (S.offersOn) scheduleOffer(true); else clearTimeout(offerTimer); toast(S.offersOn ? 'Offers on' : 'Offers paused'); };
async function askNotif() {
  try { await Notification.requestPermission(); } catch {}
  updateNotifBtn(); render();
  if (Notification.permission === 'granted') { toast('Phone notifications on'); testNotify(); }
}
async function testNotify() {
  if (!('Notification' in window) || Notification.permission !== 'granted') return toast('Turn on phone notifications first');
  try { const reg = await navigator.serviceWorker.ready; await reg.showNotification('D2W test notification ✅', { body: 'Gig offers will look like this.', icon: 'icons/icon-192.png', tag: 'd2w-test' }); }
  catch { try { new Notification('D2W test notification ✅', { body: 'Gig offers will look like this.' }); } catch { toast("Couldn't show a notification"); } }
}
$('#test-notif').onclick = testNotify;
$('#tone-sel').innerHTML = Object.entries(TONES).map(([k, t]) => `<option value="${k}">${t.label}</option>`).join('');
$('#tone-sel').onchange = e => { S.tone = e.target.value; save(); playTone(S.tone); };
$('#tone-play').onclick = () => playTone(S.tone);
$('#repeat-toggle').onclick = () => { S.toneRepeat = !S.toneRepeat; save(); renderProfile(); };
$('#nb-btn').onclick = askNotif;
$('#night-toggle').onclick = () => { S.nightFirst = !S.nightFirst; save(); renderProfile(); };
$('#goal-sel').onchange = e => { S.goal = +e.target.value; save(); };
$('#loc-sel').onchange = e => { S.locMode = e.target.value; S.loc = null; save(); locate(true).then(L => toast('Location: ' + (L.city || 'GPS'))); };
$('#reset').onclick = () => {
  if (!confirm('Erase wallet, jobs and profile on this phone?')) return;
  localStorage.removeItem(KEY); location.reload();
};

// Send invite: shares the plain app link and a fresh invite code (never the private setup data)
$('#send-invite').onclick = async () => {
  const code = 'D2W-' + Math.random().toString(36).slice(2, 6).toUpperCase() + ri(10, 99);
  const url = location.origin + location.pathname.replace(/index\.html$/, '');
  const text = `${firstName()} invited you to D2W Gigs, daily-wage work you can pick by skill. Register with invite code ${code}:`;
  let shared = false;
  try { if (navigator.share) { await navigator.share({ title: 'Join D2W Gigs', text, url }); shared = true; } } catch (e) { if (e && e.name === 'AbortError') return; }
  if (!shared) {
    try { await navigator.clipboard.writeText(text + ' ' + url); toast('Invite copied · paste it in any chat'); }
    catch { toast('Invite code: ' + code); }
  } else toast('Invite sent');
  S.invites = (S.invites || 0) + 1; save(); renderProfile();
};

// Edit profile
function fillEditor(P) {
  $('#pf-name').value = P.fullName || S.name || ''; $('#pf-since').value = P.since || ''; $('#pf-phone').value = P.phone || ''; $('#pf-area').value = P.area || '';
  $('#pf-rating').value = P.rating; $('#pf-work').value = P.work || 'Night';
  $('#pf-acc').value = P.base.accepted; $('#pf-done').value = P.base.completed; $('#pf-ong').value = P.base.ongoing; $('#pf-hrs').value = P.base.hours;
  $$('#pf-kyc .chip').forEach(c => c.classList.toggle('on', !!(P.kyc || {})[c.dataset.k]));
}
$('#edit-profile').onclick = () => { fillEditor(S.profile); $('#editor').classList.remove('hidden'); };
$('#pf-close').onclick = () => $('#editor').classList.add('hidden');
$('#editor').onclick = e => { if (e.target.id === 'editor') $('#editor').classList.add('hidden'); };
$('#pf-kyc').onclick = e => { const c = e.target.closest('.chip'); if (c) c.classList.toggle('on'); };
$('#pf-form').onsubmit = e => {
  e.preventDefault();
  const num = id => Math.max(0, parseInt($(id).value, 10) || 0);
  const rating = Math.min(5, Math.max(1, parseFloat($('#pf-rating').value) || 4.8));
  const kyc = {}; $$('#pf-kyc .chip').forEach(c => kyc[c.dataset.k] = c.classList.contains('on'));
  S.profile = { fullName: $('#pf-name').value.trim(), since: $('#pf-since').value, phone: $('#pf-phone').value.trim(), area: $('#pf-area').value.trim(),
    kyc, rating, work: $('#pf-work').value, base: { accepted: num('#pf-acc'), completed: num('#pf-done'), ongoing: num('#pf-ong'), hours: num('#pf-hrs') } };
  if (S.profile.fullName) S.name = S.profile.fullName;
  S.rating = rating; S.ratings = 0;
  save(); $('#editor').classList.add('hidden'); render(); toast('Profile saved on this phone');
};
// Setup code: base64 JSON of the profile (from a private setup link or pasted)
function decodeSetup(code) {
  try {
    const b = code.trim().replace(/^.*#setup=/, '').replace(/-/g, '+').replace(/_/g, '/');
    const json = decodeURIComponent(escape(atob(b)));
    const o = JSON.parse(json);
    const P = Object.assign(blankProfile(), o);
    P.kyc = Object.assign(blankProfile().kyc, o.kyc || {}); P.base = Object.assign(blankProfile().base, o.base || {});
    return P;
  } catch { return null; }
}
$('#pf-import').onclick = () => { const P = decodeSetup($('#pf-code').value); if (!P) return toast("That code didn't work"); fillEditor(P); toast('Filled. Tap Save profile.'); };
function applySetup(P) {
  S.profile = P; if (P.fullName) S.name = P.fullName; S.rating = +P.rating || 4.8; S.ratings = 0; save();
}

// ---------- Notifications permission ----------
function updateNotifBtn() {
  const b = $('#notif-btn');
  if (!('Notification' in window)) { b.textContent = 'Not supported'; b.disabled = true; $('#notif-help').textContent = 'This browser has no notification support. On iPhone, add D2W to your Home Screen first (iOS 16.4+).'; return; }
  b.textContent = Notification.permission === 'granted' ? 'On ✓' : Notification.permission === 'denied' ? 'Blocked' : 'Enable';
  b.disabled = Notification.permission !== 'default';
  if (Notification.permission === 'denied') $('#notif-help').textContent = 'Notifications are blocked. Allow them in your phone settings for this app.';
}
$('#notif-btn').onclick = () => askNotif();

// ---------- Offers ----------
let offerTimer = null, offerTick = null, current = null, offerLeft = 0;
// Random gaps: irregular spacing, sometimes a burst of offers back to back.
// After 9 PM (until 4 AM) offers come about 2.5x as often, with more bursts.
function nextGap(a, b) {
  const h = new Date().getHours(), night = h >= 21 || h < 4;
  const burst = Math.random() < (night ? 0.3 : 0.15);
  if (burst) return rnd(0.8, 2.5);
  const mean = (a + b) / 2 * (night ? 0.4 : 1);
  const gap = -Math.log(1 - Math.random()) * mean;          // exponential: unpredictable timing
  return Math.min(Math.max(gap, night ? 1 : a * 0.4), b * (night ? 0.8 : 1.6));
}
function scheduleOffer(reset) {
  clearTimeout(offerTimer);
  if (!S.offersOn) return;
  const [a, b] = FREQ[S.freq] || FREQ.normal;
  offerTimer = setTimeout(fireOffer, (reset ? rnd(2, 6) : nextGap(a, b)) * 1000);
}
function fireOffer() {
  if (!S.offersOn) return;
  if (current) {
    const g = makeGig(); g.queued = true; S.inbox.unshift(g); S.inbox = S.inbox.slice(0, 40); save(); render(); updateQueue();
    systemNotify(g); if (!document.hidden) { chime('offer'); toast('New offer waiting in 🔔 · ' + inr(g.pay)); }
    scheduleOffer(); return;
  }
  showOffer(makeGig());
  scheduleOffer();
}
function showOffer(g, fromQueue) {
  current = g; offerLeft = OFFER_SECS;
  $('#offer-body').innerHTML = gigCard(g, 'none');
  const el = $('#offer'); el.classList.remove('hidden', 'leaving');
  el.classList.toggle('night', !!g.night);
  $('#offer .pill.hot').textContent = g.night ? '🌙 Night gig offer' : 'New gig offer';
  updateRing(); updateQueue();
  chime('offer');
  if (!fromQueue) systemNotify(g);
  clearInterval(offerTick);
  offerTick = setInterval(() => { offerLeft--; updateRing(); if (S.toneRepeat && offerLeft > 0 && (OFFER_SECS - offerLeft) % 3 === 0) chime('offer'); if (offerLeft <= 0) closeOffer('timeout'); }, 1000);
}
function updateRing() {
  $('#offer-count').textContent = Math.max(0, offerLeft);
  $('#offer-ring').style.strokeDashoffset = 97.4 * (1 - offerLeft / OFFER_SECS);
}
function updateQueue() {
  const n = S.inbox.filter(x => x.queued).length;
  const el = $('#offer-queue'); if (!el) return;
  el.textContent = n ? '+' + n + ' more offer' + (n > 1 ? 's' : '') + ' waiting' : ''; el.classList.toggle('hidden', !n);
}
function nextQueued() {
  const i = S.inbox.findIndex(x => x.queued && Date.now() - x.created < 5 * 60000);
  if (i < 0 || current || !S.offersOn) return;
  const g = S.inbox.splice(i, 1)[0]; delete g.queued; save();
  showOffer(g, true);
}
function closeOffer(how) {
  clearInterval(offerTick);
  const g = current; current = null;
  const el = $('#offer'); el.classList.add('leaving'); setTimeout(() => el.classList.add('hidden'), 250);
  if (!g) return;
  if (how === 'accept') { S.inbox = S.inbox.filter(x => x.id !== g.id); tryAccept(g, true); }
  else if (how === 'decline') { S.declined++; S.inbox = S.inbox.filter(x => x.id !== g.id); save(); toast('Offer declined'); }
  else { S.inbox = S.inbox.filter(x => x.id !== g.id); S.inbox.unshift(g); S.inbox = S.inbox.slice(0, 40); save(); toast('Missed an offer · saved to inbox'); }
  render();
  setTimeout(nextQueued, 700);
}
$('#offer-accept').onclick = () => closeOffer('accept');
$('#offer-decline').onclick = () => closeOffer('decline');

async function systemNotify(g) {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  const title = `${g.night ? '🌙 Night · ' : ''}${inr(g.pay)} · ${g.title}`;
  const body = `${g.partner ? g.partner + ' · ' : ''}${g.area}, ${g.city} · ${g.dist} km · ${slot(g)}. Tap to accept.`;
  const opts = { body, tag: 'd2w-' + g.id, icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', vibrate: [200, 80, 200], data: { gigId: g.id },
    actions: [{ action: 'accept', title: 'Accept' }, { action: 'decline', title: 'Decline' }] };
  if (!S.inbox.some(x => x.id === g.id)) { S.inbox.unshift(g); save(); } // survives the app being closed
  try { const reg = await navigator.serviceWorker.ready; await reg.showNotification(title, opts); }
  catch { try { new Notification(title, { body, icon: opts.icon }); } catch {} }
}
function handleNotifAction(action, gigId) {
  if (current && current.id === gigId) { closeOffer(action === 'decline' ? 'decline' : 'accept'); return; }
  const g = S.inbox.find(x => x.id === gigId);
  if (!g) return;
  if (action === 'decline') { S.inbox = S.inbox.filter(x => x.id !== gigId); S.declined++; save(); render(); }
  else tryAccept(g);
}
if ('serviceWorker' in navigator) navigator.serviceWorker.addEventListener('message', e => {
  if (e.data && e.data.type === 'gig-action') handleNotifAction(e.data.action, e.data.gigId);
});

// Location gate before a gig is accepted
async function tryAccept(g, fromOffer) {
  if (S.jobs.some(j => j.gig.id === g.id)) return;
  const L = await locate(false);
  const keep = () => { if (fromOffer && !S.inbox.some(x => x.id === g.id)) { S.inbox.unshift(g); save(); render(); } };
  if (L.error) {
    keep();
    return showAlert('📍', 'Turn on location', L.error === 'denied'
      ? "D2W needs your location to confirm you're in a service city. Allow location for this app in your phone settings, then try again."
      : "Couldn't get your location. Check that location is on and try again.");
  }
  if (!L.inService) {
    keep();
    return showAlert('🚫', "You can't take this gig", `You're in ${L.city}. D2W gigs are only available in Bengaluru, Mumbai and Hyderabad.`);
  }
  if (g.city !== L.city) {
    keep();
    return showAlert('🧭', "This gig isn't in your city", `This gig is in ${g.city}, but you're in ${L.city}. Pick a gig in ${L.city}.`);
  }
  acceptGig(g);
}
function acceptGig(g) {
  S.jobs.push({ id: 'j' + Date.now().toString(36) + ri(10, 99), gig: g, status: 'accepted', acceptedAt: Date.now() });
  S.feed = S.feed.filter(x => x.id !== g.id);
  S.inbox = S.inbox.filter(x => x.id !== g.id);
  S.accepted++; save(); render(); renderInboxIfOpen();
  toast('Accepted: ' + g.title + ' · ' + inr(g.pay));
}

// Gig/job buttons (event delegation)
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const act = b.dataset.act;
  const card = b.closest('.gig'); const id = card && card.dataset.id;
  if (act === 'take') { const g = S.feed.find(x => x.id === id); if (g) tryAccept(g); }
  if (act === 'skip') { S.feed = S.feed.filter(x => x.id !== id); save(); render(); }
  if (act === 'ibx-take') { const g = S.inbox.find(x => x.id === id); if (g) tryAccept(g); }
  if (act === 'ibx-del') { S.inbox = S.inbox.filter(x => x.id !== id); S.declined++; save(); render(); renderInbox(); }
  const j = S.jobs.find(x => x.id === b.dataset.j);
  if (act === 'start' && j) { j.status = 'working'; j.startedAt = Date.now(); save(); render(); toast('Clocked in · timer running'); }
  if (act === 'cancel' && j) { S.jobs = S.jobs.filter(x => x !== j); save(); render(); toast('Job cancelled'); }
  if (act === 'collect' && j) payJob(j);
});

function payJob(j) {
  if (j.status === 'paid') return;
  j.status = 'paid'; j.paidAt = Date.now();
  j.stars = Math.random() < 0.7 ? 5 : 4;
  S.ratings++; S.rating = Math.min(5, (S.rating * (S.ratings + 30) + j.stars) / (S.ratings + 31));
  S.wallet += j.gig.pay; S.lifetime += j.gig.pay; S.hoursDone += j.gig.hrs;
  S.tx.push({ label: (j.gig.night ? '🌙 ' : '') + j.gig.title, amt: j.gig.pay, at: Date.now() });
  save(); render(); chime('money');
  toast(inr(j.gig.pay) + ' credited to wallet ⚡', 'money');
  const amt = $('#h-balance'); amt.classList.remove('bump'); void amt.offsetWidth; amt.classList.add('bump');
}

setInterval(() => {
  const working = S.jobs.filter(j => j.status === 'working');
  if (!working.length) return;
  let needFull = false;
  working.forEach(j => {
    const eta = document.querySelector(`[data-eta="${j.id}"]`);
    if (progress(j) >= 1) { needFull = needFull || !!eta || !j.notified; if (!j.notified) { j.notified = true; save(); toast('Job finished · collect your pay'); chime('money'); } }
    else if (eta) { eta.textContent = `Working… ${Math.ceil(remaining(j))}s left (fast-forward)`; const bar = eta.previousElementSibling && eta.previousElementSibling.firstElementChild; if (bar) bar.style.width = progress(j) * 100 + '%'; }
  });
  if (needFull && (curTab === 'home' || curTab === 'jobs')) render();
}, 1000);

// Inbox
function renderInbox() {
  const now = Date.now();
  S.inbox = S.inbox.filter(g => now - g.created < 30 * 60000); save();
  $('#inbox-list').innerHTML = S.inbox.length ? S.inbox.map(g => gigCard(g, 'inbox').replace('<div class="gig-meta">', `<div class="tiny muted">Offered ${ago(g.created)}</div><div class="gig-meta">`)).join('')
    : `<div class="empty">No pending offers. Missed offers wait here for 30 minutes.</div>`;
  render();
}
const renderInboxIfOpen = () => { if (!$('#inbox').classList.contains('hidden')) renderInbox(); };
$('#bell').onclick = () => { $('#inbox').classList.remove('hidden'); renderInbox(); };
$('#inbox-close').onclick = () => $('#inbox').classList.add('hidden');
$('#inbox').onclick = e => { if (e.target.id === 'inbox') $('#inbox').classList.add('hidden'); };

$('#shift-btn').onclick = () => { S.shiftIn ? endShift() : startShift(); };

// ---------- Boot ----------
function boot() {
  applyTheme();
  // Private setup link: #setup=<code> fills the profile on this phone, then is wiped from the address bar
  if (location.hash.startsWith('#setup=')) {
    const P = decodeSetup(location.hash);
    history.replaceState(null, '', location.pathname);
    if (P) { applySetup(P); if (!S.onboarded) { signIn(); return; } setTimeout(() => toast('Profile set up on this phone'), 400); }
  }
  if (!S.onboarded) { renderOnboard(); return; }
  $('#onboard').classList.add('hidden');
  ['#topbar', '#main', '#tabbar'].forEach(s => $(s).classList.remove('hidden'));
  syncFeed();
  locate(false).then(() => {
    if (S.feed.length < 4) { for (let i = 0; i < 6; i++) S.feed.push(makeGig()); save(); render(); }
  });
  go('home');
  scheduleOffer(true);
  const q = new URLSearchParams(location.search);
  if (q.get('gig')) { handleNotifAction(q.get('act') || 'accept', q.get('gig')); history.replaceState(null, '', location.pathname); }
}
boot();

if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
})();
