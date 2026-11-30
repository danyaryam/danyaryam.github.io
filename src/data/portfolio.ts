export interface ProjectImage {
  url: string;
  caption: string;
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  role: string;
  techStack: string[];
  image: string;
  gallery?: ProjectImage[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  category?: "web" | "ai" | "system";
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  period: string;
  credentialId?: string;
  description: string;
  image: string;
  category: "all" | "ai" | "web" | "foundations";
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: { name: string; highlight?: boolean }[];
}

export interface TimelineItem {
  period: string;
  roleOrInstitute: string;
  organization: string;
  description: string;
  badges?: string[];
}

export const PORTFOLIO_DATA = {
  profile: {
    name: "Dany Arya Maulana",
    nickname: "Dany Arya",
    roles: [
      "Frontend Engineer",
      "Full-Stack Developer",
      "AI / ML Engineer",
    ],
    status: "Available for Frontend, Full-stack & AI Roles",
    location: "Banyuwangi, Indonesia",
    lead: "Membangun web interface presisi, aplikasi full-stack terstruktur, dan prototype AI/ML cerdas dengan arsitektur modern.",
    bio: "Saya adalah mahasiswa Teknologi Rekayasa Perangkat Lunak di Politeknik Negeri Banyuwangi yang berfokus pada pengembangan frontend modern, full-stack web, dan implementasi machine learning aplikatif. Saya menggabungkan kepekaan visual tingkat tinggi dengan pipeline data yang kokoh untuk menciptakan produk digital yang berdampak nyata.",
    email: "danyarya10k@gmail.com",
    avatar: "/assets/images/dany.jpeg",
    socials: {
      github: "https://github.com/danyaryam",
      linkedin: "https://www.linkedin.com/in/dany-arya-maulana/",
      instagram: "https://www.instagram.com/danyarya.m/",
    },
  },

  metrics: [
    {
      value: "25+",
      label: "Tech Stacks & Capabilities",
      detail: "React, Next, Laravel, Python, TF",
    },
    {
      value: "06",
      label: "Production & Capstone Projects",
      detail: "LMS Venturo, RTOnline, SantriHub, BRK, PsyScreening",
    },
    {
      value: "10+",
      label: "Verified Credentials",
      detail: "Dicoding, Kominfo VSGA, freeCodeCamp",
    },
    {
      value: "2023",
      label: "SE Undergraduate",
      detail: "Politeknik Negeri Banyuwangi",
    },
  ],

  projects: [
    {
      id: "lms-venturo",
      title: "LMS Venturo",
      tagline: "Enterprise Learning & Training Management Platform",
      description:
        "Sistem Learning Management System (LMS) internal berskala enterprise untuk PT Venturo Pro Indonesia. Mengelola course authoring, modul pembelajaran multimedia, cohort interaktif, kuis otomatis, evaluasi submission tugas, dan analitik progres pembelajaran karyawan serta peserta magang berbasis arsitektur microservices.",
      role: "Full-Stack Developer / Frontend Lead",
      techStack: ["Next.js", "React", "TypeScript", "Go (Golang)", "MUI", "PostgreSQL", "Docker", "REST API"],
      image: "/assets/images/projects/lms-1.png",
      gallery: [
        { url: "/assets/images/projects/lms-1.png", caption: "Landing Page & Featured Course Tracks" },
        { url: "/assets/images/projects/lms-2.png", caption: "Katalog Kursus & Navigasi Kategori" },
        { url: "/assets/images/projects/lms-3.png", caption: "Halaman Detail Kursus & Silabus Pembelajaran" },
        { url: "/assets/images/projects/lms-4.png", caption: "Modul Kurikulum & Video Pembelajaran" },
      ],
      liveUrl: "https://lms-app.venturo.pro/",
      featured: true,
      category: "web",
    },
    {
      id: "rtonline-v2",
      title: "RTOnline V2",
      tagline: "Smart Community Administration & Financial Management System",
      description:
        "Platform administrasi dan tata kelola keuangan rukun tetangga berbasis cloud modern. Menghubungkan pengurus RT dan warga melalui dashboard transparansi kas, pencatatan iuran otomatis dengan QRIS payment gateway, auto-reconciliation algoritma FIFO, data kependudukan & kartu keluarga, serta integrasi bot notifikasi WhatsApp.",
      role: "Full Stack Developer",
      techStack: ["React 19", "Vite", "TypeScript", "Node.js", "Express", "PostgreSQL", "Redis", "WhatsApp Bot API", "Tailwind CSS"],
      image: "/assets/images/projects/rtonline-1.png",
      gallery: [
        { url: "/assets/images/projects/rtonline-1.png", caption: "Dashboard Utama & Saldo Kas RT" },
        { url: "/assets/images/projects/rtonline-2.png", caption: "Laporan Keuangan & Mutasi Saldo Kas" },
        { url: "/assets/images/projects/rtonline-3.png", caption: "Pencatatan Iuran Warga & Tagihan" },
        { url: "/assets/images/projects/rtonline-gate.png", caption: "Gate Autentikasi PIN Warga Perumahan" },
      ],
      liveUrl: "https://rtonline-v2.venturo.pro/perum-bumi-palapa",
      featured: true,
      category: "web",
    },
    {
      id: "santrihub",
      title: "SantriHub",
      tagline: "Federated Islamic Boarding School Management & Billing Ecosystem",
      description:
        "Ekosistem tata kelola pondok pesantren terintegrasi dengan arsitektur multi-tenant. Menghandle sistem perizinan santri, modul akademik kesiswaan, pendaftaran santri baru (PPDB), manajemen katering & laundry, gateway broadcast WhatsApp, serta sistem penagihan langganan otomatis (Subscription & Billing Lifecycle Controller).",
      role: "Frontend & Backend Engineer",
      techStack: ["Laravel 12", "Angular 19", "Tailwind CSS", "MySQL", "RS256 JWT SSO", "RESTful API", "WhatsApp Gateway"],
      image: "/assets/images/projects/santrihub-1.png",
      gallery: [
        { url: "/assets/images/projects/santrihub-1.png", caption: "Dashboard Kuota & Ringkasan Subscription" },
        { url: "/assets/images/projects/santrihub-2.png", caption: "Modul Akademik & Manajemen Kuota Siswa" },
        { url: "/assets/images/projects/santrihub-3.png", caption: "Portal Penerimaan Peserta Didik Baru (PPDB)" },
        { url: "/assets/images/projects/santrihub-4.png", caption: "Manajemen Katering & Dapur Santri" },
        { url: "/assets/images/projects/santrihub-5.png", caption: "Sistem Logistik Laundry Pesantren" },
      ],
      featured: true,
      category: "web",
    },
    {
      id: "brk-inventory",
      title: "BRK Inventory System",
      tagline: "Production-Grade Warehouse & Equipment Asset Tracking System",
      description:
        "Sistem otomasi inventaris dan manajemen logistik gudang untuk PT Bumi Rojo Kayo (TheGudangs). Mengakomodasi alur penerimaan barang inbound, peminjaman & pengembalian peralatan operasional, barcode scanning, stocktake audit, serta analitik keluar-masuk stok real-time dengan validasi skema Zod dan caching TanStack Query.",
      role: "Frontend & Full-Stack Engineer",
      techStack: ["Next.js 16", "TypeScript", "MUI", "TanStack Query", "Go (Golang)", "PostgreSQL", "Zod", "Framer Motion"],
      image: "/assets/images/projects/brk-1.png",
      gallery: [
        { url: "/assets/images/projects/brk-1.png", caption: "Dashboard Ringkasan Inventaris & Status Gudang" },
        { url: "/assets/images/projects/brk-2.png", caption: "Master Data & Katalog Inventaris Barang" },
        { url: "/assets/images/projects/brk-3.png", caption: "Audit Stocktake & Log Peminjaman Alat" },
      ],
      liveUrl: "https://brk-inventory-fe.vercel.app/",
      featured: true,
      category: "system",
    },
    {
      id: "psyscreening",
      title: "PsyScreening",
      tagline: "AI-Powered Mental Health Multi-Label Screening Platform",
      description:
        "Sistem skrining awal kesehatan mental berbasis AI untuk prediksi multi-label menggunakan Machine Learning, Deep Learning, dan late fusion. Membangun end-to-end pipeline mulai dari preprocessing data klinis, feature extraction, training neural network, evaluasi akurasi, hingga deployment interface interaktif.",
      role: "AI / ML Engineer",
      techStack: ["Python", "TensorFlow", "Keras", "Late Fusion", "NLP", "scikit-learn", "Next.js"],
      image: "/assets/images/Screenshot (271).png",
      gallery: [
        { url: "/assets/images/Screenshot (271).png", caption: "Antarmuka Skrining Diagnostik AI & Evaluasi Model" },
      ],
      liveUrl: "https://psyscreening.vercel.app/",
      featured: true,
      category: "ai",
    },
    {
      id: "dr-aquatic",
      title: "Dr. Aquatic",
      tagline: "Production-Grade Aquatic E-Commerce Platform",
      description:
        "Platform e-commerce aquatic terintegrasi yang dibangun saat masa magang industri. Bertanggung jawab penuh atas arsitektur front-end, back-end modular, schema database relasional, payment/shipping API gateway integration, bug fixing berkala, serta pipeline deployment production.",
      role: "Full Stack Developer",
      techStack: ["PHP", "Laravel", "MySQL", "Tailwind CSS", "REST API", "Blade"],
      image: "/assets/images/Screenshot 2026-07-15 152941.png",
      gallery: [
        { url: "/assets/images/Screenshot 2026-07-15 152941.png", caption: "Katalog Produk & Etalase E-Commerce Aquatic" },
      ],
      liveUrl: "https://dr-aquatic.com/",
      featured: true,
      category: "web",
    },
  ] as Project[],

  skillCategories: [
    {
      title: "Frontend Engineering",
      description: "Membangun antarmuka modern yang cepat, aksesibel, dan memikat mata",
      skills: [
        { name: "React.js", highlight: true },
        { name: "Next.js", highlight: true },
        { name: "TypeScript", highlight: true },
        { name: "JavaScript (ES6+)", highlight: false },
        { name: "Vue.js", highlight: false },
        { name: "Angular 19", highlight: true },
        { name: "Tailwind CSS", highlight: true },
        { name: "MUI (Material-UI)", highlight: false },
        { name: "Responsive UI", highlight: false },
        { name: "Client-Side Architecture", highlight: false },
        { name: "HTML5 & Modern CSS", highlight: false },
      ],
    },
    {
      title: "Backend & Systems",
      description: "Fondasi server, API terstruktur, dan persistensi basis data relasional/NoSQL",
      skills: [
        { name: "Laravel", highlight: true },
        { name: "PHP", highlight: false },
        { name: "Node.js", highlight: true },
        { name: "Express.js", highlight: true },
        { name: "Go (Golang)", highlight: true },
        { name: "Prisma ORM", highlight: false },
        { name: "PostgreSQL", highlight: true },
        { name: "MySQL", highlight: false },
        { name: "Redis", highlight: true },
        { name: "RESTful APIs", highlight: true },
      ],
    },
    {
      title: "AI, Deep Learning & Data",
      description: "Eksperimen machine learning, neural architectures, dan pemrosesan data analitik",
      skills: [
        { name: "Python", highlight: true },
        { name: "TensorFlow", highlight: true },
        { name: "Keras", highlight: true },
        { name: "Deep Neural Networks", highlight: false },
        { name: "LSTM Networks", highlight: false },
        { name: "Natural Language Processing", highlight: true },
        { name: "scikit-learn", highlight: false },
        { name: "Late Fusion Modeling", highlight: true },
        { name: "Pandas & NumPy", highlight: false },
        { name: "Matplotlib & Seaborn", highlight: false },
      ],
    },
    {
      title: "Product & Craftsmanship",
      description: "Workflow kolaborasi modern, visual design system, dan tooling industri",
      skills: [
        { name: "Git & GitHub", highlight: true },
        { name: "Docker", highlight: true },
        { name: "Figma UI/UX", highlight: true },
        { name: "TanStack Query", highlight: true },
        { name: "Zod Schema Validation", highlight: false },
        { name: "Jupyter Notebook", highlight: false },
        { name: "Google Colab", highlight: false },
        { name: "VS Code Ecosystem", highlight: false },
      ],
    },
  ] as SkillCategory[],

  certificates: [
    {
      id: "cert-deep-learning-mahir",
      title: "Membangun Proyek Deep Learning Tingkat Mahir",
      issuer: "Dicoding Indonesia",
      period: "Jun 2026 - Jun 2029",
      credentialId: "MEPJOG6ZLZ3V",
      description:
        "Sertifikasi tingkat mahir mencakup arsitektur neural network kompleks, Natural Language Processing, computer vision, serta deploy model deep learning skala produksi.",
      image: "/assets/images/sertifikat-deep-learning-mahir.jpg",
      category: "ai",
    },
    {
      id: "cert-fundamental-deep-learning",
      title: "Belajar Fundamental Deep Learning",
      issuer: "Dicoding Indonesia",
      period: "Mei 2026 - Mei 2029",
      credentialId: "98XW085O4XM3",
      description:
        "Konsep fundamental deep learning, perceptron, activation functions, backpropagation, model training, optimasi hyperparameters, dan evaluasi metrik performa.",
      image: "/assets/images/sertifikat-fundamental-deep-learning.jpg",
      category: "ai",
    },
    {
      id: "cert-machine-learning-pemula",
      title: "Belajar Machine Learning untuk Pemula",
      issuer: "Dicoding Indonesia",
      period: "Mar 2026 - Mar 2029",
      credentialId: "MEPJOM9Q4Z3V",
      description:
        "Workflow machine learning standar industri: data cleaning, exploratory data analysis, supervised/unsupervised algorithms, dan validasi model terstruktur.",
      image: "/assets/images/sertifikat-machine-learning-pemula.jpg",
      category: "ai",
    },
    {
      id: "cert-python",
      title: "Memulai Pemrograman dengan Python",
      issuer: "Dicoding Indonesia",
      period: "Feb 2026 - Feb 2029",
      credentialId: "N9ZONOY9DXG5",
      description:
        "Sintaks Python idiomatis, Object-Oriented Programming (OOP), penanganan exceptions, modul, serta fondasi logika algoritma untuk software & AI.",
      image: "/assets/images/sertifikat-python.jpg",
      category: "foundations",
    },
    {
      id: "cert-dasar-ai",
      title: "Belajar Dasar AI",
      issuer: "Dicoding Indonesia",
      period: "Feb 2026 - Feb 2029",
      credentialId: "53XE1MQQRZRN",
      description:
        "Pengantar artificial intelligence, paradigma machine learning, pemanfaatan AI dalam ekosistem bisnis modern, dan etika implementasi AI.",
      image: "/assets/images/sertifikat-dasar-ai.jpg",
      category: "ai",
    },
    {
      id: "cert-git-github",
      title: "Belajar Dasar Git dengan GitHub",
      issuer: "Dicoding Indonesia",
      period: "Feb 2026 - Feb 2029",
      credentialId: "98XW08554XM3",
      description:
        "Sistem kendali versi Git, branching strategy, pull requests, resolving conflicts, kolaborasi tim, dan CI/CD automation workflow di GitHub.",
      image: "/assets/images/sertifikat-git-github.jpg",
      category: "foundations",
    },
    {
      id: "cert-pengembang-software",
      title: "Memulai Dasar Pemrograman untuk Menjadi Pengembang Software",
      issuer: "Dicoding Indonesia",
      period: "Feb 2026 - Feb 2029",
      credentialId: "2VX30WKEJXYQ",
      description:
        "Fundamental software engineering: computational thinking, SDLC lifecycle, abstraksi masalah, dan etika profesi developer perangkat lunak.",
      image: "/assets/images/sertifikat-pengembang-software.jpg",
      category: "foundations",
    },
    {
      id: "cert-freecodecamp-rwd",
      title: "Responsive Web Design Certification",
      issuer: "freeCodeCamp",
      period: "Jan 2024 - Sekarang",
      description:
        "300 jam kurikulum intensif mendesain antarmuka web responsif modern: CSS Flexbox, CSS Grid, Typography, Media Queries, dan Web Accessibility (a11y).",
      image: "/assets/images/freecodecamp.png",
      category: "web",
    },
    {
      id: "cert-vsga-jwd",
      title: "Junior Web Developer (VSGA)",
      issuer: "Kominfo Digital Talent Scholarship & BPSDMP Surabaya",
      period: "Jul 2024",
      description:
        "Pelatihan standar kompetensi nasional (SKKNI) Junior Web Developer: arsitektur web client-server, database design, backend logic, dan pengujian aplikasi.",
      image: "/assets/images/sertifikat-junior-web-developer.jpg",
      category: "web",
    },
    {
      id: "cert-logika-pemrograman",
      title: "Pengenalan ke Logika Pemrograman",
      issuer: "Dicoding Indonesia",
      period: "Feb 2026 - Feb 2029",
      credentialId: "53XE1LD9KZRN",
      description:
        "Algoritma fundamental, flowcharts, pseudocode, struktur kontrol perulangan & percabangan, serta pemecahan masalah komputasional.",
      image: "/assets/images/sertifikat-logika-pemrograman.jpg",
      category: "foundations",
    },
  ] as Certificate[],

  timeline: [
    {
      period: "2023 - Sekarang",
      roleOrInstitute: "Politeknik Negeri Banyuwangi",
      organization: "Sarjana Terapan Teknologi Rekayasa Perangkat Lunak",
      description:
        "Mendalami rekayasa perangkat lunak skala enterprise: frontend architecture, database modeling, cloud integration, dan riset tugas akhir berfokus pada sistem enterprise & AI screening systems.",
      badges: ["Teknologi Rekayasa Perangkat Lunak", "Web Engineering", "Applied AI"],
    },
    {
      period: "2020 - 2023",
      roleOrInstitute: "SMAN 1 GIRI (Smagi)",
      organization: "Pendidikan Menengah Atas",
      description:
        "Aktif dalam kepemimpinan organisasi kesiswaan dan kompetisi olahraga. Meraih Juara 3 Basket SMA Putra tingkat daerah pada HARJABA 2021 dan Banteng Cup 2023.",
      badges: ["Leadership", "Juara 3 Basket Harjaba", "Banteng Cup"],
    },
    {
      period: "Sep 2021 - Sep 2022",
      roleOrInstitute: "OSIS & Batalyon Smagi",
      organization: "Koordinator Sosial Politik & Ketua Pelaksana",
      description:
        "Memimpin koordinasi departemen sosial politik, menginisiasi perhelatan akbar Peringatan Hari Sumpah Pemuda, serta mengetuai Smagi Basketball Championship.",
      badges: ["Ketua Panitia", "Event Management", "Public Communication"],
    },
  ] as TimelineItem[],
};
