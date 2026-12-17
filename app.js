/* D2W Gigs — personal prototype. All data lives in localStorage on this device. */
(() => {
'use strict';

// ---------- Catalogue ----------
const SKILLS = {
  electrician: { label: 'Electrician', ico: '💡', pay: [450, 1200], hrs: [2, 5], jobs: ['Fan & light fitting', 'Switchboard repair', 'Inverter wiring', 'MCB replacement', 'Shop rewiring helper', 'Decor lights setup'] },
  plumbing:    { label: 'Plumbing',    ico: '🔧', pay: [400, 1100], hrs: [1, 4], jobs: ['Leaking tap fix', 'Bathroom fitting', 'Tank cleaning', 'Pipe line repair', 'Geyser installation'] },
  delivery:    { label: 'Delivery',    ico: '🛵', pay: [300, 750],  hrs: [3, 6], jobs: ['Parcel run (12 drops)', 'Grocery batch delivery', 'Medicine delivery shift', 'Office docs courier', 'Tiffin delivery route'] },
  driving:     { label: 'Driving',     ico: '🚗', pay: [700, 1600], hrs: [4, 9], jobs: ['Day driver (owner car)', 'Airport drop & pickup', 'Wedding car driver', 'Tempo driver – shifting', 'Outstation driver'] },
  painting:    { label: 'Painting',    ico: '🎨', pay: [600, 1400], hrs: [5, 8], jobs: ['Room wall painting', 'Gate & grill painting', 'Shop shutter paint', 'Putty & primer work'] },
  carpentry:   { label: 'Carpentry',   ico: '🪚', pay: [550, 1300], hrs: [2, 7], jobs: ['Door hinge & lock fix', 'Furniture assembly', 'Wardrobe repair', 'Modular kitchen helper'] },
  cleaning:    { label: 'Cleaning',    ico: '🧽', pay: [350, 900],  hrs: [2, 5], jobs: ['Full home deep clean', 'Office floor cleaning', 'Kitchen degreasing', 'Sofa & carpet cleaning', 'Post-party cleanup'] },
  cooking:     { label: 'Cooking',     ico: '🍳', pay: [500, 1300], hrs: [3, 7], jobs: ['Party cook (30 guests)', 'Tiffin prep helper', 'Canteen day cook', 'Festival sweets helper'] },
  masonry:     { label: 'Masonry',     ico: '🧱', pay: [650, 1300], hrs: [6, 9], jobs: ['Brick wall work', 'Tile laying', 'Plaster patchwork', 'Site helper (day)'] },
  loading:     { label: 'Loading & moving', ico: '📦', pay: [400, 1000], hrs: [3, 7], jobs: ['House shifting helper', 'Warehouse unloading', 'Truck loading (2 trucks)', 'Office furniture move'] },
  events:      { label: 'Event helper', ico: '🎪', pay: [450, 1100], hrs: [4, 8], jobs: ['Wedding catering staff', 'Tent & stage setup', 'Event registration desk', 'Concert crowd staff'] },
  gardening:   { label: 'Gardening',   ico: '🌿', pay: [350, 850],  hrs: [2, 5], jobs: ['Lawn mowing', 'Terrace garden setup', 'Tree trimming', 'Society garden upkeep'] },
  acrepair:    { label: 'AC & appliance', ico: '❄️', pay: [500, 1500], hrs: [1, 4], jobs: ['AC servicing (2 units)', 'Washing machine repair', 'Fridge gas refill', 'AC installation helper'] },
  tailoring:   { label: 'Tailoring',   ico: '🧵', pay: [350, 900],  hrs: [2, 6], jobs: ['Blouse alterations batch', 'School uniform stitching', 'Curtain stitching', 'Boutique helper'] },
  dataentry:   { label: 'Data entry',  ico: '⌨️', pay: [400, 900],  hrs: [3, 6], jobs: ['Invoice typing (200 rows)', 'Shop inventory entry', 'Survey form digitising', 'Billing counter help'] },
  security:    { label: 'Security guard', ico: '🛡️', pay: [550, 1000], hrs: [8, 12], jobs: ['Night guard – warehouse', 'Event gate security', 'Society day guard', 'Parking attendant'] },
};
const PLACES = ['Sector 14 Market', 'Station Road', 'Green Park Colony', 'Tech Park Gate 2', 'Old Bazaar', 'Lake View Apts', 'Industrial Area Ph-1', 'Civil Lines', 'New Town Block C', 'Riverside Society', 'Main Chowk', 'Ring Road Mall', 'Shanti Nagar', 'Sunrise Enclave', 'Bus Depot Lane'];
const CLIENTS = ['Verified homeowner', 'Local shop owner', 'Housing society', 'Small business', 'Event company', 'Warehouse partner', 'Repeat client', 'Office manager', 'Contractor'];
const FREQ = { chill: [45, 90], normal: [15, 40], rush: [6, 14] };
const OFFER_SECS = 20;
const SIM_SEC_PER_HR = 20; // work timer is fast-forwarded: 1 hour of work = 20 seconds

// ---------- State ----------
const KEY = 'd2w-state-v1';
const defaults = () => ({
  onboarded: false, name: '', skills: [], online: false, sound: true, freq: 'normal', goal: 1500,
  wallet: 0, cashedOut: 0, lifetime: 0, rating: 4.8, ratings: 0,
  accepted: 0, declined: 0, since: Date.now(),
  tx: [], jobs: [], feed: [], inbox: [], seq: 1,
});
let S;
try { S = Object.assign(defaults(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { S = defaults(); }
const save = () => localStorage.setItem(KEY, JSON.stringify(S));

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

function makeGig(skillKey) {
  const keys = S.skills.length ? S.skills : Object.keys(SKILLS);
  const k = skillKey || pick(keys);
  const sk = SKILLS[k];
  const hrs = ri(sk.hrs[0], sk.hrs[1]);
  let pay = Math.round(rnd(sk.pay[0], sk.pay[1]) / 10) * 10;
  const tags = [];
  const roll = Math.random();
  if (roll < 0.18) { pay = Math.round(pay * 1.5 / 10) * 10; tags.push(['surge', 'Surge 1.5×']); }
  else if (roll < 0.35) tags.push(['hot', 'Urgent']);
  if (Math.random() < 0.25) tags.push(['blue', 'Tip likely']);
  if (Math.random() < 0.2) tags.push(['blue', 'Repeat client']);
  const startIn = pick([0, 0, 15, 30, 45, 60, 90, 120]);
  return {
    id: 'g' + (S.seq++) + '-' + Date.now().toString(36),
    skill: k, title: pick(sk.jobs), ico: sk.ico, pay, hrs,
    dist: +rnd(0.4, 7.5).toFixed(1), place: pick(PLACES), client: pick(CLIENTS),
    startIn, tags, created: Date.now(),
  };
}

function gigCard(g, mode) {
  const sk = SKILLS[g.skill];
  const start = g.startIn === 0 ? 'Start now' : 'Starts in ' + (g.startIn >= 60 ? (g.startIn / 60) + ' hr' : g.startIn + ' min');
  const tags = g.tags.map(([c, t]) => `<span class="pill ${c}">${esc(t)}</span>`).join('');
  return `<div class="gig" data-id="${g.id}">
    <div class="gig-top">
      <div class="gig-ico">${g.ico}</div>
      <div class="gig-main">
        <div class="gig-title">${esc(g.title)}</div>
        <div class="gig-sub">${esc(sk.label)} · ${esc(g.place)} · ${g.dist} km</div>
        <div class="gig-sub">${esc(g.client)} · ${g.hrs} hr${g.hrs > 1 ? 's' : ''} · ${start}</div>
      </div>
      <div class="gig-pay"><b>${inr(g.pay)}</b><span>${inr(g.pay / g.hrs)}/hr</span></div>
    </div>
    <div class="gig-meta"><span class="pill inst">⚡ Instant pay</span>${tags}</div>
    ${mode === 'feed' ? `<div class="gig-actions"><button class="btn ghost" data-act="skip">Skip</button><button class="btn primary" data-act="take">Accept</button></div>` : ''}
    ${mode === 'inbox' ? `<div class="gig-actions"><button class="btn ghost" data-act="ibx-del">Dismiss</button><button class="btn primary" data-act="ibx-take">Accept</button></div>` : ''}
  </div>`;
}

// ---------- Toasts / sound ----------
function toast(msg, cls = '') {
  const el = document.createElement('div');
  el.className = 'toast ' + cls; el.textContent = msg;
  $('#toasts').appendChild(el);
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 300); }, 2600);
}
let actx;
function chime(kind = 'offer') {
  if (!S.sound) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const notes = kind === 'money' ? [660, 880, 1320] : [880, 1175, 880];
    notes.forEach((f, i) => {
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = 'sine'; o.frequency.value = f;
      const t = actx.currentTime + i * 0.12;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.25, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
      o.connect(g).connect(actx.destination); o.start(t); o.stop(t + 0.22);
    });
  } catch {}
  if (navigator.vibrate) navigator.vibrate(kind === 'money' ? [60, 40, 60] : [200, 80, 200]);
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
document.addEventListener('click', e => {
  const g = e.target.closest('[data-goto]');
  if (g) go(g.dataset.goto);
});

// ---------- Onboarding ----------
function renderOnboard() {
  $('#onboard').classList.remove('hidden');
  const box = $('#ob-skills');
  box.innerHTML = Object.entries(SKILLS).map(([k, s]) => `<button class="chip ${S.skills.includes(k) ? 'on' : ''}" data-k="${k}">${s.ico} ${esc(s.label)}</button>`).join('');
  const check = () => { $('#ob-go').disabled = !($('#ob-name').value.trim() && S.skills.length); };
  box.onclick = e => {
    const c = e.target.closest('.chip'); if (!c) return;
    const k = c.dataset.k;
    S.skills = S.skills.includes(k) ? S.skills.filter(x => x !== k) : [...S.skills, k];
    c.classList.toggle('on'); check();
  };
  $('#ob-name').oninput = check;
  $('#ob-go').onclick = () => {
    S.name = $('#ob-name').value.trim(); S.onboarded = true; S.since = Date.now();
    S.feed = Array.from({ length: 6 }, () => makeGig());
    save(); boot();
    toast('Welcome, ' + S.name + '! Go online to get offers.');
  };
}

// ---------- Render ----------
function stats() {
  const today = dayKey(Date.now());
  let todayEarn = 0, week = 0;
  const weekAgo = Date.now() - 7 * 86400000;
  S.tx.forEach(t => { if (t.amt > 0) { if (dayKey(t.at) === today) todayEarn += t.amt; if (t.at > weekAgo) week += t.amt; } });
  const done = S.jobs.filter(j => j.status === 'paid').length;
  return { todayEarn, week, done };
}

function render() {
  const st = stats();
  const initial = (S.name || '?')[0].toUpperCase();
  $('#tb-avatar').textContent = initial; $('#p-avatar').textContent = initial;
  const h = new Date().getHours();
  $('#tb-hello').textContent = (h < 12 ? 'Good morning, ' : h < 17 ? 'Good afternoon, ' : 'Good evening, ') + S.name;
  $('#tb-dot').classList.toggle('live', S.online);
  $('#tb-status').textContent = S.online ? 'Online · receiving offers' : 'Offline';
  const bb = $('#bell-badge'); bb.textContent = S.inbox.length; bb.classList.toggle('hidden', !S.inbox.length);
  const openJobs = S.jobs.filter(j => j.status !== 'paid');
  const jb = $('#jobs-badge'); jb.textContent = openJobs.length; jb.classList.toggle('hidden', !openJobs.length);

  if (curTab === 'home') {
    $('#online-card').classList.toggle('live', S.online);
    $('#online-toggle').classList.toggle('on', S.online);
    $('#oc-title').textContent = S.online ? "You're online" : "You're offline";
    $('#oc-sub').textContent = S.online ? 'Matching gigs for ' + S.skills.length + ' skill' + (S.skills.length > 1 ? 's' : '') + '…' : 'Go online to start receiving gig offers';
    $('#h-balance').textContent = inr(S.wallet);
    $('#h-today').textContent = inr(st.todayEarn);
    $('#h-done').textContent = st.done;
    $('#h-rating').textContent = S.rating.toFixed(1) + '★';
    $('#h-goal-txt').textContent = inr(st.todayEarn) + ' / ' + inr(S.goal);
    $('#h-goal-bar').style.width = Math.min(100, st.todayEarn / S.goal * 100) + '%';
    const act = openJobs.slice(0, 2);
    $('#h-active').innerHTML = act.length ? act.map(jobCard).join('') : `<div class="empty">No active jobs. Accept an offer to start earning.</div>`;
    const top = [...S.feed].sort((a, b) => b.pay / b.hrs - a.pay / a.hrs).slice(0, 2);
    $('#h-matches').innerHTML = top.length ? top.map(g => gigCard(g, 'feed')).join('') : `<div class="empty">No gigs right now. Pull fresh ones from the Gigs tab.</div>`;
  }
  if (curTab === 'gigs') renderGigs();
  if (curTab === 'jobs') renderJobs();
  if (curTab === 'wallet') renderWallet();
  if (curTab === 'profile') renderProfile();
}

let gigFilter = 'all';
function renderGigs() {
  const f = $('#gig-filter');
  f.innerHTML = `<button class="chip ${gigFilter === 'all' ? 'on' : ''}" data-f="all">All matches</button>` +
    S.skills.map(k => `<button class="chip ${gigFilter === k ? 'on' : ''}" data-f="${k}">${SKILLS[k].ico} ${esc(SKILLS[k].label)}</button>`).join('');
  const list = S.feed.filter(g => gigFilter === 'all' || g.skill === gigFilter);
  $('#gig-list').innerHTML = list.length ? list.map(g => gigCard(g, 'feed')).join('') : `<div class="empty">Nothing here yet. Tap Refresh.</div>`;
}
$('#gig-filter').addEventListener('click', e => { const c = e.target.closest('.chip'); if (c) { gigFilter = c.dataset.f; renderGigs(); } });
$('#refresh-gigs').onclick = () => {
  const n = ri(3, 5);
  for (let i = 0; i < n; i++) S.feed.unshift(makeGig(gigFilter !== 'all' ? gigFilter : undefined));
  S.feed = S.feed.slice(0, 20); save(); renderGigs(); toast(n + ' new gigs found');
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
function renderJobs() {
  $$('#jobs-seg button').forEach(b => b.classList.toggle('on', b.dataset.f === jobsFilter));
  const list = S.jobs.filter(j => jobsFilter === 'open' ? j.status !== 'paid' : j.status === 'paid').slice().reverse();
  $('#jobs-list').innerHTML = list.length ? list.map(jobCard).join('') :
    `<div class="empty">${jobsFilter === 'open' ? 'No jobs yet. Go online and accept an offer.' : 'Completed jobs show up here.'}</div>`;
}
$('#jobs-seg').onclick = e => { const b = e.target.closest('button'); if (b) { jobsFilter = b.dataset.f; renderJobs(); } };

function renderWallet() {
  const st = stats();
  $('#w-balance').textContent = inr(S.wallet);
  $('#w-week').textContent = inr(st.week); $('#w-life').textContent = inr(S.lifetime); $('#w-out').textContent = inr(S.cashedOut);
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
$('#cashout').onclick = () => {
  if (S.wallet < 1) return toast('Nothing to cash out yet');
  const amt = S.wallet;
  S.tx.push({ label: 'Cash out (demo)', amt: -amt, at: Date.now() });
  S.cashedOut += amt; S.wallet = 0; save(); render();
  toast(inr(amt) + ' cashed out (demo)');
};

function renderProfile() {
  $('#p-name').value = S.name;
  $('#p-meta').textContent = 'Member since ' + new Date(S.since).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) + ' · ' + S.rating.toFixed(1) + '★';
  $('#p-acc').textContent = S.accepted; $('#p-dec').textContent = S.declined;
  const tot = S.accepted + S.declined; $('#p-rate').textContent = tot ? Math.round(S.accepted / tot * 100) + '%' : '–';
  $('#p-skills').innerHTML = Object.entries(SKILLS).map(([k, s]) => `<button class="chip ${S.skills.includes(k) ? 'on' : ''}" data-k="${k}">${s.ico} ${esc(s.label)}</button>`).join('');
  $$('#freq-seg button').forEach(b => b.classList.toggle('on', b.dataset.v === S.freq));
  $('#sound-toggle').classList.toggle('on', S.sound);
  $('#goal-sel').value = String(S.goal);
  updateNotifBtn();
}
$('#p-name').onchange = e => { const v = e.target.value.trim(); if (v) { S.name = v; save(); render(); } };
$('#p-skills').onclick = e => {
  const c = e.target.closest('.chip'); if (!c) return;
  const k = c.dataset.k;
  if (S.skills.includes(k) && S.skills.length === 1) return toast('Keep at least one skill');
  S.skills = S.skills.includes(k) ? S.skills.filter(x => x !== k) : [...S.skills, k];
  if (gigFilter !== 'all' && !S.skills.includes(gigFilter)) gigFilter = 'all';
  save(); renderProfile();
};
$('#freq-seg').onclick = e => { const b = e.target.closest('button'); if (b) { S.freq = b.dataset.v; save(); renderProfile(); scheduleOffer(true); toast('Offer frequency: ' + b.textContent); } };
$('#sound-toggle').onclick = () => { S.sound = !S.sound; save(); renderProfile(); };
$('#goal-sel').onchange = e => { S.goal = +e.target.value; save(); };
$('#reset').onclick = () => {
  if (!confirm('Erase wallet, jobs and profile on this phone?')) return;
  localStorage.removeItem(KEY); location.reload();
};

// ---------- Notifications permission ----------
function updateNotifBtn() {
  const b = $('#notif-btn');
  if (!('Notification' in window)) { b.textContent = 'Not supported'; b.disabled = true; $('#notif-help').textContent = 'This browser has no notification support. On iPhone, add D2W to your Home Screen first (iOS 16.4+).'; return; }
  b.textContent = Notification.permission === 'granted' ? 'On ✓' : Notification.permission === 'denied' ? 'Blocked' : 'Enable';
  b.disabled = Notification.permission !== 'default';
  if (Notification.permission === 'denied') $('#notif-help').textContent = 'Notifications are blocked. Allow them in your phone settings for this app.';
}
$('#notif-btn').onclick = async () => {
  try { await Notification.requestPermission(); } catch {}
  updateNotifBtn();
  if (Notification.permission === 'granted') toast('Phone notifications on');
};

// ---------- Offers ----------
let offerTimer = null, offerTick = null, current = null, offerLeft = 0;
function scheduleOffer(reset) {
  clearTimeout(offerTimer);
  if (!S.online) return;
  const [a, b] = FREQ[S.freq] || FREQ.normal;
  offerTimer = setTimeout(fireOffer, (reset ? rnd(3, 8) : rnd(a, b)) * 1000);
}
function fireOffer() {
  if (!S.online) return;
  if (current) { // already showing one: park the new one in the inbox
    const g = makeGig(); g.missed = true; S.inbox.unshift(g); S.inbox = S.inbox.slice(0, 25); save(); render();
    scheduleOffer(); return;
  }
  showOffer(makeGig());
  scheduleOffer();
}
function showOffer(g) {
  current = g; offerLeft = OFFER_SECS;
  $('#offer-body').innerHTML = gigCard(g, 'none');
  const el = $('#offer'); el.classList.remove('hidden', 'leaving');
  updateRing();
  chime('offer');
  if (document.hidden) systemNotify(g);
  clearInterval(offerTick);
  offerTick = setInterval(() => { offerLeft--; updateRing(); if (offerLeft <= 0) closeOffer('timeout'); }, 1000);
}
function updateRing() {
  $('#offer-count').textContent = Math.max(0, offerLeft);
  $('#offer-ring').style.strokeDashoffset = 97.4 * (1 - offerLeft / OFFER_SECS);
}
function closeOffer(how) {
  clearInterval(offerTick);
  const g = current; current = null;
  const el = $('#offer'); el.classList.add('leaving'); setTimeout(() => el.classList.add('hidden'), 250);
  if (!g) return;
  if (how === 'accept') acceptGig(g);
  else if (how === 'decline') { S.declined++; S.inbox = S.inbox.filter(x => x.id !== g.id); save(); toast('Offer declined'); }
  else { g.missed = true; S.inbox = S.inbox.filter(x => x.id !== g.id); S.inbox.unshift(g); S.inbox = S.inbox.slice(0, 25); save(); toast('Missed an offer · saved to inbox'); }
  render();
}
$('#offer-accept').onclick = () => closeOffer('accept');
$('#offer-decline').onclick = () => closeOffer('decline');

async function systemNotify(g) {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  const title = `${g.ico} ${inr(g.pay)} · ${g.title}`;
  const body = `${SKILLS[g.skill].label} · ${g.place} · ${g.dist} km · ${g.hrs} hr. Tap to accept.`;
  const opts = { body, tag: 'd2w-offer', renotify: true, icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', vibrate: [200, 80, 200], data: { gigId: g.id },
    actions: [{ action: 'accept', title: 'Accept' }, { action: 'decline', title: 'Decline' }] };
  pendingNotif[g.id] = g;
  if (!S.inbox.some(x => x.id === g.id)) { S.inbox.unshift(g); save(); } // survives the app being closed
  try { const reg = await navigator.serviceWorker.ready; await reg.showNotification(title, opts); }
  catch { try { new Notification(title, { body, icon: opts.icon }); } catch {} }
}
const pendingNotif = {};
function handleNotifAction(action, gigId) {
  const g = (current && current.id === gigId) ? current : pendingNotif[gigId] || S.inbox.find(x => x.id === gigId);
  if (!g) return;
  if (current && current.id === gigId) { closeOffer(action === 'decline' ? 'decline' : 'accept'); return; }
  S.inbox = S.inbox.filter(x => x.id !== gigId);
  if (action === 'decline') { S.declined++; save(); render(); }
  else acceptGig(g);
}
if ('serviceWorker' in navigator) navigator.serviceWorker.addEventListener('message', e => {
  if (e.data && e.data.type === 'gig-action') handleNotifAction(e.data.action, e.data.gigId);
});

function acceptGig(g) {
  if (S.jobs.some(j => j.gig.id === g.id)) return;
  S.jobs.push({ id: 'j' + Date.now().toString(36) + ri(10, 99), gig: g, status: 'accepted', acceptedAt: Date.now() });
  S.feed = S.feed.filter(x => x.id !== g.id);
  S.inbox = S.inbox.filter(x => x.id !== g.id);
  S.accepted++; save(); render();
  toast('Accepted: ' + g.title + ' · ' + inr(g.pay));
}

// Gig/job buttons (event delegation)
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const act = b.dataset.act;
  const card = b.closest('.gig'); const id = card && card.dataset.id;
  if (act === 'take') { const g = S.feed.find(x => x.id === id); if (g) acceptGig(g); }
  if (act === 'skip') { S.feed = S.feed.filter(x => x.id !== id); save(); render(); }
  if (act === 'ibx-take') { const g = S.inbox.find(x => x.id === id); if (g) acceptGig(g); renderInbox(); }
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
  S.ratings++; S.rating = Math.min(5, (S.rating * (S.ratings + 9) + j.stars) / (S.ratings + 10));
  S.wallet += j.gig.pay; S.lifetime += j.gig.pay;
  S.tx.push({ label: j.gig.title, amt: j.gig.pay, at: Date.now() });
  save(); render(); chime('money');
  toast(inr(j.gig.pay) + ' credited to wallet ⚡', 'money');
  const amt = $('#h-balance'); amt.classList.remove('bump'); void amt.offsetWidth; amt.classList.add('bump');
}

// Refresh progress bars every second while jobs are running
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
$('#bell').onclick = () => { $('#inbox').classList.remove('hidden'); renderInbox(); };
$('#inbox-close').onclick = () => $('#inbox').classList.add('hidden');
$('#inbox').onclick = e => { if (e.target.id === 'inbox') $('#inbox').classList.add('hidden'); };

// Online toggle
$('#online-toggle').onclick = () => {
  S.online = !S.online; save(); render();
  if (S.online) {
    toast('You are online · offers incoming');
    if ('Notification' in window && Notification.permission === 'default') Notification.requestPermission().then(updateNotifBtn).catch(() => {});
    scheduleOffer(true);
  } else { clearTimeout(offerTimer); toast('You are offline'); }
};

// ---------- Boot ----------
function boot() {
  if (!S.onboarded) { renderOnboard(); return; }
  $('#onboard').classList.add('hidden');
  ['#topbar', '#main', '#tabbar'].forEach(s => $(s).classList.remove('hidden'));
  if (S.feed.length < 3) { for (let i = 0; i < 5; i++) S.feed.push(makeGig()); save(); }
  go('home');
  if (S.online) scheduleOffer(true);
  // Opened from a notification tap
  const q = new URLSearchParams(location.search);
  if (q.get('gig')) { handleNotifAction(q.get('act') || 'accept', q.get('gig')); history.replaceState(null, '', location.pathname); }
}
boot();

if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
})();
