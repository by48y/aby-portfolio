# Aby Amanullah — Botanical 3D ASCII & Multi-Page Portfolio (`v6`)

Portofolio studio digital satu orang milik **Aby Amanullah**, mahasiswa Teknik Informatika **Politeknik Caltex Riau** (2025–2029), Pekanbaru — **Web Developer, UI Designer, Motion Builder**.

Portofolio ini menampilkan nilai, karya nyata, dan cara berpikir tanpa penawaran paket jasa, DP, atau daftar harga.

## Sorotan Arsitektur v6

- **Palet 5 Warna Sunlit Botanical (Hijau, Krem, Pink)**:
  - `Whitewash` (`#EBE7E2`) — kanvas plaster krem hangat utama
  - `Alabaster Paper` (`#F7F4EF`) — kertas folder, polaroid & permukaan cetak
  - `Olive Green` (`#313607`) — tinta utama, panggung 3D & inti ASCII wajah Aby
  - `Bougainvillea Pink` (`#D9369C`) / `Deep Berry` (`#9E1D6E`, WCAG AA 5.9:1) — aksen sakura, pita marquee, cincin 3D & kilau kursor
  - `Sakura Blush` (`#F5D9EA`) — tatanan folder, kartu identitas & lapisan 3D sekunder
- **Live Tokyo Sakura Riverside ASCII + Hero 3D ASCII Wajah Aby**:
  - Pemandangan promenade sungai Tokyo bermekaran sakura (`public/scenery/tokyo-sakura-fhd.webp`) dirender real-time sebagai karakter ASCII berwarna dengan riak sungai dan kelopak melayang (`src/components/SakuraAsciiBackdrop.tsx`), bisa ditoggle ke mode ASCII murni atau dihentikan (WCAG 2.2.2).
  - Bentuk 3D ASCII wajah kartun Aby yang disetujui tetap utuh (glyph ramp, parallax mouse ±6.2°/±5.0°, efek pecah lokal + pulih kursor) diselaraskan ke palet Olive + Deep Berry + Bougainvillea Pink (`src/components/AsciiHero.tsx`).
- **Navigasi Kapsul Morphing & Rel Bab Vertikal**:
  - `SiteHeader.tsx` bermetamorfosis dari kapsul navigasi penuh menjadi pil bab aktif ringkas saat halaman digulir, didampingi rel bab vertikal desktop (`VerticalChapterRail.tsx`).
- **Folder Studio 4-Tab, Kartu ID Flip 3D & Polaroid Full HD**:
  - `StudioBinderShowcase.tsx` menggabungkan binder kertas berklip dengan 4 tab interaktif, kartu lanyard ID 3D yang bisa dibalik, dan polaroid miring beresolusi Full HD (`1920×1080`).
- **5 Halaman Penuh (Next.js App Router)** dengan redirect 308 permanen (`/about` → `/tentang`, `/portfolio` → `/karya`, `/contact` → `/kontak`):
  1. `/` — Beranda (Hero Tokyo Sakura ASCII + Wajah 3D ASCII, Pita Marquee, Monolit 4-Lapis Kinetik 3D + Workbench, Folder Studio & Kartu ID).
  2. `/karya` — 5 Karya Nyata + filter kategori (BiteSavr FHD, Proyeksi Lab Matriks FHD, Dashboard Data Warehouse Star Schema interaktif, Minecraft Server Architecture & Roblox Player Data Visualization dari arsip portofolio pertama) + catatan kurasi Sadare + 3D Project Morph.
  3. `/cara-kerja` — 4 bidang yang ditekuni, 5 prinsip nilai, dan 3D Blueprint Assembly.
  4. `/tentang` — Pemisahan tegas afiliasi aktif PCR (2025–2029, CTS, CSIRT, Panitia ISO & PKM) vs riwayat (PKL PTPN IV, SMKN 2 Pekanbaru RPL), stack & alat kerja, sertifikat tercatat, dan 3D Studio Gyroscope.
  5. `/kontak` — Diskusi magang, akademik & komunitas + 3D Signal Beacon.

## Stack Utama

- Next.js 15 (App Router) + React 19 + TypeScript + Tailwind CSS v4
- WebGL2 Instanced ASCII Shader (`src/components/AsciiHero.tsx`) + Real-Time Colored Scenery ASCII (`src/components/SakuraAsciiBackdrop.tsx`)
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
