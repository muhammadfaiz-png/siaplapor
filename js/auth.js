/* ================= Autentikasi ================= */
checkServerMode();
const st={mode:new URLSearchParams(location.search).get('mode')==='register'?'register':'login',role:'warga',codeSent:false,timer:null};
const DEMO=[
  ['Masyarakat — Dewi','dewi@example.com','Warga1234','warga'],
  ['Admin Pusat (Diskominfo)','197505102000031001','Siap1234!','pusat'],
  ['Admin Dinas PU','198203152008012004','Siap1234!','opd:pu'],
  ['Admin DLH','197911202006042003','Siap1234!','opd:lh'],
  ['Admin Dinas Perkim','197608152003121002','Siap1234!','opd:perkim'],
  ['Petugas Dinas PU','198809122015011002','Siap1234!','petugas:pu'],
  ['Petugas DLH','199001052016011003','Siap1234!','petugas:lh'],
  ['Petugas Dinas Perkim','198512302014011001','Siap1234!','petugas:perkim']
];
$('demoList').innerHTML=DEMO.map((d,i)=>`<button type="button" class="w-full flex justify-between gap-2 text-left px-2 py-1.5 rounded-lg hover:bg-surface-container" onclick="fillDemo(${i})"><span>${d[0]}</span><span class="font-mono text-caption text-outline">${d[1]}</span></button>`).join('')+`<p class="text-caption text-outline pt-2">Kata sandi demo: <span class="font-mono">Warga1234</span> (masyarakat) &middot; <span class="font-mono">Siap1234!</span> (aparatur)</p>`;
function fillDemo(i){ const d=DEMO[i]; st.mode='login'; st.role=d[3]==='warga'?'warga':'aparatur'; render(); if(d[3]==='warga') $('email').value=d[1]; else { $('aparaturRole').value=d[3]; $('nik').value=d[1]; } $('pw').value=d[2]; }

function switchRole(r){ st.role=r; if(r==='aparatur') st.mode='login'; render(); }
function toggleMode(m){ st.mode=m; render(); }
function render(){
  const w=st.role==='warga', reg=st.mode==='register'&&w;
  [['warga',w],['aparatur',!w]].forEach(([k,a])=>$('roleTab-'+k).className='btn !rounded-xl '+(a?'bg-surface-container-lowest text-primary font-semibold shadow-sm':'text-on-surface-variant'));
  $('authTitle').textContent=reg?'Daftar Akun Masyarakat':'Masuk';
  $('authSub').textContent=w?(reg?'Daftar dengan email dan kata sandi, lalu verifikasi kode email.':'Masuk menggunakan email dan kata sandi Anda.'):'Khusus aparatur pemerintah daerah dan petugas lapangan.';
  $('f-aparatur').classList.toggle('hidden-view',w);
  $('f-nik').classList.toggle('hidden-view',w);
  $('f-email').classList.toggle('hidden-view',!w);
  $('codeBtn').classList.toggle('hidden-view',!reg);
  ['f-nama','f-pw2','f-meter'].forEach(id=>$(id).classList.toggle('hidden-view',!reg));
  $('f-code').classList.toggle('hidden-view',!(reg&&st.codeSent));
  $('nikLbl').textContent='NIP'; $('nik').placeholder='18 digit NIP'; $('nik').maxLength=18;
  $('authBtn').textContent=reg?'Verifikasi & Daftar':'Masuk';
  $('authToggle').innerHTML=!w?'':(reg?`Sudah punya akun? <button class="text-secondary font-medium" onclick="toggleMode('login')">Masuk</button>`:`Belum punya akun? <button class="text-secondary font-medium" onclick="toggleMode('register')">Daftar</button>`);
  $('demoBox').classList.toggle('hidden-view',reg);
  document.querySelectorAll('#authForm .inp').forEach(i=>i.classList.remove('bad')); document.querySelectorAll('#authForm .err').forEach(e=>e.textContent='');
}
function togglePw(id,btn){ const i=$(id), show=i.type==='password'; i.type=show?'text':'password'; btn.querySelector('span').textContent=show?'visibility_off':'visibility'; }
function pwScore(p){ let s=0; if(p.length>=8)s++; if(/[a-z]/.test(p)&&/[A-Z]/.test(p))s++; if(/\d/.test(p))s++; if(/[^A-Za-z0-9]/.test(p))s++; return s; }
function pwStrength(){
  const p=$('pw').value, s=pwScore(p), cols=['bg-error','bg-tertiary-fixed-dim','bg-secondary-container','bg-secondary'], txt=['Lemah','Cukup','Baik','Kuat'];
  document.querySelectorAll('.pwb').forEach((b,i)=>{ b.className='h-1.5 flex-1 rounded-full pwb '+(i<s?cols[s-1]:'bg-surface-container-high'); });
  $('pwText').textContent='Kekuatan: '+(p?txt[Math.max(s-1,0)]:'-');
}
async function requestCode(){
  if(!fieldErr('email',/^\S+@\S+\.\S+$/.test($('email').value)?'':'Format email tidak valid')) return toast('Masukkan email yang valid terlebih dulu','error');
  const btn=$('codeBtn'); btn.disabled=true; btn.textContent='Mengirim...';
  try{
    const r=await API('POST','/api/auth/request-code',{email:$('email').value.trim()});
    st.codeSent=true; render();
    $('codeHint').textContent=`Kode 6 digit dikirim ke ${$('email').value.trim()}. Berlaku 10 menit.`;
    const box=$('devInbox');
    if(r.mode==='dev'){ box.classList.remove('hidden-view'); box.innerHTML=`<p class="font-semibold flex items-center gap-1"><span class="material-symbols-outlined" style="font-size:16px">drafts</span>Kotak Masuk Simulasi</p><p class="mt-1">SMTP belum dikonfigurasi, jadi email tidak benar-benar terkirim. Kode Anda: <span class="font-mono font-bold text-title-md">${r.devCode}</span></p><p class="text-caption mt-1">Isi <span class="font-mono">.env</span> (lihat <span class="font-mono">.env.example</span>) untuk mengirim email sungguhan.</p>`; }
    else box.classList.add('hidden-view');
    toast(r.mode==='dev'?'Kode dibuat (mode simulasi)':'Kode verifikasi dikirim ke email','info'); $('code').focus();
    let n=30; clearInterval(st.timer); st.timer=setInterval(()=>{ n--; if(n<=0){ clearInterval(st.timer); btn.disabled=false; btn.textContent='Kirim Ulang'; } else btn.textContent=`Kirim ulang (${n})`; },1000); btn.textContent='Kirim ulang (30)';
  }catch(e){ btn.disabled=false; btn.textContent=st.codeSent?'Kirim Ulang':'Kirim Kode'; fieldErr('email',e.message); toast(e.message,'error'); }
}

