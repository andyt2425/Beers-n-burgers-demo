{
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store = {
  get(k, d){ try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } },
  set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)) } catch {} }
};

/* ---------- mobile nav ---------- */
const menuBtn = $('#menuBtn'), nav = $('#nav');
const setNav = open => { nav.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', open); menuBtn.setAttribute('aria-label', open ? 'Stäng meny' : 'Öppna meny'); };
menuBtn.addEventListener('click', () => setNav(!nav.classList.contains('open')));
nav.addEventListener('click', e => { if (e.target.closest('a')) setNav(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { setNav(false); closeModal(); } });

/* ---------- opening hours ---------- */
// index = JS getDay(): 0 = söndag. Each day is a list of [open, close] hours.
const HOURS = [
  ['Söndag', [[12, 20]]], ['Måndag', []],
  ['Tisdag', [[11, 14], [16, 21]]], ['Onsdag', [[11, 14], [16, 21]]], ['Torsdag', [[11, 14], [16, 21]]],
  ['Fredag', [[11, 14], [16, 22]]], ['Lördag', [[12, 22]]]
];
const hh = n => `${String(n).padStart(2, '0')}.00`;
const order = [1, 2, 3, 4, 5, 6, 0];
const today = new Date().getDay();
$('#hours').innerHTML = order.map(i => {
  const [d, iv] = HOURS[i];
  return `<tr class="${i === today ? 'today' : ''}"><td>${d}</td><td>${iv.length ? iv.map(([o, c]) => `${hh(o)}–${hh(c)}`).join('<br>') : 'Stängt'}</td></tr>`;
}).join('');
{
  const now = new Date(), h = now.getHours() + now.getMinutes() / 60;
  const cur = HOURS[now.getDay()][1].find(([o, c]) => h >= o && h < c);
  $('#openDot').classList.toggle('on', !!cur);
  $('#openNow').textContent = cur ? `Öppet nu till ${hh(cur[1])} · Karlskoga` : 'Hertigsgatan 6 · Karlskoga';
}

/* ---------- gallery ---------- */
const gal = $('#gallery');
const step = dir => { const f = gal.querySelector('figure'); gal.scrollBy({ left: dir * (f.offsetWidth + 14), behavior: 'smooth' }); };
$('#galPrev').addEventListener('click', () => step(-1));
$('#galNext').addEventListener('click', () => step(1));
gal.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); step(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); } });

/* ---------- menu ---------- */
const SIZES = [['Enkel', 99], ['Dubbel', 149], ['Trippel', 199], ['Kvadruppel', 249]];
const MENU = {
  'Burgare': [
    ['Beers n Burgers', 'Dressing, sallad, rå lök, tomat, ost, picklad gurka'],
    ['Cheese', 'Dressing, sallad, ost, karamelliserad lök, saltgurka'],
    ['Bourbon & Bacon', 'Dressing, sallad, tomat, ost, bacon, bourbonsås'],
    ['Chili', 'Chipotledressing, sallad, picklad rödlök, ost, picklad chili'],
    ['Tryffel', 'Tryffeldressing, sallad, picklad rödlök, ost, bacon, rödlök'],
    ['Black Garlic', 'Black garlicdressing, sallad, paprika, ost, krispig lök'],
    ['Vegetarian', 'Tryffeldressing, sallad, krispig lök, parmesan, halloumi', 'Vegetarisk'],
    ['Vegan', 'Chilimajo, sallad, tomat, picklad rödlök, pulled oumph', 'Vegansk']
  ],
  'Sallader & mer': [
    ['Cheese-sallad', 'Hamburgare på salladsbädd med dressing, tomat, ost och karamelliserad lök', , 129],
    ['Bourbon & Bacon-sallad', 'Hamburgare på salladsbädd med dressing, tomat, ost, bacon och bourbonsås', , 129],
    ['Chili-sallad', 'Hamburgare på salladsbädd med chipotledressing, tomat, ost, picklad rödlök och chili', , 129],
    ['Tryffel-sallad', 'Hamburgare på salladsbädd med tryffeldressing, tomat, ost, picklad rödlök och bacon', , 129],
    ['Halloumi-sallad', 'Halloumi på salladsbädd med tryffeldressing, tomat och krispig lök', 'Vegetarisk', 129],
    ['Fish & Chips', 'Serveras med pommes, citron och remouladsås', , 179],
    ['Mixed sides', 'Mozzarellasticks, kycklingvingar, lökringar och chilicheese med tryffel-, chili- och garlicdip', , 139],
    ['BBQ Ribs', 'Serveras med regular fries, coleslaw och rostad majs', , 189],
    ['Avsmakningsmeny', 'Tre valfria minihamburgare med mixed fries, dip och coleslaw', , 229],
    ['American Pancakes', 'Med sirap och bär. Fråga personalen om dagens pris', , null]
  ],
  'Sides & dips': [
    ['Regular fries', '', 'Vegansk', 30], ['Mixed fries', '', 'Vegansk', 30], ['Coleslaw', '', , 30],
    ['Sötpotatisfries', '', 'Vegansk', 55], ['Parmesanfries', '', , 55], ['Lökringar', '', 'Vegansk', 55],
    ['Chilicheese nuggets', '', , 55], ['Kycklingvingar', '', , 55], ['Kycklingnuggets', '', , 55],
    ['Mozzarellasticks', '', , 60], ['Vitlöksbröd med cheddarcrème', '', , 65], ['Cheesefries', '', , 75],
    ['Dip, valfri', 'Tryffel, chili, garlic, bearnaise (vegansk), barbeque (vegansk), cheddarcrème, parmesancrème', , 15]
  ],
  'Barn': [
    ['Barnburgare', 'Bröd, ketchup, 75 g kött och ost. Pommes ingår', , 79],
    ['Barntallrik', 'Fråga personalen om dagens barnrätt. Pommes ingår', , 79]
  ],
  'Dryck & shakes': [
    ['Läsk', 'Coca-Cola/Zero, Fanta/Zero, Sprite/Zero, Loka, Pago, Lättöl', , 25],
    ['Milkshake', 'Strawberry, Oreo, Nutella, After Eight, Peanut butter eller Chokladfondant', , 55],
    ['Öl, vin & cider', 'Fatöl, flasköl, vin och cider. Fråga i baren om dagens utbud', , null]
  ]
};
let tab = store.get('bnb_tab', 'Burgare'); if (!MENU[tab]) tab = 'Burgare';
let size = store.get('bnb_size', 0);
const tabsEl = $('#tabs'), listEl = $('#menuList'), sizeEl = $('#sizeBox');
const kr = n => n == null ? 'Fråga' : `${n}:-`;

