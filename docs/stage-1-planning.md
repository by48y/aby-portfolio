# Tahap 1 — Planning Portofolio Aby Amanullah

Dokumen ini adalah rencana resmi Tahap 1 untuk pembaruan portofolio **Aby Amanullah**. Fokus tahap ini terbatas pada inventarisasi repositori lama, audit kesiapan rename repositori dan sambungan deploy, penentuan posisi dan struktur konten, penyusunan daftar pembersihan data lama, serta validasi arah visual **Hero 3D ASCII** sebelum membangun halaman final (Karya, Nilai, Tentang, Sertifikat, dan Kontak).

> **Status Gerbang Tahap 1:** Belum ada halaman final yang dibangun, tidak ada penghapusan versi lama, dan tidak ada `git push`, deploy, atau rename repositori yang dijalankan pada tahap ini.

---

## 1. Inventarisasi Repositori Lama (`by48y/p3r-portfolio`)

Repositori di-clone ke `D:\Project\p3r-portfolio` dengan pengamanan berikut sebelum perubahan apa pun:
- **Branch backup utuh:** `backup/p3r-v3.4.0` (commit `2823152` — `Release version 3.4.0`)
- **Tag backup permanen:** `v3.4.0-p3r-backup`
- **Branch kerja Tahap 1:** `stage-1/planning-design-system`
- **Remote branch eksisting di GitHub:** `main`, `copilot/add-design-gallery-tab`, `copilot/random-horse`

### 1.1 Stack Teknis Saat Ini
| Lapisan | Paket / Versi | Catatan Evaluasi |
|---|---|---|
| Framework | `next` `15.5.6` (App Router) | Modern dan siap dipertahankan |
| UI Runtime | `react` `19.1.0`, `react-dom` `19.1.0` | Siap dipertahankan |
| Bahasa | `typescript` `5.8.3` (`strict: true`) | Siap dipertahankan |
| Styling | `tailwindcss` `4.1.14`, `@tailwindcss/postcss` `4.1.14` | `tailwind.config.ts` masih memakai pola v3 (`theme.extend` + `plugin`), perlu dibersihkan/diselaraskan dengan Tailwind v4 `@theme` pada Tahap 2 |
| Animasi | `framer-motion` `12.23.24` | Dipakai berat di halaman lama; untuk hero 3D ASCII baru dipakai WebGL2 native tanpa beban library 3D eksternal |
| Ikon | `lucide-react` `1.48.0` | Siap dipertahankan (hanya ikon monokrom yang fungsional) |
| Font lama | `Teko` (`next/font/google`) | Condensed display bergaya Persona; tidak cocok untuk keterbacaan body/editorial |
| Linter | `eslint` `9.37.0`, `eslint-config-next` `15.5.6` | Siap dipertahankan |

### 1.2 Halaman dan Routing Lama
| Route | File | Fungsi Lama | Catatan Masalah |
|---|---|---|---|
| `/` | `src/app/page.tsx` | Hero bergaya Persona 3 Reload, sidebar `P3Menu`, 4 tag peran, `TypewriterText`, tombol `VIEW PORTFOLIO`, easter egg 3x klik `dark-hour` | Terlalu terikat tema game P3R, memakai `cursor-none`, peran lama (`DATA ANALYST`, `PHOTOGRAPHER`), `SystemBoot` menghalangi first paint |
| `/about` | `src/app/about/page.tsx` | `Character Profile`, `ProfilePortrait`, 3 paragraf biografi, marquee bahasa/tool | Bahasa campur, marquee berjalan terus tanpa kontrol jeda / `prefers-reduced-motion`, daftar stack lama tidak mencerminkan Next.js/Laravel/Remotion |
| `/portfolio` | `src/app/portfolio/page.tsx` | 3 tab: `WORK EXPERIENCE`, `PROJECTS`, `DESIGN GALLERY` | Data pengalaman/proyek lama tidak sinkron dengan `src/data/portfolio.ts`, beberapa peran salah/generik, banyak link `#`, galeri memuat PNG mentah 3–10 MB |
| `/portfolio/[id]` | `src/app/portfolio/[id]/page.tsx` | Detail proyek statis dari `src/data/portfolio.ts` | Tidak pernah ditautkan dari `/portfolio`, kontras rusak (`text-white/75` di atas latar garis terang), isi masih proyek 2024 (Minecraft/Roblox) |
| `/contact` | `src/app/contact/page.tsx` | `SOCIAL LINK`, daftar `CURRENT AFFILIATIONS`, ikon GitHub/LinkedIn/Email | **SMKN 2 Pekanbaru** keliru masuk afiliasi sekarang, URL LinkedIn salah (`/in/aby-amanullah/` bukan `/in/aby-amanullah-a72470391/`), Instagram hilang, ikon `text-white` hampir tak terlihat di latar terang |

