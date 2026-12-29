# Tahap 1 — Design System Portofolio Aby Amanullah

Design system ini dirancang khusus untuk identitas **Aby Amanullah** sebagai studio digital satu orang (Web Developer, UI Designer, Motion Builder — Teknik Informatika Politeknik Caltex Riau, Pekanbaru). Seluruh keputusan warna, tipografi, grid, permukaan, dan gerak diturunkan dari satu gagasan utama: **presisi kode dan data yang bertemu karakter manusiawi Aby lewat medium raster/ASCII 3D berlatar gelap**.

---

## 1. Arah Visual & Disiplin Anti-Slop

| Pilihan Default / Klise yang Ditolak | Keputusan Khusus untuk Aby Amanullah | Alasan Berbasis Konteks |
|---|---|---|
| Biru kobalt elektrik `#0B3BE8` + layout diagonal ala referensi TikTok *Syntra* | Latar **Abyssal Navy-Black (`#050911`)** dengan komposisi studio asimetris kiri-kanan (desktop) dan tumpukan aman (mobile) | Menjaga kualitas grafis hero 3D ASCII tanpa menyalin palet, slogan, atau komposisi referensi |
| Gradien ungu-biru neon + kartu kaca (`backdrop-blur`) seragam + ikon emoji | Permukaan solid bertingkat (`#050911` → `#0B121F` → `#111C2F`) dengan garis struktur 1px tegas, ikon SVG monokrom fungsional saja | Mencerminkan disiplin rekayasa perangkat lunak, keterbacaan dashboard data, dan ketajaman tipografi |
| Estetika game Persona 3 Reload (`-skew-x-12`, font Teko miring, `Scanlines`, `SystemBoot`, `cursor: none`) | Geometri tegak presisi, kursor native yang responsif, tanpa overlay yang menghalangi first paint | Profesional untuk dosen, kampus, dan perekrut magang sambil tetap membawa karakter khas Aby |
| Klise editorial krem `#F4F1EA` + aksen terakota + eyebrow ALL-CAPS & `01/02/03` di setiap seksi | Mode gelap berkarakter teknikal-tenang, sentence case natural, penomoran hanya untuk urutan proses berkarya | Menghindari "klise anti-AI" dan membiarkan hero 3D ASCII menjadi satu-satunya pusat ketegangan visual |

---

## 2. Sistem Warna & Kontras

Seluruh pasangan teks dan komponen memenuhi standar **WCAG 2.1 AA** (minimal `4.5:1` untuk teks normal, `3:1` untuk teks besar dan batas UI).

### 2.1 Token Warna Inti
| Token CSS | Hex | Peran | Rasio Kontras di `#050911` |
|---|---|---|---|
| `--bg-void` | `#050911` | Latar kanvas utama & panggung hero 3D ASCII | Dasar (`1:1`) |
| `--bg-surface` | `#0B121F` | Permukaan panel, kartu karya, navigasi scroll | Elevasi tingkat 1 |
| `--bg-surface-2` | `#111C2F` | Permukaan hover, blok kode/spesimen, inset | Elevasi tingkat 2 |
| `--border-subtle` | `#1B2D45` | Garis pemisah struktural (1px solid) | Halus / struktural |
| `--border-strong` | `#33567A` | Batas kontrol interaktif & kartu saat hover | `~3.2:1` (≥ 3:1 UI) |
| `--ink-primary` | `#EFF6FC` | Judul utama, nama `ABY AMANULLAH`, isi penting | `~18.1:1` (AAA) |
| `--ink-secondary` | `#9DB4C9` | Paragraf deskripsi, peran sekunder, metadata | `~9.3:1` (AAA) |
| `--ink-muted` | `#748FA8` | Keterangan tambahan, footer meta | `~5.8:1` (AA+) |
| `--signal-cyan` | `#45E1F8` | Aksen identitas Aby: tombol utama, `:focus-visible`, status aktif, highlight specular ASCII | `~13.1:1` (di atas `#050911`); teks `#050911` di atas `#45E1F8` = `13.1:1` |
| `--signal-cyan-mid` | `#2496B6` | Transisi mid-tone karakter ASCII & garis aksen sekunder | `~6.0:1` |
| `--signal-cyan-deep` | `#164D6B` | Karakter ASCII rapat-gelap (rambut, alis, iris) | Sengaja rendah agar fitur gelap tetap terbaca gelap secara makro |
| `--state-hold` | `#E6B85C` | Indikator status tertahan / belum rilis (mis. catatan internal Sadare) | `~11.2:1` |

