/* ================= Dasbor (Masyarakat / Admin Pusat / Admin OPD) ================= */
checkServerMode();
const U=requireRole(['warga','pusat','opd']);
const state={role:U.role,dinas:U.dinas,tab:null};
const MENUS={
  warga:[['w-home','dashboard','Ringkasan'],['w-new','edit_note','Buat Pengaduan'],['w-list','list_alt','Laporan Saya'],['w-profile','person','Profil Saya']],
  pusat:[['p-home','dashboard','Dasbor Keseluruhan'],['p-list','fact_check','Verifikasi Laporan'],['p-master','tune','Kategori & Pemetaan'],['p-users','group','Manajemen Pengguna'],['p-log','history','Log Aktivitas']],
  opd:[['o-home','dashboard','Ringkasan Instansi'],['o-list','assignment','Laporan Instansi']]
};
let reportGeo=null, reportPhoto=null;
function initDash(){
  const wide=U.role==='pusat';
  $('sidebar').className=`fixed left-0 top-0 bottom-0 bg-surface-container-lowest shadow-sm z-40 flex-col p-4 overflow-y-auto hidden md:flex ${wide?'w-72':'w-64'}`;
  $('topbar').className=`fixed top-0 right-0 h-16 bg-surface/90 backdrop-blur-xl z-30 flex items-center gap-3 px-4 shadow-sm left-0 ${wide?'md:left-72':'md:left-64'}`;
  $('dashMain').className=`pt-16 min-h-screen ${wide?'md:pl-72':'md:pl-64'}`;
  $('roleLabel').textContent=roleLabel(U); $('userName').textContent=U.nama; $('userSub').textContent=U.role==='warga'?U.email:U.nik;
  $('avatar').textContent=U.nama.replace(/^(Drs\.|Ir\.|Hj\.)\s*/,'').split(' ').map(x=>x[0]).slice(0,2).join('');
  $('sideNav').innerHTML=MENUS[U.role].map(m=>`<button class="nav-item" data-tab="${m[0]}" onclick="switchMainTab('${m[0]}')"><span class="material-symbols-outlined">${m[1]}</span>${m[2]}</button>`).join('');
  switchMainTab(MENUS[U.role][0][0]);
  liveSync(()=>{ if(!$('modal').classList.contains('hidden-view')||state.tab==='w-new') return; refresh(); });
}
function logout(){ sessionStorage.removeItem('siap_user'); location.href='index.html'; }
function toggleSide(force){
  const s=$('sidebar'), b=$('sideBackdrop'), show=force!==undefined?force:s.classList.contains('hidden');
  s.classList.toggle('hidden',!show); s.classList.toggle('flex',show);
  if(b) b.classList.toggle('hidden',!show);
}
function switchMainTab(tab){
  state.tab=tab; if(window.innerWidth<768) toggleSide(false);
  document.querySelectorAll('#sideNav .nav-item').forEach(n=>n.classList.toggle('active',n.dataset.tab===tab));
  renderTab(); window.scrollTo(0,0);
}
function renderTab(){
  const R={'w-home':rWHome,'w-new':rWNew,'w-list':rWList,'w-profile':rWProfile,'p-home':rPHome,'p-list':rPList,'p-master':rPMaster,'p-users':rPUsers,'p-log':rPLog,'o-home':rOHome,'o-list':rOList};
  $('dashContent').innerHTML=R[state.tab]();
  $('dashContent').classList.remove('anim-in'); void $('dashContent').offsetWidth; $('dashContent').classList.add('anim-in');
  if(state.tab==='w-new') initReportForm();
  if($('tbl')) filterTable();
}
function refresh(){
  const ids=['q','fs','fc'], v=ids.map(i=>$(i)?$(i).value:null); renderTab();
  ids.forEach((i,k)=>{ if($(i)&&v[k]!==null) $(i).value=v[k]; }); if($('tbl')) filterTable();
}
function globalSearch(q){
  const tab={warga:'w-list',pusat:'p-list',opd:'o-list'}[state.role]; switchMainTab(tab);
  if($('q')){ $('q').value=q; filterTable(); }
}
const pageHead=(t,s)=>`<div><h1 class="text-2xl sm:text-3xl font-black tracking-tight text-primary">${t}</h1><p class="text-body-md text-on-surface-variant mt-0.5">${s}</p></div>`;
const heroBanner=(tag,title,sub,cta='')=>`<div class="relative overflow-hidden hero-mesh text-white rounded-[28px] p-6 sm:p-7 shadow-[0_20px_50px_-20px_rgba(0,37,74,.45)]"><div class="absolute inset-0 grid-lines"></div><div class="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4"><div><span class="inline-block glass text-caption font-bold uppercase tracking-widest text-tertiary-fixed px-3 py-1 rounded-full">${tag}</span><h1 class="mt-3 text-2xl sm:text-3xl font-black tracking-tight">${title}</h1><p class="mt-1 text-body-md text-white/75 max-w-xl">${sub}</p></div>${cta?`<div class="shrink-0">${cta}</div>`:''}</div></div>`;
function toggleNotif(){
  const m=$('notifMenu'); if(!m) return;
  const open=m.classList.toggle('hidden-view');
  if(!open){
    $('notifDot').classList.add('hidden');
    m.innerHTML=`<div class="flex justify-between items-center pb-2 mb-2 border-b border-surface-container"><span class="text-label-md font-bold text-primary">Aktivitas Terbaru</span><span class="text-caption text-outline">${logs.length} log</span></div>`+
    (logs.slice(0,5).map(l=>`<div class="py-1.5 text-body-sm"><p class="text-on-surface">${esc(l[2])}</p><p class="text-caption text-outline font-mono">${l[0]} · ${esc(l[1])}</p></div>`).join('')||'<p class="text-caption text-outline py-2">Belum ada aktivitas.</p>');
  }
}
document.addEventListener('click',e=>{ const m=$('notifMenu'), b=$('notifBtn'); if(m&&!m.classList.contains('hidden-view')&&!m.contains(e.target)&&!b.contains(e.target)) m.classList.add('hidden-view'); });
const KPI_T={
  dark:'bg-primary text-white',
  blue:'bg-[#fee2e2] text-primary',
  amber:'bg-tertiary-fixed text-tertiary-container',
  mint:'bg-[#dcfce7] text-[#14532d]',
  white:'bg-white text-primary shadow-sm'
};
const kpi=(label,val,icon,tone='white')=>{
  const cls=KPI_T[tone]||KPI_T.white, dark=tone==='dark';
  return `<div class="${cls} rounded-[24px] p-4 sm:p-5 col-span-6 lg:col-span-3 tilt"><div class="flex justify-between items-start gap-2"><p class="text-body-sm font-medium ${dark?'text-white/75':'text-primary/70'}">${label}</p><span class="w-9 h-9 rounded-xl ${dark?'bg-white/15 text-tertiary-fixed':'bg-white/70 text-primary'} flex items-center justify-center shrink-0"><span class="material-symbols-outlined">${icon}</span></span></div><p class="text-[36px] leading-none sm:text-[44px] font-black tracking-tight mt-3">${val}</p></div>`;
};
const cnt = (arr,s) => arr.filter(t=>t.status===s).length;