### 1.3 Inventarisasi Komponen (`src/components/` & `src/utils/`)
- **Dipakai aktif di v3.4.0:** `CustomCursor.tsx`, `MagneticButton.tsx`, `P3Menu.tsx`, `PageTransition.tsx`, `PortfolioCard.tsx`, `ProfilePortrait.tsx`, `ReturnButton.tsx`, `Scanlines.tsx`, `SystemBoot.tsx`, `TypewriterText.tsx`, `src/utils/sound.ts`.
- **Komponen yatim / tidak dipakai (`dead code` berisi placeholder):**
  - `AboutSection.tsx` (berisi teks *"A short biography placeholder"*, *"Skill one / Skill two / Skill three"*)
  - `ContactSection.tsx` (berisi link generik `https://github.com/`, `mailto:hello@example.com`)
  - `SlantedMenu.tsx` (tidak diimpor di halaman mana pun)

### 1.4 Inventarisasi Aset (`public/`)
- **Muka kartun Aby:** `public/images/Portrait_AI.png` (`768 × 1365`, RGBA, `1,27 MB`).
  - Subjek sangat bersih: bust kartun 3D bergaya rapi dengan rambut gelap berombak (poni melengkung ke kanan), alis tegas, mata cokelat ekspresif dengan *catchlight* putih, senyum ramah, dan kemeja berkerah hijau-abu muda.
  - Hal yang perlu dibersihkan saat pemrosesan aset hero baru: (1) latar navy solid (`#1b2e4f`–`#203256`) yang menempel harus di-keying bersih menjadi transparan tanpa halo biru; (2) tanda bintang kecil (*Gemini sparkle*) di sudut kanan bawah kemeja harus dibersihkan; (3) overlay `Scanlines` global dan filter `grayscale` dari `ProfilePortrait.tsx` tidak boleh menempel pada aset hero baru.
- **OG Image lama:** `public/og-image.jpg` (`96 KB`) — **TEMUAN KRITIS:** gambar ini sebenarnya adalah banner acara *"PERTEMUAN PERDANA CSIRT — 25 Oktober 2025 — @csirt_pcr"*, bukan pratinjau portofolio Aby.
- **Galeri desain lama:** `public/designs/design (1).png` sampai `design (9).png` — total **~36,2 MB** PNG tidak terkompresi (hingga `6250 × 2000` dan `10,5 MB` per file), tanpa metadata proyek/konteks.
- **Suara UI lama:** `public/sounds/click.mp3`, `hover.mp3`, `transition.mp3` (~89 KB total) — diputar otomatis saat hover/klik tanpa tombol mute.

---

## 2. Audit Rencana Rename Repo (`by48y/p3r-portfolio` → `by48y/aby-portfolio`)

> **Pengingat:** Rename, perubahan profil GitHub, dan pembaruan Vercel **TIDAK dilakukan di Tahap 1**. Semua temuan di bawah adalah peta persiapan untuk tahap deploy setelah desain dan halaman final disetujui.

### 2.1 Ketersediaan Nama Repositori
- Pemeriksaan API `repos/by48y/aby-portfolio` menghasilkan **HTTP 404 (Not Found)**. Nama **`by48y/aby-portfolio` tersedia dan belum dipakai**.

