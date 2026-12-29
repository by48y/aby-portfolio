# Aby Amanullah — Tokyo Ink & Botanical Olive 3D Portfolio (`v7`)

Portofolio studio digital satu orang milik **Aby Amanullah**, mahasiswa Teknik Informatika **Politeknik Caltex Riau** (2025–2029), Pekanbaru — **Web Developer, UI Designer, Motion Builder**.

Portofolio ini menampilkan karya nyata, arsitektur sistem, dan cara berpikir tanpa penawaran paket jasa, DP, atau daftar harga.

## Sorotan Arsitektur v7

- **Palet Maskulin Tokyo Ink & Botanical Olive** (~92% Whitewash / Stone / Deep Moss Olive + ~8% aksen Sakura Crimson terkendali):
  - `Whitewash` (`#EBE7E2`) & `Alabaster Paper` (`#F7F4EF`) — kanvas plaster terang dan lembar studio
  - `Architectural Stone` (`#DFD9CE`) — bingkai proyek Full HD dan alas drafting grid
  - `Deep Moss Olive` (`#252A08`) & `Olive Deep` (`#161905`) — tinta utama, kartu ID gelap, dan panggung 3D
  - `Sakura Seal Crimson` (`#B33E64` / `#8A2949`) — aksen minimalis seperlunya pada titik status, kilau kursor ASCII, dan cincin 3D
- **Hero Poster Arsitektural & 3-Zone Studio Command Deck**:
  - Latar belakang pemandangan **Tokyo Sakura Riverside ASCII** real-time ([SakuraAsciiBackdrop.tsx](src/components/SakuraAsciiBackdrop.tsx)).
  - Judul display penuh melintasi horizon dipasangkan dengan 3 kolom seimbang: manifesto & kapabilitas, **Potret 3D ASCII WebGL2 Aby** dalam bingkai spesimen arsitektural, serta **Pratinjau Karya Langsung Interaktif** (BiteSavr, Proyeksi, Data Warehouse) langsung di dalam Hero.
- **Karya Nyata Menggantikan Monolit Abstrak**:
  - Galeri Full HD (`1920×1080`) untuk BiteSavr dan Proyeksi + indeks interaktif seluruh 5 karya nyata yang langsung memutar dan mengubah bentuk objek 3D Three.js r188 sesuai proyek aktif.
- **Meja Studio Arsitektural (`StudioBinderShowcase.tsx`)**:
  - Folder 4-tab berklip (`Profil`, `Aktif PCR`, `Riwayat`, `Sertifikat`), kartu pas ID studio dark-olive 3D flip, dan matriks bahasa serta perangkat kerja.
- **5 Halaman Penuh (Next.js App Router)** dengan redirect 308 permanen (`/about` → `/tentang`, `/portfolio` → `/karya`, `/contact` → `/kontak`).

## Stack Utama

- Next.js 15 (App Router) + React 19 + TypeScript + Tailwind CSS v4
- WebGL2 Instanced ASCII Shader (`src/components/AsciiHero.tsx`) + Real-Time Tokyo Sakura ASCII (`src/components/SakuraAsciiBackdrop.tsx`)
- Three.js r188 + GSAP ScrollTrigger (`@gsap/react`) + Lenis + Framer Motion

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
