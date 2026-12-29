export interface ProjectLink {
  label: string;
  href: string;
}

export type ProjectFilterKey = "semua" | "website" | "data" | "sistem";

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  year: string;
  filterKey: Exclude<ProjectFilterKey, "semua">;
  categories: string[];
  highlightBadge?: string;
  summary: string;
  role: string;
  problem: string;
  approach: string;
  stack: string[];
  visualType: "image" | "architecture" | "blueprint";
  blueprintKind?: "minecraft" | "roblox";
  imageSrc?: string;
  imageAlt?: string;
  imageCaption: string;
  artifactLabel: string;
  artifactDetail: string;
  links: ProjectLink[];
}

export interface DisciplineItem {
  id: string;
  name: string;
  headline: string;
  focus: string;
  craftDetail: string;
  tools: string[];
}

export interface ValuePrinciple {
  title: string;
  detail: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  checks: string[];
  stageLabel: string;
}

export interface AffiliationEntry {
  entity: string;
  role: string;
  period: string;
  note: string;
}

export interface CertificateEntry {
  title: string;
  organizer: string;
  year: string;
  status: string;
}

export interface NavRouteItem {
  href: string;
  label: string;
  summary: string;
  artifactTitle: string;
}

export interface MonolithBeat {
  id: string;
  index: string;
  layerName: string;
  materialTag: string;
  title: string;
  description: string;
  proof: string;
  targetProgress: number;
}

export interface ContactTopic {
  id: string;
  label: string;
  subject: string;
  description: string;
  accent: "olive" | "pink";
}

export const IDENTITY = {
  name: "Aby Amanullah",
  role: "Web Developer, UI Designer, Motion Builder",
  institution: "Politeknik Caltex Riau",
  major: "Teknik Informatika",
  studyPeriod: "2025–2029",
  city: "Pekanbaru",
  tagline:
    "Mahasiswa Teknik Informatika Politeknik Caltex Riau, Pekanbaru. Merancang website, dashboard data, dan gerak 3D interaktif dari struktur masalah sampai ketajaman visual.",
  story: [
    "Berawal dari jurusan Rekayasa Perangkat Lunak (RPL) di SMKN 2 Pekanbaru, ketertarikan saya pada pertemuan antara kode dan rasa visual mulai terbentuk.",
    "Kini di Politeknik Caltex Riau (2025–2029), saya mendalami pengembangan web modern, pemodelan data, aljabar matriks, hingga grafika 3D WebGL sambil aktif di UKM CTS, CSIRT, serta kepanitiaan ISO dan PKM.",
  ],
  email: "aby25ti@mahasiswa.pcr.ac.id",
  links: {
    github: "https://github.com/by48y",
    linkedin: "https://www.linkedin.com/in/aby-amanullah-a72470391/",
    instagram: "https://www.instagram.com/by48y/",
    email: "mailto:aby25ti@mahasiswa.pcr.ac.id",
  },
} as const;

export const TECH_STACK_LANGUAGES = [
  "TypeScript",
  "JavaScript",
  "Python",
  "PHP",
  "Java",
  "C++",
  "SQL",
  "HTML & CSS",
] as const;

export const TECH_STACK_TOOLS = [
  "Next.js",
  "React",
  "Three.js",
  "GSAP",
  "WebGL2 / GLSL",
  "Laravel",
  "Remotion",
  "Figma",
  "Spline",
] as const;

