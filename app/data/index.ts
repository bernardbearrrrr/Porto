export type NavItem = {
  label: string;
  href: string;
};

export type StatItem = {
  label: string;
  value: number;
  suffix?: string;
};

export type HighlightCard = {
  title: string;
  description: string;
};

export type SkillItem = {
  name: string;
  level: number; // 1..5
};

export type ProjectItem = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  problemStatement: string;
  solutionApproach: string;
  sourceUrl?: string;
  liveUrl?: string;
  tech: string[];
};

export type TimelineItem = {
  title: string;
  org: string;
  period: string;
  bullets: string[];
};

export type AchievementItem = {
  title: string;
  event: string;
  level: "National" | "University";
  year: string;
  description: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

export const navHome: NavItem[] = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export const navSite: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Achievements", href: "/achievements" },
  { label: "Contact", href: "/#contact" },
];

export const hero = {
  pretitle: "Available for Opportunities · Surabaya, Indonesia",
  name: "Bernardo Frederick Kowe",
  headline: "I build digital solutions that solve real business problems.",
  subheadline:
    "Full‑Stack Developer · UI/UX Enthusiast · Business Technologist",
  micro:
    "Combining technical expertise in web & mobile development with strong business acumen to create scalable, impactful digital products.",
  primaryCta: { label: "View My Projects", href: "#projects" as const },
  secondaryCta: { label: "Download CV", href: "/cv/bernardo-cv.pdf" },
};

export const stats: StatItem[] = [
  { label: "Projects", value: 5, suffix: "+" },
  { label: "Years Coding", value: 2, suffix: "+" },
  { label: "National Competitions", value: 3 },
  { label: "Tech Specializations", value: 2 },
];

export const about = {
  title: "Technology‑Business Bridge",
  paragraphs: [
    "I'm a 3rd-year Information System for Business student who believes the best technology is the kind that solves real human and business problems — not just impressive on paper.",
    "My expertise sits at the intersection of full‑stack development and business strategy. I build web apps with Laravel, craft mobile experiences with SwiftUI, and design databases that scale — while always grounding decisions in product impact and measurable outcomes.",
    "Beyond coding, I've led teams, mentored peers, and represented my university at national competitions. I'm driven by impact, not just output.",
  ],
  highlights: [
    {
      title: "Builder",
      description: "Full‑stack projects from e‑commerce to iOS apps.",
    },
    {
      title: "Achiever",
      description: "National‑level finalist with product-focused mindset.",
    },
    {
      title: "Leader",
      description: "Mentor, coordinator, and trusted org treasurer.",
    },
  ] satisfies HighlightCard[],
};

export const skills: SkillItem[] = [
  { name: "Laravel", level: 5 },
  { name: "MySQL", level: 5 },
  { name: "SwiftUI", level: 4 },
  { name: "Swift", level: 4 },
  { name: "C#", level: 4 },
  { name: "PHP", level: 3 },
  { name: "JavaScript", level: 3 },
  { name: "Python", level: 3 },
];