/* ---- Masyarakat ---- */
const mine=()=>tickets.filter(t=>t.ownerNik===U.nik);
function rWHome(){
  const m=mine();
  return heroBanner('Portal Masyarakat','Halo, '+esc(U.nama.split(' ')[0])+' 👋','Pantau laporanmu secara transparan atau kirim laporan baru kapan saja.',`<button class="btn-pop inline-flex items-center gap-2 rounded-2xl bg-tertiary-fixed text-primary font-bold px-5 py-3 text-body-md" onclick="switchMainTab('w-new')">Lapor Sekarang <span class="material-symbols-outlined">arrow_outward</span></button>`)+
  `<div class="grid grid-cols-12 gap-3 sm:gap-4">${kpi('Total Laporan',m.length,'inbox','dark')}${kpi('Diproses',cnt(m,'Diproses'),'autorenew','blue')}${kpi('Perlu Perbaikan',cnt(m,'Perlu Perbaikan'),'edit_note','amber')}${kpi('Selesai',cnt(m,'Selesai'),'task_alt','mint')}</div>
  <div class="grid grid-cols-12 gap-4">
   <div class="card p-5 sm:p-6 col-span-12 lg:col-span-8"><div class="flex items-center justify-between mb-3"><h2 class="text-headline-sm font-black text-primary">Laporan Terbaru</h2><button class="text-caption font-semibold text-secondary hover:underline" onclick="switchMainTab('w-list')">Lihat semua →</button></div>${miniList(m.slice(0,4))}</div>
   <div class="rounded-[24px] bg-secondary-fixed text-primary p-6 col-span-12 lg:col-span-4 flex flex-col justify-between"><div><span class="text-3xl">📸</span><h2 class="text-xl font-black tracking-tight mt-2">Tips Laporan Cepat Diproses</h2><ul class="text-body-sm text-primary/80 mt-2 space-y-1.5 list-disc pl-4"><li>Sertakan foto lokasi yang jelas</li><li>Aktifkan GPS atau pilih kecamatan</li><li>Tulis patokan jalan/tempat terdekat</li></ul></div><button class="btn btn-p !rounded-xl mt-5 w-full" onclick="switchMainTab('w-new')">Buat Pengaduan</button></div>
  </div>`;
}
function miniList(arr){ return arr.length?arr.map(t=>`<div class="flex items-center justify-between gap-3 py-3 cursor-pointer hover:bg-surface-container-low rounded-lg px-2" onclick="openTicket('${t.id}')"><div class="min-w-0"><p class="font-mono text-caption text-outline">${t.id}</p><p class="text-label-md truncate">${esc(t.title)}</p></div>${badge(t.status)}</div>`).join(''):'<p class="text-body-sm text-outline">Belum ada data.</p>'; }
function rWNew(){
  return pageHead('Buat Pengaduan','Isi data selengkapnya agar laporan dapat segera diproses.')+
  `<form class="card p-6 grid grid-cols-12 gap-4" onsubmit="event.preventDefault();submitReport()" novalidate>
   <div class="col-span-12"><label class="lbl">Judul Pengaduan</label><input id="r-title" class="inp" maxlength="120" placeholder="Contoh: Jalan berlubang di depan SDN 1"><p class="err text-caption text-error mt-1"></p></div>
   <div class="col-span-12 md:col-span-6"><label class="lbl">Kategori</label><select id="r-cat" class="inp" onchange="updateRouting()"><option value="">— Pilih kategori —</option>${CATS.map(c=>`<option value="${c.id}">${c.name}</option>`).join('')}</select><p class="err text-caption text-error mt-1"></p>
     <div id="routePill" class="bg-surface-container-low rounded-lg px-3 py-2 mt-2 text-body-sm flex items-center gap-2 text-on-surface-variant"><span class="material-symbols-outlined text-secondary">alt_route</span><span>Pilih kategori untuk melihat instansi tujuan.</span></div></div>
   <div class="col-span-12 md:col-span-3"><label class="lbl">Kecamatan</label><select id="r-dist" class="inp" onchange="updateKel()"><option value="">— Pilih —</option>${Object.keys(DISTRICTS).map(d=>`<option>${d}</option>`).join('')}</select><p class="err text-caption text-error mt-1"></p></div>
   <div class="col-span-12 md:col-span-3"><label class="lbl">Kelurahan</label><select id="r-kel" class="inp"><option value="">— Pilih kecamatan —</option></select></div>
   <div class="col-span-12"><label class="lbl">Detail Lokasi</label><input id="r-loc" class="inp" placeholder="Nama jalan, patokan, RT/RW"></div>
   <div class="col-span-12"><div class="flex items-center justify-between gap-2 mb-1"><label class="lbl !mb-0">Titik Lokasi (Google Maps)</label><button type="button" class="btn btn-g !py-1" onclick="useMyLocation()"><span class="material-symbols-outlined">my_location</span>Gunakan Lokasi Saya</button></div><div id="mapSlot"></div><p class="text-caption text-outline mt-1">Pilih kecamatan untuk perkiraan area, atau gunakan GPS perangkat agar titik lebih akurat.</p></div>
   <div class="col-span-12"><label class="lbl">Deskripsi</label><textarea id="r-desc" rows="5" maxlength="1000" class="inp" oninput="countChars(this)" placeholder="Jelaskan masalah secara rinci (min. 20 karakter)"></textarea><div class="flex justify-between"><p class="err text-caption text-error mt-1"></p><p id="charCount" class="font-mono text-caption text-outline mt-1">0 / 1000 karakter</p></div></div>
   <div class="col-span-12"><label class="lbl">Foto Pendukung (JPG/JPEG/PNG, maks. 5 MB)</label>
    <label id="fileDrop" class="bg-surface-container-low rounded-xl p-6 flex flex-col items-center cursor-pointer hover:bg-surface-container text-on-surface-variant transition"><span class="material-symbols-outlined text-secondary" style="font-size:32px">cloud_upload</span><span id="fileName" class="text-body-sm mt-1">Klik untuk memilih foto</span><input id="r-file" type="file" accept=".jpg,.jpeg,.png,image/jpeg,image/png" class="hidden" onchange="checkFile(this)"></label>
    <div id="photoPreview" class="hidden-view mt-3 relative rounded-xl overflow-hidden bg-surface-container-low"><img id="photoImg" class="w-full max-h-56 object-cover cursor-zoom-in" onclick="openLightbox(this.src,'Pratinjau Foto Laporan')" alt="Pratinjau"><button type="button" class="btn btn-e !py-1 !px-2.5 text-caption absolute top-2 right-2 shadow-sm" onclick="clearPhoto()"><span class="material-symbols-outlined" style="font-size:15px">delete</span>Hapus foto</button></div></div>
   <div class="col-span-12 flex justify-end gap-2"><button type="reset" class="btn btn-g" onclick="setTimeout(()=>{updateRouting();initReportForm();clearPhoto();countChars($('r-desc'))},0)">Reset</button><button id="r-submit" class="btn btn-s"><span class="material-symbols-outlined">send</span>Kirim Pengaduan</button></div>
  </form>`;
}
function updateRouting(){
  const c=catById($('r-cat').value), mp=c&&mappings.find(m=>m.cat===c.id), p=$('routePill');
  if(!c){ p.innerHTML='<span class="material-symbols-outlined text-secondary">alt_route</span><span>Pilih kategori untuk melihat instansi tujuan.</span>'; return; }
  p.innerHTML=mp&&mp.agency?`<span class="material-symbols-outlined text-secondary">alt_route</span><span>Disposisi Otomatis: <strong class="text-primary">${mp.agency}</strong> <span class="text-caption text-outline">(berbasis aturan)</span></span>`:`<span class="material-symbols-outlined text-tertiary-container">warning</span><span>Belum ada pemetaan — masuk antrean pemeriksaan Admin Pusat.</span>`;
}
function updateKel(){ const d=$('r-dist').value; $('r-kel').innerHTML='<option value="">— Pilih —</option>'+(DISTRICTS[d]||[]).map(k=>`<option>${k}</option>`).join('');
  if(DIST_GEO[d]&&(!reportGeo||reportGeo.acc==null)){ reportGeo={lat:DIST_GEO[d][0],lng:DIST_GEO[d][1],acc:null,note:'Perkiraan area kec. '+d}; renderReportMap(); } }
