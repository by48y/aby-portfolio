export interface ProjectLink {
  label: string;
  href: string;
}

export type ProjectFilterKey = "semua" | "website" | "data" | "sistem";

export interface ProjectItem {
  id: string;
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
  links: ProjectLink[];
}

export interface CoreSkill {
  id: string;
  name: string;
  headline: string;
  deliverable: string;
  tools: string[];
  proofProjectIds: string[];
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
  credentialUrl?: string;
}

export interface NavRouteItem {
  href: string;
  label: string;
  summary: string;
}

export interface ContactTopic {
  id: string;
  label: string;
  subject: string;
  description: string;
}

export interface ArchiveProjectItem {
  id: string;
  title: string;
  period: string;
  category: "Web" | "Desktop" | "Hardware" | "UI/UX";
  description: string;
  techStack: string[];
}

export interface CommitteeRoleEntry {
  id: string;
  role: string;
  entity: string;
  period: string;
  description: string;
  archiveUrl?: string;
}

export interface DesignGalleryItem {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  isBanner?: boolean;
}

export interface StoryChapter {
  id: string;
  step: string;
  period: string;
  title: string;
  paragraphs: string[];
  visualVariant: "rain" | "bridge" | "campus" | "craft";
  imageSrc?: string;
  imageAlt?: string;
  highlights: string[];
}