### 2.2 Skala Luminansi Khusus Shader 3D ASCII (Putih → Cyan)
Pemetaan karakter dirancang agar **dari jauh wajah Aby langsung dikenali** (rambut/alis/mata gelap, kulit & kemeja terang, tepi wajah tegas) dan **dari dekat terbaca sebagai karakter ASCII tajam**:

| Zona Wajah (`Portrait_AI.png`) | Karakter ASCII | Warna & Perilaku Pencahayaan 3D |
|---|---|---|
| **Rambut, alis, iris/pupil mata** (luminansi rendah) | **Rapat & berat:** `@ # % & M W 8 B` | Cyan sangat gelap hingga biru-baja (`#123B54` → `#246B8E`), menangkap kilau cyan lembut pada puncak ombak rambut sesuai normal 3D |
| **Tepi wajah, rahang, kelopak, kerah** (gradien Sobel tinggi) | **Garis terarah:** `/ \ | _ ( )` | Cyan tegas (`#3AD4F0`–`#7BE8FA`) agar siluet wajah dan fitur ekspresi tetap tajam |
| **Kulit wajah (dahi, pipi, batang hidung, dagu)** (luminansi terang) | **Renggang & terbuka:** `+ = * ~ : - ;` | Putih-es hingga cyan cerah (`#B5EEFF` → `#F4FAFF`) ditambah volume 3D lembut pada sel kulit mengikuti pencahayaan normal agar kulit terbaca terang dan berdimensi |
| **Sklera & kilau mata (*catchlight*)** | `* o +` | Putih murni (`#FFFFFF`) tepat di sebelah pupil `@ #` gelap agar tatapan ramah Aby langsung dikenali |
| **Kemeja berkerah** (luminansi terang-tenang) | **Renggang ringan:** `: - ~ = .` | Cyan-putih lebih tenang (`#7ED2EA` → `#C2E8F7`) sehingga fokus visual tetap terkunci pada wajah |
| **Partikel pecah dekat kursor** | Pergeseran acak terkontrol saat energi aktif | Lonjakan aksen cyan (`#45E1F8` → `#FFFFFF`) lalu kembali mulus ke warna asal saat pegas pulih |

### 2.3 Aksesibilitas Warna & High Contrast
- `color-scheme: dark` pada elemen root agar scrollbar dan kontrol native konsisten.
- Dukungan `@media (forced-colors: active)`: semua batas tombol, kartu, dan ring fokus memakai `border`/`outline` dengan kata kunci sistem (`CanvasText`, `Highlight`, `ButtonText`), bukan mengandalkan bayangan semata.

---

## 3. Tipografi & Skala Huruf

### 3.1 Pasangan Font (`next/font/google`, self-hosted)
| Peran | Font | Bobot | Karakter & Pemakaian |
|---|---|---|---|
| **Display & Nama** | `Space Grotesk` | `500, 600, 700` | Geometri tegas untuk `ABY AMANULLAH` dan judul seksi; bersih, modern, bukan huruf miring game |
| **UI & Teks Tubuh** | `Plus Jakarta Sans` | `400, 500, 600, 700` | Keterbacaan tinggi untuk bahasa Indonesia, navigasi, tombol, deskripsi karya, dan biografi |
| **ASCII & Data Teknis** | `JetBrains Mono` | `400, 500, 700` | Khusus untuk atlas karakter shader ASCII, metrik performa/koordinat, dan angka teknis (`tabular-nums`) — **tidak dipakai sebagai label dekoratif berlebihan** |

