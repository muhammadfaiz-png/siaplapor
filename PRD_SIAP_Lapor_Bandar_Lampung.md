# PRODUCT REQUIREMENTS DOCUMENT (PRD)

## SIAP Lapor Bandar Lampung

### Sistem Informasi Aspirasi dan Pengaduan Masyarakat Berbasis Web

  -----------------------------------------------------------------------
  Informasi                           Keterangan
  ----------------------------------- -----------------------------------
  Nama Produk                         SIAP Lapor Bandar Lampung

  Kepanjangan                         Sistem Informasi Aspirasi dan
                                      Pengaduan

  Jenis Produk                        Sistem informasi berbasis web

  Domain                              Pemerintahan / pelayanan publik

  Versi Dokumen                       1.0

  Status                              Rancangan awal untuk proyek
                                      akademik

  Target Pengguna                     Masyarakat, admin pusat, admin
                                      perangkat daerah, petugas lapangan

  Kompleksitas                        Menengah

  Teknologi Utama                     Python, Django, PostgreSQL
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 1. Pendahuluan

### 1.1 Latar Belakang

Masyarakat membutuhkan sarana yang mudah digunakan untuk menyampaikan
aspirasi dan pengaduan mengenai kondisi maupun pelayanan publik di
lingkungan tempat tinggalnya. Pengaduan dapat berkaitan dengan kerusakan
jalan, saluran drainase, sampah, kemacetan, fasilitas pendidikan,
fasilitas kesehatan, penerangan jalan, dan pelayanan administrasi.

Dalam proses penanganan pengaduan, laporan perlu dicatat, diverifikasi,
diteruskan kepada instansi yang berwenang, dan dipantau hingga selesai.
Apabila proses tersebut tidak dikelola secara terstruktur, masyarakat
dapat mengalami kesulitan mengetahui perkembangan laporannya, sedangkan
pengelola kesulitan memantau pembagian dan tindak lanjut laporan.

SIAP Lapor Bandar Lampung dirancang sebagai prototipe sistem informasi
berbasis web yang membantu masyarakat mengirimkan pengaduan serta
membantu pengelola mengklasifikasikan dan mendistribusikan laporan
kepada perangkat daerah terkait. Sistem menyediakan nomor tiket,
pemantauan status, riwayat tindak lanjut, dan dashboard monitoring.

Sistem ini merupakan rancangan akademik. Keberadaan dan kewenangan kanal
pengaduan resmi Pemerintah Kota Bandar Lampung, termasuk SP4N-LAPOR!,
perlu diperhatikan. SIAP Lapor tidak dinyatakan sebagai sistem resmi
pemerintah, tidak mengklaim menggantikan kanal yang telah tersedia, dan
tidak mengklaim telah terintegrasi dengan layanan pemerintah.

### 1.2 Tujuan Produk

1.  Menyediakan sarana digital bagi masyarakat untuk menyampaikan
    pengaduan.
2.  Mempermudah pengelompokan laporan berdasarkan kategori.
3.  Membantu mengarahkan laporan kepada perangkat daerah yang sesuai
    melalui aturan pemetaan.
4.  Memudahkan perangkat daerah dan petugas memperbarui tindak lanjut
    laporan.
5.  Memberikan informasi perkembangan laporan kepada pelapor.
6.  Menyediakan data dan statistik untuk pemantauan pengaduan.

### 1.3 Sasaran Produk

-   Masyarakat dapat mengirim dan memantau pengaduan secara daring.
-   Admin pusat dapat memverifikasi serta mengatur distribusi laporan.
-   Admin perangkat daerah dapat mengelola laporan yang menjadi tanggung
    jawab instansinya.
-   Petugas lapangan dapat menerima penugasan dan mengirimkan hasil
    tindak lanjut.
-   Pengelola dapat melihat statistik pengaduan berdasarkan kategori,
    wilayah, status, dan perangkat daerah.

### 1.4 Definisi Istilah

  -----------------------------------------------------------------------
  Istilah                             Definisi
  ----------------------------------- -----------------------------------
  Pengaduan                           Informasi dari masyarakat mengenai
                                      masalah atau kondisi yang perlu
                                      ditindaklanjuti

  Pelapor                             Pengguna masyarakat yang
                                      mengirimkan pengaduan

  Tiket                               Nomor identitas unik untuk melacak
                                      satu pengaduan

  Admin pusat                         Pengelola utama sistem yang
                                      memverifikasi dan mengawasi
                                      distribusi laporan

  Admin perangkat daerah              Pengelola laporan pada instansi
                                      terkait

  Petugas lapangan                    Pengguna yang ditugaskan untuk
                                      melakukan pemeriksaan atau tindak
                                      lanjut

  Klasifikasi                         Pengelompokan laporan berdasarkan
                                      kategori yang dipilih atau hasil
                                      verifikasi

  Distribusi otomatis                 Pengarahan laporan ke instansi
                                      berdasarkan aturan pemetaan
                                      kategori

  Perangkat daerah                    Organisasi atau instansi pemerintah
                                      daerah yang berkaitan dengan
                                      penanganan laporan
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 2. Deskripsi Produk

### 2.1 Gambaran Umum

SIAP Lapor Bandar Lampung merupakan aplikasi web yang memungkinkan
masyarakat membuat pengaduan dengan mengisi judul, kategori, deskripsi,
lokasi, dan bukti foto. Setelah dikirim, sistem membuat nomor tiket dan
menentukan perangkat daerah tujuan berdasarkan tabel pemetaan kategori.

Admin pusat dapat memeriksa laporan dan memperbaiki kategori atau tujuan
instansi apabila diperlukan. Admin perangkat daerah mengelola laporan
yang diterima dan dapat menugaskan petugas lapangan. Petugas memperbarui
progres serta mengunggah bukti tindak lanjut. Masyarakat dapat melihat
status dan riwayat laporan melalui akun masing-masing.

### 2.2 Nilai Utama Produk

-   **Mudah diakses:** dapat digunakan melalui browser pada komputer
    maupun ponsel.
-   **Terstruktur:** laporan memiliki kategori, lokasi, tiket, dan
    riwayat status.
-   **Terarah:** laporan dipetakan ke instansi berdasarkan aturan yang
    dapat dikelola.
