---
description: Guardrails identitas, fakta terverifikasi, desain maskulin Tokyo Ink & Olive, dan alur build/deploy Windows untuk portofolio Aby Amanullah.
---

# Aby Portfolio Guardrails

## Fakta & Batasan Konten
- Portofolio ini menampilkan nilai, karya nyata, bahasa pemrograman, dan cara berpikir Aby Amanullah — **jangan** menambahkan paket jasa website, daftar harga, DP, atau tombol "pesan jasa".
- **Jangan** mengarang testimoni, klien, nomor kredensial sertifikat, atau metrik KPI fiktif.
- **Afiliasi aktif sekarang**: Politeknik Caltex Riau (Teknik Informatika 2025–2029), UKM Caltex Techno Scientist (CTS — Mobile Programming), UKM CSIRT PCR (Publikasi), serta kepanitiaan ISO & PKM.
- **Riwayat (bukan afiliasi aktif)**: SMKN 2 Pekanbaru (RPL, lulus), PKL PTPN IV Regional 3 (Agu–Des 2024), dan magang Data Analyst Telkom Sudirman & Telkom Akses.
- **Proyek Sadare**: tetap tahan publikasi dengan catatan kurasi transparan sampai revisi final selesai dan izin pemilik diperoleh.

## Identitas Visual & Aset Terkunci
- Palet **Tokyo Ink & Botanical Olive**: ~92% Whitewash (`#EBE7E2`), Alabaster Paper (`#F7F4EF`), Architectural Stone (`#DFD9CE`), Deep Moss Olive (`#252A08`/`#161905`) + ~8% aksen Sakura Crimson (`#B33E64`/`#8A2949`). Hindari dominasi pink berlebihan.
- Pertahankan bentuk, ramp karakter, parallax, dan efek pecah kursor pada potret 3D ASCII WebGL2 wajah kartun Aby (`AsciiPortraitDeskUnit.tsx` / `public/hero/aby-portrait-*.png`).
- Pastikan semua reveal scroll menggunakan mekanisme aman terhadap SSR hydration & `prefers-reduced-motion` agar tidak ada elemen tertahan di `opacity: 0`.

## Tooling & Deploy (Windows)
- Jalankan `git -c http.schannelCheckRevoke=false push origin main` (dan `fetch`) pada Windows untuk mencegah kegagalan cek CRL Schannel.
- Pada Windows PowerShell 5.1, gunakan `curl.exe -sI` daripada `Invoke-WebRequest` tanpa `-UseBasicParsing` saat verifikasi HTTP cepat.
- Audit visual desktop (`1440x900`) dan mobile (`390x844`) memakai Browserbase `browse` CLI (`--local`); jangan install `agent-browser`.
- Jangan commit `.agents/`, `.claude/`, `skills-lock.json`, atau file rahasia ke repositori.
