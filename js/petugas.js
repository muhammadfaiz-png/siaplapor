/* ================= Petugas Lapangan (mobile-first) ================= */
checkServerMode();
const U=requireRole(['petugas']);
let cur=null, ev=null; // ev: {gps:{lat,lng,acc}, photo}
const myTasks=()=>tickets.filter(t=>t.officer===U.nama&&t.status==='Diproses');
function logout(){ sessionStorage.removeItem('siap_user'); location.href='index.html'; }
function renderPetugas(){
  cur=null; ev=null; const arr=myTasks();
  $('taskDetail').classList.add('hidden-view'); $('taskList').classList.remove('hidden-view');
  $('petNip').textContent='NIP '+U.nik+' · '+DINAS[U.dinas].short;
  $('petugasSub').textContent=U.nama+' · '+arr.length+' tugas aktif';
  $('taskList').innerHTML=arr.length?arr.map(t=>`<div class="card tilt !rounded-[24px] p-5 space-y-3.5"><div class="flex justify-between items-start gap-2"><div><p class="font-mono text-caption text-outline">${t.id}</p><h3 class="text-lg font-black tracking-tight text-primary mt-0.5">${esc(t.title)}</h3><p class="text-body-sm text-on-surface-variant flex items-center gap-1 mt-0.5"><span class="material-symbols-outlined" style="font-size:15px">location_on</span>${esc(t.loc)}, ${t.kel}</p></div><span class="badge ${t.progress<50?'bg-tertiary-fixed text-tertiary-container':'bg-secondary-fixed text-primary'}">Prioritas ${t.progress<50?'Tinggi':'Sedang'}</span></div>
   ${mapFrame(t.lat,t.lng,{h:'h-40',note:'Titik laporan',z:16})}
   <div><div class="flex justify-between text-caption font-semibold"><span>Progres pengerjaan</span><span class="font-mono text-primary">${t.progress}%</span></div><div class="h-2.5 rounded-full bg-surface-container-high mt-1.5"><div class="h-2.5 rounded-full bg-secondary transition-all" style="width:${t.progress}%"></div></div></div>
   <div class="grid grid-cols-3 gap-2 pt-1"><button class="btn btn-g !rounded-xl !px-2" onclick="taskDetail('${t.id}')">Detail</button><a class="btn btn-g !rounded-xl !px-2" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${t.lat},${t.lng}">Navigasi</a><button class="btn btn-s !rounded-xl !px-2" onclick="taskDetail('${t.id}')">Update</button></div></div>`).join(''):`<div class="card !rounded-[24px] p-10 text-center space-y-2"><p class="text-4xl">✅</p><p class="text-title-md font-bold text-primary">Semua tugas beres!</p><p class="text-outline text-body-sm">Tugas baru akan muncul setelah Admin ${DINAS[U.dinas].short} menugaskan Anda.</p></div>`;
}
function renderEv(){
  const t=tickets.find(x=>x.id===cur); if(!t) return;
  const over=ev&&(ev.gps||ev.photo)?{lat:ev.gps?ev.gps.lat:t.lat,lng:ev.gps?ev.gps.lng:t.lng,acc:ev.gps?ev.gps.acc:8,photo:ev.photo}:null;
  $('evSlot').innerHTML=(over||t.evidence)?evidenceCard(t,over):'<div class="bg-surface-container-low rounded-xl p-4 text-body-sm text-outline text-center">Belum ada foto bukti. Unggah foto dan ambil GPS.</div>';
  const g=ev&&ev.gps; $('gpsInfo').innerHTML=g?`GPS: <span class="font-mono">${g.lat.toFixed(5)}, ${g.lng.toFixed(5)}</span> · ±${g.acc} m${g.sim?' (simulasi)':''}`:'GPS belum diambil';
}
function taskDetail(id){
  const t=tickets.find(x=>x.id===id); cur=id; ev={};
  $('taskList').classList.add('hidden-view'); const d=$('taskDetail'); d.classList.remove('hidden-view');
  d.innerHTML=`<button class="text-secondary text-body-sm flex items-center gap-1" onclick="renderPetugas()"><span class="material-symbols-outlined" style="font-size:16px">arrow_back</span>Daftar tugas</button>
  <div class="card p-4"><p class="font-mono text-caption text-outline">${t.id}</p><h2 class="text-title-md">${esc(t.title)}</h2><p class="text-body-sm text-on-surface-variant mt-1">${esc(t.desc)}</p><p class="text-body-sm mt-2"><span class="text-outline">Lokasi:</span> ${esc(t.loc)}, ${t.kel}, ${t.district}</p>${t.photo?`<img src="${t.photo}" class="rounded-xl mt-3 w-full max-h-52 object-cover cursor-zoom-in" onclick="openLightbox('${t.photo}','${t.id} · Foto Pelapor')" alt="Foto pelapor">`:''}</div>
  ${mapFrame(t.lat,t.lng,{h:'h-56',note:'Titik laporan',z:17})}
  <div id="evSlot"></div>
  <form class="card p-4 space-y-3" onsubmit="event.preventDefault();submitProgress('${t.id}')">
   <h3 class="text-title-md text-primary">Update Progres</h3>
   <div><label class="lbl">Progres: <span id="pgVal" class="font-mono">${t.progress}%</span></label><input id="pg" type="range" min="0" max="100" step="10" value="${t.progress}" class="w-full accent-secondary" oninput="$('pgVal').textContent=this.value+'%'"></div>
   <div><label class="lbl">Catatan Pemeriksaan</label><textarea id="pnote" rows="3" class="inp" placeholder="Hasil pemeriksaan / tindakan..."></textarea></div>
   <div><label class="lbl">Foto Bukti (JPG/PNG)</label><input id="pfile" type="file" accept="image/jpeg,image/png" capture="environment" class="text-body-sm" onchange="onPhoto(this)"></div>
   <div class="bg-surface-container-low rounded-lg p-3 space-y-2"><p id="gpsInfo" class="text-caption"></p><div class="flex gap-2 flex-wrap"><button type="button" class="btn btn-g !py-1.5" onclick="takeGPS()"><span class="material-symbols-outlined">my_location</span>Ambil GPS</button><button type="button" class="btn btn-g !py-1.5" onclick="simGPS('${t.id}')">Simulasikan di lokasi</button></div></div>
   <button class="btn btn-p w-full !py-3"><span class="material-symbols-outlined">upload</span>Kirim ke Admin Perangkat Daerah</button></form>`;
  renderEv(); window.scrollTo(0,0);
}
async function onPhoto(i){ const f=i.files[0]; if(!f) return; if(!/\.(jpe?g|png)$/i.test(f.name)){ toast('Format harus JPG/PNG','error'); i.value=''; return; } try{ ev.photo=await readImage(f); renderEv(); toast('Foto dimuat','info'); }catch(e){ toast('Gagal membaca gambar','error'); } }
async function takeGPS(){ try{ toast('Mengambil GPS...','info'); ev.gps=await getGPS(); renderEv(); toast('GPS terambil (±'+ev.gps.acc+' m)'); }catch(e){ toast(e.message,'error'); } }
function simGPS(id){ const t=tickets.find(x=>x.id===id); ev.gps={lat:t.lat+(Math.random()-.5)*0.0004,lng:t.lng+(Math.random()-.5)*0.0004,acc:6+Math.floor(Math.random()*6),sim:true}; renderEv(); toast('GPS simulasi di sekitar lokasi tugas','info'); }
function submitProgress(id){
  const t=tickets.find(x=>x.id===id), pg=+$('pg').value, n=$('pnote').value.trim();
  if(!n) return toast('Catatan pemeriksaan wajib diisi','error');
  if(pg===100&&!(ev.photo||t.evPhoto)) return toast('Foto bukti wajib untuk progres 100%','error');
  if(ev.photo&&!ev.gps) return toast('Ambil GPS dulu agar bukti dapat divalidasi','error');
  t.progress=pg;
  if(ev.photo){ t.evidence=true; t.evPhoto=ev.photo; t.evGps={lat:ev.gps.lat,lng:ev.gps.lng,acc:ev.gps.acc}; t.evAt=wib(); }
  t.history.push([wib(),'Petugas',ev.photo?(pg===100?'Bukti penyelesaian diunggah':'Bukti foto diunggah, progres '+pg+'%'):'Progres '+pg+'%',n]);
  saveTicket(t); API('POST','/api/logs',{actor:U.nama+' (Petugas)',text:'Update progres '+pg+'% '+t.id}).catch(()=>{});
  toast('Update terkirim ke Admin '+DINAS[U.dinas].short); renderPetugas();
}
if(checkServerMode()) loadDB().then(renderPetugas).catch(e=>toast(e.message,'error'));
liveSync(()=>{ if(!cur) renderPetugas(); });
