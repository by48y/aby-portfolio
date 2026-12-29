# Figma & Codebase Design System Rules (`aby-portfolio`)

Panduan arsitektur design system ini menjadi acuan tunggal untuk menyinkronkan file Figma (`Aby Amanullah — Multi-Page 3D Portfolio (v5)`, file key `lqQZSqDOy8ghWcVQ7xsu7f`) dengan implementasi kode Next.js di repositori `by48y/aby-portfolio`.

---

## 1. Token Definitions

### Lokasi & Format Token
Seluruh design token didefinisikan sebagai CSS Custom Properties di `src/app/globals.css` (`:root`) dan dipetakan 1:1 ke Figma Variable Collection **`Aby v5 — Warm Architectural Sand (5 Colors)`** (Mode: `Warm Sand`).

```css
/* src/app/globals.css */
:root {
  /* Kombinasi 5 Warna Utama — Warm Architectural Sand (WCAG AA/AAA Verified) */
  --color-linen: #f6f3ec;         /* Kanvas terang hangat utama & casing kaca 3D */
  --color-sand: #e8e2d5;          /* Permukaan arsitektural sekunder & ring batu 3D */
  --color-espresso: #1e1c1a;      /* Tinta utama, blok panggung gelap & inti ASCII */
  --color-teal: #0f6e7a;          /* Aksen rekayasa, rute aktif & kontur ASCII */
  --color-coral: #c74b32;         /* Aksen gerak, penanda bab & pin optik 3D */

  /* Derivasi transparansi dari 5 warna inti (tanpa warna luar palet) */
  --ink-muted: rgba(30, 28, 26, 0.72);
  --border-subtle: rgba(30, 28, 26, 0.14);
  --border-strong: rgba(30, 28, 26, 0.28);

  /* Skala gerak & radius */
  --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-out-quint: cubic-bezier(0.22, 1, 0.36, 1);
  --radius-control: 10px;
  --radius-card: 18px;
  --radius-stage: 24px;
  --radius-pill: 999px;
}
```

### Pemetaan Tipografi (Figma ↔ `next/font/google`)
Font dimuat di `src/app/layout.tsx` tanpa array `weight` eksplisit pada variable Google Fonts agar kompatibel dengan Next.js 15:
- `--font-display`: **`Bricolage Grotesque`** (`ExtraBold`, `Bold`, `SemiBold`) — headline skala poster, nama brand, judul halaman.
- `--font-body`: **`Plus Jakarta Sans`** (`Regular`, `Medium`, `SemiBold`, `Bold`) — paragraf, deskripsi studi kasus, navigasi.
- `--font-mono`: **`JetBrains Mono`** (`Regular`, `Medium`, `Bold`) — indeks numerik (`tabular-nums`), koordinat 3D, dan atlas glyph ASCII (`@#%WM8&Bxv=+*~:-. |/_\\`).

### Sistem Transformasi Token
Tidak ada compiler token pihak ketiga (Style Dictionary tidak diperlukan karena skala studio personal). Sinkronisasi Figma ↔ kode dilakukan langsung melalui variable CSS di `src/app/globals.css` dan konstanta material Three.js di `src/lib/palette.ts`.

---

## 2. Component Library

### Lokasi & Arsitektur Komponen
Seluruh komponen UI dan panggung 3D berada di `src/components/`:
- **Shell & Multi-Page Navigation**:
  - `src/components/SiteHeader.tsx` — Navigasi tetap 5 rute (`/`, `/karya`, `/cara-kerja`, `/tentang`, `/kontak`) dengan indikator `aria-current="page"` dan drawer navigasi mobile.
  - `src/components/SiteFooter.tsx` — Landmark `<footer>` terpisah di luar `<main>` berisi navigasi rute, tautan profil terverifikasi, dan identitas Pekanbaru.
  - `src/components/SmoothScrollProvider.tsx` — Mengorkestrasi `Lenis` + `gsap.ticker` + `ScrollTrigger.update`, serta menjaga deep-link hash pada transisi antar-halaman.
  - `src/components/PageTransitionShell.tsx` — Transisi opacity halus antar rute (`framer-motion` tanpa menggeser layout `sticky`, hormat penuh `prefers-reduced-motion`).
- **3D & WebGL Engines**:
  - `src/components/AsciiHero.tsx` — Hero wajah kartun 3D ASCII WebGL2 instanced (**bentuk ASCII, ramp glyph, rotasi ±6.2°/±5.0°, serta pecahan kursor & pemulihan pegas dipertahankan utuh**).
  - `src/components/ScrollSculptureStage.tsx` — Panggung Three.js r188 + GSAP ScrollTrigger yang merender objek 3D besar (Monolit Prism 4-lapis, Pedestal Karya, Blueprint Assembly, Giroskop Tentang, dan Beacon Kontak) dengan `THREE.Timer`, `MeshPhysicalMaterial`, environment lighting prosedural, respon pointer/drag, jeda saat offscreen/hidden tab, batas DPR mobile (`<= 1.5`), dan fallback SVG statis.
- **Domain Modules**:
  - `src/components/DataWarehouseDiagram.tsx` — Diagram arsitektur ETL 4 lapis interaktif (tab keyboard penuh: ArrowLeft/Right/Home/End, tanpa KPI fiktif).
  - `src/components/SculptureWorkbench.tsx` — Panel kendali taktil (terinspirasi Bencho) untuk memutar, meledakkan lapisan 3D, atau menjeda gerak.

