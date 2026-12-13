// Laporin Geh Bandar Lampung — server prototipe (tanpa dependensi, Node.js >= 16)
// Database JSON bersama (data/db.json) yang dipakai Admin Diskominfo, Admin Perangkat Daerah, Petugas & Masyarakat.
// Perubahan disiarkan real-time ke semua browser lewat Server-Sent Events.
const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto'), tls = require('tls');
const ROOT = path.join(__dirname, '..');
const DB_FILE = process.env.VERCEL ? '/tmp/siaplapor-db.json' : path.join(ROOT, 'data', 'db.json');

/* ---------- .env ---------- */
try {
  fs.readFileSync(path.join(ROOT, '.env'), 'utf8').split(/\r?\n/).forEach(l => {
    const m = l.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/); if (m && !l.trim().startsWith('#')) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  });
} catch (e) {}
const PORT = +process.env.PORT || 3000;
const SMTP = { host: process.env.SMTP_HOST, port: +process.env.SMTP_PORT || 465, user: (process.env.SMTP_USER || '').trim(), pass: (process.env.SMTP_PASS || '').replace(/\s+/g, ''), from: process.env.SMTP_FROM || process.env.SMTP_USER };
const SMTP_ON = !!(SMTP.host && SMTP.user && SMTP.pass);

/* ---------- util ---------- */
const hash = (pw, salt) => crypto.scryptSync(pw, salt, 32).toString('hex');
const mkUser = (nik, nama, email, role, dinas, pw) => { const salt = crypto.randomBytes(8).toString('hex'); return { nik, nama, email, role, dinas: dinas || null, status: 'Aktif', salt, hash: hash(pw, salt) }; };
const wibNow = () => { const d = new Date(Date.now() + 7 * 3600e3), p = n => String(n).padStart(2, '0'); return `${d.getUTCFullYear()}-${p(d.getUTCMonth() + 1)}-${p(d.getUTCDate())} ${p(d.getUTCHours())}:${p(d.getUTCMinutes())}:${p(d.getUTCSeconds())} WIB`; };

/* ---------- database ---------- */
const DEFAULT_DISTRICTS = {
  'Tanjung Karang Pusat': ['Pasir Gintung', 'Enggal', 'Kaliawi'],
  'Kedaton': ['Kedaton', 'Penengahan', 'Penengahan Raya', 'Sidodadi', 'Sukamenanti', 'Sukamenanti Baru', 'Surabaya'],
  'Rajabasa': ['Rajabasa', 'Gedong Meneng', 'Labuhan Ratu'],
  'Sukarame': ['Sukarame', 'Way Dadi', 'Korpri Jaya'],
  'Teluk Betung Selatan': ['Gunung Mas', 'Pesawahan', 'Sumur Putri']
};
const PG_URL = (process.env.DATABASE_URL || '').trim();
const pg = PG_URL ? require('./pg-store') : null;
let db;
function seedData() {
  const seed = JSON.parse(fs.readFileSync(path.join(__dirname, 'seed.json'), 'utf8'));
  const DEMO = 'Siap1234!';
  return {
    seq: 58, tickets: seed.tickets, logs: seed.logs, mappings: seed.mappings, districts: DEFAULT_DISTRICTS,
    users: [
      mkUser('3271000000000001', 'Dewi Anggraini', 'dewi@example.com', 'warga', null, 'Warga1234'),
      mkUser('1871000000000420', 'Rizky Pratama', 'rizky@example.com', 'warga', null, 'Warga1234'),
      mkUser('197505102000031001', 'Drs. Ahmad Fauzi', 'admin.diskominfo@example.com', 'pusat', null, DEMO),
      mkUser('198203152008012004', 'Siti Nurhaliza', 'admin.pu@example.com', 'opd', 'pu', DEMO),
      mkUser('197911202006042003', 'Hj. Ratna Dewi', 'admin.dlh@example.com', 'opd', 'lh', DEMO),
      mkUser('197608152003121002', 'Ir. Bambang Hartono', 'admin.perkim@example.com', 'opd', 'perkim', DEMO),
      mkUser('198809122015011002', 'Budi Santoso', 'budi@example.com', 'petugas', 'pu', DEMO),
      mkUser('199001052016011003', 'Agus Salim', 'agus@example.com', 'petugas', 'lh', DEMO),
      mkUser('198512302014011001', 'Hendra Wijaya', 'hendra@example.com', 'petugas', 'perkim', DEMO)
    ]
  };
}
function save() { if (pg) return; try { fs.mkdirSync(path.dirname(DB_FILE), { recursive: true }); fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 1)); } catch (e) {} }
if (!pg) {
  try { db = JSON.parse(fs.readFileSync(DB_FILE, 'utf8')); if (!db.districts) { db.districts = DEFAULT_DISTRICTS; save(); } }
  catch (e) { db = seedData(); save(); }
}
const pub = u => ({ nik: u.nik, nama: u.nama, email: u.email, role: u.role, dinas: u.dinas, status: u.status });