function initReportForm(){ reportPhoto=null; reportGeo={lat:CITY_CENTER[0],lng:CITY_CENTER[1],acc:null,note:'Pusat Kota (perkiraan)'}; renderReportMap(); }
function renderReportMap(){ $('mapSlot').innerHTML=mapFrame(reportGeo.lat,reportGeo.lng,{h:'h-56',acc:reportGeo.acc,note:reportGeo.note,z:reportGeo.acc!=null?18:14}); }
async function useMyLocation(){ try{ toast('Mengambil lokasi GPS...','info'); const g=await getGPS(); reportGeo={lat:g.lat,lng:g.lng,acc:g.acc,note:''}; renderReportMap(); toast('Lokasi GPS terpasang (±'+g.acc+' m)'); }catch(e){ toast(e.message,'error'); } }
function countChars(el){ const n=el.value.length; const c=$('charCount'); c.textContent=`${n} / 1000 karakter`; c.className='font-mono text-caption mt-1 '+(n>900?'text-error':'text-outline'); }
function clearPhoto(){ reportPhoto=null; if($('r-file')) $('r-file').value=''; if($('fileName')) $('fileName').textContent='Klik untuk memilih foto'; if($('photoPreview')) $('photoPreview').classList.add('hidden-view'); if($('fileDrop')) $('fileDrop').classList.remove('hidden-view'); }
function checkFile(i){ const f=i.files[0]; if(!f) return; if(!/\.(jpe?g|png)$/i.test(f.name)||f.size>5*1024*1024){ toast('Format harus JPG/JPEG/PNG dan maks. 5 MB','error'); clearPhoto(); return; } $('fileName').textContent=f.name; readImage(f).then(x=>{ reportPhoto=x; $('photoImg').src=x; $('photoPreview').classList.remove('hidden-view'); $('fileDrop').classList.add('hidden-view'); }).catch(()=>toast('Gagal membaca gambar','error')); }
async function submitReport(){
  let ok=true;
  ok&=fieldErr('r-title',$('r-title').value.trim().length>=10?'':'Judul minimal 10 karakter');
  ok&=fieldErr('r-cat',$('r-cat').value?'':'Kategori wajib dipilih');
  ok&=fieldErr('r-dist',$('r-dist').value?'':'Kecamatan wajib dipilih');
  ok&=fieldErr('r-desc',$('r-desc').value.trim().length>=20?'':'Deskripsi minimal 20 karakter');
  if(!ok){ toast('Lengkapi isian yang wajib','error'); return; }
  const c=catById($('r-cat').value), mp=mappings.find(m=>m.cat===c.id);
  const btn=$('r-submit'); if(btn){ btn.disabled=true; btn.innerHTML='<span class="material-symbols-outlined">hourglass_top</span>Mengirim...'; }
  const t={title:$('r-title').value.trim(),cat:c.id,agency:mp&&mp.agency?mp.agency:'(Antrean Admin Pusat)',district:$('r-dist').value,kel:$('r-kel').value||'-',loc:$('r-loc').value||'-',desc:$('r-desc').value.trim(),status:'Menunggu Verifikasi',ownerNik:U.nik,officer:'',progress:0,evidence:false,lat:reportGeo.lat,lng:reportGeo.lng,acc:reportGeo.acc,photo:reportPhoto||null,routeNote:'Diarahkan otomatis ke '+(mp&&mp.agency?mp.agency:'antrean admin')};
  try{ const r=await API('POST','/api/tickets',t); await loadDB(); toast('Pengaduan terkirim. Tiket '+r.id); switchMainTab('w-list'); setTimeout(()=>openTicket(r.id),200); }
  catch(e){ toast(e.message,'error'); if(btn){ btn.disabled=false; btn.innerHTML='<span class="material-symbols-outlined">send</span>Kirim Pengaduan'; } }
}
function rWList(){
  return pageHead('Laporan Saya','Seluruh pengaduan yang Anda kirim.')+tableCard(mine(),'warga');
}
function rWProfile(){
  return pageHead('Profil Saya','Perbarui data akun masyarakat Anda.')+
  `<form class="card p-6 max-w-2xl space-y-4" onsubmit="event.preventDefault();saveProfile()" novalidate>
   <div><label class="lbl">Nama Lengkap</label><input id="pf-nama" class="inp" value="${esc(U.nama)}"><p class="err text-caption text-error mt-1"></p></div>
   <div><label class="lbl">Email</label><input id="pf-email" type="email" class="inp" value="${esc(U.email)}"><p class="err text-caption text-error mt-1"></p></div>
   <div class="flex justify-end"><button id="pf-btn" class="btn btn-p"><span class="material-symbols-outlined">save</span>Simpan Profil</button></div>
  </form>`;
}
async function saveProfile(){
  let ok=true;
  ok&=fieldErr('pf-nama',$('pf-nama').value.trim().length>=3?'':'Nama minimal 3 karakter');
  ok&=fieldErr('pf-email',/^\S+@\S+\.\S+$/.test($('pf-email').value)?'':'Format email tidak valid');
  if(!ok) return;
  const btn=$('pf-btn'); btn.disabled=true; btn.textContent='Menyimpan...';
  try{
    const u=await API('PUT','/api/users/'+U.nik+'/profile',{nama:$('pf-nama').value.trim(),email:$('pf-email').value.trim()});
    U.nama=u.nama; U.email=u.email; sessionStorage.setItem('siap_user',JSON.stringify(U));
    $('userName').textContent=U.nama; $('userSub').textContent=U.role==='warga'?U.email:U.nik; $('avatar').textContent=U.nama.split(' ').map(x=>x[0]).slice(0,2).join('');
    toast('Profil diperbarui');
  }catch(e){ toast(e.message,'error'); }
  btn.disabled=false; btn.innerHTML='<span class="material-symbols-outlined">save</span>Simpan Profil';
}

