import {
  NavItem,
  ExperienceItem,
  SkillGroup,
  ProjectItem,
  CertificateItem,
  ContactLink,
} from "./types";

/**
 * ============================================================
 *  SITE CONTENT — edit everything below to personalize the site
 * ============================================================
 */

export const SITE = {
  name: "Achmad Sofyan Hakiki, A.Md.T.",
  role: "IT",
  tagline: "Building interfaces at the edge of engineering and design.",
  location: "Jawa Timur, Indonesia",
  email: "sofyanhakiki45@gmail.com",
  resumeUrl: "/CV Achmad Sofyan Hakiki.pdf",
  // TODO: replace with your own full-body / cutout photo (transparent PNG recommended)
  photo: "/images/fto.png",
};

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "certificates", label: "Certificates" },
  { id: "contact", label: "Contact" },
];

export const ABOUT = {
  heading: "Menciptakan kejelasan dari kerumitan.",
  paragraphs: [
    "Saya adalah lulusan Teknik Komputer Politeknik Negeri Jember tahun 2026 dengan IPK 3,94 serta memiliki passion kuat di bidang IoT, Networking, dan Web Development. Berpengalaman dalam membangun sistem monitoring terintegrasi secara real-time, mulai dari sisi hardware hingga implementasi aplikasi.",
    "Selain itu, saya juga terampil dalam pekerjaan administratif seperti manajemen data, pelaporan, dan dokumentasi. Seorang individu yang detail-oriented dan adaptif, siap berkontribusi di peran IT maupun administratif.",
  ],
  facts: [
    { label: "Pengalaman", value: "1+ Tahun" },
    { label: "Proyek Selesai", value: "13+" },
    { label: "Lokasi", value: "Jawa Timur, IDN" },
    { label: "Focus", value: "Web / Network" },
  ],
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "exp-1",
    role: "Website Developer",
    company: "CV.E-Solusindo",
    period: "Agustus 2025 — Desember 2025",
    location: "Jember, Jawa Timur",
    description:
      "Mengembangkan dan mengelola E-Rekam Medis untuk 7 klinik kesehatan serta 2 Website administrasi sekolah (SMPN 3 & SMPN 1 Jember), mencakup analisis kebutuhan, UI/UX, front-end, dan back-end. Juga merancang perangkat IoT Absensi RFID yang terintegrasi dengan website untuk SMPN 3 Jember",
    tags: ["CodeIgner", "MySQL", "C++", "IoT"],
  },
  {
    id: "exp-2",
    role: "IT Helpdesk",
    company: "Haki Service",
    period: "April 2024 — Desember 2025",
    location: "Jember, Jawa Timur",
    description:
      "Menangani pemeliharaan dan dukungan teknis komputer, leptop, serta Headphone, meliputi troubleshooting, instalasi Windows, upgrade hardware, dan konfigurasi jaringan dasar untuk menjaga kinerja perangkat pengguna tetap optimal.",
    tags: ["Network", "Service", "Instalasi Hardware", "OS"],
  },
  {
    id: "exp-3",
    role: "Mobile Developer",
    company: "CV.E-Solusindo",
    period: "September 2014 — Desember 2024",
    location: "Jember, Jawa Timur",
    description:
      "Mengembangkan aplikasi mobile Smart Aqua untuk monitoring kondisi aquascape secara real-time. Bertanggung jawab atas integrasi aplikasi dengan perangkat IoT (sensor suhu, pH, kekeruhan), visualisasi data berbasis cloud, serta perancangan UI/UX yang ramah pengguna bagi komunitas aquascape.",
    tags: ["Flutter", "Firebase", "Monitoring", "UI/UX"],
  },
  {
    id: "exp-4",
    role: "Administrasi & Operasional",
    company: "Threes Petshop",
    period: "Agustus 2023 — Agustus 2024",
    location: "Jember, Jawa Timur",
    description:
      "Mengelola administrasi dan operasional toko, mencakup input dan pengolahan data transaksi menggunakan Excel dan Accurate baik pencatatan keuangan dan juga penyusunan laporan penjualan",
    tags: ["Excel", "Accurate",],
  },
];