/* ---------- SSE ---------- */
const clients = new Set();
const broadcast = (what = 'change') => clients.forEach(r => r.write(`event: ${what}\ndata: ${Date.now()}\n\n`));

/* ---------- email (SMTP implicit TLS, port 465) ---------- */
function sendMail(to, subject, text) {
  return new Promise((resolve, reject) => {
    if (!SMTP_ON) return reject(new Error('SMTP belum dikonfigurasi'));
    const sock = tls.connect(SMTP.port, SMTP.host, { servername: SMTP.host });
    let buf = '', step = 0, done = false;
    const b64 = s => Buffer.from(s).toString('base64');
    const fromAddr = (SMTP.from.match(/<(.+)>/) || [null, SMTP.from])[1];
    const msg = [`From: ${SMTP.from}`, `To: ${to}`, `Subject: =?UTF-8?B?${b64(subject)}?=`, 'MIME-Version: 1.0', 'Content-Type: text/plain; charset=UTF-8', 'Content-Transfer-Encoding: base64', '', b64(text).replace(/(.{76})/g, '$1\r\n'), '.'].join('\r\n');
    const cmds = [null, 'EHLO siaplapor.local', 'AUTH LOGIN', b64(SMTP.user), b64(SMTP.pass), `MAIL FROM:<${fromAddr}>`, `RCPT TO:<${to}>`, 'DATA', msg, 'QUIT'];
    const expect = [220, 250, 334, 334, 235, 250, 250, 354, 250, 221];
    const fail = e => { if (!done) { done = true; sock.destroy(); reject(e); } };
    sock.setTimeout(15000, () => fail(new Error('SMTP timeout')));
    sock.on('error', fail);
    sock.on('data', d => {
      buf += d.toString();
      let idx;
      while ((idx = buf.indexOf('\r\n')) >= 0) {
        const line = buf.slice(0, idx); buf = buf.slice(idx + 2);
        if (/^\d{3}-/.test(line)) continue;              // baris lanjutan multi-line
        const code = +line.slice(0, 3);
        if (code !== expect[step]) return fail(new Error('SMTP: ' + line));
        step++;
        if (step >= cmds.length) { done = true; sock.end(); return resolve(); }
        sock.write(cmds[step] + '\r\n');
      }
    });
  });
}

/* ---------- verifikasi email ---------- */
const pending = new Map(); // fallback jika tidak memakai PostgreSQL
const getPending = async k => pg ? await pg.getOtp(k) : (pending.get(k) || null);
const setPending = async (k, o) => pg ? await pg.saveOtp(k, o) : pending.set(k, o);
const delPending = async k => pg ? await pg.deleteOtp(k) : pending.delete(k);
const mailBody = code => `Halo,\n\nKode verifikasi pendaftaran Laporin Geh Bandar Lampung Anda adalah:\n\n    ${code}\n\nKode berlaku 10 menit. Jangan bagikan kode ini kepada siapa pun.\n\n— Laporin Geh Bandar Lampung`;

