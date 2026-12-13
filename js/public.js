/* ================= PUBLIK (landing) ================= */
const CAT_STYLE = {
  jalan:  { img:'assets/cat-jalan.jpg', bg:'bg-white', chip:'bg-[#fee2e2] text-primary', tag:'Paling sering dilaporkan' },
  sampah: { img:'assets/cat-sampah.jpg', bg:'bg-white', chip:'bg-[#dcfce7] text-[#14532d]', tag:'Biar lingkungan tetap bersih' },
  fasum:  { img:'assets/cat-fasum.jpg', bg:'bg-white', chip:'bg-[#fef3c7] text-tertiary-container', tag:'Taman, halte, trotoar' }
};
let firstRender = true;

function countUp(el, to){
  if(!el) return;
  if(!firstRender || matchMedia('(prefers-reduced-motion: reduce)').matches){ el.textContent = to; return; }
  const dur = 900, t0 = performance.now();
  const step = now => { const p = Math.min(1,(now-t0)/dur), e = 1-Math.pow(1-p,3); el.textContent = Math.round(to*e); if(p<1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}

function renderPublic(){
  const total=tickets.length, done=tickets.filter(t=>t.status==='Selesai').length, proc=tickets.filter(t=>t.status==='Diproses').length;
  const stats=[
    ['Total laporan',total,'inbox','bg-primary text-white','text-white/70'],
    ['Sudah beres',done,'task_alt','bg-[#dcfce7] text-[#14532d]','text-[#14532d]/70'],
    ['Lagi dikerjakan',proc,'autorenew','bg-[#fee2e2] text-primary','text-primary/70'],
    ['Dinas terhubung',new Set(CATS.map(c=>c.agency)).size,'account_balance','bg-tertiary-fixed text-primary','text-primary/70'],
    ['Kategori',CATS.length,'category','bg-white text-primary shadow-sm','text-on-surface-variant']
  ];
  $('publicStats').innerHTML=stats.map((s,i)=>`<div class="${s[3]} rounded-3xl p-5 tilt ${i===4?'col-span-2 md:col-span-1':''}">
    <span class="material-symbols-outlined opacity-80">${s[2]}</span>
    <p class="mt-3 text-[40px] leading-none md:text-[48px] font-black tracking-tight" data-count="${s[1]}">0</p>
    <p class="mt-2 text-body-sm ${s[4]}">${s[0]}</p></div>`).join('');
  document.querySelectorAll('#publicStats [data-count]').forEach(el=>countUp(el, +el.dataset.count));
  countUp($('heroCount'), total);

  $('catBento').innerHTML=CATS.map(c=>{ const st=CAT_STYLE[c.id]||{img:'',bg:'bg-white',chip:'bg-surface-container-low text-primary',tag:''};
    return `<a href="login.html?mode=register" class="group ${st.bg} rounded-[28px] overflow-hidden shadow-sm tilt flex flex-col">
      <div class="relative aspect-video w-full overflow-hidden bg-surface-container">
        <img src="${st.img}" alt="${esc(c.name)}" loading="lazy" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105">
        <div class="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent"></div>
        <span class="absolute top-3 left-3 bg-white/90 backdrop-blur text-primary rounded-full px-3 py-1 text-[11px] font-bold tracking-wide shadow-sm">${st.tag}</span>
        <span class="absolute top-3 right-3 w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center shadow-md transition-transform group-hover:rotate-45"><span class="material-symbols-outlined" style="font-size:20px">arrow_outward</span></span>
      </div>
      <div class="p-5 sm:p-6 flex-1 flex flex-col justify-between">
        <div>
          <h3 class="text-xl sm:text-2xl font-black tracking-tight text-primary">${c.name}</h3>
          <p class="mt-1.5 text-body-sm text-on-surface-variant">${c.ex}</p>
        </div>
        <span class="mt-4 inline-flex items-center gap-1.5 ${st.chip} rounded-full px-3 py-1.5 text-caption font-semibold w-fit"><span class="material-symbols-outlined" style="font-size:14px">account_balance</span>${c.agency}</span>
      </div></a>`; }).join('');
  firstRender = false;
}

function trackTicket(){
  let v=$('trackInput').value.trim().toUpperCase(); if(!v.startsWith('#')) v='#'+v;
  const t=tickets.find(x=>x.id===v), r=$('trackResult');
  if(!t){ r.innerHTML=`<div class="anim-in flex items-center gap-2 text-error"><span class="material-symbols-outlined" style="font-size:18px">search_off</span><span>Tiket ${mono(esc(v))} nggak ketemu. Cek lagi ya.</span></div>`; toast('Tiket tidak ditemukan','error'); return; }
  const last=t.history[t.history.length-1];
  const stage={'Diajukan':1,'Menunggu Verifikasi':1,'Perlu Perbaikan':1,'Menunggu Penanganan':2,'Diproses':3,'Selesai':4,'Ditolak':0}[t.status]||1;
  const steps=['Dikirim','Verifikasi','Dikerjakan','Beres'];
  r.innerHTML=`<div class="anim-in space-y-2.5"><div class="flex justify-between items-center gap-2"><button type="button" title="Salin nomor tiket" class="font-mono text-on-surface font-semibold flex items-center gap-1 hover:text-secondary" onclick="copyText('${t.id}')">${t.id}<span class="material-symbols-outlined" style="font-size:14px">content_copy</span></button>${badge(t.status)}</div><p class="text-on-surface text-label-md">${esc(t.title)}</p><p class="text-caption">Tujuan: <strong class="text-primary">${t.agency}</strong></p>
  ${stage?`<div class="grid grid-cols-4 gap-1 pt-1">${steps.map((s,i)=>`<div><div class="h-2 rounded-full ${i<stage?'bg-secondary':'bg-surface-container-highest'}"></div><p class="text-[10px] mt-1 ${i<stage?'text-primary font-semibold':'text-outline'}">${s}</p></div>`).join('')}</div>`:''}
  <div class="pt-1 border-t border-surface-container-highest/50"><p class="font-mono text-caption text-outline">${last[0]}</p><p class="text-caption text-on-surface">${esc(last[2])}</p></div></div>`;
}

/* ---------- efek halaman ---------- */
const splashStart = performance.now();
function hideSplash(){ const s=$('splash'); if(!s) return; const wait=Math.max(0,650-(performance.now()-splashStart)); setTimeout(()=>s.classList.add('hide'),wait); }
setTimeout(hideSplash, 2500); // pengaman bila server lambat

if('IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }),{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
} else document.querySelectorAll('.reveal').forEach(el=>el.classList.add('in'));

/* navbar: transparan di atas hero, putih saat di-scroll */
function navState(){
  const solid = window.scrollY > 40, pill=$('navPill'), wrap=$('navWrap');
  if(wrap){ wrap.classList.toggle('bg-surface/90', solid); wrap.classList.toggle('backdrop-blur-md', solid); }
  pill.classList.toggle('bg-white/10', !solid); pill.classList.toggle('border-white/15', !solid);
  pill.classList.toggle('bg-white', solid); pill.classList.toggle('border-surface-container', solid); pill.classList.toggle('shadow-md', solid);
  document.querySelectorAll('.nav-txt').forEach(el=>{ el.classList.toggle('text-white',!solid); el.classList.toggle('text-primary',solid); });
  document.querySelectorAll('.nav-dot').forEach(el=>{ el.classList.toggle('text-tertiary-fixed',!solid); el.classList.toggle('text-secondary',solid); });
  document.querySelectorAll('.nav-link').forEach(el=>{
    el.classList.toggle('text-white/80',!solid); el.classList.toggle('hover:text-white',!solid); el.classList.toggle('hover:bg-white/10',!solid);
    el.classList.toggle('text-on-surface-variant',solid); el.classList.toggle('hover:text-primary',solid); el.classList.toggle('hover:bg-surface-container',solid);
  });
}
window.addEventListener('scroll', navState, {passive:true}); navState();

/* init */
if(checkServerMode()) loadDB().then(()=>{ renderPublic(); hideSplash(); }).catch(e=>{ hideSplash(); toast(e.message,'error'); });
else hideSplash();
liveSync(renderPublic);