export const projects: ProjectItem[] = [
  {
    slug: "brrrr-footwear",
    title: "BRRRR Footwear",
    subtitle: "E‑Commerce platform (Laravel + Cloud MySQL Aiven)",
    description:
      "Full‑stack e‑commerce system that digitizes inventory and ordering flow, with admin dashboard and cloud database reliability.",
    problemStatement:
      "Toko sepatu lokal mengandalkan sistem pemesanan manual (via WhatsApp atau catatan) yang tidak efisien: tidak ada visibilitas stok real-time, sulit melacak pesanan, dan katalog produk tidak mudah diakses pelanggan baru secara online.",
    solutionApproach:
      "Dibangun platform e-commerce full-stack menggunakan Laravel sebagai backbone MVC. Database dirancang dengan relasi tepat antara tabel products, orders, categories, dan users. Cloud MySQL via Aiven memastikan akses data aman dan skalabel. Disediakan CRUD untuk manajemen produk, admin dashboard dengan laporan, dan UX checkout yang disederhanakan — mengubah proses pemesanan dari 5 langkah manual menjadi 3 klik digital.",
    liveUrl: "https://brrrr.sift-uc.id",
    tech: ["Laravel", "PHP", "MySQL (Aiven)", "HTML/CSS", "JavaScript"],
  },
  {
    slug: "arcade-avenue",
    title: "Arcade Avenue",
    subtitle: "PC rental management (C# + MySQL)",
    description:
      "Desktop system for internet café operations: real‑time PC status board, automatic billing, and integrated cashier flow.",
    problemStatement:
      "Internet café (warnet) masih menggunakan pencatatan manual: staff harus memantau PC mana yang tersedia secara visual, menghitung tagihan sewa waktu secara manual, dan tidak ada sistem terintegrasi untuk mengelola menu makanan/minuman bersama sewa PC.",
    solutionApproach:
      "Sistem manajemen warnet desktop berbasis C# dengan real-time PC status monitoring. Database MySQL dirancang dengan skema: tabel PC (status, rental history), member, consumable (menu F&B), dan transaksi terintegrasi. Fitur utama: timer otomatis per sesi, modul kasir yang menggabungkan tagihan sewa + makanan, serta history report per shift.",
    liveUrl:
      "https://drive.google.com/drive/folders/1F4MQnfwk4UEwi2g3S3MtEz9dkZ_iH4Lu?usp=sharing",
    tech: ["C#", "MySQL", "Windows Forms/WPF"],
  },
  {
    slug: "invosync",
    title: "InvoSync",
    subtitle: "iOS invoice generator (SwiftUI + Firebase)",
    description:
      "A single dashboard for freelancers to manage projects, generate invoices, and track payment status with real‑time sync.",
    problemStatement:
      "Freelancer yang bekerja di beberapa platform (Fiverr, Upwork, dll) mengalami fragmentasi data: project di satu platform, invoice di spreadsheet lain, payment status di tempat lain. Administrative overhead yang tinggi mengurangi waktu produktif untuk kerja aktual.",
    solutionApproach:
      "Aplikasi iOS sebagai single dashboard untuk aktivitas freelance. Firebase Firestore digunakan sebagai real-time database agar data sinkron di semua device, dan Firebase Auth untuk keamanan data keuangan. SwiftUI menghadirkan UI adaptif dengan gesture navigation yang intuitif. Sistem mendukung pembuatan invoice otomatis dari data project yang sudah tersimpan.",
    sourceUrl: "https://github.com/BearBranddddd/ALP_MobComp",
    tech: ["SwiftUI", "Swift", "Firebase", "SwiftData"],
  },
  {
    slug: "smarteats-for-kids",
    title: "Smarteats for Kids",
    subtitle: "Healthy meal plan platform (Laravel + Aiven)",
    description:
      "Meal planning and ordering experience designed from user research, with personalized plans and nutritional transparency.",
    problemStatement:
      "Orang tua sibuk kesulitan menyediakan makanan bergizi dan bervariasi untuk anak. Tidak ada platform yang menawarkan meal plan lengkap dengan detail nutrisi, bahan-bahan yang jelas, dan kemudahan pemesanan langsung — semuanya dalam satu tempat.",
    solutionApproach:
      "Platform web berbasis Laravel dengan personalized meal plan berdasarkan profil anak (usia, alergi), katalog menu dengan detail nutrisi lengkap, ingredient transparency, dan checkout yang disederhanakan. Database MySQL di Aiven Cloud memastikan reliabilitas tinggi. Dibangun dengan pendekatan entrepreneurship: riset user via survey dan interview sebelum development.",
    sourceUrl: "https://github.com/SpacePeanut/deilaravel",
    tech: ["Laravel", "MySQL (Aiven)", "HTML/CSS", "JavaScript"],
  },
  {
    slug: "pusaka-motor",
    title: "Pusaka Motor",
    subtitle: "Auto parts inventory system (C# + MySQL)",
    description:
      "Inventory & transaction tracking that turns manual bookkeeping into an accurate, staff-friendly digital workflow.",
    problemStatement:
      "Toko onderdil motor Pusaka Motor mengandalkan pencatatan manual dengan buku tulis selama puluhan tahun. Dampaknya: stok tidak akurat (sering selisih), laporan keuangan terlambat, sulit melacak riwayat pembelian supplier, dan tidak ada visibilitas profit real-time.",
    solutionApproach:
      "Sistem manajemen inventaris desktop berbasis C# dengan database MySQL lokal. Skema database mendukung katalog produk (kode, nama, brand, harga beli/jual, stok), manajemen supplier, transaksi pembelian & penjualan, data karyawan, dan laporan keuangan otomatis. Antarmuka dibuat sederhana agar staff non-tech bisa menggunakan tanpa pelatihan panjang.",
    liveUrl:
      "https://drive.google.com/drive/folders/19jgPVVPBAF5yBnFMh-zs80YwjIy0142W?usp=sharing",
    tech: ["C#", "MySQL", "Windows Forms"],
  },
];