/* ---------- routing ---------- */
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.ico': 'image/x-icon' };
const send = (res, code, obj) => { res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8' }); res.end(JSON.stringify(obj)); };
const readBody = req => {
  if (req.body !== undefined) { try { return Promise.resolve(typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {})); } catch (e) { return Promise.resolve({}); } }
  return new Promise(r => { let b = ''; req.on('data', c => { b += c; if (b.length > 5e6) req.destroy(); }); req.on('end', () => { try { r(JSON.parse(b || '{}')); } catch (e) { r({}); } }); });
};
const log = (actor, text) => { const w = wibNow(); db.logs.unshift([w, actor, text]); db.logs = db.logs.slice(0, 300); if (pg) pg.insertLog(w, actor, text).catch(e => console.error('[PG]', e.message)); };

async function api(req, res, url) {
  const p = url.pathname, m = req.method;
  if (p === '/api/events') {
    res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' });
    res.write('retry: 2000\n\n'); clients.add(res); req.on('close', () => clients.delete(res)); return;
  }
  if (p === '/api/config' && m === 'GET') return send(res, 200, { emailReal: SMTP_ON });
  if (p === '/api/db' && m === 'GET') return send(res, 200, { tickets: db.tickets, logs: db.logs, mappings: db.mappings, districts: db.districts, users: db.users.map(pub) });

  if (p === '/api/tickets' && m === 'POST') {
    const t = await readBody(req), w = wibNow();
    t.id = `#BL-${w.slice(0, 4)}${w.slice(5, 7)}-${String(db.seq++).padStart(4, '0')}`;
    t.history = [[w, 'Pelapor', 'Laporan dikirim', t.routeNote || '']]; delete t.routeNote;
    db.tickets.unshift(t); if (pg) { await pg.upsertTicket(t); await pg.saveSeq(db.seq); }
    log('Sistem', `Tiket ${t.id} dibuat & dirutekan ke ${t.agency}`); save(); broadcast(); return send(res, 200, t);
  }
  let mt = p.match(/^\/api\/tickets\/(.+)$/);
  if (mt && m === 'PUT') {
    const id = decodeURIComponent(mt[1]), i = db.tickets.findIndex(t => t.id === id); if (i < 0) return send(res, 404, { error: 'Tiket tidak ditemukan' });
    const body = await readBody(req); db.tickets[i] = Object.assign(body, { id }); if (pg) await pg.upsertTicket(db.tickets[i]); save(); broadcast(); return send(res, 200, { ok: true });
  }
  if (p === '/api/logs' && m === 'POST') { const b = await readBody(req); log(b.actor || 'Sistem', b.text || ''); save(); broadcast(); return send(res, 200, { ok: true }); }
  if (p === '/api/mappings' && m === 'PUT') { db.mappings = await readBody(req); if (pg) await pg.replaceMappings(db.mappings); log('Admin Pusat', 'Memperbarui pemetaan kategori → instansi'); save(); broadcast(); return send(res, 200, { ok: true }); }
  if (p === '/api/districts' && m === 'PUT') { db.districts = await readBody(req); if (pg) await pg.replaceDistricts(db.districts); log('Admin Pusat', 'Memperbarui data wilayah kecamatan & kelurahan'); save(); broadcast(); return send(res, 200, { ok: true }); }
  if (p === '/api/users' && m === 'POST') {
    const b = await readBody(req), nik = String(b.nik || '').trim(), nama = String(b.nama || '').trim(), email = String(b.email || '').trim();
    if (!/^\d{6,18}$/.test(nik) || nama.length < 3 || !/^\S+@\S+\.\S+$/.test(email) || String(b.password || '').length < 8) return send(res, 400, { error: 'Data pengguna tidak valid (NIK/NIP 6-18 digit, sandi min. 8 karakter)' });
    if (db.users.some(x => x.nik === nik)) return send(res, 409, { error: 'NIK/NIP sudah terdaftar' });
    if (db.users.some(x => x.email.toLowerCase() === email.toLowerCase())) return send(res, 409, { error: 'Email sudah terdaftar' });
    const dinas = ['opd', 'petugas'].includes(b.role) ? (b.dinas || 'pu') : null;
    const u = mkUser(nik, nama, email, b.role || 'warga', dinas, b.password);
    db.users.push(u); if (pg) await pg.insertUser(u); log('Admin Pusat', `Menambah pengguna ${u.nama} (${u.role})`); save(); broadcast(); return send(res, 200, pub(u));
  }
  mt = p.match(/^\/api\/users\/(\d+)\/role$/);
  if (mt && m === 'PUT') {
    const u = db.users.find(x => x.nik === mt[1]); if (!u) return send(res, 404, { error: 'Pengguna tidak ada' });
    const b = await readBody(req); u.role = b.role || u.role; u.dinas = ['opd', 'petugas'].includes(u.role) ? (b.dinas || 'pu') : null;
    if (pg) await pg.updateUserRole(u.nik, u.role, u.dinas);
    log('Admin Pusat', `Ubah peran ${u.nama} → ${u.role}${u.dinas ? ':' + u.dinas : ''}`); save(); broadcast(); return send(res, 200, pub(u));
  }
  mt = p.match(/^\/api\/users\/(\d+)\/status$/);
  if (mt && m === 'PUT') { const u = db.users.find(x => x.nik === mt[1]); if (!u) return send(res, 404, { error: 'Pengguna tidak ada' }); u.status = (await readBody(req)).status; if (pg) await pg.updateUserStatus(u.nik, u.status); log('Admin Pusat', `Ubah status ${u.nama} → ${u.status}`); save(); broadcast(); return send(res, 200, { ok: true }); }
  mt = p.match(/^\/api\/users\/(\d+)\/profile$/);
  if (mt && m === 'PUT') {
    const u = db.users.find(x => x.nik === mt[1]); if (!u) return send(res, 404, { error: 'Pengguna tidak ada' });
    const b = await readBody(req), nama = (b.nama || '').trim(), email = (b.email || '').trim();
    if (nama.length < 3) return send(res, 400, { error: 'Nama minimal 3 karakter' });
    if (!/^\S+@\S+\.\S+$/.test(email)) return send(res, 400, { error: 'Format email tidak valid' });
    if (db.users.some(x => x.nik !== u.nik && x.email.toLowerCase() === email.toLowerCase())) return send(res, 409, { error: 'Email sudah digunakan akun lain' });
    u.nama = nama; u.email = email; if (pg) await pg.updateUserProfile(u.nik, u.nama, u.email); log(u.nama, 'Memperbarui profil'); save(); broadcast(); return send(res, 200, pub(u));
  }

  if (p === '/api/auth/request-code' && m === 'POST') {
    const { email } = await readBody(req), key = (email || '').toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(email || '')) return send(res, 400, { error: 'Format email tidak valid' });
    if (db.users.some(u => u.email.toLowerCase() === key)) return send(res, 409, { error: 'Email sudah terdaftar' });
    const old = await getPending(key);
    if (old && Date.now() - Number(old.sentAt) < 30000) return send(res, 429, { error: 'Tunggu 30 detik sebelum mengirim ulang kode' });
    const code = String(crypto.randomInt(100000, 1000000));
    await setPending(key, { code, exp: Date.now() + 10 * 60e3, tries: 0, sentAt: Date.now() });
    if (SMTP_ON) {
      try { await sendMail(email, 'Kode Verifikasi Laporin Geh Bandar Lampung', mailBody(code)); return send(res, 200, { sent: true, mode: 'email' }); }
      catch (e) { console.error('[SMTP]', e.message); await delPending(key); return send(res, 502, { error: 'Gagal mengirim email: ' + e.message }); }
    }
    console.log(`\n[EMAIL SIMULASI] Kepada: ${email}\n  Kode verifikasi: ${code}\n`);
    return send(res, 200, { sent: true, mode: 'dev', devCode: code });
  }
  if (p === '/api/auth/register' && m === 'POST') {
    const b = await readBody(req), key = (b.email || '').toLowerCase(), pd = await getPending(key);
    if (!pd || Date.now() > Number(pd.exp)) return send(res, 400, { error: 'Kode kedaluwarsa. Kirim ulang kode.' });
    pd.tries = Number(pd.tries) + 1;
    if (pd.tries > 5) { await delPending(key); return send(res, 429, { error: 'Terlalu banyak percobaan. Kirim ulang kode.' }); }
    if (pd.code !== String(b.code)) { await setPending(key, pd); return send(res, 400, { error: 'Kode verifikasi salah' }); }
    if ((b.password || '').length < 8 || !b.nama || !/^\S+@\S+\.\S+$/.test(b.email || '')) return send(res, 400, { error: 'Data tidak valid' });
    if (db.users.some(u => u.email.toLowerCase() === key)) return send(res, 409, { error: 'Email sudah terdaftar' });
    const uid = String(Date.now()) + String(crypto.randomInt(10, 99));
    const u = mkUser(uid, b.nama.trim(), b.email.trim(), 'warga', null, b.password); db.users.push(u); await delPending(key);
    if (pg) await pg.insertUser(u);
    log('Sistem', `Pendaftaran masyarakat baru: ${u.nama} (${u.email} terverifikasi)`); save(); broadcast(); return send(res, 200, { ok: true });
  }
  if (p === '/api/auth/login' && m === 'POST') {
    const b = await readBody(req), isEmail = !!b.email;
    const u = isEmail ? db.users.find(x => x.email.toLowerCase() === String(b.email).trim().toLowerCase()) : db.users.find(x => x.nik === b.nik);
    if (!u || hash(b.password || '', u.salt) !== u.hash) return send(res, 401, { error: (isEmail ? 'Email' : 'NIP') + ' atau kata sandi salah' });
    if (u.status !== 'Aktif') return send(res, 403, { error: 'Akun dinonaktifkan' });
    const [role, dinas] = String(b.as || '').split(':');
    if (role === 'warga' ? u.role !== 'warga' : (u.role !== role || (dinas && u.dinas !== dinas))) return send(res, 403, { error: 'Akun ini tidak memiliki peran yang dipilih' });
    return send(res, 200, pub(u));
  }
  send(res, 404, { error: 'Endpoint tidak ditemukan' });
}