### 2.2 Temuan Kritis Sambungan Vercel
Berdasarkan pemeriksaan `deployments` GitHub (`vercel[bot]`) dan uji HTTP langsung:
1. **Ada DUA proyek Vercel aktif** yang saat ini terhubung ke `by48y/p3r-portfolio` (keduanya mendeploy commit terakhir `2823152` dan mengembalikan **HTTP 200**):
   - `Production – aby-portfolio` → `https://aby-portfolio.vercel.app/`
   - `Production – by48y-p3r-portfolio` → `https://by48y-p3r-portfolio.vercel.app/`
2. **Risiko jika rename dilakukan diam-diam:**
   - GitHub menyediakan redirect untuk URL repo, namun integrasi Git di Vercel (webhook/repository slug binding) perlu diverifikasi dan disambungkan ulang di **Vercel Project Settings → Git** agar auto-deploy dari push ke `by48y/aby-portfolio` tidak putus.
   - Memiliki dua proyek Vercel untuk satu repo menyebabkan build ganda dan domain ganda. Pada tahap deploy, tentukan **`aby-portfolio.vercel.app`** sebagai domain utama (atau domain kustom bila ada), lalu arsipkan/putuskan proyek duplikat `by48y-p3r-portfolio` setelah seluruh tautan luar diperbarui (atau jadikan redirect sementara).

### 2.3 Peta Seluruh Tautan, Metadata, dan Profil yang Masih Menunjuk Nama Lama
| Lokasi | Nilai Saat Ini | Tindakan Saat Tahap Deploy (Sesudah Approve) |
|---|---|---|
| Profil GitHub (`users/by48y` → `blog`) | `https://by48y-p3r-portfolio.vercel.app/` | Ubah ke `https://aby-portfolio.vercel.app/` |
| Repo profil `by48y/by48y/README.md` | Badge portfolio ke `by48y-p3r-portfolio.vercel.app` dan seksi Featured Projects `p3r-portfolio` | Perbarui nama repo ke `aby-portfolio` dan URL live ke `aby-portfolio.vercel.app`, sekaligus aktifkan tautan Instagram/LinkedIn bila diinginkan |
| Repo profil `by48y/by48y/assets/code.svg` | Baris 4: `portfolio: "by48y-p3r-portfolio.vercel.app"` | Perbarui ke `"aby-portfolio.vercel.app"` |
| `package.json` (repo ini) | `"name": "persona-portfolio"` | Ubah menjadi `"aby-portfolio"` |
| `README.md` (repo ini) | Belum ada file `README.md` | Buat `README.md` baru yang menjelaskan konsep studio, stack, arsitektur hero 3D ASCII, dan panduan jalan lokal |
| `src/app/layout.tsx` metadata | `lang="en"`, judul `"Aby Amanullah // Digital Portfolio"`, deskripsi lama (*Data Analyst*), `og-image.jpg` salah | Ubah ke `lang="id"`, metadata resmi Aby (Web Developer, UI Designer, Motion Builder — PCR Pekanbaru), dan buat `og-image` baru berbasis identitas portofolio baru |
| Git remote lokal (`origin`) | `https://github.com/by48y/p3r-portfolio.git` | Jalankan `git remote set-url origin https://github.com/by48y/aby-portfolio.git` segera setelah rename GitHub |

### 2.4 Urutan Eksekusi Aman Saat Tahap Deploy Nanti
1. Pastikan branch final lulus `npm run lint`, `npm run build`, dan audit visual desktop/mobile.
2. Di GitHub Settings `by48y/p3r-portfolio`, rename menjadi `by48y/aby-portfolio`.
3. Segera buka Dashboard Vercel proyek `aby-portfolio` → Settings → Git → verifikasi koneksi repo menunjuk `by48y/aby-portfolio` (reconnect bila perlu) dan lakukan uji deploy 1 commit.
4. Perbarui `origin` remote lokal, `package.json`, metadata/OG image, `README.md`, profil GitHub `by48y`, serta `by48y/by48y` (`README.md` & `assets/code.svg`).
5. Pastikan `https://aby-portfolio.vercel.app/` mengembalikan HTTP 200 dengan versi baru sebelum memutuskan nasib proyek Vercel lama `by48y-p3r-portfolio`.

