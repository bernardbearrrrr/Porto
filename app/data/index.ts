export type NavItem = {
  label: string;
  href: `#${string}`;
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

export const nav: NavItem[] = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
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
    tech: ["Laravel", "PHP", "MySQL (Aiven)", "HTML/CSS", "JavaScript"],
  },
  {
    slug: "arcade-avenue",
    title: "Arcade Avenue",
    subtitle: "PC rental management (C# + MySQL)",
    description:
      "Desktop system for internet café operations: real‑time PC status board, automatic billing, and integrated cashier flow.",
    tech: ["C#", "MySQL", "Windows Forms/WPF"],
  },
  {
    slug: "invosync",
    title: "InvoSync",
    subtitle: "iOS invoice generator (SwiftUI + Firebase)",
    description:
      "A single dashboard for freelancers to manage projects, generate invoices, and track payment status with real‑time sync.",
    tech: ["SwiftUI", "Swift", "Firebase", "SwiftData"],
  },
  {
    slug: "smarteats-for-kids",
    title: "Smarteats for Kids",
    subtitle: "Healthy meal plan platform (Laravel + Aiven)",
    description:
      "Meal planning and ordering experience designed from user research, with personalized plans and nutritional transparency.",
    tech: ["Laravel", "MySQL (Aiven)", "HTML/CSS", "JavaScript"],
  },
  {
    slug: "pusaka-motor",
    title: "Pusaka Motor",
    subtitle: "Auto parts inventory system (C# + MySQL)",
    description:
      "Inventory & transaction tracking that turns manual bookkeeping into an accurate, staff-friendly digital workflow.",
    tech: ["C#", "MySQL", "Windows Forms"],
  },
];

export const experience: TimelineItem[] = [
  {
    title: "Assistant Lecturer",
    org: "Algorithm & Programming Language · Universitas Ciputra",
    period: "Sep 2024 – Jan 2025",
    bullets: [
      "Assisted labs for 20+ students and supported assignments review.",
      "Strengthened communication, teaching, and code review skills.",
    ],
  },
  {
    title: "Student Mentor",
    org: "Mentoring Department · Universitas Ciputra",
    period: "Jun 2024 – Jul 2025",
    bullets: [
      "Mentored 8 mentees through regular leadership and growth sessions.",
      "Practiced empathy, active listening, and coaching.",
    ],
  },
  {
    title: "Secretary & Treasurer",
    org: "UKM UC Choir · Universitas Ciputra",
    period: "May 2025 – May 2026",
    bullets: [
      "Owned administration and financial reporting with stakeholders.",
      "Improved organizational cadence and budget discipline.",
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
      "Represented Universitas Ciputra nationally with Connexa — an inclusive tech platform concept focused on sign language and job listings for people with disabilities.",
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

