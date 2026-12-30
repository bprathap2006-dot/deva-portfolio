export const PROFILE = {
  fullName: 'Deva Ganesh V',
  upperName: 'DEVA GANESH V',
  greeting: "Hello, I'm",
  roles: [
    'Information Technology Student',
    'Java & Python Developer',
    'AI & Data Analytics Enthusiast',
  ],
  summary:
    'Information Technology student seeking an entry-level role to apply programming, problem-solving, and analytical skills while contributing to software projects and gaining practical industry experience.',
  phone: '+91 7810026176',
  phoneHref: '+917810026176',
  email: 'deva70142@gmail.com',
  location: 'Kallakurichi, Tamil Nadu',
  githubHandle: 'DevaGanesh78',
  githubUrl: 'https://github.com/DevaGanesh78',
  linkedinLabel: 'Deva ganesh V',
  linkedinUrl: 'https://www.linkedin.com/search/results/all/?keywords=Deva%20ganesh%20V',
  portraitSrc: '/assets/deva-portrait.png',
  copyrightYear: 2026,
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    title: 'Programming',
    items: ['Java', 'Python'],
  },
  {
    id: 'web',
    title: 'Web Technologies',
    items: ['HTML'],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    items: ['VS Code', 'GitHub'],
  },
  {
    id: 'concepts',
    title: 'Core Concepts',
    items: ['Object-Oriented Programming (OOP)', 'Data Structures', 'DBMS'],
  },
  {
    id: 'additional',
    title: 'Additional',
    items: ['Data Analytics'],
  },
];

export const EDUCATION = [
  {
    id: 'btech',
    degree: 'B.Tech, Information Technology',
    institution: 'A.K.T Memorial College of Engineering and Technology, Kallakurichi, Tamil Nadu',
    period: 'Sep 2023 – Apr 2027',
    score: 'CGPA: 7.95/10',
    status: 'Pursuing',
  },
  {
    id: 'hsc',
    degree: 'Higher Secondary Certificate (Class XII)',
    institution: 'Mount Park Higher Secondary School, Kallakurichi, Tamil Nadu',
    period: '2022 – 2023',
    score: '63.00%',
    status: 'Completed',
  },
  {
    id: 'sslc',
    degree: 'Secondary School Leaving Certificate (Class X)',
    institution: 'Mount Park Higher Secondary School, Kallakurichi, Tamil Nadu',
    period: '2020 – 2021',
    score: 'Completed',
    status: 'Completed',
  },
];

export const ACTIVITIES = [
  {
    id: 'expo-rl',
    role: 'Project Expo Participant',
    title: 'RL-Based Zero-Day Attack Mitigation Framework',
    venue: "St. Anne's College of Engineering",
    type: 'Project Expo Presentation',
    summary:
      'Presented the "RL-Based Zero-Day Attack Mitigation Framework" at the Project Expo hosted by St. Anne\'s College of Engineering.',
    details:
      'Participated in the college-level Project Expo hosted by St. Anne\'s College of Engineering, presenting the conceptual design and workflow of an "RL-Based Zero-Day Attack Mitigation Framework". The framework explores applying reinforcement learning techniques to adaptively identify anomalous patterns and mitigate previously unseen cyber threats.',
    highlights: [
      'Presented the framework architecture and problem statement to faculty and expo evaluators',
      'Explored how reinforcement learning supports adaptive defense against zero-day attacks',
      'Engaged in technical Q&A and peer discussion during the Project Expo session',
    ],
    tags: ['Reinforcement Learning', 'Cybersecurity', 'Project Expo'],
  },
  {
    id: 'workshop-xai',
    role: 'Workshop Participant',
    title: 'Explainable AI (XAI): Methods, Metrics and Model Transparency',
    venue: 'Idhaya Engineering College',
    type: 'One-Day Technical Workshop',
    summary:
      'Attended a one-day workshop on "Explainable AI (XAI): Methods, Metrics and Model Transparency" at Idhaya Engineering College.',
    details:
      'Completed a one-day technical workshop focused on Explainable AI (XAI) hosted by Idhaya Engineering College. Gained practical awareness of why interpretability matters in modern machine learning systems, how transparency metrics are used to assess model behavior, and methods for making AI predictions more understandable.',
    highlights: [
      'Learned foundational concepts behind Explainable AI (XAI) methods',
      'Explored evaluation metrics used to measure model transparency and trust',
      'Connected interpretable AI practices to real-world software and analytical applications',
    ],
    tags: ['Explainable AI', 'Model Transparency', 'Metrics', 'Workshop'],
  },
];