---

## 3. Posisi, Nilai Diri, dan Target Pengunjung

### 3.1 Posisi yang Dikunci
- **Identitas:** **Aby Amanullah** — studio digital satu orang (*one-person digital studio*).
- **Afiliasi Akademik:** Mahasiswa Teknik Informatika, Politeknik Caltex Riau (PCR), Pekanbaru (2025–2029).
- **Tiga Bidang Utama:** **Web Developer**, **UI Designer**, **Motion Builder**.
- **Tujuan Portofolio:** Menjual **nilai diri, cara berpikir, ketekunan, rasa desain, ketelitian visual, kecepatan belajar, kemampuan menuntaskan proyek, dan kebiasaan membantu teman** melalui bukti karya nyata (website, dashboard data, dan video motion).
- **Batasan Keras (Komersial):** **Tidak menjual jasa pada tahap ini.** Dilarang menampilkan paket website, tabel harga, skema DP, tombol "Pesan Jasa" / "Hire Me Now", testimoni fiktif, daftar klien fiktif, sertifikat karangan, atau status selesai untuk proyek yang masih berjalan.

### 3.2 Target Pengunjung dan Pertanyaan yang Harus Dijawab
| Target Pengunjung | Apa yang Mereka Cari | Bagaimana Portofolio Menjawabnya |
|---|---|---|
| **Dosen & penilai akademik** | Kejujuran teknis, struktur berpikir, dokumentasi proyek nyata (IMK, Aljabar Matriks, Data Warehouse) | Studi kasus yang menjelaskan masalah, pendekatan teknis, dan tautan repositori/demo yang dapat diverifikasi |
| **Komunitas & organisasi kampus** | Kontribusi aktif, keandalan eksekusi, peran spesifik di tim | Rekam jejak akurat (CTS Mobile Programming, CSIRT Publikasi, Panitia ISO & PKM) |
| **Perekrut magang / kolaborator awal** | Kualitas kode + rasa visual + kemampuan menuntaskan proyek sampai beres | Hero 3D ASCII sebagai bukti langsung gabungan shader/kode/desain, studi kasus konkret, dan tautan GitHub/LinkedIn/email yang rapi |
| **Teman & pengunjung umum** | Mengenal karakter Aby, etos belajar, dan bidang yang sedang ditekuni | Narasi jujur tanpa jargon agensi, menampilkan proses berkarya dan nilai kolaborasi |

---

## 4. Data Terverifikasi Aby Amanullah

Seluruh konten portofolio hanya boleh menggunakan data terverifikasi di bawah ini:
- **Nama Lengkap:** Aby Amanullah
- **Domisili:** Pekanbaru, Riau
- **Pendidikan Saat Ini:** Politeknik Caltex Riau (PCR) — Teknik Informatika (`2025–2029`)
- **Riwayat Pendidikan Sebelumnya:** SMKN 2 Pekanbaru — Rekayasa Perangkat Lunak (RPL) *(dicatat di riwayat pendidikan, **bukan** afiliasi saat ini)*
- **Pengalaman Praktik Kerja:** PKL di PT Perkebunan Nusantara IV (PTPN IV)
- **Aktivitas Organisasi & Kepanitiaan Kampus:**
  - UKM CTS — divisi **Mobile Programming**
  - UKM CSIRT — divisi **Publikasi**
  - Panitia **ISO** dan **PKM**
- **Tautan Resmi:**
  - LinkedIn: `https://www.linkedin.com/in/aby-amanullah-a72470391/`
  - GitHub: `https://github.com/by48y`
  - Instagram: `https://www.instagram.com/by48y/`
  - Email kampus (dari repo lama — konfirmasi tetap dipakai atau ditambah email pribadi): `aby25ti@mahasiswa.pcr.ac.id`

---

