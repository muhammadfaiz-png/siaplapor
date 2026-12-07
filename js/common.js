/* ================= SIAP Lapor — fungsi bersama ================= */
const CATS = [
  { id: 'jalan', name: 'Jalan Rusak', icon: 'add_road', agency: 'Dinas Pekerjaan Umum', ex: 'Jalan berlubang, amblas, bergelombang, jembatan rusak' },
  { id: 'sampah', name: 'Sampah & Lingkungan', icon: 'delete', agency: 'Dinas Lingkungan Hidup', ex: 'Sampah menumpuk, saluran tersumbat sampah, pencemaran' },
  { id: 'fasum', name: 'Fasilitas Umum Rusak', icon: 'park', agency: 'Dinas Perumahan dan Kawasan Permukiman', ex: 'Taman, halte, lampu taman, bangku & trotoar rusak' }
];
const catById = id => CATS.find(c => c.id === id);
let DISTRICTS = { 'Tanjung Karang Pusat': ['Pasir Gintung', 'Enggal', 'Kaliawi'], 'Kedaton': ['Kedaton', 'Sidodadi', 'Surabaya'], 'Rajabasa': ['Rajabasa', 'Gedong Meneng', 'Labuhan Ratu'], 'Sukarame': ['Sukarame', 'Way Dadi', 'Korpri Jaya'], 'Teluk Betung Selatan': ['Gunung Mas', 'Pesawahan', 'Sumur Putri'] };
const DIST_GEO = { 'Tanjung Karang Pusat': [-5.4249, 105.2606], 'Kedaton': [-5.4020, 105.2650], 'Rajabasa': [-5.3650, 105.2420], 'Sukarame': [-5.3830, 105.2970], 'Teluk Betung Selatan': [-5.4500, 105.2650] };
const CITY_CENTER = [-5.4292, 105.2625];
const STATUS = {
  'Diajukan': 'bg-tertiary-fixed text-tertiary-container',
  'Menunggu Verifikasi': 'bg-tertiary-fixed text-tertiary-container',
  'Perlu Perbaikan': 'bg-tertiary-fixed text-tertiary-container',
  'Menunggu Penanganan': 'bg-secondary-fixed text-primary',
  'Diproses': 'bg-secondary-container text-on-primary',
  'Selesai': 'bg-primary-fixed text-primary',
  'Ditolak': 'bg-error-container text-error'
};
const DINAS = {
  pu: { name: 'Dinas Pekerjaan Umum', short: 'Dinas PU' },
  lh: { name: 'Dinas Lingkungan Hidup', short: 'DLH' },
  perkim: { name: 'Dinas Perumahan dan Kawasan Permukiman', short: 'Dinas Perkim' }
};
const UNVERIFIED = ['Diajukan', 'Menunggu Verifikasi', 'Perlu Perbaikan', 'Ditolak'];

const $ = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const mono = t => `<span class="font-mono">${t}</span>`;
const badge = s => `<span class="badge ${STATUS[s]}">${s}</span>`;
const wib = (d = new Date()) => { const w = new Date(d.getTime() + (d.getTimezoneOffset() + 420) * 60000); const p = n => String(n).padStart(2, '0'); return `${w.getFullYear()}-${p(w.getMonth() + 1)}-${p(w.getDate())} ${p(w.getHours())}:${p(w.getMinutes())}:${p(w.getSeconds())} WIB`; };
const roleLabel = u => ({ warga: 'Masyarakat', pusat: 'Admin Pusat · Diskominfo', opd: 'Admin OPD · ' + (DINAS[u.dinas] || {}).short, petugas: 'Petugas · ' + (DINAS[u.dinas] || {}).short })[u.role];

