/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║  DEVA GANESH V — PORTFOLIO CONTENT DATA                      ║
 * ║  (Paste your LinkedIn profile URL below to show the button)  ║
 * ╚══════════════════════════════════════════════════════════════╝
 */

/* ───────────── 1. BASIC INFO ───────────── */
export const SITE = {
  name: 'DEVA',
  fullName: 'DEVA GANESH V',
  pageTitle: 'DEVA GANESH V – IT Student',
  role: 'IT Student / Programmer',
  email: 'deva70142@gmail.com',
  // digits only, with country code, no + or spaces
  phone: '917810026176',
  location: 'Kallakurichi, Tamil Nadu',
  whatsappMessage: 'Hi Deva Ganesh, I visited your portfolio and would like to get in touch.',
  available: true,
};

/* ───────────── 2. HERO (top of page) ───────────── */
export const HERO = {
  eyebrow: 'B.TECH IT • 2023–2027',
  headline: 'DEVA GANESH V',
  roles: ['IT STUDENT', 'PROGRAMMER'] as [string, string],
  tagline: 'Applying programming, problem-solving and analytical skills to software projects.',
  primaryButton: 'Explore My Work',
  secondaryButton: 'Get In Touch',
  image: '/assets/hero-red-bg.jpg', // 1920x1080 Full HD, subject on right third
  imageAlt: 'Portrait of Deva Ganesh V',
  imagePosition: '69% center',
};

/* ───────────── 3. LOADING SCREEN ───────────── */
export const LOADER = {
  statement: 'THE STUDENT WHO TURNS IDEAS INTO SMART SOFTWARE',
  redWords: ['STUDENT', 'IDEAS', 'SOFTWARE'],
};

/* ───────────── 4. ABOUT ───────────── */
export const ABOUT = {
  eyebrow: 'IT Student · Programmer',
  portrait: '/media/profile.webp', // 960x1200 4:5 high-res studio portrait
  portraitAlt: 'Portrait of Deva Ganesh V',
  portraitCaption: 'IT Student / Programmer',
  paragraphs: [
    'Information Technology student seeking an entry-level role to apply programming, problem-solving and analytical skills while contributing to software projects and gaining practical industry experience.',
  ],
  technologies: ['Java', 'Python', 'HTML', 'OOP & Data Structures', 'DBMS', 'Data Analytics'],
  focus: ['Software Development', 'Problem Solving', 'AI & Data Analytics'],
  education: [
    {
      degree: 'B.Tech IT',
      school: 'A.K.T Memorial College of Engineering and Technology, Kallakurichi',
      period: 'Sep 2023 – Apr 2027',
      detail: 'CGPA 7.95/10',
    },
    {
      degree: 'Class XII',
      school: 'Mount Park Higher Secondary School',
      period: '2022–2023',
      detail: '63%',
    },
    {
      degree: 'Class X',
      school: 'Mount Park Higher Secondary School',
      period: '2020–2021',
      detail: '',
    },
  ],
  internship: {
    role: 'Intern Trainee',
    company: 'Hannon System Pvt. Ltd., Chennai',
    period: 'July 2025',
    summary:
      'Exposure to automotive manufacturing and industrial operations, target pressure management, process monitoring and operational efficiency.',
  },
};

/* ───────────── 5. SOCIAL LINKS (hidden if still placeholder) ───────────── */
export const SOCIALS = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/DevaGanesh78' },
  { id: 'linkedin', label: 'LinkedIn', href: '[PASTE LINK]' },
] as const;

/* ───────────── 6. TECHNICAL SKILLS (6 cards, no level badges) ───────────── */
export const SKILL_CARDS: { name: string; category: string }[] = [
  { name: 'Java', category: 'Programming' },
  { name: 'Python', category: 'Programming' },
  { name: 'HTML', category: 'Web Technologies' },
  { name: 'OOP & Data Structures', category: 'Core Concepts' },
  { name: 'DBMS', category: 'Core Concepts' },
  { name: 'Data Analytics', category: 'Additional' },
];

/* ───────────── 6b. TECH STACK STRIP ───────────── */
export const TECH_STACK: string[] = ['Java', 'Python', 'HTML', 'GitHub', 'VS Code'];

/* ───────────── 7. PROJECTS (2 designed glass cards, no fake screenshots) ───────────── */
export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  subtitle: string;
  description: string;
  tags: string[];
}

export const PORTFOLIO_PROJECTS: Project[] = [
  {
    id: 'ai-smart-interview',
    number: '01',
    title: 'AI-Based Smart Interview Assessment System',
    subtitle: 'Final-year project, ongoing',
    category: 'Project 01',
    description:
      'Developing a system that analyses facial expressions, speech and text responses to evaluate interview performance, using AI and NLP to assess communication and answer quality with an overall score.',
    tags: ['Python', 'OpenCV', 'NLP', 'Machine Learning', 'Speech Recognition'],
  },
  {
    id: 'rl-zeroday-mitigation',
    number: '02',
    title: 'RL-Based Zero-Day Attack Mitigation Framework',
    subtitle: "St. Anne's College of Engineering",
    category: 'Project 02',
    description:
      "Presented at the Project Expo hosted by St. Anne's College of Engineering.",
    tags: [],
  },
];

/* ───────────── 8. CERTIFICATIONS (clickable PDF links where uploaded) ───────────── */
export interface Certification {
  id: string;
  title: string;
  detail: string;
  highlight: boolean;
  pdfUrl?: string;
}

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'cert-1',
    title: 'Programming in Java',
    detail: 'NPTEL · Score: 92% · Jan–Apr 2026 · IIT Kharagpur',
    highlight: true,
    pdfUrl: '/certificates/NPTEL26CS36S85740007904469367.pdf',
  },
  {
    id: 'cert-2',
    title: 'HTML Essentials',
    detail: 'Cisco Networking Academy & JS Institute · Issued Sep 01, 2026',
    highlight: false,
    pdfUrl: '/certificates/HTMLEssentialsv120260901-20-gnd6bn.pdf',
  },
  {
    id: 'cert-3',
    title: 'Basics of Python',
    detail: 'UniAthena & Cambridge International Qualifications · 27 Aug 2026 · ID: 5659-6377-6444',
    highlight: false,
    pdfUrl: '/certificates/Deva%20Ganesh_CR641_certificate.pdf',
  },
  {
    id: 'cert-4',
    title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
    detail: 'Oracle',
    highlight: false,
  },
  {
    id: 'cert-5',
    title: 'UI/UX Design',
    detail: 'Naan Mudhalvan, Government of Tamil Nadu',
    highlight: false,
  },
];

/* ───────────── 9. HEADLINE NUMBERS (no "+" signs) ───────────── */
export const CLIENT_STATS = [
  { id: 'stat-cgpa', value: 7.95, decimals: 2, label: 'CGPA' },
  { id: 'stat-certs', value: 8, decimals: 0, label: 'Certifications' },
  { id: 'stat-projects', value: 2, decimals: 0, label: 'Projects' },
] as const;

/* Derived – do not edit */
export const WHATSAPP_URL = `https://wa.me/${SITE.phone}?text=${encodeURIComponent(SITE.whatsappMessage)}`;
