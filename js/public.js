/* ================= PUBLIK ================= */
function renderPublic(){
  const total=tickets.length, done=tickets.filter(t=>t.status==='Selesai').length, proc=tickets.filter(t=>t.status==='Diproses').length;
  const stats=[['Total Laporan',total,'inbox'],['Selesai',done,'task_alt'],['Diproses',proc,'autorenew'],['Instansi Terhubung',new Set(CATS.map(c=>c.agency)).size,'account_balance'],['Kategori',CATS.length,'category']];
  $('publicStats').innerHTML=stats.map((s,i)=>`<div class="bg-primary-container/60 backdrop-blur rounded-xl p-4 md:p-5 ${i===4?'col-span-2 sm:col-span-1':''}"><span class="material-symbols-outlined opacity-80">${s[2]}</span><p class="text-[32px] leading-[40px] md:text-display-lg font-bold mt-1">${s[1]}</p><p class="text-body-sm opacity-80">${s[0]}</p></div>`).join('');
  $('catBento').innerHTML=CATS.map(c=>`<div class="card card-hover p-5 flex flex-col justify-between"><div><div class="w-11 h-11 rounded-full bg-secondary-fixed text-secondary flex items-center justify-center"><span class="material-symbols-outlined">${c.icon}</span></div><h3 class="text-title-md mt-3">${c.name}</h3><p class="text-body-sm text-on-surface-variant mt-1">${c.ex}</p></div><div class="mt-4 space-y-2"><div class="bg-surface-container-low rounded-lg px-3 py-2 text-caption text-primary flex items-center gap-1"><span class="material-symbols-outlined" style="font-size:14px">account_balance</span>${c.agency}</div><a href="login.html?mode=register" class="text-caption font-semibold text-secondary flex items-center gap-1 hover:underline w-fit">Laporkan kategori ini <span class="material-symbols-outlined" style="font-size:14px">arrow_forward</span></a></div></div>`).join('');
}
function trackTicket(){
  let v=$('trackInput').value.trim().toUpperCase(); if(!v.startsWith('#')) v='#'+v;
  const t=tickets.find(x=>x.id===v), r=$('trackResult');
  if(!t){ r.innerHTML=`<div class="anim-in flex items-center gap-2 text-error"><span class="material-symbols-outlined" style="font-size:18px">search_off</span><span>Tiket ${mono(esc(v))} tidak ditemukan.</span></div>`; toast('Tiket tidak ditemukan','error'); return; }
  const last=t.history[t.history.length-1];
  const stage={'Diajukan':1,'Menunggu Verifikasi':1,'Perlu Perbaikan':1,'Menunggu Penanganan':2,'Diproses':3,'Selesai':4,'Ditolak':0}[t.status]||1;
  const steps=['Dikirim','Verifikasi','Ditangani','Selesai'];
  r.innerHTML=`<div class="anim-in space-y-2.5"><div class="flex justify-between items-center gap-2"><button type="button" title="Salin nomor tiket" class="font-mono text-on-surface font-semibold flex items-center gap-1 hover:text-secondary" onclick="copyText('${t.id}')">${t.id}<span class="material-symbols-outlined" style="font-size:14px">content_copy</span></button>${badge(t.status)}</div><p class="text-on-surface text-label-md">${esc(t.title)}</p><p class="text-caption">Tujuan: <strong class="text-primary">${t.agency}</strong></p>
  ${stage?`<div class="grid grid-cols-4 gap-1 pt-1">${steps.map((s,i)=>`<div><div class="h-1.5 rounded-full ${i<stage?'bg-secondary':'bg-surface-container-highest'}"></div><p class="text-[10px] mt-1 ${i<stage?'text-primary font-semibold':'text-outline'}">${s}</p></div>`).join('')}</div>`:''}
  <div class="pt-1 border-t border-surface-container-highest/50"><p class="font-mono text-caption text-outline">${last[0]}</p><p class="text-caption text-on-surface">${esc(last[2])}</p></div></div>`;
}

/* init */
if(checkServerMode()) loadDB().then(renderPublic).catch(e=>toast(e.message,'error'));
liveSync(renderPublic);