## 5. Arsitektur Informasi & Isi Tiap Bagian (Rencana Halaman Final)

Urutan seksi dirancang dengan alur argumen satu arah: **bukti kemampuan langsung → karya terpilih → nilai & cara kerja → proses berkarya → latar belakang & sertifikat → kanal kontak**.

1. **Hero 3D ASCII (Fokus Tahap 1)**
   - Navigasi tipis satu baris: merek teks `Aby Amanullah` + 5 tautan (`Karya`, `Nilai`, `Proses`, `Tentang`, `Kontak`).
   - Objek utama: bust kartun Aby yang dirender hidup melalui **WebGL2 3D Depth + Normal + Luminance ASCII Shader** dengan tilt/parallax mouse ±6°, pemecahan karakter lokal dekat kursor yang pulih elastis, dan larut halus saat scroll (tanpa scroll-jacking).
   - Tipografi utama: `ABY AMANULLAH` besar terbaca, peran `Web Developer, UI Designer, Motion Builder`, ringkasan satu kalimat (PCR Pekanbaru — website, dashboard data, dan video motion), dan **satu tombol utama `Lihat Karya`**. Tidak ada teks yang menutupi mata atau wajah.
2. **Karya Pilihan (`#karya`)**
   - **BiteSavr (Website + UI/UX + Video Motion):** Aplikasi web penyelamatan makanan surplus & donasi pangan di Pekanbaru (Laravel 13, PHP 8.3, MySQL, Leaflet/OSM, Vite, desain sistem Figma, uji SUS/UEQ) serta video presentasi vertikal 60fps berbasis Remotion 4 + Three.js (`by48y/BiteSavr`, `by48y/bitesavr-video-imk`).
   - **Sistem Rekomendasi Film — Proyeksi (Website + Algoritma Matriks):** Implementasi Cosine Similarity Co-Rated dan prediksi rating berbobot tanpa pustaka solver eksternal, dilengkapi *Lab Matriks* langkah demi langkah (`by48y/sistem-rekomendasi-film-matriks`, demo GitHub Pages, video demo).
   - **Dashboard Data Warehouse (Data & Visualisasi):** Slot karya pilihan yang menonjolkan penyusunan metrik, keterbacaan visual, dan struktur data. *(Catatan Tahap 1: repo/screenshot lokal Data Warehouse belum ditemukan di workspace ini; detail stack, dataset, dan tangkapan layar akan diisi hanya dari bahan asli yang diberikan Aby pada Tahap 2 — tidak ada angka atau klaim yang dikarang.)*
   - **Sadare (`sadare-web` — STATUS DITAHAN / CONDITIONAL):** **Belum ditampilkan** di daftar karya publik sampai dua syarat terpenuhi: (1) revisi selesai sepenuhnya, dan (2) ada izin tertulis dari pemilik merek Sadare.
3. **Nilai dan Cara Kerja (`#nilai`)**
   - Menampilkan bidang yang ditekuni (Website, Dashboard Data, UI/UX, Video Motion) **tanpa paket jasa atau harga**.
   - Merangkum prinsip kerja nyata Aby: berpikir dari struktur sebelum hiasan, merawat detail visual sampai mikro-interaksi, tekun menuntaskan proyek hingga rapi, belajar cepat saat menghadapi stack baru, dan terbuka membantu teman satu tim maupun lintas proyek.
4. **Proses Berkarya (`#proses`)**
   - Alur kerja 4 tahap berurutan (*sequence* asli sehingga penomoran fungsional sah dipakai): **Pahami Masalah & Struktur Data → Rancang Antarmuka & Skala Visual → Bangun Kode & Gerak → Uji Keterbacaan & Rapikan Detail**.
5. **Tentang (`#tentang`)**
   - Cerita singkat dan membumi dari latar RPL SMKN 2 Pekanbaru menuju Teknik Informatika PCR (2025–2029), pengalaman PKL PTPN IV, peran di CTS Mobile Programming, CSIRT Publikasi, serta panitia ISO & PKM. Memisahkan tegas antara **Aktif Sekarang** dan **Riwayat Pendidikan / Pengalaman Sebelumnya**.
