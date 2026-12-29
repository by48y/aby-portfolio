# Aby Amanullah — Tokyo Sakura 3D & Kyoto Studio Desk Portfolio (`v9`)

Portofolio bersih, tenang, dan to the point milik **Aby Amanullah**, mahasiswa Teknik Informatika **Politeknik Caltex Riau** (2025–2029), Pekanbaru — **Web Developer · UI Designer · Motion Builder**.

## Arsitektur 4 Babak (Tenang & Tidak Rusuh)

1. **`#beranda` — Full-Bleed Tokyo Sakura ASCII + Tipografi 3D `Portofolio`**:
   - Latar promenade sungai Tokyo bermekaran sakura dirender real-time sebagai ASCII berwarna (`src/components/SakuraAsciiBackdrop.tsx`), dipadukan huruf 3D pahatan Three.js r188 **`Portofolio`** dengan bevel keramik + Deep Moss Olive yang bereaksi terhadap kursor & klik (`src/components/Sculpted3DText.tsx`).
   - Navigasi melayang **Dynamic Island** (`src/components/SiteHeader.tsx`) yang menyusut jadi pil progres gulir melingkar saat berpindah bagian.
2. **`#tentang` — Meja Studio Kyoto (`src/components/StudioBinderShowcase.tsx`)**:
   - Latar meja linen-kayu moss-olive (`public/scenery/studio-desk-fhd.webp`) menampung 3 objek utama yang teratur:
     - **Folder 4-Tab Berklip**: `Profil`, `Pendidikan` (PCR aktif vs riwayat PKL PTPN IV & SMKN 2 RPL), `Keahlian` (bahasa pemrograman, framework, data & motion lengkap), dan `Sertifikat`.
     - **Kartu Lanyard Studio ID Dark-Olive**: bisa digeser berayun & dibalik 3D 180°, dilengkapi salin email satu klik.
     - **Potret 3D ASCII WebGL2 Aby** (`src/components/AsciiPortraitDeskUnit.tsx`): model ASCII wajah kartun Aby yang disetujui tetap interaktif (parallax & pecah kursor) di sisi kanan meja.
3. **Pita Marquee Miring & `#project` — Galeri Editorial Bersih + Modal Detail (`src/components/HomeShowcaseExperience.tsx`)**:
   - Header asimetris **`PROJECT`**, filter kategori beranimasi (`Semua 5`, `Website & UI 2`, `Data 2`, `Infrastruktur 1`), dan grid 2 kolom mockup laptop Full HD (`1920×1080`) yang bersih.
   - Klik kartu membuka modal lembar detail penuh berisi tabel metadata 4 baris (`Bidang`, `Tahun`, `Peran`, `Bahasa & Alat`), narasi tantangan & eksekusi, tautan GitHub, serta navigasi `Project berikutnya`.
4. **`#kontak` — Penutup Tokyo Sakura ASCII + Tipografi 3D `terima kasih` (`src/components/SiteFooter.tsx`)**:
   - Tipografi 3D `terima kasih` + pil kontak kaca dark-olive (`aby25ti@mahasiswa.pcr.ac.id`, tombol Salin, GitHub, LinkedIn, Instagram, Email).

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