export const experience: TimelineItem[] = [
  {
    title: "Assistant Lecturer",
    org: "Algorithm & Programming Language · Universitas Ciputra",
    period: "Sep 2024 – Jan 2025",
    bullets: [
      "Asistensi pengajaran dan lab session untuk 20+ mahasiswa.",
      "Membantu klarifikasi konsep pemrograman dan penilaian tugas.",
      "Mendukung engagement dan kemajuan belajar mahasiswa.",
      "Skill yang diasah: Communication, Teaching, Code Review.",
    ],
  },
  {
    title: "Student Mentor",
    org: "Mentoring Department · Universitas Ciputra",
    period: "Jun 2024 – Jul 2025",
    bullets: [
      "Membimbing 8 mentee melalui sesi rutin tentang leadership dan personal development.",
      "Mendorong partisipasi aktif dalam kegiatan kampus.",
      "Skill yang diasah: Empathy, Active Listening, Coaching.",
    ],
  },
  {
    title: "Secretary & Treasurer",
    org: "UKM UC Choir · Universitas Ciputra",
    period: "May 2025 – May 2026",
    bullets: [
      "Manajemen administrasi dan keuangan organisasi secara penuh (UKM UC Choir).",
      "Penyusunan anggaran, laporan keuangan berkala, dan proposal strategis.",
      "Koordinasi dengan stakeholder eksternal dan sponsor.",
      "Skill yang diasah: Financial Management, Organizational Skills, Stakeholder Communication.",
    ],
  },
];

export const achievements: AchievementItem[] = [
  {
    title: "National Finalist — P2MW (Connexa)",
    event: "KMI EXPO XVI 2025",
    level: "National",
    year: "2025",
    description:
      "Finalis nasional P2MW mewakili Universitas Ciputra. Connexa adalah konsep platform inklusif yang menghubungkan bahasa isyarat dan job-listing untuk penyandang disabilitas — menonjolkan Digital Business Strategy, Inclusive Technology, dan kolaborasi lintas sektor.",
  },
  {
    title: "National Finalist — LO Kreatif UI/UX Competition",
    event: "UI/UX Design Competition",
    level: "National",
    year: "2024",
    description:
      "Built a user‑centered UI/UX solution through research, prototyping, and usability testing in a national-level competition.",
  },
];

export const socials: SocialLink[] = [
  { label: "Email", href: "mailto:bernardofkowe@gmail.com" },
  { label: "LinkedIn", href: "https://linkedin.com/in/bernardofrederick" },
  { label: "GitHub", href: "https://github.com/BearBranddddd" },
  { label: "Instagram", href: "https://instagram.com/bernardofrederick" },
];

export const footer = {
  builtWith: "Built with Next.js, Tailwind CSS, and Framer Motion",
};

