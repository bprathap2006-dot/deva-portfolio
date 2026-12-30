/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║  DEVA GANESH V — PORTFOLIO CONTENT DATA                      ║
 * ║  (Edit LinkedIn href below when you have your profile link)  ║
 * ╚══════════════════════════════════════════════════════════════╝
 */

/* ───────────── 1. BASIC INFO ───────────── */
export const SITE = {
  name: 'DEVA', // renders as "DEVA." in navbar & footer
  fullName: 'Deva Ganesh V',
  pageTitle: 'DEVA GANESH V — IT Student & Programmer',
  role: 'IT Student / Programmer',
  email: 'deva70142@gmail.com',
  // digits only, with country code, no + or spaces
  phone: '917810026176',
  whatsappMessage: 'Hi Deva Ganesh, I visited your portfolio and would like to get in touch.',
  available: true,
};

/* ───────────── 2. HERO (top of page) ───────────── */
export const HERO = {
  eyebrow: 'B.TECH IT • 2023–2027',
  headline: 'DEVA GANESH V',
  roles: ['IT STUDENT', 'PROGRAMMER'] as [string, string],
  tagline:
    'Information Technology student seeking an entry-level role to apply programming, problem-solving, and analytical skills while contributing to software projects.',
  primaryButton: 'EXPLORE MY WORK',
  secondaryButton: 'Get In Touch',
  image: '/assets/hero-red-bg.jpg', // 1920x1080, subject at x=0.69
  imageAlt: 'Portrait of Deva Ganesh V',
  imagePosition: '69% center',
};

/* ───────────── 3. LOADING SCREEN ───────────── */
export const LOADER = {
  statement: 'THE STUDENT WHO TURNS IDEAS INTO SMART SOFTWARE',
  redWords: ['STUDENT', 'IDEAS', 'SMART', 'SOFTWARE'],
};

/* ───────────── 4. ABOUT ───────────── */
export const ABOUT = {
  eyebrow: 'IT Student · Programmer · Learner',
  portrait: '/media/profile.webp', // 4:5 portrait photo
  portraitAlt: 'Portrait of Deva Ganesh V',
  portraitCaption: 'IT Student / Programmer',
  paragraphs: [
    'Information Technology student seeking an entry-level role to apply programming, problem-solving, and analytical skills while contributing to software projects and gaining practical industry experience.',
  ],
  technologies: ['Java', 'Python', 'HTML', 'OOP & Data Structures', 'DBMS', 'Data Analytics'],
  focus: ['Software Development', 'Problem Solving', 'AI & Data Analytics'],
  education: [
    {
      degree: 'B.Tech, Information Technology',
      school: 'A.K.T Memorial College of Engineering and Technology, Kallakurichi, Tamil Nadu',
      period: 'Sep 2023 – Apr 2027',
      detail: 'CGPA: 7.95/10',
    },
    {
      degree: 'Higher Secondary Certificate (Class XII)',
      school: 'Mount Park Higher Secondary School, Kallakurichi, Tamil Nadu',
      period: '2022 – 2023',
      detail: '63.00%',
    },
    {
      degree: 'Secondary School Leaving Certificate (Class X)',
      school: 'Mount Park Higher Secondary School, Kallakurichi, Tamil Nadu',
      period: '2020 – 2021',
      detail: 'Completed',
    },
  ],
  internship: {
    role: 'Intern Trainee',
    company: 'Hannon System Pvt. Ltd., Chennai',
    period: 'July 2025',
    summary:
      'Gained hands-on exposure to automotive manufacturing and industrial operations. Learned about target pressure management, process monitoring, and operational efficiency. Strengthened problem-solving, teamwork, and communication skills in a professional environment.',
  },
};

/* ───────────── 5. SOCIAL LINKS (footer) ───────────── */
export const SOCIALS = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/DevaGanesh78' },
  { id: 'linkedin', label: 'LinkedIn', href: '[PASTE LINK]' },
] as const;