export const NAV_ROUTES: readonly NavRouteItem[] = [
  {
    href: "/",
    label: "Beranda",
    summary: "Pemandangan Tokyo Sakura ASCII, wajah 3D ASCII Aby, Monolit 3D, dan Binder Studio.",
    artifactTitle: "Tokyo Sakura ASCII & Monolit 3D",
  },
  {
    href: "/karya",
    label: "Karya",
    summary: "5 karya terverifikasi termasuk BiteSavr FHD, Proyeksi FHD, Data Warehouse & proyek awal.",
    artifactTitle: "3D Project Morph",
  },
  {
    href: "/cara-kerja",
    label: "Cara Kerja",
    summary: "4 bidang yang ditekuni, prinsip kerja, dan perakitan 3D Blueprint Assembly.",
    artifactTitle: "3D Blueprint Assembly",
  },
  {
    href: "/tentang",
    label: "Tentang",
    summary: "Afiliasi aktif PCR/CTS/CSIRT dipisah dari riwayat PTPN IV Regional 3, SMKN 2 & sertifikat.",
    artifactTitle: "3D Studio Gyroscope",
  },
  {
    href: "/kontak",
    label: "Kontak",
    summary: "Kolaborasi proyek kampus, riset, komunitas, dan peluang magang tanpa paket jasa.",
    artifactTitle: "3D Signal Beacon",
  },
] as const;

export const MARQUEE_ITEMS = [
  "Web Engineering",
  "UI/UX Design",
  "3D WebGL & Motion",
  "Dashboard Data Warehouse",
  "Politeknik Caltex Riau",
  "Pekanbaru",
  "BiteSavr",
  "Proyeksi Matriks",
] as const;