6. **Sertifikat (`#sertifikat`)**
   - Bagian terstruktur yang hanya menampilkan sertifikat asli beserta tautan verifikasi/berkas resmi yang diberikan Aby. Tidak diisi data karangan atau kartu dummy. *(Perlu konfirmasi daftar sertifikat sah dari Aby sebelum Tahap 2.)*
7. **Kontak (`#kontak`)**
   - Ajakan percakapan yang ringan untuk diskusi proyek akademik, magang, kolaborasi komunitas, atau sekadar menyapa — bukan formulir pemesanan jasa.
   - Tautan langsung terverifikasi: LinkedIn (`aby-amanullah-a72470391`), GitHub (`by48y`), Instagram (`by48y`), dan Email.

---

## 6. Studi Referensi 3D ASCII (`https://vt.tiktok.com/ZSt6obYSJ/`)

Referensi dibuka dan dipelajari langsung melalui browser (`@itsdesignely` — *"Create an Interactive ASCII Website with Designely Studio"*).

| Aspek | Standar Kualitas yang Diambil dari Referensi | Yang Ditolak & Diganti Identitas Asli Aby |
|---|---|---|
| **Objek 3D & Skala** | Satu kepala/bust 3D besar yang dominan, jangkar bawah rapi, pencahayaan berkontras tegas sehingga bentuk 3D terbaca jelas setelah masuk shader ASCII | Menolak kepala generik polos referensi; memakai **bust kartun Aby (`Portrait_AI.png`)** yang sudah dibersihkan agar rambut, alis, mata, senyum, dan kerah tetap dikenali sebagai Aby |
| **Shader & Pemetaan Luminansi** | Grid karakter seragam dan tajam tanpa blur; refleksi/highlight membentuk kedalaman 3D; karakter pecah lokal dekat kursor lalu pulih | Menolak dither dua warna biru-putih referensi; memakai **skala putih → cyan pada latar navy sangat gelap (`#050911`)** dengan karakter **rapat gelap** untuk rambut/alis/mata, **renggang terang** untuk kulit/kemeja, dan karakter tepi terarah (`/ \ | _`) untuk kontur wajah tegas |
| **Komposisi Tipografi** | Tipografi editorial bersih yang memberi ruang bernapas di sekitar kepala dan tidak menabrak fitur wajah | Menolak komposisi diagonal *Syntra* (*"New way of thinking / Design to evolve"*), menolak pin kuning dekoratif; memakai komposisi studio asimetris kiri-kanan (desktop) dan bertumpuk aman (mobile) |
| **Gerak & Interaksi** | Gerak kepala tenang, pecahan partikel kursor terasa fisik dan pulih halus | Menolak rotasi penuh terus-menerus tanpa kontrol; menerapkan **tilt/parallax mouse halus ±6°**, pecah karakter berbasis pegas, **scroll dissolve tanpa scroll-jacking**, tombol **Jeda Gerak**, pause otomatis saat offscreen, dan `prefers-reduced-motion` |

---

## 7. Daftar Data Lama yang Harus Dibersihkan (Untuk Tahap 2)