function renderTabs(){
  tabsEl.innerHTML = Object.keys(MENU).map(t => `<button class="tab" role="tab" id="tab-${t.replace(/\W/g,'')}" aria-selected="${t === tab}" data-t="${esc(t)}">${esc(t)}</button>`).join('');
}
function renderMenu(){
  const burger = tab === 'Burgare';
  sizeEl.hidden = !burger;
  if (burger) sizeEl.innerHTML = '<p>Välj storlek, priset uppdateras</p>' + SIZES.map(([n, p], i) => `<button class="size" role="radio" aria-checked="${i === size}" data-i="${i}">${n}<b>${p}:-</b></button>`).join('');
  listEl.innerHTML = MENU[tab].map(([n, d, t, p]) => `
    <div class="item"><h4>${esc(n)}${t ? `<span class="tag">${esc(t)}</span>` : ''}</h4>
    <span class="p">${burger ? SIZES[size][1] + ':-' : kr(p)}</span>
    ${d ? `<p class="d">${esc(d)}</p>` : ''}</div>`).join('') +
    (burger ? '<p class="group-note"><b>Månadens burgare?</b> Fråga personalen! Alla burgare görs på grovmalet nötkött.</p>' : '');
}
tabsEl.addEventListener('click', e => { const b = e.target.closest('.tab'); if (!b) return; tab = b.dataset.t; store.set('bnb_tab', tab); renderTabs(); renderMenu(); });
sizeEl.addEventListener('click', e => { const b = e.target.closest('.size'); if (!b) return; size = +b.dataset.i; store.set('bnb_size', size); renderMenu(); });
renderTabs(); renderMenu();

/* ---------- booking ---------- */
const form = $('#bookForm'), dateEl = $('#date'), slotsEl = $('#slots');
const pad = n => String(n).padStart(2, '0');
const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseYmd = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
let guests = 2, time = null;

const t0 = new Date(), max = new Date(); max.setDate(max.getDate() + 60);
dateEl.min = ymd(t0); dateEl.max = ymd(max);
// first open day from today
{ const d = new Date(); for (let i = 0; i < 7 && !HOURS[d.getDay()][1].length; i++) d.setDate(d.getDate() + 1); dateEl.value = ymd(d); }