-   **Transparan:** pelapor dapat memantau perkembangan laporan.
-   **Terukur:** dashboard menyajikan ringkasan data pengaduan.

### 2.3 Batasan Konsep

Klasifikasi dan distribusi otomatis pada versi awal menggunakan metode
berbasis aturan (*rule-based*), bukan kecerdasan buatan. Sistem
menggunakan kategori yang dipilih pelapor dan tabel pemetaan kategori ke
perangkat daerah. Admin pusat tetap dapat melakukan koreksi. Jika
kategori belum memiliki pemetaan, laporan masuk ke antrean pemeriksaan
admin pusat.

------------------------------------------------------------------------

## 3. Ruang Lingkup Produk

### 3.1 Fitur yang Termasuk

1.  Registrasi, login, dan logout pengguna.
2.  Pengelolaan profil masyarakat.
3.  Pengiriman pengaduan.
4.  Unggah foto pendukung.
5.  Pemilihan kategori dan pengisian lokasi.
6.  Pembuatan nomor tiket secara otomatis.
7.  Klasifikasi dan distribusi laporan berbasis aturan.
8.  Verifikasi laporan oleh admin pusat.
9.  Pengelolaan laporan oleh admin perangkat daerah.
10. Penugasan laporan kepada petugas lapangan.
11. Pembaruan status dan catatan tindak lanjut.
12. Riwayat perubahan status.
13. Pelacakan pengaduan oleh masyarakat.
14. Dashboard dan statistik pengaduan.
15. Pengelolaan kategori, wilayah, dan pemetaan instansi.
16. Laporan atau rekapitulasi data sederhana.

### 3.2 Fitur di Luar Ruang Lingkup Versi Awal

-   Klasifikasi menggunakan AI atau pemrosesan bahasa alami.
-   Integrasi langsung dengan SP4N-LAPOR! atau sistem internal
    pemerintah.
-   Integrasi WhatsApp API, SMS gateway, atau notifikasi berbayar.
-   Aplikasi native Android dan iOS.
-   Pembayaran atau transaksi keuangan.
-   Pelacakan lokasi petugas secara real-time.
-   Tanda tangan elektronik dan integrasi identitas kependudukan.
-   Penjaminan bahwa laporan benar-benar ditangani oleh instansi
    pemerintah.

------------------------------------------------------------------------

## 4. Pengguna dan Hak Akses

Sistem memiliki empat jenis peran utama.

### 4.1 Masyarakat

-   Membuat akun dan login.
-   Mengubah data profil.
-   Mengirim pengaduan.
-   Melihat daftar pengaduan milik sendiri.
-   Melihat nomor tiket, status, dan riwayat tindak lanjut.
-   Melihat catatan atau permintaan perbaikan dari admin.
-   Melengkapi laporan apabila diminta.

### 4.2 Admin Pusat

Dalam rancangan akademik ini, Diskominfo Kota Bandar Lampung dapat
dijadikan contoh calon pengelola pusat. Penetapan tersebut hanya asumsi
desain dan harus divalidasi kepada pihak berwenang sebelum dianggap
sebagai pembagian tugas resmi.

-   Melihat seluruh laporan.
-   Memverifikasi laporan.
-   Mengubah kategori atau tujuan instansi.
-   Mengelola data pengguna dan peran.
-   Mengelola kategori, wilayah, serta pemetaan instansi.
-   Melihat dashboard keseluruhan.
-   Melihat riwayat aktivitas dan rekapitulasi.
-   Mengembalikan laporan untuk dilengkapi atau menolak laporan dengan
    alasan yang jelas.

### 4.3 Admin Perangkat Daerah

-   Melihat laporan yang didistribusikan kepada instansinya.
-   Memeriksa detail dan lokasi laporan.
-   Menugaskan laporan kepada petugas lapangan.
-   Memperbarui status penanganan sesuai kewenangan.
-   Menambahkan catatan tindak lanjut.
-   Memeriksa bukti penyelesaian.
-   Melihat statistik laporan instansinya.

### 4.4 Petugas Lapangan

-   Melihat daftar tugas yang diberikan.
-   Melihat detail laporan dan lokasi.
-   Memperbarui progres pekerjaan.
-   Menambahkan catatan pemeriksaan.
-   Mengunggah foto bukti tindak lanjut.
-   Mengirim hasil pekerjaan kepada admin perangkat daerah.

### 4.5 Matriks Hak Akses

  Fitur                             Masyarakat   Admin Pusat   Admin Perangkat Daerah             Petugas
  ------------------------------- ------------ ------------- ------------------------ -------------------
  Mengirim pengaduan                        Ya         Tidak                    Tidak               Tidak
  Melihat laporan sendiri                   Ya            Ya                    Tidak   Penugasan sendiri
  Melihat seluruh laporan                Tidak            Ya                    Tidak               Tidak
  Verifikasi laporan                     Tidak            Ya                 Terbatas               Tidak
  Mengubah pemetaan instansi             Tidak            Ya                    Tidak               Tidak
  Mengelola laporan instansi             Tidak            Ya                       Ya   Penugasan sendiri
  Menugaskan petugas                     Tidak      Opsional                       Ya               Tidak
  Memperbarui progres tugas              Tidak         Tidak                       Ya                  Ya
  Melihat dashboard keseluruhan          Tidak            Ya                    Tidak               Tidak
  Melihat dashboard instansi             Tidak            Ya                       Ya               Tidak

Akses harus diperiksa di sisi server pada setiap permintaan, bukan hanya
dengan menyembunyikan tombol atau menu pada tampilan.

------------------------------------------------------------------------