### Dokumentasi Komponen
Desain visual, variabel, dan instans komponen didokumentasikan langsung di Figma file `lqQZSqDOy8ghWcVQ7xsu7f` (Page `01 · Design System & 5-Color Tokens`) serta dokumen perencanaan di `docs/`.

---

## 3. Frameworks & Libraries

- **Framework UI**: `next@15.5.x` (App Router multi-page, React Server Components default + `"use client"` hanya di leaf interaktif/WebGL), `react@19.1.0`, `typescript@5.8.3`.
- **Styling**: `tailwindcss@4.1.14` (`@tailwindcss/postcss`) + semantic utility classes di `src/app/globals.css`.
- **3D & Scroll Motion**:
  - `three` (r188+, MIT) — WebGLRenderer, `THREE.Timer`, `MeshPhysicalMaterial`, `PMREMGenerator` procedural studio lightroom.
  - `gsap` + `@gsap/react` (`ScrollTrigger`, `useGSAP`, `gsap.matchMedia`) — Koreografi scroll 1:1, pinning, dan scrubbing objek 3D.
  - `lenis` (MIT) — Smooth inertia scrolling terhubung ke `ScrollTrigger.update`.
  - `framer-motion` (MIT) — Transisi rute, shared layout indicator (`layoutId`), dan mikro-interaksi pegas.
- **Build & Lint**: `next build` (Turbopack/Webpack), `eslint` (`FlatCompat` di `eslint.config.mjs`), `tsc --noEmit`.

---

## 4. Asset Management

- **Penyimpanan**: Seluruh aset statis disimpan di `public/`:
  - `public/hero/aby-portrait-clean.png` (768×960 RGBA potret bersih)
  - `public/hero/aby-portrait-data.png` (peta luminansi/kedalaman/Sobel untuk shader ASCII)
  - `public/hero/aby-portrait-normals.png` (peta normal 3D untuk pencahayaan real-time)
  - `public/hero/aby-ascii-static.png` (fallback gambar ASCII statis saat WebGL gagal)
  - `public/projects/bitesavr-home.webp` & `public/projects/proyeksi-lab.webp` (tangkapan layar asli karya Aby, terkompresi WebP)
  - `public/og-image.jpg` (1200×630 kartu Open Graph)
- **Optimasi**: `next.config.ts` mengaktifkan `images: { formats: ["image/avif", "image/webp"] }`. Semua gambar UI memakai `next/image` dengan dimensi eksplisit (`width`/`height`) untuk mencegah CLS. Tidak ada aset eksternal berlisensi pihak ketiga atau CDN berbayar.

---

## 5. Icon System

- **Pustaka**: `lucide-react` (MIT, 1 warna stroke bersih).
- **Konvensi**: Impor langsung per ikon (`import { ArrowUpRight, Compass, Layers } from "lucide-react"`) — hindari barrel wildcard. Ikon dekoratif wajib diberi `aria-hidden="true"`, ukuran standar `16px`–`20px` dengan `strokeWidth={1.75}`.

---

## 6. Styling Approach

- **Metodologi**: Tailwind CSS v4 + design tokens berbasis CSS Variables di `src/app/globals.css`. Tidak memakai Styled Components atau CSS-in-JS runtime.
- **Responsivitas**: Mobile-first (`390px` baseline → `768px` tablet → `1024px`–`1440px` desktop), `overflow-x: clip`, padding aman `env(safe-area-inset-*)`, serta target sentuh minimum `44×44px` pada mobile.
- **Aksesibilitas & Reduced Motion**:
  - Animasi non-esensial bersifat opt-in via `@media (prefers-reduced-motion: no-preference)`.
  - `gsap.matchMedia()` menonaktifkan scrub/pinning berat saat `(prefers-reduced-motion: reduce)` aktif, menampilkan pose 3D statis yang utuh.
  - Fokus keyboard kontras tinggi (`outline: 2px solid var(--color-teal); outline-offset: 3px`) dan dukungan `forced-colors: active`.

---

## 7. Project Structure

```text
p3r-portfolio/
├── docs/
│   ├── figma-design-system-rules.md   # Aturan integrasi Figma MCP ↔ Next.js
│   ├── stage-1-design-system.md       # Arsip riset Tahap 1
│   └── stage-1-planning.md            # Arsip perencanaan Tahap 1
├── public/
│   ├── hero/                          # Peta kedalaman, normal & fallback ASCII
│   ├── projects/                      # Tangkapan layar asli karya terkompresi
│   └── og-image.jpg                   # Kartu share sosial 1200×630
├── scripts/
│   └── build_hero_assets.py           # Pipeline preprocessing potret ASCII
├── src/
│   ├── app/
│   │   ├── globals.css                # 5-Color tokens, skala gerak & tombol
│   │   ├── layout.tsx                 # Font Google, metadata & shell global
│   │   ├── page.tsx                   # / — Beranda (3D ASCII + Monolit Scroll)
│   │   ├── karya/page.tsx             # /karya — Etalase & studi kasus + 3D Morph
│   │   ├── cara-kerja/page.tsx        # /cara-kerja — Bidang, nilai & 3D Assembly
│   │   ├── tentang/page.tsx           # /tentang — Bio, aktif vs riwayat, sertifikat
│   │   └── kontak/page.tsx            # /kontak — Kolaborasi & 3D Signal Beacon
│   ├── components/                    # UI shell, WebGL2 ASCII, Three.js 3D stages
│   ├── data/
│   │   └── profile.ts                 # Sumber kebenaran tunggal data faktual Aby
│   └── lib/
│       └── palette.ts                 # Konstanta hex/RGB 5 warna untuk Three.js
└── next.config.ts                     # Optimasi gambar & redirect 308 permanen
```