export const SKILLS: SkillGroup[] = [
  {
    category: "Networking & Hardware",
    icon: "server",
    skills: [
      { name: "Mikrotik", level: 95 },
      { name: "Cisco", level: 90 },
      { name: "Troubleshooting Jaringan", level: 92 },
      { name: "Service & Instalasi", level: 85 },
      { name: "Linux", level: 75 },
    ],
  },
  {
    category: "IoT & Embedded Systems",
    icon: "layout-template",
    skills: [
      { name: "ESP32", level: 96 },
      { name: "Sensor Integration", level: 100 },
      { name: "Computer Vision (YOLO)", level: 88 },
    ],
  },
  {
    category: "Web & Mobile Development",
    icon: "layout-template",
    skills: [
      { name: "CodeIgniter", level: 90 },
      { name: "C++", level: 85 },
      { name: "Flutter", level: 78 },
      { name: "Next.js", level: 70 },
    ],
  },
  {
    category: "Administrasi",
    icon: "server",
    skills: [
      { name: "Accurate", level: 85 },
      { name: "MS.Office", level: 70 },
      { name: "Canva", level: 90 },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "proj-1",
    title: "Website Esolusindo",
    summary: "Company profile Esolusindo.",
    description:
      "Website company profile Esolusindo yang menampilkan profil perusahaan, layanan, portofolio, mitra, serta informasi kontak dengan desain modern dan responsif.",
    image: "/projects/eso.png",
    video: "",
    stack: ["CodeIgner", "MySQL", "JavaScript", "CSS", "Bootstrap"],
    liveUrl: "https://esolusindo.com/",
    // repoUrl: "https://github.com/example/aurora",
    year: "2025",
  },
  {
    id: "proj-2",
    title: "Sorta",
    summary: "Sistem Computer Vision untuk Identifikasi dan Pemilihan Kualitas Telur Ayam",
    description:
      "Proyek ini membahas pengembangan sistem identifikasi dan pemilahan kualitas telur ayam berbasis computer vision yang dilengkapi dengan teknologi deteksi objek YOLO dan klasifikasi CNN. Memanfaatkan ESP32-CAM sebagai perangkat pengambil citra telur secara real-time, yang kemudian dikirimkan melalui jaringan WiFi ke server untuk diproses oleh model YOLOv8 dan CNN guna mengklasifikasikan kualitas visual cangkang telur.",
    image: "/projects/sor2.png",
    video: "",
    stack: ["Next.js", "MySQL", "Tailwind CSS", "IoT", "YOLO", "CNN"],
    // liveUrl: "https://example.com",
    // repoUrl: "https://github.com/example/lumen",
    year: "2026",
  },
  {
    id: "proj-3",
    title: "RecyClen",
    summary: "Aplikasi mobile berserta IoT pemilah sampah pintar",
    description:
      "Proyek ini membahas pengembangan aplikasi mobile RecyClean yang dirancang untuk mendukung pengelolaan sampah berbasis teknologi IoT dan digitalisasi lingkungan. Aplikasi memungkinkan pengguna melakukan pemantauan, pencatatan, dan pengelolaan aktivitas pemilahan sampah secara lebih terstruktur melalui perangkat mobile yang dimana juga proyek ini berhasil membawa tim saya menjadi TOP 10 Lomba IoT Tingkat Nasional.",
    image: "/projects/rey.png",
    video: "",
    stack: ["Flutter", "Firebase", "Cloud", "C++"],
    // liveUrl: "",
    // repoUrl: "https://github.com/example/pulse",
    year: "2025",
  },
  {
    id: "proj-4",
    title: "Gaul Hidroponik",
    summary: "Aplikasi mobile berserta IoT monitoring kualitas air hidropinik",
    description:
      "GAUL HIDROPONIK merupakan sistem Internet of Things (IoT) yang dirancang untuk membantu monitoring dan pengelolaan nutrisi pada tanaman hidroponik secara otomatis dan real-time. Sistem ini mampu memantau nilai TDS (Total Dissolved Solid), volume air, serta ketersediaan nutrisi A dan nutrisi B melalui aplikasi Android yang terhubung dengan perangkat IoT.",
    image: "/projects/gaul.jpg",
    video: "",
    stack: ["Flutter", "Firebase", "Cloud", "C++"],
    // liveUrl: "",
    // repoUrl: "https://github.com/example/pulse",
    year: "2025",
  },
  {
    id: "proj-5",
    title: "Smart Aqua",
    summary: "Aplikasi mobile berserta IoT kontrol monitoring kualitas aquascape",
    description:
      "SMART AQUA merupakan sistem Internet of Things (IoT) yang dirancang untuk membantu pemeliharaan aquascape secara otomatis dan efisien. Sistem ini mampu memantau suhu, pH, kejernihan air, dan intensitas cahaya secara real-time melalui aplikasi Android. Selain monitoring, sistem juga menyediakan kontrol otomatis maupun manual untuk lampu dan pendingin guna menjaga kondisi aquascape tetap optimal.",
    image: "/projects/aqua.png",
    video: "",
    stack: ["Flutter", "Firebase", "Cloud", "C++"],
    // liveUrl: "",
    // repoUrl: "https://github.com/example/pulse",
    year: "2024",
  },
  {
    id: "proj-6",
    title: "Sistem Informasi Manajemen Rekam Medik Elektronik",
    summary: "Memberikan kemudahan dalam integrasi pelayanan dan manajemen seluruh proses pada klinik",
    description:
      "Sistem informasi rekam medis berbasis web yang digunakan untuk membantu proses pelayanan kesehatan, pengelolaan data pasien, serta pencatatan pemeriksaan medis secara digital pada klinik dan fasilitas kesehatan. Sistem menyediakan berbagai fitur yang mendukung alur pelayanan pasien mulai dari pendaftaran, antrian, pemeriksaan dokter, pencatatan rekam medis, tindakan medis, hingga pengelolaan data kunjungan pasien secara terintegrasi dalam satu platform.",
    image: "/projects/klinik.png",
    video: "",
    stack: ["CodeIgniter 3", "JavaScript", "MySQL", "Bootstrap"],
    // liveUrl: "",
    // repoUrl: "https://github.com/example/pulse",
    year: "2025",
  },
  {
    id: "proj-6",
    title: "Website Administrasi dan Absensi SMPN 1 & 3 Jember",
    summary: "Memberikan kemudahan dalam memanajemen aktivitas dan informasi pada sekolah",
    description:
      "Sistem yang mempermudah admninistrasi sekolah baik siswa maupun tenaga kerja sekolah dalam melakukan kegiatan serta tersusun secara rapi seluruh aktivitas dari tenaga kerja sekolah maupun siswa.",
    image: "/projects/web6.png",
    video: "",
    stack: ["CodeIgniter 3", "RFID", "MySQL", "C++"],
    // liveUrl: "",
    // repoUrl: "https://github.com/example/pulse",
    year: "2025",
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "cert-1",
    title: "Network Administator Madya",
    issuer: "Lembaga Sertifikasi Profesi",
    date: "2026",
    image: "/certificates/NAM.png",
    // credentialUrl: "https://example.com",
  },
  {
    id: "cert-2",
    title: "Junior Cyber Scurity",
    issuer: "Badan Nasional Sertifikasi Profesi",
    date: "2025",
    image: "/certificates/cyb.jpg",
    credentialUrl: "https://drive.google.com/file/d/1DfvTBRcnFMiXFbr8ONfVE7y4YfeoF6Sg/view?usp=sharing",
  },
  {
    id: "cert-3",
    title: "Wirausaha Industri Jenjang IV",
    issuer: "Badan Nasional Sertifikasi Profesi",
    date: "2024",
    image: "/certificates/kwubnsp.jpg",
    credentialUrl: "https://drive.google.com/file/d/1JjOhrPYayimAPtQfo2u8uvcxgd-nf_c_/view?usp=sharing",
  },
  {
    id: "cert-4",
    title: "DevOps Engineer",
    issuer: "Dibimbing",
    date: "2026",
    image: "/certificates/devops.jpg",
    credentialUrl: "https://drive.google.com/file/d/1_U2KG5XgNoYJ-SZLKc9SV6w3uOeQFAhW/view?usp=sharing",
  },
  {
    id: "cert-5",
    title: "Junior Cyber Scurity",
    issuer: "BPSDMP Surabaya",
    date: "2025",
    image: "/certificates/cyb2.jpg",
    credentialUrl: "https://drive.google.com/file/d/1fG-XmpXulzZxzYrjKVpgetmrl6E1Ete2/view?usp=sharing",
  },
  {
    id: "cert-6",
    title: "Micro Skill Digital",
    issuer: "Pusat Pengembangan Literasi Digital",
    date: "2025",
    image: "/certificates/mic.png",
    credentialUrl: "https://drive.google.com/file/d/1ce3IPE1Cg48TW6VhgP56ASMYlr0N0U5w/view?usp=sharing",
  },
  {
    id: "cert-7",
    title: "Wirausaha Merdeka",
    issuer: "Kemendikbudristek",
    date: "2024",
    image: "/certificates/wmk.png",
    credentialUrl: "https://drive.google.com/file/d/1DpW3Bp_S4cctsF7zv18FebrEe_jzHHGs/view?usp=sharing",
  },
  {
    id: "cert-8",
    title: "Public Speaking",
    issuer: "FEStxBEM FKIP Unej",
    date: "2023",
    image: "/certificates/pub.png",
    credentialUrl: "https://drive.google.com/file/d/1u93elydYtV4VSPIHReuL4g0s0hP6iTC6/view?usp=sharing",
  },
  {
    id: "cert-9",
    title: "Juara 1 Lomba Poster",
    issuer: "HMJ TI POLIJE",
    date: "2026",
    image: "/certificates/poster.jpeg",
    credentialUrl: "",
  },
  {
    id: "cert-10",
    title: "Juara 3 IT Fest Bidang IoT ",
    issuer: "Politeknik Negeri Samarinda",
    date: "2025",
    image: "/certificates/sama.png",
    credentialUrl: "https://drive.google.com/file/d/1_EkKrtP4JOvXySn9vLiE187rOuWKaoeM/view?usp=sharing",
  },
  {
    id: "cert-11",
    title: "Juara 1 Olimpiade TIK",
    issuer: "LBB Smart Learning House",
    date: "2023",
    image: "/certificates/tik.png",
    credentialUrl: "https://drive.google.com/file/d/18-0nRePlzXIvW9y0puNrbMHtn9Fc84gx/view?usp=sharing",
  },
  {
    id: "cert-12",
    title: "Juara 2 LKTI",
    issuer: "LBB Smart Learning House",
    date: "2023",
    image: "/certificates/lkti.png",
    credentialUrl: "https://drive.google.com/file/d/185GrBEawpwc2tRnwhGgENIClQurlTdSM/view?usp=sharing",
  },
  {
    id: "cert-13",
    title: "Top 10 TELEPATI Bidang IoT",
    issuer: "Politeknik Negeri Bandung",
    date: "2025",
    image: "/certificates/tele.png",
    credentialUrl: "https://drive.google.com/file/d/13vOCpB6SqyUCo2btqdL2A45qpnUdLGvt/view?usp=sharing",
  },
  {
    id: "cert-14",
    title: "TOP 10 AKLAMASI Bidang BMC",
    issuer: "Universitas Ganesha",
    date: "2026",
    image: "/certificates/gane.png",
    credentialUrl: "https://drive.google.com/file/d/1gjgcEYcjUaf-t1v8yNRo_sKr9Un-iexe/view?usp=sharing",
  },
  {
    id: "cert-15",
    title: "TOP 10 Pictdesk Terbaik WMK",
    issuer: "Kemendikbudristek",
    date: "2024",
    image: "/certificates/smart.png",
    credentialUrl: "https://drive.google.com/file/d/1VPGFuj_pVH1LJql1I7seSmzESp5uC0bm/view?usp=sharing",
  },
  {
    id: "cert-16",
    title: "Gold Medal Akidah & Akhlak",
    issuer: "PT Gojo Cendika Mandiri",
    date: "2022",
    image: "/certificates/gold.png",
    credentialUrl: "https://drive.google.com/file/d/18UmNYjQtyrjYLK0StAAZbzz3N8X76CLi/view?usp=sharing",
  },
  {
    id: "cert-17",
    title: "Silver Medal Quran & Hadist",
    issuer: "PT Gojo Cendika Mandiri",
    date: "2022",
    image: "/certificates/silver.png",
    credentialUrl: "https://drive.google.com/file/d/18UTVGqSWslyO0c_hhTRPZxSt7WU_QYAd/view?usp=sharing",
  },
  {
    id: "cert-18",
    title: "Perunggu Medal Bahasa Indonesia",
    issuer: "Puskanas",
    date: "2022",
    image: "/certificates/per.png",
    credentialUrl: "https://drive.google.com/file/d/18BaTAEk9Bmnf-RXHDMfZvRXxX1bcWNvT/view?usp=sharing",
  },
];

export const CONTACT_LINKS: ContactLink[] = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    value: "+62 816-4932-1371",
    href: "https://wa.me/6281649321371",
    icon: "message-circle",
  },
  {
    id: "email",
    label: "Email",
    value: "sofyanhakiki45@gmail.com",
    href: "mailto:sofyanhakiki45@gmail.com",
    icon: "mail",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "/in/Achmad Sofyan Hakiki",
    href: "https://www.linkedin.com/in/achmad-sofyan-hakiki-518414281",
    icon: "linkedin",
  },
  // {
  //   id: "github",
  //   label: "GitHub",
  //   value: "@alexrayner",
  //   href: "https://github.com/alexrayner",
  //   icon: "github",
  // },
  {
    id: "instagram",
    label: "Instagram",
    value: "@sfyaan._",
    href: "https://www.instagram.com/sfyaan._?igsh=MW40c2YxN2lyazNncw==",
    icon: "instagram",
  },
];