export const MONOLITH_BEATS: readonly MonolithBeat[] = [
  {
    id: "web",
    index: "01",
    layerName: "Pelat Atas · Olive Slate",
    materialTag: "Web Engineering",
    title: "Struktur kode rapi dari halaman pertama sampai lintas rute.",
    description:
      "Membangun aplikasi web semantik dan cepat memakai Next.js, React, TypeScript, dan Laravel agar ringan di desktop lebar maupun ponsel 390px.",
    proof: "Diterapkan pada arsitektur 5 halaman ini dan aplikasi 3-peran BiteSavr.",
    targetProgress: 0.12,
  },
  {
    id: "data",
    index: "02",
    layerName: "Inti Optik · Bougainvillea Glass",
    materialTag: "Data & Algoritma",
    title: "Data mentah diurai jadi model jujur yang langsung terbaca.",
    description:
      "Memisahkan ekstraksi, staging, Star Schema, hingga perhitungan matriks manual Cosine Similarity tanpa kotak hitam maupun angka rekaan.",
    proof: "Teruji pada Proyeksi Lab Matriks 5×6, Data Warehouse, dan visualisasi data Roblox.",
    targetProgress: 0.44,
  },
  {
    id: "uiux",
    index: "03",
    layerName: "Cincin Keramik · Whitewash",
    materialTag: "UI/UX System",
    title: "Proporsi ruang, kontras terang-nyaman, dan alur uji sebelum hiasan.",
    description:
      "Merancang komposisi dari kebutuhan nyata pengguna, memvalidasi keterpakaian lewat SUS dan UEQ, serta menjaga navigasi keyboard yang tertib.",
    proof: "Memadukan ketenangan editorial dengan detail interaktif taktil.",
    targetProgress: 0.72,
  },
  {
    id: "motion",
    index: "04",
    layerName: "Poros Kinetik · Sakura Pink",
    materialTag: "3D & Video Motion",
    title: "Gerak 60fps yang menjawab interaksi, bukan efek bising.",
    description:
      "Memadukan shader WebGL2 instanced, Three.js r188, GSAP ScrollTrigger, Lenis, dan Remotion 60fps sambil menghormati prefers-reduced-motion.",
    proof: "Menghidupkan wajah 3D ASCII, pemandangan Sakura ASCII, monolit scroll, dan video BiteSavr IMK.",
    targetProgress: 0.96,
  },
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: "bitesavr",
    index: "01",
    title: "BiteSavr",
    shortTitle: "BiteSavr",
    subtitle: "Ekosistem Penyelamatan Makanan Surplus & Video Presentasi IMK",
    year: "2026",
    filterKey: "website",
    categories: ["Website", "UI/UX", "Video Motion"],
    highlightBadge: "SUS & UEQ",
    summary:
      "Aplikasi web untuk menjual makanan surplus berdiskon dan menyalurkan donasi pangan dari hotel atau restoran di Pekanbaru menuju ekosistem Zero Food Waste, dilengkapi video presentasi vertikal 60fps.",
    role: "Perancangan antarmuka Figma, pengembangan web full-stack, pengujian usability (SUS & UEQ), serta produksi video presentasi motion 3D berbasis Remotion.",
    problem:
      "Makanan layak konsumsi di restoran dan hotel sering terbuang menjelang jam tutup, sementara pembeli dan penerima donasi kesulitan menemukan stok hemat secara cepat dan terpercaya.",
    approach:
      "Membangun alur tiga peran (Pelanggan, Mitra, Admin) dengan validasi stok otomatis, penjadwalan kedaluwarsa per menit, peta lokasi mitra Leaflet, sistem desain terpadu, serta video animasi 3D Remotion + Three.js.",
    stack: ["Laravel 13", "PHP 8.3", "MySQL", "Leaflet / OSM", "Figma", "Remotion 4", "Three.js"],
    visualType: "image",
    imageSrc: "/projects/bitesavr-home.webp",
    imageAlt:
      "Tangkapan layar Full HD 1920x1080 beranda asli aplikasi web BiteSavr dengan katalog makanan surplus Pekanbaru",
    imageCaption: "Tangkapan layar asli Full HD (1920×1080) beranda BiteSavr — by48y/BiteSavr.",
    artifactLabel: "Cincin Siklus Zero-Waste",
    artifactDetail: "Torus ganda Olive-Glass & busur Bougainvillea Pink yang mengorbit inti penyelamatan pangan.",
    links: [
      { label: "Repositori Web", href: "https://github.com/by48y/BiteSavr" },
      { label: "Repositori Video Motion", href: "https://github.com/by48y/bitesavr-video-imk" },
      { label: "Situs BiteSavr", href: "https://bitesavr.xo.je" },
    ],
  },
  {
    id: "proyeksi",
    index: "02",
    title: "Proyeksi — Sistem Rekomendasi Film",
    shortTitle: "Proyeksi",
    subtitle: "Implementasi Aljabar Matriks & Lab Matriks Transparan",
    year: "2026",
    filterKey: "website",
    categories: ["Website", "Algoritma", "UI/UX"],
    summary:
      "Sistem rekomendasi film berbasis Cosine Similarity Co-Rated dan prediksi rating berbobot yang menayangkan seluruh proses perhitungan matriks langkah demi langkah tanpa pustaka solver eksternal.",
    role: "Perancangan mesin hitung matriks manual, arsitektur halaman Lab Matriks interaktif, tata letak antarmuka katalog, serta penyusunan demo publik.",
    problem:
      "Sistem rekomendasi sering terasa seperti kotak hitam yang hanya menampilkan skor akhir tanpa memperlihatkan bagaimana irisan vektor, dot product, dan bobot tetangga membentuk hasil.",
    approach:
      "Menyusun ruang uji interaktif tempat pengunjung dapat mengedit langsung matriks rating 5×6 dan melihat perubahan koefisien Cosine Similarity, prediksi rating, serta modul operasi matriks secara real-time.",
    stack: ["JavaScript", "HTML/CSS", "Cosine Similarity", "Matriks Manual", "GitHub Pages"],
    visualType: "image",
    imageSrc: "/projects/proyeksi-lab.webp",
    imageAlt:
      "Tangkapan layar Full HD 1920x1080 halaman Lab Matriks Proyeksi menampilkan matriks rating 5x6 dan perhitungan Cosine Similarity",
    imageCaption:
      "Tangkapan layar asli Full HD (1920×1080) Lab Matriks Proyeksi — by48y/sistem-rekomendasi-film-matriks.",
    artifactLabel: "Matriks Voxel 5×6",
    artifactDetail: "30 blok kubus 3D yang berombak mengikuti pola baris-kolom rating pengguna.",
    links: [
      { label: "Demo Langsung", href: "https://by48y.github.io/sistem-rekomendasi-film-matriks/" },
      { label: "Repositori GitHub", href: "https://github.com/by48y/sistem-rekomendasi-film-matriks" },
      { label: "Video Demo", href: "https://youtube.com/shorts/fX7V70fRgac" },
    ],
  },
  {
    id: "data-warehouse",
    index: "03",
    title: "Dashboard Data Warehouse",
    shortTitle: "Data Warehouse",
    subtitle: "Pemodelan Skema Bintang & Visualisasi Metrik Analitik",
    year: "2026",
    filterKey: "data",
    categories: ["Dashboard Data", "Visualisasi", "Struktur ETL"],
    summary:
      "Perancangan alur data dari tabel transaksional mentah menuju model Star Schema dan tampilan dashboard analitik yang ringkas agar pola utama langsung terbaca tanpa kebisingan grafik.",
    role: "Pemodelan tabel fakta dan dimensi, pembersihan data bertahap, penentuan hierarki KPI, serta perancangan tata letak dashboard yang mudah dibaca.",
    problem:
      "Data operasional yang tersebar di banyak tabel mentah lambat dianalisis dan sering menghasilkan tampilan grafik padat yang justru menyembunyikan inti perubahan.",
    approach:
      "Memisahkan lapisan ekstraksi, staging, dan skema bintang terlebih dahulu sebelum memilih bentuk grafik, sehingga setiap filter dan perbandingan angka tetap konsisten serta mudah diaudit.",
    stack: ["Star Schema", "ETL Pipeline", "SQL Modeling", "Dashboard UI", "Data Visualization"],
    visualType: "architecture",
    imageCaption:
      "Diagram arsitektur lapisan data interaktif — tangkapan layar dataset akademik dibagikan saat sesi review agar tidak menampilkan angka buatan.",
    artifactLabel: "Lempeng Star Schema",
    artifactDetail: "4 lempeng keramik arsitektural terhubung ke kolom fakta Bougainvillea Pink & dimensi satelit.",
    links: [],
  },
  {
    id: "minecraft-server-architecture",
    index: "04",
    title: "Minecraft Server Architecture",
    shortTitle: "Minecraft Server",
    subtitle: "Arsitektur Server Multiplayer Modular (Arsip Portofolio Pertama)",
    year: "2024",
    filterKey: "sistem",
    categories: ["Server Architecture", "Infrastruktur", "Modularitas"],
    summary:
      "Merancang dan mengonfigurasi arsitektur server Minecraft modular agar pengalaman bermain multiplayer lintas mod tetap stabil, terstruktur, dan mudah dirawat.",
    role: "Server Architect — perencanaan loader, pemisahan modul modpack, manajemen konfigurasi, serta penempatan host cloud.",
    problem:
      "Server multiplayer berbasis mod sering tidak stabil karena bentrok dependensi antara klien dan server serta beban sumber daya yang tidak terukur.",
    approach:
      "Memisahkan konfigurasi lingkungan Fabric dan Forge melalui manajemen profil Prism serta penerapan infrastruktur terkelola pada HeppyCloud agar sinkronisasi mod tetap konsisten.",
    stack: ["Fabric", "Forge", "Prism", "HeppyCloud"],
    visualType: "blueprint",
    blueprintKind: "minecraft",
    imageCaption:
      "Diagram topologi modular — proyek dari arsip portofolio pertama (tanpa tangkapan layar historis).",
    artifactLabel: "Node Server Modular",
    artifactDetail: "Struktur blok server berlapis mewakili pemisahan loader, profil klien, dan node cloud.",
    links: [],
  },
  {
    id: "roblox-player-data-visualization",
    index: "05",
    title: "Roblox Player Data Visualization",
    shortTitle: "Roblox Data Viz",
    subtitle: "Visualisasi Pola Aktivitas Pemain (Arsip Portofolio Pertama)",
    year: "2024",
    filterKey: "data",
    categories: ["Data Visualization", "Analitik", "Laporan Visual"],
    summary:
      "Membangun laporan visual yang mengubah log aktivitas pemain Roblox menjadi wawasan terstruktur sehingga pola perilaku dan retensi sesi mudah dipahami.",
    role: "Data Visualization Developer — pengolahan log aktivitas, pemilihan tipe grafik yang jujur, dan penyusunan laporan ringkas.",
    problem:
      "Catatan aktivitas pemain dalam bentuk baris mentah sulit dibaca cepat untuk memahami jam ramai, pola sesi, maupun tren partisipasi.",
    approach:
      "Mengelompokkan metrik aktivitas pemain ke dalam visualisasi komparatif yang bersih dan proporsional tanpa elemen hiasan yang menyamarkan data asli.",
    stack: ["Data Visualization", "Charts", "Data Cleaning"],
    visualType: "blueprint",
    blueprintKind: "roblox",
    imageCaption:
      "Skema alur pengolahan data aktivitas pemain — proyek dari arsip portofolio pertama (tanpa angka fiktif).",
    artifactLabel: "Matriks Voxel Aktivitas",
    artifactDetail: "Kisi 3D bertingkat yang memetakan ritme aktivitas pemain tanpa hiasan berlebih.",
    links: [],
  },
];