### 3.2 Skala Tipografi Responsif
| Token | Ukuran (`clamp`) | Line Height | Tracking | Pemakaian |
|---|---|---|---|---|
| `--text-hero` | `clamp(2.85rem, 5.8vw, 5.5rem)` (`46px → 88px`) | `0.94` | `-0.035em` | Nama `ABY AMANULLAH` (Display H1) |
| `--text-h2` | `clamp(1.85rem, 3.2vw, 2.75rem)` (`30px → 44px`) | `1.12` | `-0.025em` | Judul seksi utama (`text-wrap: balance`) |
| `--text-h3` | `clamp(1.25rem, 1.8vw, 1.55rem)` (`20px → 25px`) | `1.25` | `-0.015em` | Judul kartu karya & sub-bagian |
| `--text-lead` | `clamp(1.0625rem, 1.35vw, 1.25rem)` (`17px → 20px`) | `1.5` | `-0.005em` | Peran di bawah nama & kalimat pembuka |
| `--text-body` | `1rem` (`16px`) | `1.65` | `0` | Paragraf utama (panjang baris dibatasi `≤ 62ch`) |
| `--text-small` | `0.875rem` (`14px`) | `1.5` | `0` | Navigasi, keterangan kartu, tombol |
| `--text-meta` | `0.75rem` (`12px`) | `1.4` | `0.02em` | Label bidang, tanggal, metadata teknis (`tabular-nums`) |

**Aturan Tipografi Ketat:**
- Tanpa mewarnai atau memiringkan satu kata saja di tengah judul sebagai aksen klise.
- Tanpa eyebrow ALL-CAPS berjarak renggang di atas setiap judul.
- Gunakan `text-wrap: balance` pada judul dan `text-wrap: pretty` pada paragraf.
- Gunakan tanda elipsis `…` (bukan `...`) untuk status memuat.

---

## 4. Grid, Jarak, Radius, dan Elevasi

### 4.1 Sistem Grid & Breakpoint
| Breakpoint | Rentang Lebar | Kolom | Gutter | Padding Samping |
|---|---|---|---|---|
| **Mobile** | `360px – 767px` | 4 kolom | `16px` | `20px` (+ `env(safe-area-inset-*)`) |
| **Tablet** | `768px – 1023px` | 8 kolom | `20px` | `32px` |
| **Desktop** | `1024px – 1440px+` | 12 kolom (`max-w: 1320px`) | `24px` | `48px` |

### 4.2 Skala Jarak (`4px` / `8px` base)
`4px`, `8px`, `12px`, `16px`, `24px`, `32px`, `48px`, `64px`, `96px`, `128px`.
- Jarak antar seksi utama: `96px` (mobile) hingga `128px` (desktop).
- Padding kartu utama: `24px` (mobile) hingga `32px` (desktop).

### 4.3 Radius & Elevasi (Hirarkis, Bukan Seragam)
- **Kanvas & pembatas struktural:** `0px` (garis penuh yang tegas).
- **Tombol utama/sekunder & kontrol:** `4px` (sudut presisi berkarakter alat studio).
- **Kartu karya & panel spesimen:** `8px` dengan `border: 1px solid var(--border-subtle)`.
- **Label bidang / tag:** `2px`–`4px` (bukan pil kapsul penuh seragam di mana-mana).
- **Bayangan:** Tanpa bayangan abu-abu generik (`rgba(0,0,0,0.1)`) dan tanpa *neon text-glow*. Elevasi dibentuk oleh kontras permukaan bertingkat (`#050911` → `#0B121F` → `#111C2F`) dan garis border 1px (`--border-subtle` → `--border-strong`), dengan bayangan halus hanya untuk panel melayang (`0 16px 40px rgba(2, 6, 16, 0.55)`).

---

## 5. Komponen Inti & Keadaan Interaktif

Setiap komponen interaktif wajib mendukung ukuran target sentuh minimal `44×44px` di perangkat sentuh (`>= 24×24px` WCAG 2.5.8) dan keadaan **Default / Hover / Focus-Visible / Active / Disabled**:

