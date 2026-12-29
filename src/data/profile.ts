export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  year: string;
  categories: string[];
  summary: string;
  role: string;
  problem: string;
  approach: string;
  stack: string[];
  visualType: "image" | "architecture";
  imageSrc?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageCaption: string;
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

export const IDENTITY = {
  name: "Aby Amanullah",
  role: "Web Developer, UI Designer, Motion Builder",
  institution: "Politeknik Caltex Riau",
  major: "Teknik Informatika",
  studyPeriod: "2025–2029",
  city: "Pekanbaru",
  tagline:
    "Mahasiswa Teknik Informatika Politeknik Caltex Riau, Pekanbaru. Merancang website, dashboard data, dan gerak antarmuka dari struktur masalah sampai detail visual.",
  email: "aby25ti@mahasiswa.pcr.ac.id",
  links: {
    github: "https://github.com/by48y",
    linkedin: "https://www.linkedin.com/in/aby-amanullah-a72470391/",
    instagram: "https://www.instagram.com/by48y/",
    email: "mailto:aby25ti@mahasiswa.pcr.ac.id",
  },
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: "bitesavr",
    index: "01",
    title: "BiteSavr",
    subtitle: "Ekosistem Penyelamatan Makanan Surplus & Video Presentasi IMK",
    year: "2026",
    categories: ["Website", "UI/UX", "Video Motion"],
    summary:
      "Aplikasi web untuk menjual makanan surplus berdiskon dan menyalurkan donasi pangan dari hotel atau restoran di Pekanbaru menuju ekosistem Zero Food Waste, dilengkapi video presentasi vertikal 60fps.",
    role: "Perancangan antarmuka Figma, pengembangan web full-stack, pengujian usability (SUS & UEQ), serta produksi video presentasi motion 3D berbasis Remotion.",
    problem:
      "Makanan layak konsumsi di restoran dan hotel sering terbuang menjelang jam tutup, sementara pembeli dan penerima donasi kesulitan menemukan stok hemat secara cepat dan terpercaya.",
    approach:
      "Membangun alur tiga peran (Pelanggan, Mitra, Admin) dengan validasi stok otomatis, penjadwalan kedaluwarsa per menit, peta lokasi mitra Leaflet, sistem desain terpadu, serta video animasi 3D Remotion + Three.js untuk menjelaskan alur produk.",
    stack: ["Laravel 13", "PHP 8.3", "MySQL", "Leaflet / OSM", "Figma", "Remotion 4", "Three.js"],
    visualType: "image",
    imageSrc: "/projects/bitesavr-home.webp",
    imageAlt: "Tangkapan layar beranda asli aplikasi web BiteSavr dengan katalog makanan surplus Pekanbaru",
    imageWidth: 1280,
    imageHeight: 888,
    imageCaption: "Tangkapan layar asli antarmuka beranda BiteSavr (by48y/BiteSavr).",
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
    subtitle: "Implementasi Aljabar Matriks & Lab Matriks Transparan",
    year: "2026",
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
    imageAlt: "Tangkapan layar asli halaman Lab Matriks Proyeksi menampilkan matriks rating 5x6 dan perhitungan Cosine Similarity",
    imageWidth: 1024,
    imageHeight: 640,
    imageCaption: "Tangkapan layar asli halaman Lab Matriks Proyeksi (by48y/sistem-rekomendasi-film-matriks).",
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
    subtitle: "Pemodelan Skema Bintang & Visualisasi Metrik Analitik",
    year: "2026",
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
      "Diagram arsitektur lapisan data interaktif — tangkapan layar dataset akademik dibagikan langsung saat presentasi atau wawancara agar tidak menampilkan angka buatan.",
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
      "Membangun aplikasi web yang rapi dari struktur folder, routing, manajemen state, sampai performa muat pertama di desktop maupun ponsel.",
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
      "Memakai angka tabular, perbandingan yang proporsional, serta memastikan setiap metrik punya sumber perhitungan yang jelas.",
    tools: ["SQL", "Star Schema", "ETL", "Python", "Visualisasi Web"],
  },
  {
    id: "uiux",
    name: "UI/UX",
    headline: "Merancang sistem visual dan alur pakai sebelum menyentuh hiasan.",
    focus:
      "Mulai dari struktur tugas pengguna, wireframe, prototipe Figma, hingga uji keterpakaian seperti SUS dan UEQ untuk memvalidasi desain.",
    craftDetail:
      "Mengutamakan ruang napas, skala tipografi yang jelas, dan mikro-teks bahasa Indonesia yang lugas serta membantu pengguna bertindak.",
    tools: ["Figma", "Design System", "Prototyping", "SUS & UEQ"],
  },
  {
    id: "motion",
    name: "Video Motion",
    headline: "Gerak yang menjelaskan gagasan, bukan sekadar efek tempelan.",
    focus:
      "Membuat presentasi video terprogram, transisi antarmuka berbasis fisika pegas, hingga shader WebGL interaktif yang tetap ringan di browser.",
    craftDetail:
      "Menghormati prefers-reduced-motion, membatasi animasi ke transform/opacity, dan menghentikan render otomatis saat elemen keluar layar.",
    tools: ["WebGL2 / GLSL", "Framer Motion", "Remotion", "Three.js"],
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
    summary:
      "Menetapkan palet kontras, pasangan tipografi, grid responsif, dan alur prototipe yang konsisten sejak awal.",
    checks: [
      "Menguji rasio kontras teks dan batas komponen agar aman dibaca",
      "Menyusun prototipe alur mobile dan desktop secara bersamaan",
      "Menghindari pola template generik yang tidak sesuai karakter proyek",
    ],
  },
  {
    number: "03",
    title: "Bangun Kode & Gerak Presisi",
    summary:
      "Mengimplementasikan komponen terstruktur, interaksi langsung, serta animasi compositor-friendly yang terasa ringan.",
    checks: [
      "Memastikan komponen mudah dirawat dan ketat secara tipe TypeScript",
      "Menyediakan jalur fallback bila fitur grafis seperti WebGL tidak tersedia",
      "Menghormati prefers-reduced-motion serta dukungan navigasi keyboard",
    ],
  },
  {
    number: "04",
    title: "Audit Visual & Rapikan Detail",
    summary:
      "Menguji hasil nyata di viewport desktop dan mobile, memeriksa console, tautan, overflow, hingga ketajaman aset sebelum rilis.",
    checks: [
      "Mengecek tangkapan layar tiap seksi di layar lebar maupun ponsel 390px",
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
    entity: "PT Perkebunan Nusantara IV (PTPN IV)",
    role: "Praktik Kerja Lapangan (PKL)",
    period: "2024",
    note: "Pengalaman praktik kerja lapangan mendukung kebutuhan operasional IT, jaringan, dan pengerjaan teknis harian.",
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
    status: "Tercatat di arsip portofolio; berkas verifikasi tersedia saat diminta",
  },
  {
    title: "Samsung Innovation Campus Batch 8 — Tim SLEKERS",
    organizer: "Samsung Innovation Campus",
    year: "2024",
    status: "Partisipasi program & proyek tim; berkas verifikasi tersedia saat diminta",
  },
];