## 5. Kebutuhan Fungsional

  -----------------------------------------------------------------------
  ID                Kebutuhan         Deskripsi         Prioritas
  ----------------- ----------------- ----------------- -----------------
  FR-01             Registrasi        Masyarakat dapat  Must
                    pengguna          membuat akun      
                                      dengan data yang  
                                      diperlukan        

  FR-02             Autentikasi       Pengguna dapat    Must
                                      login dan logout  
                                      secara aman       

  FR-03             Pengelolaan       Pengguna dapat    Should
                    profil            melihat dan       
                                      memperbarui       
                                      profil            

  FR-04             Pengiriman        Masyarakat dapat  Must
                    pengaduan         mengirim laporan  
                                      dengan judul,     
                                      kategori,         
                                      deskripsi, dan    
                                      lokasi            

  FR-05             Unggah bukti      Masyarakat dapat  Must
                                      melampirkan foto  
                                      sesuai batas      
                                      format dan ukuran 

  FR-06             Nomor tiket       Sistem            Must
                                      menghasilkan      
                                      nomor tiket unik  
                                      untuk setiap      
                                      laporan           

  FR-07             Klasifikasi       Sistem            Must
                    laporan           mengelompokkan    
                                      laporan           
                                      berdasarkan       
                                      kategori yang     
                                      dipilih dan hasil 
                                      verifikasi        

  FR-08             Distribusi        Sistem menentukan Must
                    otomatis          instansi tujuan   
                                      dari tabel        
                                      pemetaan kategori 

  FR-09             Verifikasi admin  Admin pusat dapat Must
                    pusat             menyetujui,       
                                      mengoreksi,       
                                      meminta           
                                      perbaikan, atau   
                                      menolak laporan   
                                      disertai alasan   

  FR-10             Pengelolaan       Admin perangkat   Must
                    instansi          daerah dapat      
                                      mengelola laporan 
                                      yang ditujukan    
                                      kepada            
                                      instansinya       

  FR-11             Penugasan petugas Admin perangkat   Should
                                      daerah dapat      
                                      menugaskan        
                                      laporan kepada    
                                      petugas           

  FR-12             Pembaruan status  Admin atau        Must
                                      petugas berwenang 
                                      dapat memperbarui 
                                      status laporan    

  FR-13             Riwayat laporan   Sistem menyimpan  Must
                                      riwayat status,   
                                      waktu, pengguna,  
                                      dan catatan       

  FR-14             Pelacakan laporan Masyarakat dapat  Must
                                      melihat           
                                      perkembangan      
                                      laporan miliknya  

  FR-15             Dashboard         Admin dapat       Should
                                      melihat statistik 
                                      dan filter data   
                                      laporan           

  FR-16             Rekapitulasi      Admin dapat       Could
                                      menghasilkan      
                                      rekap laporan     
                                      berdasarkan       
                                      periode dan       
                                      filter            

  FR-17             Manajemen         Admin pusat dapat Should
                    kategori          mengelola         
                                      kategori          
                                      pengaduan         

  FR-18             Manajemen         Admin pusat dapat Must
                    pemetaan          mengatur hubungan 
                                      kategori dengan   
                                      instansi          
  -----------------------------------------------------------------------

### 5.1 Aturan Validasi Pengaduan

-   Judul wajib diisi.
-   Kategori wajib dipilih.
-   Deskripsi wajib diisi dengan panjang minimum yang ditetapkan saat
    implementasi.
-   Lokasi atau alamat kejadian wajib diisi.
-   Kecamatan dan kelurahan dipilih jika tersedia dalam data wilayah.
-   Foto bersifat wajib atau opsional sesuai keputusan implementasi;
    rancangan awal menyarankan opsional dengan batas jumlah dan ukuran.
-   File yang diterima hanya format gambar yang diizinkan, misalnya JPG,
    JPEG, atau PNG.
-   Sistem memeriksa ekstensi, MIME type, ukuran, dan isi file sejauh
    dapat dilakukan.
-   Pengguna hanya dapat melihat dan mengelola laporan miliknya sendiri.

------------------------------------------------------------------------

## 6. Kategori Pengaduan dan Pemetaan Perangkat Daerah

Pemetaan berikut merupakan contoh awal untuk kebutuhan prototipe. Nama
instansi, nomenklatur, dan kewenangan penanganan setiap jenis laporan
harus diperiksa kembali berdasarkan struktur organisasi dan pembagian
urusan Pemerintah Kota Bandar Lampung yang berlaku.

  -----------------------------------------------------------------------
  Kategori                Contoh Permasalahan     Calon Instansi Tujuan
  ----------------------- ----------------------- -----------------------
  Infrastruktur jalan     Jalan berlubang, jalan  Dinas Pekerjaan Umum
                          rusak                   dan Penataan Ruang
                                                  (PUPR)

  Drainase                Saluran tersumbat,      Dinas PUPR atau
                          genangan                instansi terkait sesuai
                                                  kewenangan

  Persampahan dan         Sampah menumpuk,        Dinas Lingkungan Hidup
  lingkungan              pencemaran              

  Lalu lintas             Kemacetan, rambu atau   Dinas Perhubungan
                          fasilitas lalu lintas   

  Pendidikan              Kerusakan fasilitas     Dinas Pendidikan
                          sekolah negeri          

  Kesehatan               Permasalahan fasilitas  Dinas Kesehatan atau
                          kesehatan daerah        pengelola fasilitas
                                                  terkait

  Penerangan jalan        Lampu penerangan jalan  Instansi pengelola PJU
                          umum mati               sesuai pembagian
                                                  kewenangan

  Administrasi wilayah    Pelayanan administrasi  Kecamatan atau
                          kecamatan/kelurahan     kelurahan terkait
  -----------------------------------------------------------------------

### 6.1 Mekanisme Pemetaan

1.  Masyarakat memilih kategori saat membuat laporan.
2.  Sistem membaca tabel pemetaan kategori dan instansi.
3.  Jika pemetaan tersedia, sistem mengisi instansi tujuan awal secara
    otomatis.
4.  Laporan masuk ke antrean verifikasi admin pusat.
5.  Admin pusat memeriksa kategori, isi laporan, dan instansi tujuan.
6.  Admin pusat dapat mempertahankan atau mengubah tujuan dengan alasan.
7.  Setelah diverifikasi, laporan diteruskan ke admin perangkat daerah
    yang dituju.
8.  Jika pemetaan belum tersedia, laporan masuk ke antrean admin pusat
    untuk ditentukan secara manual.

### 6.2 Prinsip Penting

Distribusi otomatis hanya merupakan rekomendasi awal berdasarkan aturan
yang telah dimasukkan ke sistem. Sistem tidak boleh menyatakan bahwa
suatu instansi telah menerima atau menyetujui laporan sebelum status
penerimaan tersebut benar-benar dicatat oleh pengguna berwenang.

------------------------------------------------------------------------

## 7. Alur Proses Bisnis