1. **Navigasi Tipis (`Header`)**
   - Tinggi `64px` (desktop) / `56px` (mobile), latar transparan di puncak hero lalu beralih ke `#050911/92` + garis bawah `1px solid var(--border-subtle)` saat scroll.
   - Kiri: wordmark teks `Aby Amanullah` (`Space Grotesk` 600, sentence case).
   - Kanan (desktop): 5 tautan (`Karya`, `Nilai`, `Proses`, `Tentang`, `Kontak`) tanpa tombol "Pesan Jasa".
   - Mobile: drawer/menu lipat sederhana dengan tombol `<button aria-expanded>` berlabel jelas.
   - Hover: warna teks naik dari `#9DB4C9` ke `#EFF6FC` + indikator garis bawah 2px `--signal-cyan`.
   - Focus-visible: `outline: 2px solid #45E1F8; outline-offset: 4px`.
2. **Tombol (`Button`)**
   - **Primary (`Lihat Karya`):** Latar `#45E1F8`, teks `#050911` (`600`), radius `4px`, `min-height: 44px`, `padding: 0 24px`.
     - Hover: `#79EAFA` + `translateY(-1px)` (`150ms ease-out`).
     - Active: `scale(0.98)` (*Press / Tap feedback*).
     - Focus-visible: `outline: 2px solid #EFF6FC; outline-offset: 3px`.
   - **Secondary (Outline):** Latar transparan, border `1px solid #33567A`, teks `#EFF6FC`. Hover: latar `#111C2F`, border `#45E1F8`.
   - **Ghost / Control (mis. `Jeda Gerak`):** Latar `#0B121F`, border `1px solid #1B2D45`, teks `#9DB4C9`, ukuran minimal `36×36px` (`44px` pada pointer kasar). Hover: teks `#EFF6FC`, border `#45E1F8`.
   - **Disabled:** Opacity `0.45`, `cursor: not-allowed`, tanpa transisi hover.
3. **Kartu Karya (`WorkCard` — Spesimen Tahap 1)**
   - Struktur asimetris 16:10 media frame di atas/samping (dengan rasio eksplisit mencegah CLS) + judul proyek, bidang, ringkasan peran nyata, dan tautan repositori/studi kasus.
   - Hover: border menguat dari `#1B2D45` → `#33567A`, media hanya melakukan pergeseran/skala mikro (`scale(1.02)` `280ms ease-out`, tidak ada *tilt 3D* atau *glow* berlebihan).
   - Seluruh kartu dapat dinavigasi lewat `<a>` semantik (bukan `<div onClick>`).
4. **Label / Tag Bidang (`Tag`)**
   - Permukaan `#0B121F`, border `1px solid #1B2D45`, teks `#9DB4C9` (`12px`, `Plus Jakarta Sans` atau `JetBrains Mono` untuk versi/teknologi), radius `4px`. Tidak menggunakan ikon emoji.
5. **Footer**
   - Garis atas `1px solid var(--border-subtle)`, tata letak satu baris bersih (desktop) / bertumpuk rapi (mobile): identitas `Aby Amanullah — Pekanbaru`, tautan verifikasi (GitHub, LinkedIn, Instagram, Email), dan status tahun.

---

## 6. Spesifikasi Sistem Gerak (*Motion System*)

Disusun menggunakan kosakata gerak presisi (`animation-vocabulary`) dan aturan performa compositor (`transform` & `opacity` saja, larangan `transition: all`):