function toast(msg, type = 'success') {
  let box = $('toasts'); if (!box) { box = document.createElement('div'); box.id = 'toasts'; box.className = 'fixed top-20 right-4 z-[100] flex flex-col gap-2'; document.body.appendChild(box); }
  const ic = { success: 'check_circle', error: 'error', info: 'info' }[type];
  const bg = { success: 'bg-primary text-on-primary', error: 'bg-error text-white', info: 'bg-secondary text-white' }[type];
  const el = document.createElement('div');
  el.className = `${bg} rounded-lg shadow-lg px-4 py-3 text-body-sm flex items-center gap-2 max-w-xs`;
  el.innerHTML = `<span class="material-symbols-outlined">${ic}</span><span>${esc(msg)}</span>`;
  box.appendChild(el); setTimeout(() => { el.style.opacity = 0; el.style.transition = '.3s'; setTimeout(() => el.remove(), 300) }, 3600);
}
function openModal(html) { $('modalBody').innerHTML = html; $('modal').classList.remove('hidden-view'); $('modalBody').classList.remove('anim-in'); void $('modalBody').offsetWidth; $('modalBody').classList.add('anim-in'); }
function closeModal() { $('modal').classList.add('hidden-view'); }
function copyText(txt) { if (navigator.clipboard) navigator.clipboard.writeText(txt).then(() => toast('Disalin: ' + txt, 'info')).catch(() => {}); }
function openLightbox(src, cap = '') {
  let lb = $('lightbox');
  if (!lb) {
    lb = document.createElement('div'); lb.id = 'lightbox';
    lb.className = 'fixed inset-0 z-[120] bg-primary/85 backdrop-blur-sm flex flex-col items-center justify-center p-4';
    lb.onclick = e => { if (e.target === lb) lb.classList.add('hidden-view'); };
    lb.innerHTML = `<button class="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25" onclick="$('lightbox').classList.add('hidden-view')"><span class="material-symbols-outlined">close</span></button><img id="lb-img" class="max-w-full max-h-[82vh] rounded-xl shadow-lg object-contain anim-in" alt="Pratinjau foto"><p id="lb-cap" class="text-white/90 text-body-sm font-mono mt-3 text-center"></p>`;
    document.body.appendChild(lb);
  }
  $('lb-img').src = src; $('lb-cap').textContent = cap; lb.classList.remove('hidden-view');
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') { const lb = $('lightbox'); if (lb && !lb.classList.contains('hidden-view')) lb.classList.add('hidden-view'); else if ($('modal') && !$('modal').classList.contains('hidden-view')) closeModal(); } });
function fieldErr(id, msg) { const el = $(id); if (!el) return !msg; el.classList.toggle('bad', !!msg); const e = el.parentElement.querySelector('.err') || el.parentElement.parentElement.querySelector('.err'); if (e) e.textContent = msg || ''; return !msg; }

/* ---------- API & database bersama ---------- */
async function API(method, url, body) {
  let r; try { r = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined }); }
  catch (e) { throw new Error('Server tidak dapat dihubungi. Jalankan: node server/server.js'); }
  const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.error || 'Permintaan gagal'); return j;
}
let tickets = [], users = [], logs = [], mappings = [];
async function loadDB() { const d = await API('GET', '/api/db'); tickets = d.tickets; users = d.users; logs = d.logs; mappings = d.mappings; if (d.districts) DISTRICTS = d.districts; }
const saveTicket = t => API('PUT', '/api/tickets/' + encodeURIComponent(t.id), t).catch(e => toast(e.message, 'error'));
function liveSync(cb) {
  if (location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') {
    setInterval(async () => { try { await loadDB(); cb(); } catch (e) { } }, 5000);
    return;
  }
  if (!window.EventSource) return; let tm;
  const es = new EventSource('/api/events');
  es.addEventListener('change', () => { clearTimeout(tm); tm = setTimeout(async () => { try { await loadDB(); cb(); } catch (e) { } }, 200); });
  const dot = $('liveDot'); if (dot) { es.onopen = () => dot.classList.replace('bg-error', 'bg-secondary'); es.onerror = () => dot.classList.replace('bg-secondary', 'bg-error'); }
}
function checkServerMode() {
  if (location.protocol === 'file:') {
    const b = document.createElement('div'); b.className = 'fixed inset-x-0 top-0 z-[200] bg-error text-white text-center text-body-sm p-3';
    b.innerHTML = 'Halaman dibuka tanpa server. Jalankan <span class="font-mono">node server/server.js</span> lalu buka <span class="font-mono">http://localhost:3000</span>'; document.body.appendChild(b); return false;
  } return true;
}

/* ---------- sesi ---------- */
const getUser = () => { try { return JSON.parse(sessionStorage.getItem('siap_user')); } catch (e) { return null; } };
function requireRole(roles) { const u = getUser(); if (!u || !roles.includes(u.role)) { location.href = 'login.html'; throw new Error('redirect'); } return u; }