### 7.1 Alur Pengaduan Masyarakat

1.  Masyarakat membuka website SIAP Lapor.
2.  Masyarakat melakukan registrasi atau login.
3.  Masyarakat memilih menu Buat Pengaduan.
4.  Masyarakat mengisi judul, kategori, deskripsi, lokasi, wilayah, dan
    foto jika tersedia.
5.  Masyarakat mengirim laporan.
6.  Sistem memvalidasi data dan membuat nomor tiket.
7.  Sistem menentukan calon instansi tujuan berdasarkan tabel pemetaan.
8.  Laporan masuk ke antrean verifikasi admin pusat.
9.  Admin pusat memeriksa laporan.
10. Admin pusat menyetujui, mengoreksi, meminta perbaikan, atau menolak
    laporan dengan alasan.
11. Laporan yang disetujui diteruskan ke admin perangkat daerah.
12. Admin perangkat daerah memeriksa dan dapat menugaskan petugas.
13. Petugas melakukan pemeriksaan atau tindak lanjut.
14. Petugas memperbarui progres dan mengunggah bukti.
15. Admin perangkat daerah memeriksa hasil dan memperbarui status
    menjadi selesai apabila memenuhi ketentuan.
16. Masyarakat melihat status dan riwayat melalui nomor tiket atau
    dashboard akun.

### 7.2 Alur Jika Laporan Perlu Diperbaiki

1.  Admin pusat memilih status Perlu Perbaikan.
2.  Admin mengisi alasan atau informasi yang harus dilengkapi.
3.  Sistem menyimpan catatan dan menginformasikan status tersebut pada
    dashboard pelapor.
4.  Masyarakat memperbaiki data dan mengirim ulang.
5.  Laporan kembali ke antrean verifikasi.

### 7.3 Alur Jika Laporan Ditolak

1.  Admin memilih status Ditolak.
2.  Admin wajib mengisi alasan penolakan.
3.  Sistem menyimpan alasan, waktu, dan pengguna yang melakukan
    perubahan.
4.  Masyarakat dapat melihat alasan penolakan pada detail laporan.

------------------------------------------------------------------------

## 8. Status Pengaduan

  -----------------------------------------------------------------------
  Status                              Penjelasan
  ----------------------------------- -----------------------------------
  Diajukan                            Laporan berhasil dikirim oleh
                                      masyarakat

  Menunggu Verifikasi                 Laporan menunggu pemeriksaan admin
                                      pusat

  Perlu Perbaikan                     Pelapor diminta melengkapi atau
                                      memperbaiki informasi

  Ditolak                             Laporan tidak dapat diproses dengan
                                      alasan yang dicatat

  Menunggu Penanganan                 Laporan telah diverifikasi dan
                                      diteruskan ke instansi tujuan

  Diproses                            Instansi atau petugas sedang
                                      melakukan tindak lanjut

  Selesai                             Penanganan dinyatakan selesai dan
                                      hasilnya dicatat
  -----------------------------------------------------------------------

Perubahan status harus mengikuti alur yang ditetapkan. Setiap perubahan
disimpan dalam tabel riwayat status, termasuk status sebelumnya, status
baru, waktu perubahan, pengguna, dan catatan. Status selesai tidak boleh
menghapus riwayat proses sebelumnya.

------------------------------------------------------------------------

## 9. Kebutuhan Nonfungsional

### 9.1 Keamanan

1.  Menggunakan autentikasi dan pengelolaan sesi Django.
2.  Menggunakan mekanisme hashing password bawaan Django.
3.  Menerapkan pembatasan akses berdasarkan peran dan kepemilikan data.
4.  Mengaktifkan perlindungan CSRF pada formulir yang relevan.
5.  Menggunakan ORM Django dan validasi input untuk mengurangi risiko
    SQL injection.
6.  Memanfaatkan autoescaping template Django untuk membantu mengurangi
    risiko XSS.
7.  Memvalidasi file unggahan, termasuk jenis, ukuran, dan nama file.
8.  Menyimpan `SECRET_KEY` dan kredensial database di environment
    variable, bukan di repository.
9.  Menggunakan HTTPS saat sistem dipasang di server publik.
10. Menonaktifkan `DEBUG` pada lingkungan produksi dan mengatur
    `ALLOWED_HOSTS`.
11. Memperbarui dependensi dan framework secara berkala.
12. Membuat pencadangan database secara teratur.

Keamanan tidak otomatis terjamin hanya karena menggunakan Django.
Konfigurasi, implementasi hak akses, validasi, pengelolaan server, dan
pemeliharaan tetap harus dilakukan dengan benar.

### 9.2 Kinerja

-   Halaman utama dan dashboard harus memiliki waktu muat yang wajar
    pada koneksi internet umum.
-   Daftar laporan menggunakan pagination.
-   Filter dan pencarian tidak boleh memuat seluruh data sekaligus.
-   Query database perlu dirancang secara efisien.
-   Ukuran gambar unggahan dibatasi dan gambar dapat dikompresi sebelum
    ditampilkan.

### 9.3 Kemudahan Penggunaan

-   Antarmuka menggunakan Bahasa Indonesia.
-   Navigasi dibuat konsisten dan mudah dipahami.
-   Formulir menampilkan petunjuk dan pesan kesalahan yang jelas.
-   Tampilan responsif untuk desktop dan perangkat seluler.
-   Status laporan menggunakan label yang mudah dibedakan dan disertai
    teks.

### 9.4 Keandalan dan Pemeliharaan

-   Sistem menampilkan pesan kesalahan yang tidak membocorkan informasi
    teknis sensitif.
-   Perubahan status dan tindakan penting tercatat.
-   Database memiliki prosedur backup dan pemulihan.
-   Struktur kode dipisahkan berdasarkan aplikasi atau modul Django agar
    mudah dikembangkan.

------------------------------------------------------------------------

## 10. Rancangan Data dan Database

Database menggunakan PostgreSQL. Rancangan tabel berikut merupakan model
awal dan dapat disesuaikan saat tahap analisis serta implementasi.