| Momen Interaksi | Istilah Motion | Spesifikasi & Timing | Aturan `prefers-reduced-motion` |
|---|---|---|---|
| **Masuk Hero (First Paint)** | *Orchestration* + *Fade in* + *Slide in* halus | Nama → Peran → Ringkasan → Tombol muncul dalam satu rangkaian tenang (`320ms`, `cubic-bezier(0.22, 1, 0.36, 1)` *Ease-out*, *Stagger* `60ms`, geser Y maksimal `12px`). Tanpa `SystemBoot` penghalang! | Langsung tampil di keadaan akhir (`opacity: 1`, `translateY: 0`) |
| **Gerak Kepala 3D Mengikuti Mouse** | *Parallax* + *Interpolation* | WebGL2 memutar seluruh grid instanced karakter ASCII secara 3D perspektif dengan batas keras **±6° yaw** dan **±5° pitch**, interpolasi halus (`lerp 0.085`), sekaligus menggeser cahaya specular 3D pada normal wajah | Tilt & pergeseran lampu dimatikan; wajah diam stabil di sudut frontal optimal |
| **Pecah Karakter Dekat Kursor** | *Spring* + *Interruptible animation* | Karakter dalam radius kursor menerima impuls radial + pusaran ringan, menyebar singkat di sumbu X/Y/Z dengan kilatan cyan, lalu pulih elastis via pegas teredam (*Stiffness* `0.11`, *Damping* `0.78`) | Dimatikan total; kursor tidak memecah grid karakter |
| **Scroll Hero ke Seksi Berikutnya** | *Scroll-driven animation* (tanpa scroll-jacking) | Scroll native mengubah `uScroll` (`0 → 1`): bust mengecil halus (`1.0 → 0.86`), karakter tepi berangsur renggang ke luar, dan opacity meluruh mulus saat keluar viewport | Hanya transisi opacity ringan atau scroll normal tanpa pergeseran partikel |
| **Hover & Klik Tombol / Tautan** | *Hover effect* + *Press / Tap feedback* | Warna & border eksplisit (`160ms ease-out`), tekan `scale(0.98)` (`100ms ease-out`). Dilarang `transition: all` | Perubahan warna/border tetap aktif; `transform` dimatikan |
| **Transisi Halaman (Tahap 2)** | *Crossfade* / *View transition* | Transisi ringan `180ms ease-out` pada `opacity` konten utama tanpa memblokir interaksi | Instan tanpa animasi |
| **Kontrol & Efisiensi** | *Hardware acceleration* + WCAG 2.2.2 | Tombol eksplisit **`Jeda Gerak` / `Lanjutkan Gerak`** tersedia di panggung hero. Loop `requestAnimationFrame` otomatis berhenti saat hero di luar layar (`IntersectionObserver`) atau tab tidak aktif (`visibilitychange`) | Default langsung dalam mode tenang/statis, tetap menyediakan kontrol jika pengguna ingin melihat pratinjau |

---

## 7. Arsitektur Teknis Hero 3D ASCII, Mobile & Fallback

### 7.1 Jalur Utama: Shader WebGL2 Berbasis Peta Kedalaman & Normal
- **Mengapa bukan Tripo 3D / Blender pada Tahap 1?**
  - Plugin Tripo 3D belum terhubung (membutuhkan sign-in/setup akun) dan Blender MCP belum aktif di lingkungan ini; keduanya baru relevan bila nanti diperlukan rotasi kepala penuh (`> 30°–180°`).
  - Untuk rentang rotasi studio **±5° sampai ±7°**, jalur **WebGL2 Instanced ASCII Shader + Depth Map + Normal Map** dari bust kartun Aby memberikan kualitas garis wajah dan kemiripan karakter yang jauh lebih akurat, ukuran aset jauh lebih kecil (~350 KB total), dan 0 KB dependency 3D eksternal.

### 7.2 Pipeline Aset (`scripts/build_hero_assets.py`)
Dari `public/images/Portrait_AI.png` (asli tidak diubah):
1. `public/hero/aby-portrait-clean.png` — Bust bersih transparan (latar navy solid dihapus dengan dekontaminasi tepi, tanda bintang sudut kanan bawah kemeja dibersihkan, bebas scanline).
2. `public/hero/aby-portrait-data.png` — Tekstur RGBA padat: `R` = luminansi terkalibrasi, `G` = peta kedalaman 3D anatomis (kubah kepala, batang hidung, lengkung alis, lekuk mata, volume rambut, reses leher, kerah), `B` = kekuatan tepi Sobel untuk kontur wajah tegas, `A` = mask siluet bersih.
3. `public/hero/aby-portrait-normals.png` — Peta normal 3D ruang-tangen hasil turunan kedalaman untuk pencahayaan specular dan rim cyan real-time.
4. `public/hero/aby-ascii-static.png` — Render ASCII statis beresolusi tinggi sebagai poster awal (menjaga LCP) sekaligus fallback langsung bila WebGL gagal.