export const DATA_WAREHOUSE_LAYERS = [
  {
    id: "source",
    step: "01",
    label: "Sumber Transaksi",
    summary: "Tabel operasional mentah dengan format tanggal, kode, dan relasi yang belum seragam.",
    output: "Ekstraksi berkala tanpa mengganggu sistem operasional.",
  },
  {
    id: "staging",
    step: "02",
    label: "Staging & Pembersihan",
    summary: "Validasi nilai kosong, penyeragaman tipe data, dan deduplikasi entri sebelum agregasi.",
    output: "Dataset bersih siap masuk pemodelan analitik.",
  },
  {
    id: "star",
    step: "03",
    label: "Star Schema (Fakta & Dimensi)",
    summary: "Memisahkan tabel fakta ukuran numerik dari tabel dimensi waktu, kategori, dan lokasi.",
    output: "Kueri agregasi cepat dengan penjumlahan yang konsisten.",
  },
  {
    id: "view",
    step: "04",
    label: "Lapisan Dashboard",
    summary: "Hierarki visual tenang: angka utama sejajar dengan konteks pembanding dan filter jelas.",
    output: "Keputusan terbaca dalam hitungan detik tanpa dekorasi berlebih.",
  },
] as const;

export const HELD_WORK_NOTE =
  "Catatan kurasi: proyek Sadare tidak ditampilkan pada etalase publik ini karena masih menunggu penyelesaian revisi akhir dan izin resmi dari pemilik.";