### 10.1 Tabel `users`

  Kolom         Tipe Data               Keterangan
  ------------- ----------------------- ------------------------------------
  id            BIGSERIAL / PK          ID pengguna
  username      VARCHAR                 Nama pengguna
  email         VARCHAR                 Email pengguna
  password      VARCHAR                 Password hash yang dikelola Django
  full_name     VARCHAR                 Nama lengkap
  phone         VARCHAR                 Nomor telepon
  role          VARCHAR / FK            Peran pengguna
  agency_id     BIGINT / FK, nullable   Instansi pengguna jika relevan
  is_active     BOOLEAN                 Status akun
  date_joined   TIMESTAMP               Tanggal pendaftaran

Implementasi sebaiknya menggunakan Django Authentication dan custom user
model sejak awal apabila memerlukan field tambahan atau hubungan khusus.

### 10.2 Tabel `agencies`

  Kolom         Tipe Data        Keterangan
  ------------- ---------------- -----------------------
  id            BIGSERIAL / PK   ID instansi
  agency_name   VARCHAR          Nama perangkat daerah
  description   TEXT             Keterangan instansi
  is_active     BOOLEAN          Status instansi

### 10.3 Tabel `categories`

  Kolom           Tipe Data        Keterangan
  --------------- ---------------- --------------------
  id              BIGSERIAL / PK   ID kategori
  category_name   VARCHAR          Nama kategori
  description     TEXT             Deskripsi kategori
  is_active       BOOLEAN          Status kategori

### 10.4 Tabel `category_agency_mappings`

  Kolom         Tipe Data        Keterangan
  ------------- ---------------- --------------------
  id            BIGSERIAL / PK   ID pemetaan
  category_id   BIGINT / FK      Kategori pengaduan
  agency_id     BIGINT / FK      Instansi tujuan
  is_active     BOOLEAN          Status pemetaan
  created_at    TIMESTAMP        Waktu pembuatan

Pemetaan dapat dikembangkan menjadi satu kategori ke beberapa instansi
jika hasil validasi proses bisnis membutuhkannya.

### 10.5 Tabel `regions`

  Kolom           Tipe Data        Keterangan
  --------------- ---------------- ---------------------
  id              BIGSERIAL / PK   ID wilayah
  district_name   VARCHAR          Nama kecamatan
  village_name    VARCHAR          Nama kelurahan
  is_active       BOOLEAN          Status data wilayah

### 10.6 Tabel `complaints`

  Kolom             Tipe Data               Keterangan
  ----------------- ----------------------- ----------------------------------
  id                BIGSERIAL / PK          ID pengaduan
  ticket_number     VARCHAR, UNIQUE         Nomor tiket
  user_id           BIGINT / FK             Pelapor
  category_id       BIGINT / FK             Kategori laporan
  agency_id         BIGINT / FK, nullable   Instansi tujuan
  region_id         BIGINT / FK, nullable   Wilayah
  title             VARCHAR                 Judul pengaduan
  description       TEXT                    Isi pengaduan
  location_detail   TEXT                    Alamat atau detail lokasi
  latitude          DECIMAL, nullable       Koordinat lintang jika digunakan
  longitude         DECIMAL, nullable       Koordinat bujur jika digunakan
  status            VARCHAR                 Status terkini
  created_at        TIMESTAMP               Waktu pengajuan
  updated_at        TIMESTAMP               Waktu pembaruan

### 10.7 Tabel `complaint_attachments`

  Kolom           Tipe Data        Keterangan
  --------------- ---------------- --------------------------------
  id              BIGSERIAL / PK   ID lampiran
  complaint_id    BIGINT / FK      Pengaduan terkait
  file_path       VARCHAR          Lokasi penyimpanan file
  original_name   VARCHAR          Nama asli file untuk referensi
  uploaded_at     TIMESTAMP        Waktu unggah

### 10.8 Tabel `complaint_assignments`

  Kolom          Tipe Data        Keterangan
  -------------- ---------------- -------------------------
  id             BIGSERIAL / PK   ID penugasan
  complaint_id   BIGINT / FK      Pengaduan terkait
  officer_id     BIGINT / FK      Petugas yang ditugaskan
  assigned_by    BIGINT / FK      Admin pemberi tugas
  assigned_at    TIMESTAMP        Waktu penugasan
  notes          TEXT             Catatan penugasan

### 10.9 Tabel `complaint_status_histories`

  Kolom          Tipe Data           Keterangan
  -------------- ------------------- ------------------------
  id             BIGSERIAL / PK      ID riwayat
  complaint_id   BIGINT / FK         Pengaduan terkait
  old_status     VARCHAR, nullable   Status sebelumnya
  new_status     VARCHAR             Status baru
  changed_by     BIGINT / FK         Pengguna yang mengubah
  notes          TEXT                Catatan perubahan
  changed_at     TIMESTAMP           Waktu perubahan

### 10.10 Tabel `activity_logs`

  Kolom         Tipe Data               Keterangan
  ------------- ----------------------- ------------------
  id            BIGSERIAL / PK          ID aktivitas
  user_id       BIGINT / FK, nullable   Pengguna pelaku
  action        VARCHAR                 Jenis aktivitas
  entity_type   VARCHAR                 Jenis objek
  entity_id     BIGINT                  ID objek terkait
  created_at    TIMESTAMP               Waktu aktivitas

Log aktivitas harus dirancang agar tidak menyimpan password, token, atau
data rahasia lainnya.

### 10.11 Relasi Utama

-   Satu pengguna masyarakat dapat memiliki banyak pengaduan.
-   Satu kategori dapat memiliki satu atau lebih pemetaan instansi.
-   Satu instansi dapat menerima banyak pengaduan.
-   Satu pengaduan dapat memiliki banyak lampiran.
-   Satu pengaduan dapat memiliki banyak riwayat status.
-   Satu pengaduan dapat memiliki satu atau beberapa catatan penugasan
    sesuai kebutuhan.
-   Satu petugas dapat menerima banyak penugasan.
-   Satu instansi dapat memiliki banyak akun admin dan petugas.

------------------------------------------------------------------------

## 11. Rancangan Halaman dan Modul

### 11.1 Halaman Publik

1.  **Beranda**
    -   Identitas dan penjelasan singkat sistem.
    -   Tombol masuk dan daftar.
    -   Petunjuk cara membuat pengaduan.
    -   Informasi kategori pengaduan.