async function submitAuth(){
  const w=st.role==='warga', reg=st.mode==='register'&&w; let ok=true;
  if(reg){
    ok&=fieldErr('nama',$('nama').value.trim().length>=3?'':'Nama wajib diisi');
    ok&=fieldErr('email',/^\S+@\S+\.\S+$/.test($('email').value)?'':'Format email tidak valid');
    ok&=fieldErr('pw',$('pw').value.length>=8?'':'Kata sandi minimal 8 karakter');
    if(ok&&pwScore($('pw').value)<2) ok=fieldErr('pw','Kata sandi terlalu lemah (gunakan huruf besar/kecil & angka)');
    ok&=fieldErr('pw2',$('pw2').value===$('pw').value?'':'Kata sandi tidak sama');
    if(!st.codeSent){ ok=false; fieldErr('email','Klik "Kirim Kode" untuk verifikasi email'); }
    else ok&=fieldErr('code',/^\d{6}$/.test($('code').value)?'':'Masukkan 6 digit kode dari email');
  } else {
    if(w) ok&=fieldErr('email',/^\S+@\S+\.\S+$/.test($('email').value)?'':'Format email tidak valid');
    else ok&=fieldErr('nik',/^\d{6,18}$/.test($('nik').value)?'':'NIP tidak valid');
    ok&=fieldErr('pw',$('pw').value?'':'Kata sandi wajib diisi');
  }
  if(!ok) return toast('Periksa kembali isian formulir','error');
  const btn=$('authBtn'); btn.disabled=true; const label=btn.textContent; btn.textContent='Memproses...';
  try{
    if(reg){
      await API('POST','/api/auth/register',{nama:$('nama').value,email:$('email').value.trim(),password:$('pw').value,code:$('code').value});
      toast('Registrasi berhasil. Silakan masuk.'); const em=$('email').value.trim(); st.mode='login'; st.codeSent=false; render(); $('email').value=em; $('pw').value='';
    } else {
      const payload=w?{email:$('email').value.trim(),password:$('pw').value,as:'warga'}:{nik:$('nik').value,password:$('pw').value,as:$('aparaturRole').value};
      const u=await API('POST','/api/auth/login',payload);
      sessionStorage.setItem('siap_user',JSON.stringify(u)); toast('Selamat datang, '+u.nama);
      setTimeout(()=>location.href=u.role==='petugas'?'petugas.html':'dashboard.html',400);
    }
  }catch(e){ toast(e.message,'error'); if(/kode/i.test(e.message)) fieldErr('code',e.message); }
  btn.disabled=false; btn.textContent=label;
}
render();