export const DISCIPLINES: DisciplineItem[] = [
  {
    id: "website",
    name: "Website",
    headline: "Arsitektur antarmuka cepat, semantik, dan tahan uji lintas layar.",
    focus:
      "Membangun aplikasi web yang rapi dari struktur folder, routing multi-halaman, manajemen state, sampai performa muat pertama di desktop maupun ponsel.",
    craftDetail:
      "Menjaga aksesibilitas keyboard, kontras warna, HTML semantik, dan kode yang mudah dibaca kembali oleh anggota tim.",
    tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Laravel", "PHP"],
  },
  {
    id: "dashboard",
    name: "Dashboard Data",
    headline: "Menyusun data mentah menjadi tampilan analitik yang jujur dan mudah dibaca.",
    focus:
      "Menghubungkan pemodelan data, tabel fakta-dimensi, dan antarmuka filter agar pembaca menangkap inti perubahan tanpa tersesat di grafik ramai.",
    craftDetail:
      "Memakai angka tabular, perbandingan proporsional, serta memastikan setiap metrik punya sumber perhitungan yang jelas.",
    tools: ["SQL", "Star Schema", "ETL", "Python", "Visualisasi Web"],
  },
  {
    id: "uiux",
    name: "UI/UX",
    headline: "Merancang sistem visual dan alur pakai sebelum menyentuh hiasan.",
    focus:
      "Mulai dari struktur tugas pengguna, wireframe, sistem variabel Figma, hingga uji keterpakaian seperti SUS dan UEQ untuk memvalidasi desain.",
    craftDetail:
      "Mengutamakan ruang napas, skala tipografi yang jelas, dan mikro-teks bahasa Indonesia yang lugas serta membantu pengguna bertindak.",
    tools: ["Figma", "Design System", "Prototyping", "SUS & UEQ"],
  },
  {
    id: "motion",
    name: "Video Motion",
    headline: "Gerak yang menjelaskan gagasan, bukan sekadar efek tempelan.",
    focus:
      "Membuat presentasi video terprogram, koreografi scroll 3D berbasis Three.js dan GSAP, hingga shader WebGL2 interaktif yang tetap ringan di browser.",
    craftDetail:
      "Menghormati prefers-reduced-motion, membatasi animasi ke transform/opacity, dan menghentikan render otomatis saat elemen keluar layar.",
    tools: ["WebGL2 / GLSL", "Three.js", "GSAP ScrollTrigger", "Framer Motion", "Remotion"],
  },
];