2.  **Tentang Sistem**
    -   Tujuan dan ruang lingkup SIAP Lapor.
    -   Penjelasan bahwa sistem merupakan prototipe akademik.
3.  **Login dan Registrasi**
    -   Formulir autentikasi pengguna.
    -   Validasi data dan pesan kesalahan.

### 11.2 Dashboard Masyarakat

-   Ringkasan jumlah pengaduan.
-   Tombol buat pengaduan.
-   Daftar laporan milik pengguna.
-   Nomor tiket dan status.
-   Detail laporan dan riwayat tindak lanjut.
-   Profil pengguna.

### 11.3 Dashboard Admin Pusat

-   Total pengaduan.
-   Laporan menunggu verifikasi.
-   Laporan sedang diproses.
-   Laporan selesai dan ditolak.
-   Grafik berdasarkan kategori, wilayah, instansi, dan status.
-   Daftar laporan dengan filter.
-   Manajemen kategori, instansi, wilayah, serta pemetaan.
-   Manajemen pengguna dan audit aktivitas.

### 11.4 Dashboard Admin Perangkat Daerah

-   Jumlah laporan instansi.
-   Laporan baru yang perlu diperiksa.
-   Laporan dalam proses dan selesai.
-   Daftar laporan dengan pencarian dan filter.
-   Fitur penugasan petugas.
-   Pembaruan status dan catatan tindak lanjut.

### 11.5 Dashboard Petugas Lapangan

-   Daftar tugas yang ditugaskan.
-   Detail laporan dan lokasi.
-   Formulir pembaruan progres.
-   Formulir catatan pemeriksaan.
-   Unggah bukti tindak lanjut.

------------------------------------------------------------------------

## 12. Teknologi dan Arsitektur Sistem

### 12.1 Teknologi yang Digunakan

  -----------------------------------------------------------------------
  Komponen                Teknologi               Fungsi
  ----------------------- ----------------------- -----------------------
  Bahasa pemrograman      Python                  Logika dan proses
  backend                                         aplikasi

  Framework backend       Django                  Routing, views,
                                                  autentikasi, ORM,
                                                  validasi, dan
                                                  pengelolaan aplikasi

  Database                PostgreSQL              Penyimpanan data
                                                  relasional

  Frontend                HTML5, CSS3, JavaScript Struktur, tampilan, dan
                                                  interaksi halaman

  UI framework            Bootstrap 5             Membantu membuat
                                                  antarmuka responsif

  Template engine         Django Templates        Menampilkan data dari
                                                  backend

  ORM                     Django ORM              Interaksi aplikasi
                                                  dengan database

  Server pengembangan     Django development      Menjalankan aplikasi
                          server                  selama pengembangan

  Server produksi         Gunicorn + reverse      Menjalankan aplikasi
                          proxy                   pada server produksi

  Editor                  Visual Studio Code      Penulisan dan
                                                  pengelolaan kode

  Version control         Git dan GitHub          Pengelolaan versi dan
                                                  kolaborasi

  Desain UI/UX            Figma                   Perancangan antarmuka

  Diagram                 Draw.io                 Pembuatan diagram
                                                  sistem
  -----------------------------------------------------------------------

### 12.2 Alasan Memilih Django

-   Django merupakan framework open-source dan gratis digunakan.
-   Memiliki sistem autentikasi dan pengelolaan pengguna.
-   Menyediakan ORM untuk berinteraksi dengan database.
-   Memiliki perlindungan bawaan untuk beberapa risiko umum, seperti
    CSRF, serta autoescaping pada template.
-   Mendukung struktur aplikasi modular sehingga fitur dapat dipisahkan
    berdasarkan kebutuhan.
-   Cocok untuk membangun aplikasi berbasis data dengan beberapa peran
    pengguna.

Fitur keamanan bawaan Django harus dikonfigurasi dan digunakan dengan
benar. Django tidak menjamin aplikasi otomatis aman.

### 12.3 Arsitektur Aplikasi

Arsitektur yang digunakan adalah pendekatan **monolithic web
application** dengan Django. Untuk ruang lingkup proyek menengah,
pendekatan ini lebih sederhana untuk dikembangkan dan dipelihara
daripada memisahkan sistem menjadi banyak layanan.

Alur komunikasi:

1.  Pengguna mengakses aplikasi melalui browser.
2.  Browser mengirim permintaan HTTP/HTTPS ke aplikasi Django.
3.  URL dispatcher Django mengarahkan permintaan ke view yang sesuai.
4.  View menjalankan validasi dan logika bisnis.
5.  Django ORM berkomunikasi dengan PostgreSQL.
6.  Django mengirimkan respons HTML melalui Django Templates.
7.  Browser menampilkan halaman kepada pengguna.

### 12.4 Struktur Modul Django yang Disarankan

-   `accounts`: autentikasi, profil, dan pengelolaan peran.
-   `complaints`: pembuatan dan pengelolaan pengaduan.
-   `agencies`: data perangkat daerah.
-   `categories`: kategori dan aturan pemetaan.
-   `assignments`: penugasan petugas.
-   `tracking`: status dan riwayat laporan.
-   `dashboard`: ringkasan dan statistik.
-   `audit`: pencatatan aktivitas penting.

Nama aplikasi dapat disesuaikan selama struktur dan tanggung jawab modul
tetap jelas.

------------------------------------------------------------------------

## 13. Persyaratan UI/UX

1.  Desain menggunakan Bahasa Indonesia.
2.  Tampilan responsif untuk desktop, tablet, dan ponsel.
3.  Navigasi disesuaikan dengan peran pengguna.
4.  Formulir pengaduan dibagi menjadi bagian yang mudah dipahami.
5.  Status laporan ditampilkan dengan teks yang jelas, bukan hanya
    warna.
6.  Informasi kesalahan diletakkan dekat dengan kolom yang bermasalah.
7.  Tombol aksi utama mudah ditemukan.
8.  Dashboard menggunakan kartu ringkasan, tabel, dan grafik seperlunya.
9.  Kontras teks dan latar harus memadai.
10. Desain menghindari tampilan yang terlalu padat.

------------------------------------------------------------------------