export const IDENTITY = {
  name: "Aby Amanullah",
  role: "Web Developer · UI Designer · Motion Builder",
  institution: "Politeknik Caltex Riau",
  major: "Teknik Informatika",
  studyPeriod: "2025–2029",
  city: "Pekanbaru",
  tagline:
    "Membangun website yang cepat, dashboard data yang terbaca, antarmuka UI/UX yang rapi, dan video motion dari struktur masalah sampai siap dipakai.",
  story: [
    "Berawal dari jurusan Rekayasa Perangkat Lunak (RPL) di SMKN 2 Pekanbaru serta pengalaman PKL di PTPN IV Regional 3 dan Telkom Sudirman & Telkom Akses, saya terbiasa membangun antarmuka dan kode yang rapi.",
    "Kini berkuliah di Teknik Informatika Politeknik Caltex Riau (2025–2029), aktif di UKM Caltex Techno Scientist (CTS) Divisi Mobile Programming, UKM CSIRT PCR Divisi Publikasi, serta Panitia ISO & PKM.",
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

export const TECH_STACK_FRAMEWORKS = [
  "Next.js",
  "React",
  "Laravel",
  "Tailwind CSS",
] as const;

export const TECH_STACK_DESIGN_DATA = [
  "MySQL & Star Schema",
  "Figma",
  "GSAP & Lenis",
  "Framer Motion",
  "WebGL2 / GLSL",
  "Remotion",
  "Arduino",
  "Spline",
  "Canva",
  "VS Code",
] as const;

export const NAV_ROUTES: readonly NavRouteItem[] = [
  { href: "/", label: "Beranda", summary: "Ringkasan karya, bahasa pemrograman & profil" },
  { href: "/karya", label: "Karya", summary: "13 proyek nyata, arsip awal & galeri desain" },
  { href: "/tentang", label: "Tentang", summary: "Cerita perjalanan, PCR aktif, riwayat & sertifikat" },
  { href: "/mainan", label: "Mainan", summary: "Mini-game interaktif bertema logika, keamanan siber & ASCII" },
  { href: "/kontak", label: "Kontak", summary: "Diskusi proyek, magang & kolaborasi" },
] as const;

export const MARQUEE_ITEMS = [
  "TypeScript",
  "Next.js",
  "React",
  "Laravel",
  "Python",
  "PHP",
  "SQL",
  "Tailwind CSS",
  "Figma",
  "WebGL2 & Motion",
] as const;

export const PROJECTS: readonly ProjectItem[] = [
  {
    id: "bitesavr",
    title: "BiteSavr",
    shortTitle: "BiteSavr",
    subtitle: "Web Penyelamatan Makanan Surplus & Video Presentasi",
    year: "2026",
    filterKey: "website",
    categories: ["Website", "UI/UX", "Motion"],
    highlightBadge: "Uji SUS & UEQ",
    summary:
      "Aplikasi web tiga peran (pembeli, mitra kuliner, dan admin) untuk menjual makanan surplus berdiskon dan menyalurkan donasi pangan di Pekanbaru, lengkap dengan peta Leaflet dan video presentasi 60fps.",
    role: "Perancangan antarmuka, implementasi Laravel full-stack, validasi kegunaan SUS/UEQ, dan video motion.",
    problem:
      "Makanan layak konsumsi di hotel dan restoran sering terbuang di akhir jam buka karena belum ada saluran cepat yang menghubungkan mitra dengan pembeli lokal.",
    approach:
      "Merancang katalog promo dengan timer batas ambil, alur reservasi ringkas, verifikasi transaksi mitra, dan evaluasi kegunaan menggunakan kuesioner SUS & UEQ.",
    stack: ["Laravel 13", "PHP 8.3", "MySQL", "Tailwind CSS", "Leaflet", "Remotion"],
    visualType: "image",
    imageSrc: "/projects/bitesavr-home.webp",
    imageAlt: "Tangkapan layar Full HD beranda BiteSavr",
    imageCaption: "Tangkapan layar asli Full HD (1920×1080) — github.com/by48y/bitesavr",
    links: [{ label: "Repositori GitHub", href: "https://github.com/by48y/bitesavr" }],
  },
  {
    id: "proyeksi",
    title: "Proyeksi — Sistem Rekomendasi Film",
    shortTitle: "Proyeksi",
    subtitle: "Algoritma Cosine Similarity & Lab Matriks Interaktif",
    year: "2026",
    filterKey: "website",
    categories: ["Website", "Algoritma", "UI/UX"],
    summary:
      "Aplikasi rekomendasi film yang membuka seluruh perhitungan aljabar matriks (dot product, norma, dan Cosine Similarity) langkah demi langkah secara interaktif tanpa pustaka solver eksternal.",
    role: "Perancangan arsitektur aplikasi, penulisan solver matriks JavaScript murni, dan desain Lab Matriks.",
    problem:
      "Sistem rekomendasi umumnya hanya menampilkan hasil akhir tanpa memperlihatkan bagaimana bobot rating dan kemiripan vektor dihitung.",
    approach:
      "Membangun Lab Matriks 5×6 yang dapat diedit langsung oleh pengguna sehingga perubahan skor dan rekomendasi langsung terhitung secara real-time.",
    stack: ["JavaScript", "HTML & CSS", "Cosine Similarity", "Aljabar Matriks"],
    visualType: "image",
    imageSrc: "/projects/proyeksi-lab.webp",
    imageAlt: "Tangkapan layar Full HD Lab Matriks pada aplikasi Proyeksi",
    imageCaption: "Tangkapan layar asli Full HD (1920×1080) — github.com/by48y/sistem-rekomendasi-film-matriks",
    links: [
      {
        label: "Repositori GitHub",
        href: "https://github.com/by48y/sistem-rekomendasi-film-matriks",
      },
    ],
  },
  {
    id: "data-warehouse",
    title: "Dashboard Data Warehouse",
    shortTitle: "Data Warehouse",
    subtitle: "Pemodelan Star Schema, Alur ETL & Visualisasi Analitik",
    year: "2026",
    filterKey: "data",
    categories: ["Dashboard Data", "SQL", "ETL"],
    summary:
      "Pemodelan gudang data menggunakan Star Schema (tabel fakta dan empat dimensi) beserta struktur staging ETL agar data mentah siap dibaca pada dashboard analitik.",
    role: "Pemodelan tabel fakta/dimensi, alur pembersihan staging, dan perancangan hierarki tampilan analitik.",
    problem:
      "Data operasional yang tersebar di banyak tabel membuat pencarian tren lambat dan menyulitkan perbandingan antar dimensi.",
    approach:
      "Memisahkan alur ke empat tahap terstruktur (Sumber → Staging → Star Schema → Dashboard) dengan visualisasi skema transparan tanpa angka KPI fiktif.",
    stack: ["SQL", "Star Schema", "ETL Modeling", "Data Visualization"],
    visualType: "architecture",
    imageCaption: "Diagram arsitektur 4-lapis interaktif (tanpa angka KPI rekaan).",
    links: [],
  },
  {
    id: "minecraft-server-architecture",
    title: "Minecraft Server Architecture",
    shortTitle: "Minecraft Server",
    subtitle: "Infrastruktur Server Modular & Konfigurasi Loader",
    year: "2024",
    filterKey: "sistem",
    categories: ["Infrastruktur", "Server"],
    summary:
      "Pengaturan lingkungan server dan manajemen modpack berbasis Fabric, Forge, Prism Launcher, serta node cloud HeppyCloud dari arsip proyek portofolio awal.",
    role: "Konfigurasi loader, pemisahan dependensi mod, dan pengelolaan node server cloud.",
    problem:
      "Server komunitas bermod sering mengalami konflik dependensi dan ketidaksesuaian versi antar pemain.",
    approach:
      "Menyusun profil Prism terstandar serta pemisahan konfigurasi Fabric/Forge agar sesi bermain tetap stabil.",
    stack: ["Fabric", "Forge", "Prism Launcher", "HeppyCloud"],
    visualType: "blueprint",
    blueprintKind: "minecraft",
    imageCaption: "Diagram topologi arsip proyek portofolio pertama (2024).",
    links: [],
  },
  {
    id: "roblox-player-data-viz",
    title: "Roblox Player Data Visualization",
    shortTitle: "Roblox Data Viz",
    subtitle: "Visualisasi Grafik Aktivitas Pemain",
    year: "2024",
    filterKey: "data",
    categories: ["Data", "Visualisasi"],
    summary:
      "Pengolahan log interaksi pemain menjadi laporan grafik ringkas agar pola aktivitas dan metrik bermain mudah dibaca dari arsip proyek portofolio awal.",
    role: "Pembersihan data sesi dan penyusunan tata letak grafik pembacaan metrik.",
    problem:
      "Catatan mentah aktivitas pemain sulit dievaluasi tanpa ringkasan visual yang terstruktur.",
    approach:
      "Mengelompokkan metrik inti ke format grafik yang bersih dan proporsional tanpa elemen visual berlebihan.",
    stack: ["Data Visualization", "Charts", "Data Cleaning"],
    visualType: "blueprint",
    blueprintKind: "roblox",
    imageCaption: "Alur pengolahan data arsip proyek portofolio pertama (2024).",
    links: [],
  },
] as const;

export const ARCHIVE_PROJECTS: readonly ArchiveProjectItem[] = [
  {
    id: "arduino-led",
    title: "Membuat LED dengan Arduino",
    period: "2024",
    category: "Hardware",
    description:
      "Proyek perangkat keras eksplorasi kontrol dan pola nyala lampu LED menggunakan papan mikrokontroler Arduino serta pemrograman C++.",
    techStack: ["Arduino", "C++", "Hardware"],
  },
  {
    id: "persona-promotion-ui",
    title: 'Design Website "Persona Promotion"',
    period: "2024",
    category: "UI/UX",
    description:
      "Perancangan konsep antarmuka website promosi bergaya editorial yang terinspirasi dari estetika visual seri Persona.",
    techStack: ["Figma", "UI/UX", "Web Design"],
  },
  {
    id: "web-aplikasi-kasir",
    title: "Website Aplikasi Kasir",
    period: "2024",
    category: "Web",
    description:
      "Konsep aplikasi kasir (Point of Sale) berbasis web untuk pencatatan item belanja, perhitungan total, dan alur transaksi harian.",
    techStack: ["Web", "Frontend", "POS"],
  },
  {
    id: "web-aplikasi-tabungan",
    title: "Website Aplikasi Tabungan",
    period: "2024",
    category: "Web",
    description:
      "Konsep aplikasi web pencatatan dan pengelolaan saldo tabungan pribadi agar arus masuk dan keluar mudah dipantau.",
    techStack: ["Web", "Frontend", "Finance"],
  },
  {
    id: "java-kasir-desktop",
    title: "Aplikasi Kasir Menggunakan Java",
    period: "2024",
    category: "Desktop",
    description:
      "Aplikasi kasir desktop yang dibangun dengan bahasa Java dan pendekatan pemrograman berorientasi objek (OOP).",
    techStack: ["Java", "OOP", "Desktop"],
  },
  {
    id: "java-flora-fauna",
    title: "Aplikasi Log Pencatatan Flora dan Fauna",
    period: "2024",
    category: "Desktop",
    description:
      "Aplikasi desktop berbasis Java untuk mencatat, menyimpan, dan mengelola data log observasi flora dan fauna secara terstruktur.",
    techStack: ["Java", "Data Management", "Desktop"],
  },
  {
    id: "anime-list-jikan",
    title: "Website Anime List Menggunakan API Jikan",
    period: "2024",
    category: "Web",
    description:
      "Website katalog daftar anime yang mengambil serta menampilkan data judul secara dinamis melalui integrasi Jikan API.",
    techStack: ["Web", "API", "Frontend"],
  },
  {
    id: "mk1-promotion-web",
    title: "Website Mortal Kombat 1 Promotion",
    period: "2024",
    category: "Web",
    description:
      "Konsep website promosi bertema Mortal Kombat 1 dengan fokus pada tata letak halaman, komposisi visual, dan antarmuka pengguna.",
    techStack: ["Web", "UI/UX", "Frontend"],
  },
] as const;

export const HELD_WORK_NOTE =
  "Proyek Sadare sengaja belum ditampilkan di sini; baru akan dipublikasikan sesudah revisi final selesai dan memperoleh izin pemilik.";

export const CORE_SKILLS: readonly CoreSkill[] = [
  {
    id: "website",
    name: "Website & Web App",
    headline: "Website profil, katalog produk, hingga aplikasi web multi-peran.",
    deliverable:
      "Struktur kode rapi, responsif di HP dan desktop, SEO dasar siap pakai, dan performa muat cepat untuk kebutuhan UMKM, organisasi, maupun produk digital.",
    tools: ["Next.js", "React", "TypeScript", "Laravel", "PHP", "Tailwind CSS"],
    proofProjectIds: ["bitesavr", "proyeksi"],
  },
  {
    id: "data",
    name: "Dashboard & Data",
    headline: "Mengubah data mentah jadi skema rapi dan visualisasi yang langsung dipahami.",
    deliverable:
      "Perancangan Star Schema, query SQL, perhitungan matriks/algoritma, hingga tampilan dashboard yang jujur terhadap sumber datanya.",
    tools: ["SQL", "Python", "MySQL", "Star Schema", "Data Visualization"],
    proofProjectIds: ["data-warehouse", "proyeksi", "roblox-player-data-viz"],
  },
  {
    id: "uiux",
    name: "UI/UX Design",
    headline: "Antarmuka bersih, mudah dipelajari pengguna baru, dan kuat secara kontras.",
    deliverable:
      "Wireframe hingga prototipe Figma, sistem warna dan tipografi terukur, serta validasi keterpakaian langsung (SUS & UEQ).",
    tools: ["Figma", "Design System", "SUS & UEQ", "Aksesibilitas"],
    proofProjectIds: ["bitesavr", "proyeksi"],
  },
  {
    id: "motion",
    name: "Motion & Interaksi",
    headline: "Video presentasi 60fps dan interaksi halaman yang halus tanpa memberatkan layar.",
    deliverable:
      "Animasi scroll GSAP & Framer Motion, shader ASCII WebGL2, hingga video presentasi produk berbasis Remotion yang tetap mematuhi reduced-motion.",
    tools: ["GSAP", "Framer Motion", "WebGL2 / GLSL", "Remotion"],
    proofProjectIds: ["bitesavr"],
  },
] as const;

export const DATA_WAREHOUSE_LAYERS = [
  {
    id: "source",
    step: "01",
    label: "Sumber Data",
    summary: "Mengumpulkan catatan transaksi dan entitas mentah dengan batas skema yang jelas.",
    output: "Dataset mentah terklasifikasi",
  },
  {
    id: "staging",
    step: "02",
    label: "Staging & Pembersihan",
    summary: "Menyeragamkan format tanggal, tipe data, dan menghapus duplikasi sebelum dimuat.",
    output: "Tabel staging tervalidasi",
  },
  {
    id: "star",
    step: "03",
    label: "Star Schema",
    summary: "Menyusun tabel fakta di tengah yang terhubung ke dimensi Waktu, Lokasi, Produk, dan Unit.",
    output: "Model fakta & dimensi siap kueri",
  },
  {
    id: "dashboard",
    step: "04",
    label: "Lapisan Dashboard",
    summary: "Menampilkan agregasi metrik dan filter dimensi secara ringkas untuk pengambilan keputusan.",
    output: "Tampilan analitik terbaca cepat",
  },
] as const;

export const ACTIVE_AFFILIATIONS: readonly AffiliationEntry[] = [
  {
    entity: "Politeknik Caltex Riau",
    role: "Mahasiswa Teknik Informatika",
    period: "2025–2029",
    note: "Fokus pada rekayasa web, basis data, interaksi manusia dan komputer, serta grafika interaktif.",
  },
  {
    entity: "UKM Caltex Techno Scientist (CTS)",
    role: "Divisi Mobile Programming",
    period: "Aktif",
    note: "Merancang logistik acara, menyusun dokumentasi strategis, dan membangun proyek aplikasi di Divisi Mobile Programming.",
  },
  {
    entity: "UKM CSIRT PCR",
    role: "Divisi Publikasi",
    period: "Aktif",
    note: "Menyusun materi visual dan komunikasi edukasi keamanan siber serta mempelajari protokol mitigasi insiden.",
  },
  {
    entity: "Panitia ISO & PKM",
    role: "Panitia Kegiatan Kampus",
    period: "Aktif",
    note: "Mendukung operasional, dokumentasi, dan media kegiatan kemahasiswaan.",
  },
] as const;

export const EDUCATION_AND_EXPERIENCE: readonly AffiliationEntry[] = [
  {
    entity: "PT Perkebunan Nusantara IV Regional 3",
    role: "Praktik Kerja Lapangan (PKL) — Infrastruktur TI & Bisnis Support",
    period: "Jul–Des 2024 · 6 bln",
    note: "Menangani operasional infrastruktur TI, jaringan, troubleshooting perangkat keras/lunak, serta dukungan bisnis support selama enam bulan — selesai dengan predikat Amat Baik.",
  },
  {
    entity: "Telkom Sudirman & Telkom Akses",
    role: "Internship Data Analyst",
    period: "Riwayat Magang",
    note: "Menganalisis dataset perusahaan, menyusun visualisasi data interaktif, dan merangkum insight berbasis metrik untuk mendukung evaluasi tim.",
  },
  {
    entity: "SMKN 2 Pekanbaru",
    role: "Riwayat Pendidikan — Pengembangan Perangkat Lunak dan Gim (RPL)",
    period: "Lulus 2025",
    note: "Fondasi pemrograman web, basis data, dan pengembangan perangkat lunak (riwayat pendidikan, bukan afiliasi aktif).",
  },
] as const;

export const COMMITTEE_ARCHIVE: readonly CommitteeRoleEntry[] = [
  {
    id: "iso-pcr-2026",
    role: "Fotografer & Tim Dokum",
    entity: "ISO PCR 2026 (Informative Study & Orientation)",
    period: "Agt 2026",
    description:
      "Dokumentasi resmi kegiatan orientasi bagi 1.044 mahasiswa baru Politeknik Caltex Riau (11–20 Agustus 2026, tema Silver Milestone: Be IDEAL, Great Character, Big Impact) beserta manajemen arsip Google Drive.",
    archiveUrl: "https://drive.google.com/drive/folders/1Zmm8MMr9PLgScg2U57c15khWJmDvwigN",
  },
  {
    id: "pkm-bem-pcr",
    role: "Fotografer & Dokumentasi",
    entity: "Sosialisasi PKM — BEM Politeknik Caltex Riau",
    period: "2026",
    description:
      "Mendokumentasikan acara Sosialisasi Program Kreativitas Mahasiswa (PKM) menuju PIMNAS yang diselenggarakan Kementerian PSDM BEM Politeknik Caltex Riau.",
  },
  {
    id: "sts-2026",
    role: "Tim Dokum",
    entity: "STS 2026",
    period: "2026",
    description:
      "Melakukan liputan visual secara real-time, menjaga kualitas estetika foto dan video, serta mengelola distribusi media pasca-acara.",
    archiveUrl:
      "https://drive.google.com/drive/folders/1Jv1tjotZPXQs2v4lkvLLgCEunofs3Sxy?usp=sharing",
  },
  {
    id: "cyberconnect-2026",
    role: "Participant / Committee",
    entity: "CyberConnect CSIRT PCR X ERC UNRI 2026",
    period: "2026",
    description:
      "Berkolaborasi lintas institusi dalam eksekusi acara keamanan siber, mengelola alur komunikasi, dan mendukung kelancaran teknis operasional.",
  },
] as const;

export const CERTIFICATES: readonly CertificateEntry[] = [
  {
    title: "Juara 2 Web Design Computer Science Festival 2024",
    organizer: "Universitas Riau",
    year: "Nov 2024",
    status: "Penghargaan Juara 2 kompetisi Web Design tingkat Computer Science Festival 2024.",
  },
  {
    title: "Sertifikat Kompetensi Software Development (Pemrograman)",
    organizer: "BNSP (Badan Nasional Sertifikasi Profesi)",
    year: "Mei 2025 – Mei 2028",
    status: "Sertifikasi kompetensi nasional bidang Software Development (Pemrograman).",
  },
  {
    title: "CCNA: Switching, Routing, and Wireless Essentials",
    organizer: "Cisco Networking Academy",
    year: "Des 2026",
    status: "Lencana kredensial digital terverifikasi melalui Credly.",
    credentialUrl: "https://www.credly.com/badges/a35ccbf4-9f09-4d63-b2ff-0e2efdbf7cf5",
  },
  {
    title: "CCNA: Introduction to Networks",
    organizer: "Cisco Networking Academy",
    year: "Des 2026",
    status: "Lencana kredensial digital terverifikasi melalui Credly.",
    credentialUrl: "https://www.credly.com/badges/70752da1-32c7-41e1-b997-fec98a0de134",
  },
  {
    title: "Samsung Tech Institute Batch 6, Handheld Product",
    organizer: "Samsung Electronics",
    year: "Apr 2025",
    status: "Sertifikat penyelesaian program Samsung Tech Institute Batch 6 (Handheld Product).",
  },
  {
    title: "Samsung Innovation Campus Batch 6",
    organizer: "Samsung Electronics",
    year: "Jan 2025",
    status: "Sertifikat program pengembangan teknologi Samsung Innovation Campus Batch 6.",
  },
  {
    title: "Peserta Competitive Programming RECURSION 2.0",
    organizer: "Universitas Hasanuddin",
    year: "Nov 2026",
    status: "Sertifikat keikutsertaan kompetisi pemrograman kompetitif RECURSION 2.0.",
  },
  {
    title: "Peserta Seminar Nasional The Best Version of Yourself",
    organizer: "Indonesia Seminar",
    year: "Nov 2025",
    status: "Sertifikat kepesertaan seminar nasional pengembangan diri.",
  },
  {
    title: "Beasiswa Data Science IDCamp 2024",
    organizer: "Indosat Ooredoo Hutchison · Dicoding",
    year: "2024",
    status: "Tercatat pada arsip portofolio dan pendidikan.",
  },
  {
    title: "Samsung Innovation Campus Batch 8 — Tim SLEKERS",
    organizer: "Samsung Innovation Campus",
    year: "2024",
    status: "Keikutsertaan tercatat bersama Tim SLEKERS.",
  },
] as const;

export const DESIGN_GALLERY: readonly DesignGalleryItem[] = [
  {
    id: "design-1",
    src: "/designs/design-1.webp",
    alt: "Karya Desain 1 — Poster Vertikal",
    width: 900,
    height: 1600,
    isBanner: false,
  },
  {
    id: "design-2",
    src: "/designs/design-2.webp",
    alt: "Karya Desain 2 — Poster Vertikal",
    width: 900,
    height: 1600,
    isBanner: false,
  },
  {
    id: "design-3",
    src: "/designs/design-3.webp",
    alt: "Karya Desain 3 — Eksplorasi Grafis",
    width: 1280,
    height: 1600,
    isBanner: false,
  },
  {
    id: "design-4",
    src: "/designs/design-4.webp",
    alt: "Karya Desain 4 — Banner Horizontal",
    width: 1600,
    height: 512,
    isBanner: true,
  },
  {
    id: "design-5",
    src: "/designs/design-5.webp",
    alt: "Karya Desain 5 — Banner Horizontal",
    width: 1600,
    height: 512,
    isBanner: true,
  },
  {
    id: "design-6",
    src: "/designs/design-6.webp",
    alt: "Karya Desain 6 — Poster Vertikal",
    width: 900,
    height: 1600,
    isBanner: false,
  },
  {
    id: "design-7",
    src: "/designs/design-7.webp",
    alt: "Karya Desain 7 — Visual Persegi",
    width: 938,
    height: 938,
    isBanner: false,
  },
  {
    id: "design-8",
    src: "/designs/design-8.webp",
    alt: "Karya Desain 8 — Tata Letak Panjang",
    width: 681,
    height: 1600,
    isBanner: false,
  },
  {
    id: "design-9",
    src: "/designs/design-9.webp",
    alt: "Karya Desain 9 — Elemen Grafis Ringkas",
    width: 312,
    height: 294,
    isBanner: false,
  },
] as const;

export const STORY_CHAPTERS: readonly StoryChapter[] = [
  {
    id: "smkn2-rpl",
    step: "01",
    period: "Fondasi · Lulus",
    title: "Langkah Awal di RPL SMKN 2 Pekanbaru",
    paragraphs: [
      "Perjalanan teknis dimulai dari jurusan Rekayasa Perangkat Lunak (RPL) di SMKN 2 Pekanbaru. Di sana, fondasi pemrograman web, basis data, logika Java, serta eksperimen antarmuka mulai terbentuk.",
      "Ketertarikan pada estetika UI/UX yang ekspresif mendorong kebiasaan menggabungkan kode yang terstruktur dengan tata letak visual yang nyaman dipandang.",
    ],
    visualVariant: "rain",
    imageSrc: "/scenery/story-pekanbaru-rain.png",
    imageAlt: "Ilustrasi suasana hujan tenang di Pekanbaru",
    highlights: ["SMKN 2 Pekanbaru (Lulus)", "Java, PHP & Web Dasar", "Eksplorasi UI/UX"],
  },
  {
    id: "pkl-industri",
    step: "02",
    period: "2024 · Pengalaman Lapangan",
    title: "Belajar Ritme Industri di PTPN IV & Telkom",
    paragraphs: [
      "Selama Praktik Kerja Lapangan (PKL) di PT Perkebunan Nusantara IV Regional 3 (Agu–Des 2024), saya menangani infrastruktur jaringan, troubleshooting perangkat keras/lunak, serta dukungan kerja digital harian.",
      "Kesempatan magang Data Analyst di Telkom Sudirman & Telkom Akses turut melatih kebiasaan membaca dataset perusahaan dan merangkumnya ke visualisasi yang ringkas.",
    ],
    visualVariant: "rain",
    imageSrc: "/scenery/story-pekanbaru-rain.png",
    imageAlt: "Ilustrasi suasana kerja dan hujan di Pekanbaru",
    highlights: ["PTPN IV Regional 3", "Telkom Sudirman & Telkom Akses", "IT Support & Data"],
  },
  {
    id: "pcr-kampus",
    step: "03",
    period: "2025–2029 · Aktif Sekarang",
    title: "Teknik Informatika PCR & Komunitas Kampus",
    paragraphs: [
      "Kini menempuh studi Teknik Informatika di Politeknik Caltex Riau (2025–2029), mendalami kembali fondasi Python, C++, SQL, pemodelan data, serta rekayasa aplikasi web modern.",
      "Di luar kelas, saya aktif di UKM Caltex Techno Scientist (CTS) Divisi Mobile Programming, UKM CSIRT PCR Divisi Publikasi, dan Panitia ISO & PKM termasuk peran Tim Dokum pada ISO PCR 2026 serta STS 2026.",
    ],
    visualVariant: "campus",
    imageSrc: "/hero/aby-portrait-clean.png",
    imageAlt: "Potret kartun Aby Amanullah",
    highlights: ["Politeknik Caltex Riau", "UKM CTS · Mobile", "UKM CSIRT · Publikasi", "ISO & PKM"],
  },
  {
    id: "studio-craft",
    step: "04",
    period: "Sekarang · Pekanbaru",
    title: "Meracik Web, Data, UI/UX & Motion Secara Jujur",
    paragraphs: [
      "Setiap proyek—mulai dari BiteSavr, lab aljabar Proyeksi, hingga pemodelan Star Schema—dibangun agar masalahnya jelas, datanya transparan tanpa angka rekaan, dan antarmukanya mudah dipakai.",
      "Dari Pekanbaru dengan sentuhan ruang kerja yang tenang ala studio Kyoto, saya terus mengeksplorasi Next.js, TypeScript, WebGL2 ASCII, dan animasi 60fps.",
    ],
    visualVariant: "bridge",
    imageSrc: "/scenery/story-kyoto-bridge.png",
    imageAlt: "Ilustrasi jembatan tenang bernuansa studio Kyoto",
    highlights: ["Next.js & TypeScript", "Star Schema & SQL", "Figma & WebGL2", "60fps Motion"],
  },
] as const;

export const CONTACT_TOPICS: readonly ContactTopic[] = [
  {
    id: "proyek",
    label: "Diskusi Proyek / UMKM",
    subject: "Diskusi Website atau Proyek Digital — Aby Amanullah",
    description:
      "Ingin berdiskusi kebutuhan website, antarmuka UI/UX, dashboard data, atau meninjau kecocokan keahlian Aby dengan kebutuhan tim atau UMKM kamu.",
  },
  {
    id: "magang",
    label: "Magang & Riset",
    subject: "Peluang Magang / Riset — Aby Amanullah",
    description:
      "Terbuka untuk peluang magang, proyek riset dosen, atau peninjauan repositori kode di bidang Web, UI/UX, dan Data.",
  },
  {
    id: "kampus",
    label: "Kampus & Komunitas",
    subject: "Kolaborasi Kampus / Komunitas — Aby Amanullah",
    description:
      "Kolaborasi kegiatan UKM, kepanitiaan, pengembangan karya bersama, atau berbagi materi teknis.",
  },
] as const;