export const VALUE_PRINCIPLES: ValuePrinciple[] = [
  {
    title: "Berpikir dari struktur sebelum tampilan",
    detail:
      "Setiap proyek dimulai dari kejelasan masalah, alur data, dan hierarki informasi agar desain tidak sekadar bagus di tangkapan layar tetapi benar-benar bekerja.",
  },
  {
    title: "Tekun merapikan sampai tuntas",
    detail:
      "Tidak berhenti pada versi pertama yang asal jalan; memperbaiki tepi kasus, responsivitas layar kecil, dan detail kecil yang sering dilewatkan.",
  },
  {
    title: "Rasa visual yang disiplin",
    detail:
      "Menjaga proporsi huruf, jarak antar-elemen, ritme gerak, dan ketajaman kontras supaya nyaman dilihat dalam waktu lama.",
  },
  {
    title: "Cepat beradaptasi di stack baru",
    detail:
      "Terbiasa berpindah kebutuhan dari Laravel dan MySQL, Next.js dan shader WebGL2, sampai video terprogram Remotion saat proyek menuntutnya.",
  },
  {
    title: "Terbuka membantu teman dan tim",
    detail:
      "Terbiasa mendampingi rekan satu kelompok maupun lintas divisi saat merapikan antarmuka, memecah kendala kode, atau menyiapkan publikasi acara kampus.",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Pahami Masalah & Struktur",
    stageLabel: "Kerangka Wireframe",
    summary:
      "Memetakan tujuan pengguna, batasan data, dan alur utama sebelum membuka editor kode atau kanvas desain.",
    checks: [
      "Merangkum pertanyaan utama yang harus dijawab oleh halaman atau aplikasi",
      "Menentukan struktur data dan sumber kebenaran agar tidak terjadi duplikasi",
      "Memisahkan kebutuhan inti dari fitur tambahan yang mengganggu fokus",
    ],
  },
  {
    number: "02",
    title: "Rancang Skala & Sistem Visual",
    stageLabel: "Penyelarasan Lapisan",
    summary:
      "Menetapkan palet kontras, pasangan tipografi, grid responsif, dan prototipe lintas perangkat sejak awal.",
    checks: [
      "Menguji rasio kontras teks dan batas komponen agar aman dibaca",
      "Menyusun tata letak mobile 390px dan desktop 1440px secara bersamaan",
      "Menghindari pola template generik yang tidak sesuai karakter proyek",
    ],
  },
  {
    number: "03",
    title: "Bangun Kode & Gerak Presisi",
    stageLabel: "Material & Inti Optik",
    summary:
      "Mengimplementasikan komponen terstruktur, interaksi langsung, serta animasi 3D dan scroll 60fps yang ringan.",
    checks: [
      "Memastikan komponen mudah dirawat dan ketat secara tipe TypeScript",
      "Menyediakan jalur fallback bila fitur grafis seperti WebGL tidak tersedia",
      "Menghormati prefers-reduced-motion serta dukungan navigasi keyboard",
    ],
  },
  {
    number: "04",
    title: "Audit Visual & Rapikan Detail",
    stageLabel: "Monolit Terkunci Tuntas",
    summary:
      "Menguji hasil nyata di viewport desktop dan mobile, memeriksa console, tautan, overflow, hingga ketajaman aset sebelum rilis.",
    checks: [
      "Mengecek tangkapan layar tiap halaman di layar lebar maupun ponsel 390px",
      "Memastikan nol error runtime, nol overflow horizontal, dan metadata lengkap",
      "Membersihkan kode mati, aset usang, dan data lama sebelum deploy",
    ],
  },
];