## 14. Prioritas Pengembangan (MoSCoW)

  -----------------------------------------------------------------------
  Prioritas                           Fitur
  ----------------------------------- -----------------------------------
  Must Have                           Registrasi, login, pengiriman
                                      laporan, nomor tiket, kategori,
                                      pemetaan instansi, verifikasi,
                                      pembaruan status, riwayat,
                                      pelacakan

  Should Have                         Dashboard statistik, penugasan
                                      petugas, filter laporan,
                                      pengelolaan profil

  Could Have                          Ekspor rekap, grafik tambahan,
                                      notifikasi email sederhana

  Won't Have pada versi awal          AI classification, integrasi
                                      WhatsApp API, integrasi sistem
                                      pemerintah, aplikasi mobile native
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 15. Kriteria Penerimaan

Sistem dinyatakan memenuhi kebutuhan utama apabila:

1.  Masyarakat dapat membuat akun dan login.
2.  Masyarakat dapat mengirim pengaduan dengan data wajib yang valid.
3.  Sistem menghasilkan nomor tiket yang unik.
4.  Sistem mengarahkan laporan berdasarkan aturan pemetaan kategori.
5.  Laporan tanpa pemetaan masuk ke antrean verifikasi admin pusat.
6.  Admin pusat dapat memverifikasi dan mengubah tujuan instansi.
7.  Admin perangkat daerah hanya dapat mengakses laporan instansinya.
8.  Admin perangkat daerah dapat menugaskan petugas.
9.  Petugas hanya dapat melihat tugas yang menjadi tanggung jawabnya.
10. Pengguna berwenang dapat memperbarui status laporan.
11. Setiap perubahan status tercatat dalam riwayat.
12. Masyarakat hanya dapat melihat laporan miliknya sendiri.
13. Dashboard menampilkan data sesuai hak akses pengguna.
14. Sistem menolak file unggahan yang tidak sesuai ketentuan.
15. Aplikasi dapat digunakan melalui browser desktop dan ponsel.

------------------------------------------------------------------------

## 16. Rencana Pengujian

### 16.1 Black Box Testing

Pengujian dilakukan berdasarkan masukan dan keluaran sistem tanpa
memeriksa detail kode internal.

  -----------------------------------------------------------------------
  No.                     Skenario                Hasil yang Diharapkan
  ----------------------- ----------------------- -----------------------
  1                       Registrasi dengan data  Akun berhasil dibuat
                          valid                   

  2                       Login dengan akun valid Pengguna masuk ke
                                                  dashboard sesuai peran

  3                       Login dengan password   Sistem menolak dan
                          salah                   menampilkan pesan yang
                                                  sesuai

  4                       Mengirim laporan tanpa  Sistem menolak dan
                          judul                   memberi validasi

  5                       Mengirim laporan dengan Laporan tersimpan dan
                          data valid              nomor tiket dibuat

  6                       Kategori memiliki       Instansi tujuan awal
                          pemetaan                terisi sesuai aturan

  7                       Kategori tidak memiliki Laporan masuk antrean
                          pemetaan                admin pusat

  8                       Admin pusat mengubah    Perubahan tersimpan dan
                          instansi                tercatat

  9                       Masyarakat membuka      Akses ditolak
                          laporan pengguna lain   

  10                      Admin instansi membuka  Akses ditolak
                          laporan instansi lain   

  11                      Petugas membuka tugas   Akses ditolak
                          yang tidak ditugaskan   
                          kepadanya               

  12                      Petugas memperbarui     Status dan riwayat
                          progres tugasnya        diperbarui

  13                      Pengguna mengunggah     Sistem menolak file
                          file tidak diizinkan    

  14                      Masyarakat membuka      Detail dan riwayat
                          detail tiket miliknya   ditampilkan
  -----------------------------------------------------------------------

### 16.2 User Acceptance Testing (UAT)

UAT dilakukan dengan meminta perwakilan pengguna mencoba alur sesuai
perannya, kemudian mengumpulkan masukan mengenai kemudahan penggunaan,
kelengkapan informasi, dan kesesuaian proses.

### 16.3 Pengujian Keamanan Dasar

-   Uji akses lintas peran.
-   Uji akses terhadap data pengguna lain.
-   Uji validasi input dan file.
-   Uji proteksi CSRF pada formulir.
-   Uji pengelolaan sesi dan logout.
-   Pastikan pesan kesalahan tidak menampilkan kredensial atau detail
    internal.

------------------------------------------------------------------------

## 17. Indikator Keberhasilan

  -----------------------------------------------------------------------
  Indikator                           Target Prototipe
  ----------------------------------- -----------------------------------
  Pembuatan tiket                     Setiap laporan valid memperoleh
                                      nomor tiket unik

  Pemetaan kategori                   Kategori yang memiliki aturan
                                      diarahkan ke instansi yang sesuai

  Pelacakan                           Pelapor dapat melihat status dan
                                      riwayat laporan sendiri

  Pembatasan akses                    Setiap peran hanya dapat mengakses
                                      fungsi dan data yang diizinkan

  Pencatatan riwayat                  Semua perubahan status utama
                                      tersimpan

  Responsivitas                       Halaman utama dan formulir dapat
                                      digunakan pada layar ponsel

  Pengujian fungsional                Seluruh skenario pengujian utama
                                      berhasil
  -----------------------------------------------------------------------

Target di atas merupakan kriteria untuk menguji prototipe, bukan klaim
capaian operasional pemerintah.

------------------------------------------------------------------------

## 18. Risiko dan Mitigasi

  -----------------------------------------------------------------------
  Risiko                  Dampak                  Mitigasi
  ----------------------- ----------------------- -----------------------
  Pemetaan instansi tidak Laporan salah tujuan    Validasi pemetaan
  tepat                                           dengan sumber resmi dan
                                                  sediakan koreksi admin
                                                  pusat

  Laporan palsu atau      Beban verifikasi        Sediakan verifikasi,
  tidak relevan           meningkat               alasan penolakan, dan
                                                  pembatasan
                                                  penyalahgunaan

  File berbahaya diunggah Risiko keamanan         Validasi file, batasi
                          aplikasi                ukuran, simpan dengan
                                                  aman, dan jangan
                                                  mengeksekusi file
                                                  unggahan

  Hak akses salah         Data dapat diakses      Terapkan pemeriksaan
  konfigurasi             pihak tidak berwenang   izin di sisi server dan
                                                  lakukan pengujian
                                                  lintas peran

  Kehilangan data         Riwayat laporan hilang  Lakukan backup database
                                                  berkala

  Keterbatasan waktu      Fitur tidak selesai     Prioritaskan fitur Must
  kelompok                                        Have

  Perubahan kebutuhan     Desain dan implementasi Dokumentasikan
                          perlu diubah            kebutuhan dan
                                                  persetujuan perubahan

  Tidak ada integrasi     Status laporan tidak    Tegaskan sistem sebagai
  resmi                   otomatis diketahui      prototipe dan gunakan
                          instansi pemerintah     data simulasi untuk
                                                  demonstrasi
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 19. Rencana Pengembangan