| No | Lokasi di Repo Lama | Temuan Masalah / Data Usang | Tindakan Pembersihan (Tahap 2) |
|---|---|---|---|
| 1 | `src/app/contact/page.tsx:16-22` | **SMKN 2 Pekanbaru** dimasukkan ke `CURRENT AFFILIATIONS` (padahal riwayat pendidikan), plus PTPN IV dan Samsung Innovation Campus dicampur sebagai afiliasi saat ini | Pisahkan tegas: **Aktif Saat Ini** (PCR TI 2025–2029, CTS Mobile Programming, CSIRT Publikasi, Panitia ISO & PKM) vs **Riwayat Pendidikan & Pengalaman** (SMKN 2 RPL, PKL PTPN IV) |
| 2 | `src/app/contact/page.tsx:10` | URL LinkedIn salah: `https://www.linkedin.com/in/aby-amanullah/` | Perbaiki ke `https://www.linkedin.com/in/aby-amanullah-a72470391/` dan tambahkan Instagram `https://www.instagram.com/by48y/` |
| 3 | `src/app/contact/page.tsx:66-85` | Ikon tautan memakai `text-white` di atas latar bergaris terang (kontras gagal berat) | Ganti total dengan token sistem desain baru berlatar gelap kontras ≥ 4.5:1 |
| 4 | `src/app/page.tsx:9-14` | Tag peran lama: `PROGRAMMER`, `DATA ANALYST`, `DESIGNER`, `PHOTOGRAPHER` + easter egg `dark-hour` + `TypewriterText` + `SystemBoot` blocking overlay | Ganti dengan posisi terkunci: **Web Developer, UI Designer, Motion Builder**; hapus `SystemBoot`, `Scanlines`, `CustomCursor` (`cursor: none`), dan `dark-hour` |
| 5 | `src/app/portfolio/page.tsx:11-88` | Data pengalaman: CTS masih "Pengurus / Member" (seharusnya **Mobile Programming**), CSIRT masih deskripsi generik keamanan siber (seharusnya **Publikasi**), **PKM** belum masuk, ada entri lama *Telkom Sudirman & Telkom Akses*, *IDCamp 2024*, *Samsung Innovation Campus*, *STS 2026*, *CyberConnect* yang perlu verifikasi apakah tetap ditampilkan atau dipindah ke Sertifikat/Arsip, banyak link `#` | Perbarui peran CTS/CSIRT/ISO/PKM/PKL PTPN IV sesuai fakta terkunci; minta konfirmasi Aby untuk item Telkom/IDCamp/SIC/STS/CyberConnect sebelum dimasukkan ke Tentang/Sertifikat |
| 6 | `src/app/portfolio/page.tsx:90-131` | Daftar `projectsData` lama berisi proyek sekolah lama (LED Arduino, Persona Promotion, Mortal Kombat Promotion, Kasir Java, Flora Fauna, Anime Jikan) tanpa link/visual dan masih memakai kartu placeholder `+` | Ganti fokus utama ke karya pilihan terverifikasi: **BiteSavr**, **Dashboard Data Warehouse**, **Sistem Rekomendasi Film (Proyeksi)**; simpan **Sadare** sebagai ditahan sampai revisi & izin pemilik beres |
| 7 | `src/data/portfolio.ts` & `src/app/portfolio/[id]/page.tsx` | Berisi data lama 2024 (Minecraft Server, Roblox Data Viz, dll.) yang tidak sinkron dengan `/portfolio` dan teks `text-white/75` tak terbaca di latar terang | Ganti seluruh skema data proyek dengan satu sumber kebenaran (*single source of truth*) terstruktur pada Tahap 2 |
| 8 | `public/og-image.jpg` | Berisi poster acara **Pertemuan Perdana CSIRT 25 Oktober 2025**, bukan OG image portofolio Aby | Ganti dengan OG image baru bertema portofolio 3D ASCII Aby (1200×630) |
| 9 | `public/images/Portrait_AI.png` | Masih memiliki latar navy solid menempel dan tanda bintang kecil (*sparkle*) di kanan bawah kemeja | Simpan file asli di arsip repo, gunakan hasil pembersihan `public/hero/aby-portrait-clean.png` dan peta kedalaman/normal untuk hero baru |
| 10 | `public/designs/design (1..9).png` | Total 36,2 MB file PNG mentah berdimensi raksasa tanpa keterangan proyek atau optimasi WebP/AVIF | Audit bersama Aby mana karya grafis yang layak tampil, lalu kompres ke WebP/AVIF dengan keterangan konteks pada Tahap 2 |
| 11 | `src/components/AboutSection.tsx`, `ContactSection.tsx`, `SlantedMenu.tsx` | Komponen tidak terpakai (*dead code*) berisi placeholder *"Skill one / Skill two"*, `hello@example.com` | Hapus pada Tahap 2 setelah halaman baru aktif (tetap dibiarkan utuh pada Tahap 1 demi menjaga versi lama) |
| 12 | `src/app/layout.tsx`, `package.json`, `src/app/globals.css` | `lang="en"`, judul/deskripsi lama, `package.json` `"name": "persona-portfolio"`, CSS campur antara gaya P3R dan sisa CSS editorial lama (`.moon`, `.orbit`, `.p3-empty-state`) | Bersihkan total di Tahap 2 dan selaraskan metadata/rename saat deploy |