/* ---------- gambar, jarak, peta ---------- */
function readImage(file, maxW = 800) {
  return new Promise((res, rej) => { const fr = new FileReader(); fr.onerror = rej; fr.onload = () => { const im = new Image(); im.onerror = rej; im.onload = () => { const s = Math.min(1, maxW / im.width), c = document.createElement('canvas'); c.width = im.width * s; c.height = im.height * s; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL('image/jpeg', .72)); }; im.src = fr.result; }; fr.readAsDataURL(file); });
}
function distM(a, b, c, d) { const R = 6371000, r = x => x * Math.PI / 180, dl = r(c - a), dn = r(d - b), h = Math.sin(dl / 2) ** 2 + Math.cos(r(a)) * Math.cos(r(c)) * Math.sin(dn / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(h)); }
function getGPS() { return new Promise((res, rej) => { if (!navigator.geolocation) return rej(new Error('Browser tidak mendukung GPS')); navigator.geolocation.getCurrentPosition(p => res({ lat: p.coords.latitude, lng: p.coords.longitude, acc: Math.round(p.coords.accuracy) }), e => rej(new Error(e.code === 1 ? 'Izin lokasi ditolak' : 'Lokasi tidak tersedia')), { enableHighAccuracy: true, timeout: 12000 }); }); }
/* Google Maps embed + HUD koordinat & akurasi */
function mapFrame(lat, lng, o = {}) {
  const h = o.h || 'h-48', q = `${(+lat).toFixed(6)},${(+lng).toFixed(6)}`;
  const accTxt = o.acc != null ? `Akurasi GPS: ±${o.acc} m` : (o.note || 'Titik laporan');
  return `<div class="relative ${h} rounded-xl overflow-hidden bg-surface-container shadow-sm">
    <iframe class="absolute inset-0 w-full h-full border-0" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade" title="Peta lokasi" src="https://maps.google.com/maps?q=${q}&hl=id&z=${o.z || 17}&output=embed"></iframe>
    <div class="absolute bottom-2 left-2 bg-primary/85 backdrop-blur text-white rounded-lg px-3 py-1.5 pointer-events-none"><p class="font-mono text-caption flex items-center gap-1"><span class="material-symbols-outlined" style="font-size:12px">location_on</span>${(+lat).toFixed(5)}, ${(+lng).toFixed(5)}</p><p class="font-mono text-caption opacity-90">${accTxt}</p></div>
    <a href="https://www.google.com/maps?q=${q}" target="_blank" rel="noopener" class="absolute top-2 right-2 bg-surface-container-lowest text-primary shadow-sm rounded-lg px-2.5 py-1.5 text-label-sm flex items-center gap-1 hover:bg-surface-container"><span class="material-symbols-outlined" style="font-size:14px">open_in_new</span>Google Maps</a>
  </div>`;
}
/* Forensic Photo Evidence Card */
function evidenceCard(t, over) {
  const g = over || t.evGps || { lat: t.lat, lng: t.lng, acc: 8 }, at = t.evAt || wib(), photo = (over && over.photo) || t.evPhoto;
  const d = Math.round(distM(g.lat, g.lng, t.lat, t.lng)), ok = d <= 200;
  return `<div class="relative aspect-video rounded-xl overflow-hidden bg-gradient-to-br from-surface-container-high to-secondary-fixed ${photo?'cursor-zoom-in group':''}" ${photo?`onclick="openLightbox('${photo}','Bukti Lapangan · ${at}')"`:''}>
   ${photo ? `<img src="${photo}" alt="Bukti foto" class="absolute inset-0 w-full h-full object-cover transition duration-300 group-hover:scale-[1.02]">` : `<span class="material-symbols-outlined absolute inset-0 m-auto w-fit h-fit text-primary/40" style="font-size:56px">image</span>`}
   <div class="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent"></div>
   ${photo?`<span class="absolute top-2 right-2 bg-primary/70 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition"><span class="material-symbols-outlined" style="font-size:16px">zoom_in</span></span>`:''}
   <div class="absolute bottom-0 inset-x-0 p-3 text-white flex justify-between items-end gap-2"><div><p class="font-mono text-caption">${at}</p><p class="font-mono text-caption">${(+g.lat).toFixed(5)}, ${(+g.lng).toFixed(5)}</p></div>
   <span class="badge ${ok ? 'bg-primary-fixed text-primary' : 'bg-error-container text-error'}"><span class="material-symbols-outlined mr-1" style="font-size:12px">${ok ? 'verified' : 'warning'}</span>${ok ? `GPS valid ±${g.acc} m` : `Di luar lokasi (${d} m)`}</span></div></div>`;
}
