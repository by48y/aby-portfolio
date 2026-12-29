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
    "Berawal dari jurusan Rekayasa Perangkat Lunak (RPL) di SMKN 2 Pekanbaru dan pengalaman PKL di PTPN IV Regional 3, saya terbiasa membangun antarmuka dan kode yang rapi.",
    "Kini berkuliah di Teknik Informatika Politeknik Caltex Riau (2025–2029), aktif di UKM CTS Mobile Programming, UKM CSIRT Publikasi, serta kepanitiaan ISO dan PKM.",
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
] as const;

export const NAV_ROUTES: readonly NavRouteItem[] = [
  { href: "/", label: "Beranda", summary: "Ringkasan karya, bahasa pemrograman & profil" },
  { href: "/karya", label: "Karya", summary: "5 proyek nyata beserta stack & kode sumber" },
  { href: "/tentang", label: "Tentang", summary: "Keahlian, PCR aktif, riwayat & sertifikat" },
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
    entity: "UKM CTS (Caltex Tech Society)",
    role: "Divisi Mobile Programming",
    period: "Aktif",
    note: "Belajar bersama dan membangun proyek aplikasi lintas platform di lingkungan kampus.",
  },
  {
    entity: "UKM CSIRT PCR",
    role: "Divisi Publikasi",
    period: "Aktif",
    note: "Menyusun materi visual dan komunikasi edukasi keamanan informasi.",
  },
  {
    entity: "Kepanitiaan ISO & PKM",
    role: "Panitia Kegiatan Kampus",
    period: "Aktif",
    note: "Mendukung operasional, dokumentasi, dan media kegiatan kemahasiswaan.",
  },
] as const;

export const EDUCATION_AND_EXPERIENCE: readonly AffiliationEntry[] = [
  {
    entity: "PTPN IV Regional 3",
    role: "Praktik Kerja Lapangan (PKL)",
    period: "Agu–Des 2024",
    note: "Mengenal langsung ritme kerja, dokumentasi, dan kedisiplinan tim di lingkungan operasional perusahaan.",
  },
  {
    entity: "SMKN 2 Pekanbaru",
    role: "Riwayat Pendidikan — Rekayasa Perangkat Lunak (RPL)",
    period: "Lulus",
    note: "Fondasi pemrograman web, basis data, dan pengembangan perangkat lunak (riwayat pendidikan, bukan afiliasi aktif).",
  },
] as const;

export const CERTIFICATES: readonly CertificateEntry[] = [
  {
    title: "IDCamp 2024",
    organizer: "Indosat Ooredoo Hutchison · Dicoding",
    year: "2024",
    status: "Tercatat pada arsip pendidikan (nomor kredensial tidak dikarang).",
  },
  {
    title: "Samsung Innovation Campus Batch 8 — Tim SLEKERS",
    organizer: "Samsung Innovation Campus",
    year: "2025",
    status: "Keikutsertaan tercatat bersama Tim SLEKERS.",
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