---

## 8. Laporan Skill & Audit Keamanan (Tahap 1)

### Skill yang Benar-Benar Dibaca dan Dipakai
1. **`caveman`** — Gaya komunikasi chat ringkas tanpa filler; dokumen tertulis, kode, dan pertanyaan approve tetap dalam kalimat utuh yang jelas.
2. **`antialgorithm`** (`SKILL.md`, `visuals.md`, `scripts/moves.py`) — Memetakan pilihan portofolio paling aman/klise (klon TikTok biru-kobalt, portofolio AI kartu kaca ungu-biru, tema P3R miring, dan klise krem-terakota) lalu membangun arah visual sendiri berbasis konteks Aby.
3. **`frontend-design`** — Evaluasi dua tahap (*plan → critique → build*), disiplin tipografi tanpa kata aksen tunggal miring/berwarna atau label ALL-CAPS berlebihan, dan penempatan fokus visual utama pada satu momen kuat (Hero 3D ASCII).
4. **`design-taste-frontend`** (`SKILL.md`, `references/writing.md`) — Bahasa langsung dan membumi, kejelasan identitas dalam 3 detik pertama, satu aksi utama (`Lihat Karya`), tanpa metrik palsu atau dekorasi kosong.
5. **`web-design-guidelines`** (`SKILL.md`, `references/command.md`) — Audit aksesibilitas, semantik HTML, `:focus-visible`, `prefers-reduced-motion`, `tabular-nums`, larangan `transition: all`, dan target sentuh.
6. **`vercel-react-best-practices`** — Struktur komponen ringan, tanpa ketergantungan Three.js ratusan KB untuk shader kedalaman, pause render saat offscreen, dan pencegahan re-render tak perlu di loop animasi berbasis `ref`.
7. **`animation-vocabulary`** — Terminologi gerak presisi untuk spesifikasi motion (*Orchestration*, *Ease-out*, *Spring*, *Parallax*, *Scroll-driven animation*, *Press / Tap feedback*, *Interruptible animation*, *Hardware acceleration*, *Reduced motion*).
8. **`modern-web-guidance`** (`motion`, `accessibility`, `color`) — Panduan kontrol jeda animasi (WCAG 2.2.2), opt-in `prefers-reduced-motion`, rasio kontras ≥ 4.5:1 / ≥ 3:1, dan `@media (forced-colors: active)`.
9. **`find-skills`** — Pemeriksaan katalog `skills.sh` secara *read-only* untuk kebutuhan WebGL/Three.js/shader.
10. **`browse`** (Browserbase CLI `browse/0.12.0`) & **`github`** (`gh` CLI) — Audit visual viewport desktop/mobile serta inventarisasi repositori, deployment Vercel, dan referensi GitHub lama.

### Keputusan Skill Tambahan (WebGL / Three.js / Shader / ASCII)
- Pencarian *read-only* (`npx skills find "webgl shader"` dan `npx skills find "threejs"`) dilakukan.
- **Tidak ada skill pihak ketiga yang dipasang**, karena: (1) jalur utama Tahap 1 adalah **native WebGL2 GLSL depth/normal shader** tanpa dependency Three.js; (2) skill khusus `webgl-shader` di katalog memiliki jumlah instalasi rendah (6–96 install) dan tidak berasal dari sumber resmi; (3) prinsip audit ketat tidak mengizinkan pemasangan skill tak terverifikasi atau tanpa persetujuan pengguna.
- Skill `Ponytail` **tidak** digabung atau digunakan.