export const ACTIVE_AFFILIATIONS: AffiliationEntry[] = [
  {
    entity: "Politeknik Caltex Riau (PCR)",
    role: "Mahasiswa Teknik Informatika",
    period: "2025–2029",
    note: "Fokus pada pengembangan perangkat lunak, interaksi manusia-komputer, aljabar matriks, dan pemodelan data.",
  },
  {
    entity: "UKM Caltex Techno Scientist (CTS)",
    role: "Divisi Mobile Programming",
    period: "Aktif",
    note: "Terlibat dalam eksplorasi pengembangan aplikasi mobile dan kegiatan teknologi mahasiswa.",
  },
  {
    entity: "UKM CSIRT Politeknik Caltex Riau",
    role: "Divisi Publikasi",
    period: "Aktif",
    note: "Menangani perancangan visual publikasi, konsistensi materi komunikasi, dan media informasi organisasi.",
  },
  {
    entity: "Kepanitiaan Kampus — ISO & PKM",
    role: "Panitia Pelaksana",
    period: "Aktif",
    note: "Berkontribusi dalam koordinasi teknis, dokumentasi visual, dan kelancaran kegiatan akademik serta kemahasiswaan.",
  },
];

export const EDUCATION_AND_EXPERIENCE: AffiliationEntry[] = [
  {
    entity: "PT Perkebunan Nusantara IV (PTPN IV) Regional 3",
    role: "Praktik Kerja Lapangan (PKL)",
    period: "Agu–Des 2024",
    note: "Mendukung pekerjaan operasional IT, pengolahan data, dukungan proyek digital, dan kebutuhan teknis harian.",
  },
  {
    entity: "SMKN 2 Pekanbaru",
    role: "Riwayat Pendidikan — Rekayasa Perangkat Lunak (RPL)",
    period: "Lulusan",
    note: "Fondasi awal pemrograman web, logika perangkat lunak, dan ketertarikan pada desain antarmuka.",
  },
];

export const CERTIFICATES: CertificateEntry[] = [
  {
    title: "Beasiswa Data Science IDCamp 2024",
    organizer: "IDCamp",
    year: "2024",
    status: "Pengembangan fondasi analisis data & machine learning; berkas verifikasi tersedia saat diminta",
  },
  {
    title: "Samsung Innovation Campus Batch 8 — Tim SLEKERS",
    organizer: "Samsung Innovation Campus",
    year: "2024",
    status: "Kolaborasi proyek tim berfokus pada sistem logika terstruktur & eksekusi; berkas tersedia saat diminta",
  },
];

export const CONTACT_TOPICS: readonly ContactTopic[] = [
  {
    id: "magang",
    label: "Peluang Magang & Evaluasi Portofolio",
    subject: "[Magang / Rekrutmen] Diskusi Portofolio Aby Amanullah",
    description:
      "Untuk tim engineering, desain produk, atau rekruter yang ingin meninjau kode, studi kasus, atau menjadwalkan wawancara magang.",
    accent: "olive",
  },
  {
    id: "akademik",
    label: "Diskusi Akademik & Proyek Kampus",
    subject: "[Akademik / PCR] Diskusi Karya & Riset",
    description:
      "Untuk dosen, pembimbing, atau rekan mahasiswa yang ingin membahas proyek web, dashboard data, atau eksperimen visual.",
    accent: "pink",
  },
  {
    id: "kolaborasi",
    label: "Kolaborasi Tim & Komunitas",
    subject: "[Kolaborasi Komunitas] Halo Aby Amanullah",
    description:
      "Untuk kegiatan komunitas teknologi, UKM, publikasi acara, atau kolaborasi riset antarmuka non-komersial.",
    accent: "olive",
  },
] as const;
