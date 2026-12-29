# Portofolio Aby Amanullah (`aby-portfolio`)

Portofolio digital satu orang milik **Aby Amanullah** — mahasiswa Teknik Informatika Politeknik Caltex Riau (PCR), Pekanbaru (`2025–2029`), yang berfokus pada **Web Developer**, **UI Designer**, dan **Motion Builder**.

- **Live Deploy:** https://by48y-p3r-portfolio.vercel.app/
- **Repositori:** https://github.com/by48y/aby-portfolio

Portofolio ini dirancang untuk menampilkan karya nyata, cara berpikir, ketekunan, rasa desain, dan proses berkarya melalui website, dashboard data, dan gerak antarmuka — bukan katalog paket jasa atau daftar harga.

## Sorotan Teknis

- **Hero 3D ASCII Interaktif (WebGL2 Native):** Menggunakan shader WebGL2 instanced berbasis peta kedalaman 3D, peta normal ruang-tangen, dan luminansi terkalibrasi dari bust kartun Aby di atas latar terang *Mineral Daylight* (`#EDF1F5`), dengan parallax mouse halus ±6°, pemecahan karakter lokal berbasis pegas yang pulih elastis, scroll dissolve tanpa scroll-jacking, kontrol `Jeda Gerak` (WCAG 2.2.2), auto-pause saat offscreen, dukungan `prefers-reduced-motion`, dan fallback otomatis ke gambar ASCII statis serta potret bersih.
- **Arsitektur Interaktif:** Arsip karya pilihan dengan navigasi keyboard & klik, switcher 4 bidang yang ditekuni, jalur proses berkarya 4 tahap yang tersinkronisasi dengan scroll, pemisahan tegas antara afiliasi aktif dan riwayat pendidikan, serta kanal kontak langsung dengan salin email sekali klik.
- **Stack:** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4, Framer Motion, Lenis (smooth scroll desktop dengan fallback reduced-motion), dan Lucide React.

## Menjalankan Secara Lokal

```bash
npm ci
npm run dev
```

Buka `http://localhost:3000`. Untuk build produksi:

```bash
npm run lint
npm run build
npm run start
```
