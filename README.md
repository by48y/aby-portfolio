# Aby Amanullah — Multi-Page Interactive 3D Portfolio (`v5`)

Portofolio studio digital satu orang milik **Aby Amanullah**, mahasiswa Teknik Informatika **Politeknik Caltex Riau** (2025–2029), Pekanbaru — **Web Developer, UI Designer, Motion Builder**.

Portofolio ini menampilkan nilai, karya nyata, dan cara berpikir tanpa penawaran paket jasa atau tabel harga.

## Sorotan Arsitektur v5

- **Kombinasi 5 Warna — Warm Architectural Sand** (tersinkronisasi 1:1 dengan file Figma):
  - `Warm Linen` (`#F6F3EC`) — kanvas terang hangat utama
  - `Sand Stone` (`#E8E2D5`) — permukaan arsitektural sekunder
  - `Espresso Slate` (`#1E1C1A`) — tinta utama, panggung kontras 3D & inti ASCII
  - `Deep Teal` (`#0F6E7A`) — aksen rekayasa, rute aktif & kontur ASCII
  - `Rust Coral` (`#C74B32`) — aksen gerak, penanda bab & poros kalibrasi 3D
- **5 Halaman Penuh (Next.js App Router)** dengan redirect 308 permanen untuk tautan lama (`/about` → `/tentang`, `/portfolio` → `/karya`, `/contact` → `/kontak`):
  1. `/` — **Beranda**: Hero wajah kartun 3D ASCII WebGL2 instanced (bentuk disetujui dipertahankan utuh) + **Monolit Studio 4-Lapis Kinetik** (Three.js r188 + GSAP ScrollTrigger + Workbench interaktif).
  2. `/karya` — **Karya Pilihan**: Studi kasus BiteSavr, Proyeksi (Lab Matriks 5×6), Dashboard Data Warehouse (diagram ETL Star Schema interaktif tanpa KPI fiktif), catatan kurasi Sadare, dan **Artefak 3D Project Morph**.
  3. `/cara-kerja` — **Cara Kerja & Nilai**: 4 bidang yang ditekuni, 5 prinsip nilai, dan **3D Blueprint Assembly** yang terakit dari wireframe ke monolit saat scroll.
  4. `/tentang` — **Tentang & Sertifikat**: Pemisahan tegas antara afiliasi aktif sekarang (PCR 2025–2029, UKM CTS, UKM CSIRT, Panitia ISO & PKM) dan riwayat (PKL PTPN IV, SMKN 2 Pekanbaru RPL) + sertifikat tercatat + **3D Studio Gyroscope**.
  5. `/kontak` — **Kontak**: Jalur kolaborasi magang, akademik, dan komunitas + **3D Signal Beacon** reaktif kursor.

## Stack Utama

- Next.js 15 (App Router) + React 19 + TypeScript + Tailwind CSS v4
- WebGL2 Instanced ASCII Shader (`src/components/AsciiHero.tsx`)
- Three.js r188 + GSAP ScrollTrigger (`@gsap/react`) + Lenis + Framer Motion
- Tipografi: `Bricolage Grotesque`, `Plus Jakarta Sans`, `JetBrains Mono`

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Build produksi dan validasi tipe:

```bash
npm run lint
npm run build
npx tsc --noEmit
```