/* ───────────── 6. TECHNICAL SKILLS (6 cards) ───────────── */
export const SKILL_CARDS: { name: string; category: string; level: string }[] = [
  { name: 'Java', category: 'Programming · NPTEL 92%', level: 'Core' },
  { name: 'Python', category: 'Programming · Uniatheena', level: 'Core' },
  { name: 'HTML', category: 'Web Technologies · Cisco', level: 'Web' },
  { name: 'OOP & Data Structures', category: 'Core Concepts', level: 'CS Core' },
  { name: 'DBMS', category: 'Core Concepts', level: 'Database' },
  { name: 'Data Analytics', category: 'Additional Skill', level: 'Analytics' },
];

/* ───────────── 6b. TECH STACK STRIP ───────────── */
export const TECH_STACK: string[] = ['Java', 'Python', 'HTML', 'GitHub', 'VS Code'];

/* ───────────── 7. PROJECTS (2 balanced cards) ───────────── */
export interface Project {
  id: string;
  title: string;
  category: string;
  subtitle: string;
  videoUrl?: string;
  embedUrl?: string;
  driveUrl?: string;
  liveUrl?: string;
  repoUrl?: string;
  kind?: 'video' | 'software';
  poster?: string;
  description?: string;
  tags?: string[];
}

export const PORTFOLIO_PROJECTS: Project[] = [
  {
    id: 'ai-smart-interview',
    kind: 'software',
    title: 'AI-Based Smart Interview Assessment System',
    subtitle: 'Final-year project — ongoing',
    category: 'Final-Year Project',
    poster: '/assets/thumbnails/project-1-1.jpg',
    description:
      'Developing an AI-based system to assess candidates during interviews. Analyzes facial expressions, speech, and text responses to evaluate interview performance. Applies AI and NLP techniques to assess communication and answer quality, with an overall assessment score.',
    tags: ['Python', 'OpenCV', 'NLP', 'Machine Learning', 'Speech Recognition'],
    repoUrl: 'https://github.com/DevaGanesh78',
  },
  {
    id: 'rl-zeroday-mitigation',
    kind: 'software',
    title: 'RL-Based Zero-Day Attack Mitigation Framework',
    subtitle: 'Project Expo Presentation',
    category: 'Technical Activity',
    poster: '/assets/thumbnails/project-2-1.jpg',
    description:
      "Presented the RL-Based Zero-Day Attack Mitigation Framework at the Project Expo hosted by St. Anne's College of Engineering.",
    tags: ['Reinforcement Learning', 'Cybersecurity', 'Project Expo'],
    repoUrl: 'https://github.com/DevaGanesh78',
  },
];

/* ───────────── 8. CERTIFICATIONS (5 items, no prices) ───────────── */
export const CERTIFICATIONS = [
  {
    id: 'cert-1',
    title: 'Programming in Java',
    issuer: 'NPTEL · Score: 92%',
    highlight: true,
  },
  {
    id: 'cert-2',
    title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
    issuer: 'Oracle',
    highlight: false,
  },
  {
    id: 'cert-3',
    title: 'TCS iON NQT – Cognitive Assessment',
    issuer: 'Aug 2026 · Score: 54.47%',
    highlight: false,
  },
  {
    id: 'cert-4',
    title: 'HTML Essentials',
    issuer: 'Cisco Networking Academy & JS Institute',
    highlight: false,
  },
  {
    id: 'cert-5',
    title: 'UI/UX Design',
    issuer: 'Naan Mudhalvan, Government of Tamil Nadu',
    highlight: false,
  },
] as const;

/* ───────────── 9. HEADLINE NUMBERS (under hero) ───────────── */
export const CLIENT_STATS = [
  { id: 'stat-cgpa', value: 7.95, decimals: 2, suffix: '', label: 'CGPA' },
  { id: 'stat-certs', value: 8, decimals: 0, suffix: '', label: 'Certifications' },
  { id: 'stat-projects', value: 2, decimals: 0, suffix: '', label: 'Projects' },
] as const;

/* Derived – do not edit */
export const WHATSAPP_URL = `https://wa.me/${SITE.phone}?text=${encodeURIComponent(SITE.whatsappMessage)}`;