Contoh rencana delapan minggu yang dapat disesuaikan dengan kalender
perkuliahan dan pembagian tugas kelompok.

  -----------------------------------------------------------------------
  Minggu                  Kegiatan                Hasil
  ----------------------- ----------------------- -----------------------
  1                       Analisis masalah,       Dokumen kebutuhan
                          tujuan, ruang lingkup,  
                          dan kebutuhan pengguna  

  2                       Perancangan proses      Diagram sistem dan
                          bisnis, use case,       rancangan database
                          activity diagram, dan   
                          ERD                     

  3                       Desain UI/UX dan        Prototype Figma dan
                          persiapan proyek Django kerangka aplikasi
                          serta PostgreSQL        

  4                       Implementasi            Modul akun
                          autentikasi, peran, dan 
                          profil                  

  5                       Implementasi pengaduan, Modul pengaduan
                          kategori, tiket, dan    
                          pemetaan instansi       

  6                       Implementasi            Modul pengelolaan
                          verifikasi, penugasan,  laporan
                          status, dan riwayat     

  7                       Implementasi dashboard, Modul monitoring
                          filter, dan rekap       
                          sederhana               

  8                       Pengujian, perbaikan,   Prototipe dan laporan
                          dokumentasi, dan        akhir
                          persiapan demonstrasi   
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 20. Pembagian Tugas Kelompok

Pembagian berikut adalah contoh dan dapat disesuaikan dengan jumlah
anggota kelompok.

  -----------------------------------------------------------------------
  Peran                               Tanggung Jawab
  ----------------------------------- -----------------------------------
  Project Manager / Analis Sistem     Mengatur jadwal, kebutuhan,
                                      koordinasi, dan dokumentasi

  UI/UX Designer                      Membuat wireframe, prototype, dan
                                      panduan tampilan

  Backend Developer                   Mengembangkan aplikasi Django,
                                      autentikasi, logika bisnis, dan API
                                      jika diperlukan

  Database Developer                  Merancang PostgreSQL, relasi,
                                      migrasi, dan pengelolaan data

  Frontend Developer / Integrator     Mengembangkan halaman Django
                                      Templates, HTML, CSS, JavaScript,
                                      Bootstrap, dan integrasi tampilan

  Tester / Dokumentator               Menyusun skenario uji, menguji
                                      fitur, mencatat bug, dan membantu
                                      dokumentasi
  -----------------------------------------------------------------------

Jika anggota lebih sedikit, satu orang dapat memegang beberapa tanggung
jawab. Setiap anggota tetap perlu memahami alur sistem secara
keseluruhan.

------------------------------------------------------------------------

## 21. Pengembangan Selanjutnya

Jika prototipe berhasil dan terdapat kebutuhan serta persetujuan dari
pihak terkait, sistem dapat dikembangkan dengan:

1.  Integrasi resmi dengan kanal pengaduan pemerintah melalui mekanisme
    yang disetujui.
2.  Notifikasi email atau WhatsApp melalui penyedia layanan resmi.
3.  Peta lokasi pengaduan.
4.  Analisis tren pengaduan berdasarkan wilayah dan periode.
5.  Klasifikasi berbasis machine learning setelah tersedia data berlabel
    yang cukup dan telah divalidasi.
6.  Fitur survei kepuasan pelapor.
7.  Dukungan aksesibilitas yang lebih lengkap.
8.  Pengembangan aplikasi mobile jika kebutuhan pengguna membenarkannya.

------------------------------------------------------------------------

## 22. Referensi Teknis Awal

Dokumentasi berikut dapat digunakan sebagai acuan implementasi. Periksa
versi dokumentasi yang sesuai dengan versi perangkat lunak yang dipilih
saat pengembangan.

-   Python Documentation: https://docs.python.org/3/
-   Django Documentation: https://docs.djangoproject.com/
-   PostgreSQL Documentation: https://www.postgresql.org/docs/
-   Bootstrap Documentation: https://getbootstrap.com/docs/
-   Git Documentation: https://git-scm.com/doc
-   Visual Studio Code Documentation:
    https://code.visualstudio.com/docs/

Untuk informasi mengenai kanal pengaduan dan struktur perangkat daerah,
gunakan situs resmi Pemerintah Kota Bandar Lampung serta sumber resmi
pemerintah terkait. Pastikan nama instansi, kewenangan, dan prosedur
yang dicantumkan sesuai informasi terbaru.

------------------------------------------------------------------------

## 23. Kesimpulan

SIAP Lapor Bandar Lampung dirancang sebagai prototipe sistem informasi
pengaduan masyarakat berbasis web yang membantu proses pencatatan,
klasifikasi, distribusi, pemantauan, dan pelaporan tindak lanjut
pengaduan. Sistem melibatkan masyarakat, admin pusat, admin perangkat
daerah, dan petugas lapangan dengan hak akses yang berbeda.

Penggunaan Python, Django, dan PostgreSQL dipilih karena bersifat gratis
dan open-source, mendukung pengembangan aplikasi berbasis data, serta
menyediakan fitur bawaan yang membantu pengelolaan autentikasi dan
keamanan. Pada versi awal, klasifikasi dan distribusi dilakukan
menggunakan aturan pemetaan kategori ke instansi, sehingga tetap
realistis untuk proyek kelompok dengan kompleksitas menengah.

Dokumen PRD ini menjadi acuan awal dalam tahap analisis, perancangan,
implementasi, dan pengujian. Detail pemetaan instansi, proses bisnis,
dan kebutuhan operasional harus divalidasi sebelum sistem digunakan di
luar konteks akademik.