/* ---- Tabel generik ---- */
function tableCard(arr,role){
  return `<div class="card p-4">
   <div class="flex flex-wrap gap-2 sm:gap-3 mb-4"><div class="relative w-full sm:w-auto sm:flex-1 sm:min-w-[200px]"><span class="material-symbols-outlined absolute left-3 top-2.5 text-outline">search</span><input id="q" class="inp !pl-10" placeholder="Cari tiket, judul, kecamatan..." oninput="filterTable()"></div>
   <select id="fs" class="inp !w-auto flex-1 sm:flex-none" onchange="filterTable()"><option value="">Semua Status</option>${Object.keys(STATUS).map(s=>`<option>${s}</option>`).join('')}</select>
   <select id="fc" class="inp !w-auto flex-1 sm:flex-none" onchange="filterTable()"><option value="">Semua Kategori</option>${CATS.map(c=>`<option value="${c.id}">${c.name}</option>`).join('')}</select>
   ${role!=='warga'?`<button type="button" class="btn btn-g w-full sm:w-auto" onclick="exportCSV('${role}')"><span class="material-symbols-outlined">download</span>Unduh CSV</button>`:''}</div>
   <div id="mobCards" class="md:hidden space-y-2">${arr.map(t=>`<div class="bg-surface-container-low rounded-xl p-3.5 space-y-1.5 cursor-pointer" data-ticket-row data-status="${t.status}" data-cat="${t.cat}" onclick="openTicket('${t.id}')"><div class="flex justify-between items-center gap-2"><span class="font-mono text-caption text-outline">${t.id}</span>${badge(t.status)}</div><p class="text-label-md text-on-surface">${esc(t.title)}</p><p class="text-caption text-on-surface-variant">${catById(t.cat).name} &middot; ${role==='warga'?t.agency:t.district}</p></div>`).join('')}</div>
   <div class="hidden md:block overflow-x-auto rounded-xl"><table id="tbl" class="w-full text-body-sm min-w-[720px]"><thead class="bg-surface-container-low"><tr class="text-label-sm text-on-surface-variant">
    <th class="p-3">TIKET</th><th class="p-3">JUDUL</th><th class="p-3">KATEGORI</th><th class="p-3">${role==='warga'?'INSTANSI':'KECAMATAN'}</th><th class="p-3">STATUS</th><th class="p-3"></th></tr></thead>
   <tbody>${arr.map(t=>`<tr class="hover:bg-surface-container-low cursor-pointer" data-ticket-row data-status="${t.status}" data-cat="${t.cat}" onclick="openTicket('${t.id}')"><td class="p-3 font-mono whitespace-nowrap">${t.id}</td><td class="p-3 text-label-md">${esc(t.title)}</td><td class="p-3">${catById(t.cat).name}</td><td class="p-3">${role==='warga'?t.agency:t.district}</td><td class="p-3">${badge(t.status)}</td><td class="p-3 text-secondary"><span class="material-symbols-outlined">chevron_right</span></td></tr>`).join('')}</tbody></table></div>
   <p id="empty" class="hidden-view p-6 text-center text-outline text-body-sm">Tidak ada laporan yang cocok.</p>
   <p class="text-caption text-outline mt-3" id="rowCount"></p></div>`;
}
function exportCSV(role){
  const q=($('q')?$('q').value:'').toLowerCase(), s=$('fs')?$('fs').value:'', c=$('fc')?$('fc').value:'';
  const base=role==='opd'?opdT():tickets;
  const rows=base.filter(t=>(!q||(t.id+t.title+t.district+t.agency).toLowerCase().includes(q))&&(!s||t.status===s)&&(!c||t.cat===c));
  const cell=v=>'"'+String(v==null?'':v).replace(/"/g,'""')+'"';
  const csv='\uFEFF'+[['Tiket','Judul','Kategori','Instansi','Kecamatan','Kelurahan','Status','Petugas','Progres'].map(cell).join(','),...rows.map(t=>[t.id,t.title,catById(t.cat).name,t.agency,t.district,t.kel,t.status,t.officer||'-',t.progress+'%'].map(cell).join(','))].join('\r\n');
  const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'})); a.download=`rekap-laporin-geh-${role}.csv`; a.click();
  toast(`Rekap ${rows.length} laporan diunduh`);
}
function filterTable(){
  const q=$('q').value.toLowerCase(), s=$('fs').value, c=$('fc').value; let n=0;
  document.querySelectorAll('#tbl tbody tr').forEach(r=>{
    const show=(!q||r.textContent.toLowerCase().includes(q))&&(!s||r.dataset.status===s)&&(!c||r.dataset.cat===c);
    r.classList.toggle('hidden-view',!show); if(show)n++;
  });
  document.querySelectorAll('#mobCards [data-ticket-row]').forEach(r=>{
    const show=(!q||r.textContent.toLowerCase().includes(q))&&(!s||r.dataset.status===s)&&(!c||r.dataset.cat===c);
    r.classList.toggle('hidden-view',!show);
  });
  $('empty').classList.toggle('hidden-view',n>0); $('rowCount').textContent=`Menampilkan ${n} laporan`;
}

/* ---- Detail tiket ---- */
function timeline(t){
  const ic={'Pelapor':'person','Admin Pusat':'admin_panel_settings','Admin OPD':'apartment','Petugas':'engineering','Sistem':'smart_toy'};
  return `<div class="tl space-y-5">${t.history.map((h,i)=>`<div class="flex gap-4 relative"><div class="w-8 h-8 rounded-full ${i===t.history.length-1?'bg-secondary text-white':'bg-surface-container-high text-primary'} flex items-center justify-center ring-4 ring-surface-container-lowest z-10 shrink-0"><span class="material-symbols-outlined" style="font-size:16px">${ic[h[1]]||'circle'}</span></div><div><p class="text-label-md">${esc(h[2])}</p><p class="text-caption text-outline"><span class="font-mono">${h[0]}</span> · ${h[1]}</p>${h[3]?`<p class="text-body-sm text-on-surface-variant bg-surface-container-low rounded-lg px-3 py-2 mt-1">${esc(h[3])}</p>`:''}</div></div>`).join('')}</div>`;
}
function openTicket(id){
  const t=tickets.find(x=>x.id===id), role=state.role; if(!t)return;
  let actions='';
  if(role==='warga'&&t.status==='Perlu Perbaikan'&&t.owner==='me'){
    const note=t.history[t.history.length-1][3];
    actions=`<div class="bg-tertiary-fixed text-tertiary-container rounded-xl p-4"><p class="text-label-md flex items-center gap-1"><span class="material-symbols-outlined">edit_note</span>Perbaikan diminta</p><p class="text-body-sm mt-1">${esc(note)}</p>
     <textarea id="fix-desc" rows="3" class="inp mt-3 !bg-white" placeholder="Tambahkan informasi / perbaikan..."></textarea><label class="block text-body-sm mt-2">Foto tambahan: <input type="file" accept=".jpg,.jpeg,.png" class="text-caption"></label>
     <button class="btn btn-p mt-3" onclick="fixReport('${t.id}')">Kirim Perbaikan</button></div>`;
  }
  if(role==='pusat'&&['Diajukan','Menunggu Verifikasi'].includes(t.status)){
    actions=`<div class="bg-surface-container-low rounded-xl p-4 space-y-3"><p class="text-label-md text-primary">Verifikasi Laporan</p>
     <div class="grid grid-cols-1 md:grid-cols-2 gap-3"><div><label class="lbl">Koreksi Kategori</label><select id="v-cat" class="inp !bg-white">${CATS.map(c=>`<option value="${c.id}" ${c.id===t.cat?'selected':''}>${c.name}</option>`).join('')}</select></div>
     <div><label class="lbl">Koreksi Instansi</label><select id="v-ag" class="inp !bg-white">${Object.values(DINAS).map(x=>x.name).map(a=>`<option ${a===t.agency?'selected':''}>${a}</option>`).join('')}</select></div></div>
     <div><label class="lbl">Alasan / Catatan <span class="text-caption text-outline">(wajib untuk koreksi, perbaikan, tolak)</span></label><textarea id="v-reason" rows="2" class="inp !bg-white"></textarea></div>
     <div class="flex flex-wrap gap-2"><button class="btn btn-s" onclick="verify('${t.id}','approve')">Setujui</button><button class="btn btn-g" onclick="verify('${t.id}','correct')">Koreksi &amp; Setujui</button><button class="btn bg-tertiary-fixed text-tertiary-container" onclick="verify('${t.id}','fix')">Minta Perbaikan</button><button class="btn btn-e" onclick="verify('${t.id}','reject')">Tolak</button></div></div>`;
  }
  if(role==='opd'){
    if(t.status==='Menunggu Penanganan'){
      actions=`<div class="bg-surface-container-low rounded-xl p-4"><p class="text-label-md text-primary mb-2">Penugasan Petugas Lapangan</p><div class="flex gap-2"><select id="o-off" class="inp !bg-white">${officerList().map(o=>`<option>${o}</option>`).join('')}</select><button class="btn btn-p shrink-0" onclick="assign('${t.id}')">Tugaskan</button></div></div>`;
    } else if(t.status==='Diproses'){
      actions=`<div class="bg-surface-container-low rounded-xl p-4 space-y-3"><p class="text-label-md text-primary">Pembaruan &amp; Pemeriksaan Bukti</p>
       ${t.evidence?`<div class="text-body-sm text-secondary flex items-center gap-1"><span class="material-symbols-outlined">photo_camera</span>Bukti dari petugas tersedia.</div>${evidenceCard(t)}`:'<p class="text-body-sm text-outline">Belum ada bukti penyelesaian dari petugas.</p>'}
       <textarea id="o-note" rows="2" class="inp !bg-white" placeholder="Catatan pemeriksaan..."></textarea>
       <div class="flex flex-wrap gap-2"><button class="btn btn-s" ${t.evidence?'':'disabled style="opacity:.5"'} onclick="checkEvidence('${t.id}',true)">Bukti Valid — Selesai</button><button class="btn btn-g" onclick="checkEvidence('${t.id}',false)">Minta Tindak Lanjut Ulang</button></div></div>`;
    }
  }
  openModal(`<div class="flex justify-between items-start gap-3"><div><button type="button" title="Salin nomor tiket" class="font-mono text-headline-sm text-primary flex items-center gap-1.5 hover:text-secondary" onclick="copyText('${t.id}')">${t.id}<span class="material-symbols-outlined" style="font-size:16px">content_copy</span></button><h2 class="text-title-md mt-1">${esc(t.title)}</h2></div><div class="flex items-center gap-2">${badge(t.status)}<button class="p-1 rounded-lg hover:bg-surface-container" onclick="closeModal()"><span class="material-symbols-outlined">close</span></button></div></div>
  <div class="grid grid-cols-12 gap-4 mt-4"><div class="col-span-12 md:col-span-7 space-y-3">
   <div class="bg-surface-container-low rounded-lg p-4 text-body-sm space-y-1"><p><span class="text-outline">Kategori:</span> ${catById(t.cat).name}</p><p><span class="text-outline">Instansi tujuan:</span> ${t.agency}</p><p><span class="text-outline">Lokasi:</span> ${esc(t.loc)}, ${t.kel}, ${t.district}</p><p><span class="text-outline">Koordinat:</span> <span class="font-mono">${t.lat.toFixed(5)}, ${t.lng.toFixed(5)}</span></p><p><span class="text-outline">Petugas:</span> ${t.officer||'-'}</p></div>
   <p class="text-body-md text-on-surface-variant">${esc(t.desc)}</p>${t.photo?`<img src="${t.photo}" class="rounded-xl w-full max-h-64 object-cover cursor-zoom-in hover:brightness-95 transition" onclick="openLightbox('${t.photo}','${t.id} · Foto Laporan')" alt="Foto laporan">`:''}${mapFrame(t.lat,t.lng,{h:'h-52',acc:t.acc,note:'Titik laporan'})}${actions}</div>
   <div class="col-span-12 md:col-span-5"><h3 class="text-title-md text-primary mb-3">Audit Trail</h3>${timeline(t)}</div></div>`);
}
function pushHist(t,who,act,note=''){ t.history.push([wib(),who,act,note]); saveTicket(t); API('POST','/api/logs',{actor:U.nama+' ('+who+')',text:`${act} ${t.id}`}).catch(()=>{}); }
function fixReport(id){ const t=tickets.find(x=>x.id===id), d=$('fix-desc').value.trim(); if(d.length<10){toast('Isi perbaikan minimal 10 karakter','error');return;} t.desc+='\n[Perbaikan] '+d; t.status='Menunggu Verifikasi'; pushHist(t,'Pelapor','Perbaikan dikirim ulang',d); closeModal(); toast('Perbaikan terkirim'); refresh(); }
function verify(id,a){
  const t=tickets.find(x=>x.id===id), r=$('v-reason').value.trim();
  if(['correct','fix','reject'].includes(a)&&!r){ toast('Alasan wajib diisi','error'); $('v-reason').classList.add('bad'); return; }
  if(a==='approve'){ t.status='Menunggu Penanganan'; pushHist(t,'Admin Pusat','Diverifikasi & disetujui','Diteruskan ke '+t.agency); }
  if(a==='correct'){ t.cat=$('v-cat').value; t.agency=$('v-ag').value; t.status='Menunggu Penanganan'; pushHist(t,'Admin Pusat','Dikoreksi & disetujui',`Kategori: ${catById(t.cat).name}; Instansi: ${t.agency}. Alasan: ${r}`); }
  if(a==='fix'){ t.status='Perlu Perbaikan'; pushHist(t,'Admin Pusat','Diminta perbaikan',r); }
  if(a==='reject'){ t.status='Ditolak'; pushHist(t,'Admin Pusat','Ditolak',r); }
  closeModal(); toast('Status diperbarui: '+t.status); refresh();
}
function assign(id){ const t=tickets.find(x=>x.id===id), o=$('o-off').value; t.officer=o; t.status='Diproses'; pushHist(t,'Admin OPD','Ditugaskan ke '+o); closeModal(); toast('Ditugaskan ke '+o); refresh(); }
function checkEvidence(id,valid){ const t=tickets.find(x=>x.id===id), n=$('o-note').value.trim();
  if(valid){ t.status='Selesai'; t.progress=100; pushHist(t,'Admin OPD','Bukti diperiksa — Selesai',n); }
  else { if(!n){toast('Catatan wajib diisi','error');return;} t.evidence=false; pushHist(t,'Admin OPD','Diminta tindak lanjut ulang',n); }
  closeModal(); toast('Pemeriksaan disimpan'); refresh(); }

/* ---- Admin Pusat ---- */
function rPHome(){
  const a=tickets, bars=CATS.map(c=>[c.name,a.filter(t=>t.cat===c.id).length]), mx=Math.max(...bars.map(b=>b[1]),1);
  const dists=Object.keys(DISTRICTS).map(d=>[d,a.filter(t=>t.district===d).length]), dmx=Math.max(...dists.map(d=>d[1]),1);
  const ags=Object.values(DINAS).map(d=>[d.name,a.filter(t=>t.agency===d.name).length]);
  const waitVer=a.filter(t=>['Diajukan','Menunggu Verifikasi'].includes(t.status)).length;
  return heroBanner('Command Center · Diskominfo','Pusat Kendali <span class="txt-grad">Laporin Geh</span> ⚡',`Ada ${waitVer} laporan menunggu verifikasi saat ini. Pantau kategori, kecamatan, dan distribusi dinas secara real-time.`,`<button class="btn-pop inline-flex items-center gap-2 rounded-2xl bg-tertiary-fixed text-primary font-bold px-5 py-3 text-body-md" onclick="switchMainTab('p-list')">Verifikasi Laporan <span class="material-symbols-outlined">arrow_forward</span></button>`)+
  `<div class="grid grid-cols-12 gap-3 sm:gap-4">${kpi('Total Laporan',a.length,'inbox','dark')}${kpi('Perlu Verifikasi',waitVer,'pending_actions','amber')}${kpi('Diproses',cnt(a,'Diproses'),'autorenew','blue')}${kpi('Selesai',cnt(a,'Selesai'),'task_alt','mint')}</div>
  <div class="grid grid-cols-12 gap-4"><div class="card p-6 col-span-12 lg:col-span-7"><h2 class="text-headline-sm font-black text-primary mb-4">Laporan per Kategori</h2><div class="space-y-3">${bars.map(b=>`<div><div class="flex justify-between text-body-sm font-medium"><span>${b[0]}</span><span class="font-mono font-bold text-primary">${b[1]}</span></div><div class="h-2.5 rounded-full bg-surface-container-high mt-1.5"><div class="h-2.5 rounded-full bg-secondary" style="width:${b[1]/mx*100}%"></div></div></div>`).join('')}</div></div>
  <div class="card p-6 col-span-12 lg:col-span-5"><h2 class="text-headline-sm font-black text-primary mb-3">Distribusi Status</h2><div class="space-y-2.5">${Object.keys(STATUS).map(s=>`<div class="flex justify-between items-center">${badge(s)}<span class="font-mono font-bold text-label-md text-primary">${cnt(a,s)}</span></div>`).join('')}</div></div></div>
  <div class="grid grid-cols-12 gap-4"><div class="card p-6 col-span-12 lg:col-span-7"><h2 class="text-headline-sm font-black text-primary mb-4">Laporan per Kecamatan</h2><div class="space-y-3">${dists.map(d=>`<div><div class="flex justify-between text-body-sm font-medium"><span>${d[0]}</span><span class="font-mono font-bold text-primary">${d[1]}</span></div><div class="h-2.5 rounded-full bg-surface-container-high mt-1.5"><div class="h-2.5 rounded-full bg-primary" style="width:${d[1]/dmx*100}%"></div></div></div>`).join('')}</div></div>
  <div class="card p-6 col-span-12 lg:col-span-5"><h2 class="text-headline-sm font-black text-primary mb-3">Perangkat Daerah</h2><div class="space-y-2.5">${ags.map(x=>`<div class="bg-surface-container-low rounded-xl p-3.5 flex justify-between items-center"><span class="text-body-sm font-medium">${x[0]}</span><span class="font-mono font-black text-title-md text-primary">${x[1]}</span></div>`).join('')}</div></div></div>`;
}
function rPList(){ return pageHead('Verifikasi Laporan','Klik laporan untuk memverifikasi atau mengoreksi.')+tableCard(tickets,'pusat'); }
function rPMaster(){
  return pageHead('Kategori, Wilayah & Pemetaan','Kelola tabel pemetaan kategori ke instansi (category_agency_mappings) serta data wilayah.')+
  `<div class="grid grid-cols-12 gap-4"><div class="card p-5 sm:p-6 col-span-12 lg:col-span-7"><h2 class="text-headline-sm font-black text-primary mb-3">Pemetaan Kategori → Instansi</h2><div class="space-y-2.5">${mappings.map((m,i)=>`<div class="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 bg-surface-container-low rounded-xl p-3"><div class="flex items-center gap-2.5 flex-1"><span class="material-symbols-outlined text-secondary">${catById(m.cat).icon}</span><span class="text-label-md">${catById(m.cat).name}</span></div><select class="inp w-full sm:!w-72 !bg-white" onchange="setMapping(${i},this.value)">${Object.values(DINAS).map(x=>`<option ${x.name===m.agency?'selected':''}>${x.name}</option>`).join('')}</select></div>`).join('')}</div></div>
  <div class="card p-6 col-span-12 lg:col-span-5"><h2 class="text-headline-sm text-primary mb-3">Wilayah (Kecamatan &amp; Kelurahan)</h2>
   <form class="flex gap-2 mb-3" onsubmit="event.preventDefault();addDistrict()"><input id="new-dist" class="inp" placeholder="Tambah kecamatan baru..."><button class="btn btn-p shrink-0">Tambah</button></form>
   <div class="space-y-2">${Object.entries(DISTRICTS).map(([d,k])=>`<div class="bg-surface-container-low rounded-lg p-3 space-y-2"><div class="flex justify-between items-center"><p class="text-label-md">${esc(d)}</p><button class="text-caption text-error hover:underline" onclick="delDistrict('${esc(d)}')">Hapus</button></div><div class="flex flex-wrap gap-1">${k.map(kel=>`<span class="badge bg-surface-container text-on-surface-variant">${esc(kel)} <button class="ml-1 text-error" onclick="delKel('${esc(d)}','${esc(kel)}')">&times;</button></span>`).join('')}</div><div class="flex gap-1"><input id="kel-${esc(d)}" class="inp !py-1 !text-caption !bg-white" placeholder="Tambah kelurahan..."><button type="button" class="btn btn-g !py-1 !text-caption shrink-0" onclick="addKel('${esc(d)}')">+ Kel</button></div></div>`).join('')}</div></div></div>`;
}
function saveDistricts(msg){ API('PUT','/api/districts',DISTRICTS).then(()=>{ toast(msg); refresh(); }).catch(e=>toast(e.message,'error')); }
function addDistrict(){ const v=$('new-dist').value.trim(); if(v.length<3) return toast('Nama kecamatan minimal 3 karakter','error'); if(DISTRICTS[v]) return toast('Kecamatan sudah ada','error'); DISTRICTS[v]=[]; saveDistricts('Kecamatan ditambahkan'); }
function delDistrict(d){ if(Object.keys(DISTRICTS).length<=1) return toast('Minimal 1 kecamatan','error'); delete DISTRICTS[d]; saveDistricts('Kecamatan dihapus'); }
function addKel(d){ const inp=$('kel-'+d), v=inp.value.trim(); if(v.length<2) return toast('Nama kelurahan minimal 2 karakter','error'); if(!DISTRICTS[d].includes(v)) DISTRICTS[d].push(v); saveDistricts('Kelurahan ditambahkan'); }
function delKel(d,k){ DISTRICTS[d]=DISTRICTS[d].filter(x=>x!==k); saveDistricts('Kelurahan dihapus'); }
function setMapping(i,v){ mappings[i].agency=v; API('PUT','/api/mappings',mappings).then(()=>toast('Pemetaan disimpan & tersinkron ke Admin Perangkat Daerah')).catch(e=>toast(e.message,'error')); }
function toggleUser(nik,s){ API('PUT','/api/users/'+nik+'/status',{status:s==='Aktif'?'Nonaktif':'Aktif'}).then(()=>toast('Status pengguna diubah')).catch(e=>toast(e.message,'error')); }
function openAddUser(){
  openModal(`<div class="flex justify-between items-center mb-4"><h2 class="text-headline-sm text-primary">Tambah Pengguna / Aparatur</h2><button class="p-1 rounded-lg hover:bg-surface-container" onclick="closeModal()"><span class="material-symbols-outlined">close</span></button></div>
  <form class="space-y-3" onsubmit="event.preventDefault();submitNewUser()">
   <div><label class="lbl">Nama Lengkap</label><input id="nu-nama" class="inp" required></div>
   <div><label class="lbl">NIK / NIP (6–18 digit)</label><input id="nu-nik" class="inp font-mono" inputmode="numeric" maxlength="18" required></div>
   <div><label class="lbl">Email</label><input id="nu-email" type="email" class="inp" required></div>
   <div class="grid grid-cols-1 md:grid-cols-2 gap-3"><div><label class="lbl">Peran</label><select id="nu-role" class="inp" onchange="$('nu-dinas-wrap').classList.toggle('hidden-view',!['opd','petugas'].includes(this.value))"><option value="warga">Masyarakat</option><option value="pusat">Admin Pusat (Diskominfo)</option><option value="opd">Admin Perangkat Daerah</option><option value="petugas">Petugas Lapangan</option></select></div>
   <div id="nu-dinas-wrap" class="hidden-view"><label class="lbl">Dinas</label><select id="nu-dinas" class="inp">${Object.entries(DINAS).map(([k,v])=>`<option value="${k}">${v.name}</option>`).join('')}</select></div></div>
   <div><label class="lbl">Kata Sandi (min. 8 karakter)</label><input id="nu-pw" type="password" class="inp" required></div>
   <div class="flex justify-end gap-2 pt-2"><button type="button" class="btn btn-g" onclick="closeModal()">Batal</button><button class="btn btn-p">Simpan Pengguna</button></div></form>`);
}
async function submitNewUser(){
  try{
    await API('POST','/api/users',{nama:$('nu-nama').value,nik:$('nu-nik').value,email:$('nu-email').value,role:$('nu-role').value,dinas:$('nu-dinas').value,password:$('nu-pw').value});
    closeModal(); await loadDB(); toast('Pengguna baru ditambahkan'); refresh();
  }catch(e){ toast(e.message,'error'); }
}
function openEditRole(nik){
  const u=users.find(x=>x.nik===nik); if(!u) return;
  openModal(`<div class="flex justify-between items-center mb-4"><h2 class="text-headline-sm text-primary">Ubah Peran: ${esc(u.nama)}</h2><button class="p-1 rounded-lg hover:bg-surface-container" onclick="closeModal()"><span class="material-symbols-outlined">close</span></button></div>
  <form class="space-y-3" onsubmit="event.preventDefault();submitEditRole('${u.nik}')">
   <div><label class="lbl">Peran</label><select id="er-role" class="inp" onchange="$('er-dinas-wrap').classList.toggle('hidden-view',!['opd','petugas'].includes(this.value))"><option value="warga" ${u.role==='warga'?'selected':''}>Masyarakat</option><option value="pusat" ${u.role==='pusat'?'selected':''}>Admin Pusat (Diskominfo)</option><option value="opd" ${u.role==='opd'?'selected':''}>Admin Perangkat Daerah</option><option value="petugas" ${u.role==='petugas'?'selected':''}>Petugas Lapangan</option></select></div>
   <div id="er-dinas-wrap" class="${['opd','petugas'].includes(u.role)?'':'hidden-view'}"><label class="lbl">Dinas</label><select id="er-dinas" class="inp">${Object.entries(DINAS).map(([k,v])=>`<option value="${k}" ${u.dinas===k?'selected':''}>${v.name}</option>`).join('')}</select></div>
   <div class="flex justify-end gap-2 pt-2"><button type="button" class="btn btn-g" onclick="closeModal()">Batal</button><button class="btn btn-p">Simpan Peran</button></div></form>`);
}
async function submitEditRole(nik){
  try{ await API('PUT','/api/users/'+nik+'/role',{role:$('er-role').value,dinas:$('er-dinas').value}); closeModal(); await loadDB(); toast('Peran diperbarui'); refresh(); }
  catch(e){ toast(e.message,'error'); }
}
function rPUsers(){
  return `<div class="flex flex-wrap justify-between items-end gap-3">${pageHead('Manajemen Pengguna','Kelola akun, peran, dan status (data dari database bersama).')}<button class="btn btn-p w-full sm:w-auto" onclick="openAddUser()"><span class="material-symbols-outlined">person_add</span>Tambah Pengguna</button></div>`+
  `<div class="md:hidden space-y-2">${users.map(u=>`<div class="card p-4 space-y-2"><div class="flex justify-between items-start gap-2"><div><p class="text-label-md">${esc(u.nama)}</p><p class="font-mono text-caption text-outline">${u.nik}</p></div><span class="badge ${u.status==='Aktif'?'bg-primary-fixed text-primary':'bg-error-container text-error'}">${u.status}</span></div><p class="text-caption text-on-surface-variant">${esc(u.email)} &middot; ${roleLabel(u)}</p>${u.nik===U.nik?'':`<div class="flex gap-2 pt-1"><button class="btn btn-g !py-1 flex-1" onclick="openEditRole('${u.nik}')">Peran</button><button class="btn btn-g !py-1 flex-1" onclick="toggleUser('${u.nik}','${u.status}')">${u.status==='Aktif'?'Nonaktifkan':'Aktifkan'}</button></div>`}</div>`).join('')}</div>`+
  `<div class="hidden md:block card p-4 overflow-x-auto"><table class="w-full text-body-sm min-w-[680px]"><thead class="bg-surface-container-low"><tr class="text-label-sm text-on-surface-variant"><th class="p-3">NAMA</th><th class="p-3">NIK / NIP</th><th class="p-3">EMAIL</th><th class="p-3">PERAN</th><th class="p-3">STATUS</th><th class="p-3">AKSI</th></tr></thead><tbody>${users.map(u=>`<tr class="hover:bg-surface-container-low"><td class="p-3 text-label-md">${esc(u.nama)}</td><td class="p-3 font-mono">${u.nik}</td><td class="p-3">${esc(u.email)}</td><td class="p-3">${roleLabel(u)}</td><td class="p-3"><span class="badge ${u.status==='Aktif'?'bg-primary-fixed text-primary':'bg-error-container text-error'}">${u.status}</span></td><td class="p-3 flex gap-1">${u.nik===U.nik?'':`<button class="btn btn-g !py-1" onclick="openEditRole('${u.nik}')">Peran</button><button class="btn btn-g !py-1" onclick="toggleUser('${u.nik}','${u.status}')">${u.status==='Aktif'?'Nonaktifkan':'Aktifkan'}</button>`}</td></tr>`).join('')}</tbody></table></div>`;
}
function rPLog(){
  return pageHead('Log Aktivitas','Jejak audit tindakan pengguna.')+`<div class="card p-4 space-y-1">${logs.map(l=>`<div class="flex flex-wrap gap-3 py-2 text-body-sm"><span class="font-mono text-caption text-outline w-44 shrink-0">${l[0]}</span><span class="text-label-md w-40 shrink-0">${l[1]}</span><span class="text-on-surface-variant">${esc(l[2])}</span></div>`).join('')}</div>`;
}

/* ---- Admin OPD ---- */
const opdT=()=>tickets.filter(t=>t.agency===DINAS[state.dinas].name&&!UNVERIFIED.includes(t.status));
const officerList=()=>{ const l=users.filter(u=>u.role==='petugas'&&u.dinas===state.dinas&&u.status==='Aktif').map(u=>u.nama); return l.length?l:['(belum ada petugas)']; };
function rOHome(){
  const a=opdT(), need=a.filter(t=>t.status==='Menunggu Penanganan'||(t.status==='Diproses'&&t.evidence));
  return heroBanner('Operasional Perangkat Daerah',esc(DINAS[state.dinas].name),'Laporan yang telah diverifikasi Admin Diskominfo dan diteruskan ke instansi Anda.',`<button class="btn-pop inline-flex items-center gap-2 rounded-2xl bg-tertiary-fixed text-primary font-bold px-5 py-3 text-body-md" onclick="switchMainTab('o-list')">Kelola Laporan <span class="material-symbols-outlined">arrow_forward</span></button>`)+
  `<div class="grid grid-cols-12 gap-3 sm:gap-4">${kpi('Laporan Masuk',a.length,'inbox','dark')}${kpi('Menunggu Penanganan',cnt(a,'Menunggu Penanganan'),'hourglass_top','amber')}${kpi('Diproses',cnt(a,'Diproses'),'autorenew','blue')}${kpi('Selesai',cnt(a,'Selesai'),'task_alt','mint')}</div>
  <div class="card p-6"><div class="flex items-center justify-between mb-2"><h2 class="text-headline-sm font-black text-primary">Perlu Tindakan (${need.length})</h2><button class="text-caption font-semibold text-secondary hover:underline" onclick="switchMainTab('o-list')">Buka daftar →</button></div>${miniList(need)}<p class="text-caption text-outline mt-3">Termasuk laporan menunggu penugasan petugas dan bukti lapangan yang perlu diperiksa.</p></div>`;
}
function rOList(){ return pageHead('Laporan Instansi','Filter, tugaskan petugas, dan periksa bukti.')+tableCard(opdT(),'opd'); }
/* init */
if(checkServerMode()) loadDB().then(initDash).catch(e=>toast(e.message,'error'));