export const EXPERIENCE = [
  {
    id: 'hannon',
    role: 'Intern Trainee',
    company: 'Hannon System Pvt. Ltd., Chennai',
    period: 'July 2025',
    type: 'Industrial Internship',
    highlights: [
      'Gained hands-on exposure to automotive manufacturing and industrial operations.',
      'Learned about target pressure management, process monitoring, and operational efficiency.',
      'Strengthened problem-solving, teamwork, and communication skills in a professional environment.',
    ],
  },
];

export const PROJECTS = [
  {
    id: 'smart-interview',
    title: 'AI-Based Smart Interview Assessment System',
    badge: 'Final-year project — ongoing',
    featured: true,
    summary:
      'Developing an AI-based system to assess candidates during interviews. Analyzes facial expressions, speech, and text responses to evaluate interview performance. Applies AI and NLP techniques to assess communication and answer quality, with an overall assessment score.',
    fullDescription:
      'Developing an AI-based system to assess candidates during interviews. The platform evaluates interview performance across multiple modalities—analyzing facial expressions, spoken audio, and text responses. By applying AI and Natural Language Processing (NLP) techniques, it assesses both communication delivery and answer quality to generate an overall assessment score.',
    keyFeatures: [
      'Facial expression analysis to gauge candidate engagement and non-verbal cues using OpenCV.',
      'Speech-to-text processing and vocal communication evaluation using Speech Recognition.',
      'Text response evaluation with NLP and Machine Learning to measure answer quality and relevance.',
      'Aggregated overall assessment score combining visual, speech, and textual signals.',
    ],
    tags: ['Python', 'OpenCV', 'NLP', 'Machine Learning', 'Speech Recognition'],
  },
  {
    id: 'rl-zeroday',
    title: 'RL-Based Zero-Day Attack Mitigation Framework',
    badge: 'Project Expo Presentation',
    featured: false,
    summary: "Presented at the Project Expo hosted by St. Anne's College of Engineering.",
    fullDescription:
      'A technical presentation and conceptual framework showcased at the Project Expo hosted by St. Anne\'s College of Engineering. It investigates how reinforcement learning (RL) principles can support dynamic, adaptive mitigation strategies against zero-day security threats.',
    keyFeatures: [
      'Presented at the Project Expo hosted by St. Anne\'s College of Engineering.',
      'Focuses on adaptive threat response using reinforcement learning concepts.',
      'Explores mitigating previously unseen zero-day attack behaviors systematically.',
    ],
    tags: ['Reinforcement Learning', 'Cybersecurity', 'AI Concepts'],
  },
];

export const CERTIFICATIONS = [
  {
    id: 'nptel-java',
    title: 'Programming in Java',
    issuer: 'NPTEL',
    meta: 'Score: 92%',
    category: 'Programming',
  },
  {
    id: 'tcs-nqt',
    title: 'TCS iON NQT — Cognitive Assessment',
    issuer: 'TCS iON',
    meta: 'Aug 2026 • Score: 54.47%',
    category: 'Assessment',
  },
  {
    id: 'oracle-ai',
    title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
    issuer: 'Oracle',
    meta: '2025 Credential',
    category: 'Cloud & AI',
  },
  {
    id: 'dca',
    title: 'Diploma in Computer Application',
    issuer: 'JP Sajitha Technical Solutions (P) Ltd.',
    meta: 'Diploma',
    category: 'Computing',
  },
  {
    id: 'python-basics',
    title: 'Basics of Python',
    issuer: 'Uniatheena',
    meta: 'Completed',
    category: 'Programming',
  },
  {
    id: 'nm-uiux',
    title: 'UI/UX Design',
    issuer: 'Naan Mudhalvan, Government of Tamil Nadu',
    meta: 'State Initiative',
    category: 'Design',
  },
  {
    id: 'nm-ebpl',
    title: 'EBPL',
    issuer: 'Naan Mudhalvan, Government of Tamil Nadu',
    meta: 'State Initiative',
    category: 'Skill Program',
  },
  {
    id: 'cisco-html',
    title: 'HTML Essentials',
    issuer: 'Cisco Networking Academy in collaboration with JS Institute',
    meta: 'Web Fundamentals',
    category: 'Web',
  },
];