let readyPromise = null;
const ensureReady = () => readyPromise || (readyPromise = pg ? pg.initPg(PG_URL, seedData).then(d => { db = d; }) : Promise.resolve());

async function handler(req, res) {
  const url = new URL(req.url, 'http://x');
  try {
    await ensureReady();
    if (url.pathname.startsWith('/api/')) {
      if (pg && url.pathname !== '/api/events') db = await pg.loadAll();
      return await api(req, res, url);
    }
    let f = path.normalize(decodeURIComponent(url.pathname)); if (f === path.sep || f === '.') f = 'index.html';
    const full = path.join(ROOT, f);
    const rel = path.relative(ROOT, full);
    if (rel.startsWith('..') || /^(server|data|_src|node_modules|api|\.env|package|neon\.ts)/.test(rel) || !fs.existsSync(full) || fs.statSync(full).isDirectory()) { res.writeHead(404); return res.end('404'); }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(full)] || 'application/octet-stream', 'Cache-Control': 'no-cache' }); fs.createReadStream(full).pipe(res);
  } catch (e) { console.error(e); send(res, 500, { error: 'Kesalahan server' }); }
}

module.exports = handler;

if (require.main === module) {
  ensureReady().then(() => {
    http.createServer(handler).listen(PORT, () => {
      console.log(`Laporin Geh berjalan di http://localhost:${PORT}`);
      console.log('Database:', pg ? 'PostgreSQL aktif' : 'JSON (data/db.json) — isi DATABASE_URL di .env untuk PostgreSQL');
      console.log(SMTP_ON ? `Email: SMTP aktif (${SMTP.host})` : 'Email: MODE SIMULASI (isi .env untuk mengirim email sungguhan)');
    });
  }).catch(e => { console.error('Gagal memulai server:', e); process.exit(1); });
}