function renderSlots(){
  slotsEl.innerHTML = '';
  if (!dateEl.value) { slotsEl.innerHTML = '<p class="none">Välj ett datum först.</p>'; return; }
  const d = parseYmd(dateEl.value), iv = HOURS[d.getDay()][1];
  if (!iv.length) { slotsEl.innerHTML = '<p class="none">Vi har stängt den dagen. Välj en annan dag.</p>'; time = null; return; }
  const now = new Date(), isToday = ymd(now) === dateEl.value;
  const taken = new Set(store.get('bnb_bookings', []).filter(b => b.date === dateEl.value).map(b => b.time));
  const out = [];
  for (const [o, c] of iv) for (let m = o * 60; m <= (c - 1) * 60; m += 30) {
    const t = `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
    const past = isToday && m <= now.getHours() * 60 + now.getMinutes() + 30;
    const busy = taken.has(t) || (m / 30) % 7 === 3; // simulate some fully booked times
    out.push(`<button type="button" class="slot" role="radio" aria-checked="${t === time}" data-t="${t}" ${past || busy ? 'disabled' : ''}>${t}</button>`);
  }
  slotsEl.innerHTML = out.join('') || '<p class="none">Inga fler tider idag. Välj en annan dag.</p>';
  if (time && !slotsEl.querySelector(`[data-t="${time}"]:not(:disabled)`)) time = null;
}
slotsEl.addEventListener('click', e => {
  const b = e.target.closest('.slot'); if (!b || b.disabled) return;
  time = b.dataset.t;
  slotsEl.querySelectorAll('.slot').forEach(s => s.setAttribute('aria-checked', s === b));
  $('#time-err').textContent = '';
});
dateEl.addEventListener('change', () => { $('#date-err').textContent = ''; renderSlots(); });

const gOut = $('#guests');
const setGuests = n => { guests = Math.max(1, Math.min(12, n)); gOut.textContent = guests; $('#gMinus').disabled = guests === 1; $('#gPlus').disabled = guests === 12; };
$('#gMinus').addEventListener('click', () => setGuests(guests - 1));
$('#gPlus').addEventListener('click', () => setGuests(guests + 1));
setGuests(2);

// restore an unsent draft
const draftKeys = ['name', 'phone', 'email', 'msg'];
const draft = store.get('bnb_draft', {});
draftKeys.forEach(k => { if (draft[k]) form.elements[k].value = draft[k]; });
form.addEventListener('input', () => store.set('bnb_draft', Object.fromEntries(draftKeys.map(k => [k, form.elements[k].value]))));

function fail(id, msg){ const el = $('#' + id); if (el) el.setAttribute('aria-invalid', 'true'); $('#' + id + '-err').textContent = msg; return false; }
function ok(id){ const el = $('#' + id); if (el) el.removeAttribute('aria-invalid'); $('#' + id + '-err').textContent = ''; return true; }

form.addEventListener('submit', e => {
  e.preventDefault();
  const v = k => form.elements[k].value.trim();
  const checks = [
    dateEl.value ? ok('date') : fail('date', 'Välj ett datum.'),
    time ? ok('time') : fail('time', 'Välj en tid.'),
    v('name').length > 1 ? ok('name') : fail('name', 'Skriv ditt namn.'),
    /^[+\d][\d\s-]{6,}$/.test(v('phone')) ? ok('phone') : fail('phone', 'Skriv ett giltigt telefonnummer.'),
    !v('email') || /^\S+@\S+\.\S+$/.test(v('email')) ? ok('email') : fail('email', 'Kontrollera e-postadressen.')
  ];
  if (checks.includes(false)) { form.querySelector('[aria-invalid=true], .err:not(:empty)')?.scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }

  const ref = 'BNB-' + Math.random().toString(36).slice(2, 7).toUpperCase();
  const booking = { ref, date: dateEl.value, time, guests, name: v('name'), phone: v('phone'), email: v('email'), msg: v('msg'), created: Date.now() };
  const all = store.get('bnb_bookings', []); all.push(booking); store.set('bnb_bookings', all);
  store.set('bnb_draft', {});
  const nice = parseYmd(booking.date).toLocaleDateString('sv-SE', { weekday: 'long', day: 'numeric', month: 'long' });
  $('#mText').textContent = `${booking.name}, vi ses ${nice} kl ${booking.time}. Bord för ${guests} ${guests === 1 ? 'person' : 'personer'}.`;
  $('#mRef').textContent = ref;
  openModal();
  form.reset(); draftKeys.forEach(k => form.elements[k].value = ''); time = null;
  setGuests(2); dateEl.value = booking.date; renderSlots(); renderBookings();
});

function renderBookings(){
  const today = ymd(new Date());
  const list = store.get('bnb_bookings', []).filter(b => b.date >= today).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  $('#myBookings').hidden = !list.length;
  $('#bookingList').innerHTML = list.map(b => {
    const d = parseYmd(b.date).toLocaleDateString('sv-SE', { weekday: 'short', day: 'numeric', month: 'short' });
    return `<li><span><b>${esc(d)} ${esc(b.time)}</b><br>${b.guests} pers · ${esc(b.ref)}</span><button class="link-btn" data-ref="${esc(b.ref)}">Avboka</button></li>`;
  }).join('');
}
$('#bookingList').addEventListener('click', e => {
  const b = e.target.closest('[data-ref]'); if (!b) return;
  store.set('bnb_bookings', store.get('bnb_bookings', []).filter(x => x.ref !== b.dataset.ref));
  renderBookings(); renderSlots();
});
renderSlots(); renderBookings();

/* ---------- modal ---------- */
const modal = $('#modal');
let lastFocus = null;
function openModal(){ lastFocus = document.activeElement; modal.hidden = false; $('#mClose').focus(); }
function closeModal(){ if (modal.hidden) return; modal.hidden = true; lastFocus?.focus(); }
$('#mClose').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });

/* ---------- map: real embed only when the site runs on its own (not inside a preview frame) ---------- */
let framed = true; try { framed = window.self !== window.top; } catch {}
if (!framed && location.protocol.startsWith('http')) {
  const f = document.createElement('iframe');
  f.title = 'Karta till beers n burgers'; f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade';
  f.src = 'https://maps.google.com/maps?q=Hertigsgatan%206%2C%20Karlskoga&z=15&output=embed';
  $('#map').append(f);
}
}
