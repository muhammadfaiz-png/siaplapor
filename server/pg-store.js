// Adapter PostgreSQL untuk Laporin Geh Bandar Lampung
const fs = require('fs'), path = require('path'), { Pool } = require('pg');
let pool = null;
const q = (sql, params) => pool.query(sql, params);

const toTicket = r => ({
  id: r.id, title: r.title, cat: r.cat, agency: r.agency, district: r.district, kel: r.kel, loc: r.loc,
  desc: r.description, status: r.status, ownerNik: r.owner_nik, officer: r.officer, progress: r.progress,
  evidence: r.evidence, lat: r.lat, lng: r.lng, acc: r.acc, photo: r.photo,
  evPhoto: r.ev_photo, evGps: r.ev_gps, evAt: r.ev_at, history: r.history || []
});

async function upsertTicket(t) {
  await q(`INSERT INTO tickets (id,title,cat,agency,district,kel,loc,description,status,owner_nik,officer,progress,evidence,lat,lng,acc,photo,ev_photo,ev_gps,ev_at,history)
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21)
    ON CONFLICT (id) DO UPDATE SET title=$2,cat=$3,agency=$4,district=$5,kel=$6,loc=$7,description=$8,status=$9,owner_nik=$10,officer=$11,progress=$12,evidence=$13,lat=$14,lng=$15,acc=$16,photo=$17,ev_photo=$18,ev_gps=$19,ev_at=$20,history=$21`,
    [t.id, t.title, t.cat, t.agency, t.district, t.kel || '-', t.loc || '-', t.desc, t.status, t.ownerNik || null, t.officer || '', t.progress || 0, !!t.evidence, t.lat, t.lng, t.acc ?? null, t.photo || null, t.evPhoto || null, t.evGps ? JSON.stringify(t.evGps) : null, t.evAt || null, JSON.stringify(t.history || [])]);
}
const insertUser = u => q(`INSERT INTO users (nik,nama,email,role,dinas,status,salt,hash) VALUES ($1,$2,$3,$4,$5,$6,$7,$8) ON CONFLICT (nik) DO NOTHING`, [u.nik, u.nama, u.email, u.role, u.dinas || null, u.status || 'Aktif', u.salt, u.hash]);
const insertLog = (w, a, t) => q(`INSERT INTO activity_logs (time_wib,actor,text) VALUES ($1,$2,$3)`, [w, a, t]);
const saveSeq = seq => q(`INSERT INTO app_meta (key,value) VALUES ('seq',$1) ON CONFLICT (key) DO UPDATE SET value=$1`, [String(seq)]);
async function replaceMappings(mappings) {
  await q('DELETE FROM category_agency_mappings');
  for (const m of mappings) await q('INSERT INTO category_agency_mappings (cat,agency) VALUES ($1,$2)', [m.cat, m.agency]);
}
async function replaceDistricts(districts) {
  await q('DELETE FROM districts');
  for (const [name, kels] of Object.entries(districts)) await q('INSERT INTO districts (name,kelurahan) VALUES ($1,$2)', [name, JSON.stringify(kels)]);
}
const updateUserStatus = (nik, status) => q('UPDATE users SET status=$2 WHERE nik=$1', [nik, status]);
const updateUserRole = (nik, role, dinas) => q('UPDATE users SET role=$2, dinas=$3 WHERE nik=$1', [nik, role, dinas || null]);
const updateUserProfile = (nik, nama, email) => q('UPDATE users SET nama=$2, email=$3 WHERE nik=$1', [nik, nama, email]);
const getOtp = async email => (await q('SELECT code,exp,tries,sent_at AS "sentAt" FROM otp_codes WHERE email=$1', [email])).rows[0] || null;
const saveOtp = (email, o) => q('INSERT INTO otp_codes (email,code,exp,tries,sent_at) VALUES ($1,$2,$3,$4,$5) ON CONFLICT (email) DO UPDATE SET code=$2,exp=$3,tries=$4,sent_at=$5', [email, o.code, o.exp, o.tries, o.sentAt]);
const deleteOtp = email => q('DELETE FROM otp_codes WHERE email=$1', [email]);

async function loadAll() {
  const [meta, us, mp, dt, tk, lg] = await Promise.all([
    q("SELECT value FROM app_meta WHERE key='seq'"),
    q('SELECT nik,nama,email,role,dinas,status,salt,hash FROM users ORDER BY created_at ASC'),
    q('SELECT cat,agency FROM category_agency_mappings'),
    q('SELECT name,kelurahan FROM districts ORDER BY name ASC'),
    q('SELECT * FROM tickets ORDER BY created_at DESC'),
    q('SELECT time_wib,actor,text FROM activity_logs ORDER BY id DESC LIMIT 300')
  ]);
  const districts = {}; dt.rows.forEach(r => { districts[r.name] = r.kelurahan; });
  return {
    seq: meta.rows[0] ? +meta.rows[0].value : 58,
    users: us.rows,
    mappings: mp.rows,
    districts,
    tickets: tk.rows.map(toTicket),
    logs: lg.rows.map(r => [r.time_wib, r.actor, r.text])
  };
}

async function initPg(url, seedFn) {
  const ssl = /sslmode=require|supabase|neon|render|railway/i.test(url) ? { rejectUnauthorized: false } : false;
  pool = new Pool({ connectionString: url, ssl });
  await q(fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8'));
  const { rows: urows } = await q('SELECT COUNT(*)::int AS c FROM users');
  if (urows[0].c === 0) {
    const s = seedFn();
    await saveSeq(s.seq);
    for (const u of s.users) await insertUser(u);
    await replaceMappings(s.mappings);
    await replaceDistricts(s.districts);
    for (const t of [...s.tickets].reverse()) await upsertTicket(t);
    for (const l of [...s.logs].reverse()) await insertLog(l[0], l[1], l[2]);
  }
  return loadAll();
}

module.exports = { initPg, loadAll, upsertTicket, insertUser, insertLog, saveSeq, replaceMappings, replaceDistricts, updateUserStatus, updateUserRole, updateUserProfile, getOtp, saveOtp, deleteOtp };