### 7.3 Pengaturan Responsif & Performa
| Perangkat | Jumlah Kolom ASCII | Batas DPR | Penempatan Wajah vs Teks |
|---|---|---|---|
| **Desktop (`≥ 1024px`)** | `92` kolom (~4.300 sel aktif di dalam siluet) | `min(dpr, 2)` | Bust dominan di panggung kanan-tengah; nama `ABY AMANULLAH`, peran, dan tombol `Lihat Karya` di kolom kiri — **0% tumpang tindih dengan mata & wajah** |
| **Tablet (`768px – 1023px`)** | `78` kolom (~3.100 sel aktif) | `min(dpr, 1.75)` | Proporsi seimbang kiri-kanan dengan ruang aman di sekitar wajah |
| **Mobile (`< 768px`)** | `58` kolom (~1.800 sel aktif) | `min(dpr, 1.5)` | Bust di bagian atas hero (jernih tanpa tertutup teks), diikuti gradien gelap lembut di bagian kerah bawah menuju nama `ABY AMANULLAH`, peran, dan tombol `Lihat Karya` di bawahnya |

### 7.4 Rantai Fallback Berlapis
1. **Lapisan 1 (Utama):** WebGL2 Instanced 3D ASCII Shader interaktif.
2. **Lapisan 2 (WebGL gagal / context lost / browser lawas):** Otomatis menampilkan gambar **`aby-ascii-static.png`** (tetap tajam dan terbaca sebagai ASCII Aby) dengan tombol opsional untuk melihat **`aby-portrait-clean.png`** (muka kartun asli bersih).
3. **Lapisan 3 (`prefers-reduced-motion: reduce` atau `Jeda Gerak`):** Menampilkan 1 frame WebGL2 resolusi penuh yang tajam dan tenang (atau gambar ASCII statis), mematikan tilt mouse, pecahan partikel, dan drift scroll.


---

## 8. Pembaruan Tahap 2 (Tema Terang Mineral Daylight — Final Produksi)

Sesuai persetujuan Tahap 1 dan arahan Tahap 2 untuk beralih ke tema terang yang tenang dan nyaman di mata sambil mempertahankan bentuk 3D ASCII muka kartun Aby secara utuh:

- **Latar Utama (`--bg-paper`):** `#EDF1F5` (*Mineral Daylight* — terang, tenang, tanpa silau `#FFFFFF` dan bukan krem `#F4F1EA` klise AI).
- **Permukaan Kartu (`--bg-card`):** `#F7F9FB` dengan garis struktur `1px solid #CED8E3` (`--border-subtle`) dan `#96AABF` (`--border-strong`).
- **Tinta Utama (`--ink-primary`):** `#0F1A2B` (kontras `15.4:1` AAA), sekunder `#3F5268` (`7.1:1` AAA), metadata `#566A80` (`5.0:1` AA+).
- **Aksen Studio Tunggal (`--accent-teal`):** `#0B6E8C` (kontras `5.0:1` pada `#EDF1F5`, `5.6:1` teks terang pada aksen) untuk fokus aktif, highlight specular 3D, kontur wajah ASCII, dan spark pecahan kursor.
- **Bentuk 3D ASCII Tetap Utuh:** Menggunakan tekstur, peta kedalaman, peta normal, rentang glyph `@#%WM8&Bxv=+*~:-.` + `|/_\`, parallax ±6,2°/±5°, pecahan partikel pegas, dan scroll dissolve yang sama — kini dirender dengan fisika tinta-di-atas-kertas terang alami.
- **Smooth Scroll & Interaksi:** `lenis` (`1.3.32`, MIT) aktif hanya pada pointer halus dan `prefers-reduced-motion: no-preference`, dipadukan dengan `framer-motion` untuk navigasi arsip karya, switcher bidang, dan jalur proses 4 tahap.
