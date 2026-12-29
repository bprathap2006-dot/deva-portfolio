export const PROFILE = {
  brand: 'DGV.',
  fullName: 'DEVA GANESH V',
  displayName: 'Deva Ganesh V',
  eyebrow: 'B.TECH IT • 2023–2027',
  subtitle: 'IT Student • Java & Python Developer • AI & ML Enthusiast',
  summary:
    'Information Technology student seeking an entry-level role to apply programming, problem-solving, and analytical skills while contributing to software projects and gaining practical industry experience.',
  location: 'Kallakurichi, Tamil Nadu',
  email: 'deva70142@gmail.com',
  phone: '+91 7810026176',
  phoneRaw: '+917810026176',
  githubHandle: 'DevaGanesh78',
  githubUrl: 'https://github.com/DevaGanesh78',
  linkedinLabel: 'Deva ganesh V',
  linkedinUrl: 'https://www.linkedin.com/search/results/all/?keywords=Deva%20ganesh%20V',
  portraitStudio: '/assets/deva-portrait.png',
  portraitOriginal: '/assets/deva-original.jpg',
  declaration:
    'I hereby declare that the details furnished above are true and correct to the best of my knowledge and belief.',
};

export const HIGHLIGHTS = [
  {
    id: 'cgpa',
    type: 'number',
    target: 7.95,
    decimals: 2,
    suffix: '/10',
    label: 'CGPA • B.TECH IT',
    sub: 'A.K.T Memorial College',
  },
  {
    id: 'nptel',
    type: 'number',
    target: 92,
    decimals: 0,
    suffix: '%',
    label: 'NPTEL JAVA SCORE',
    sub: 'Programming in Java',
  },
  {
    id: 'intern',
    type: 'text',
    display: 'July 2025',
    label: 'INTERN TRAINEE',
    sub: 'Hannon System Pvt. Ltd.',
  },
  {
    id: 'ai-system',
    type: 'number',
    target: 1,
    decimals: 0,
    suffix: '+',
    label: 'FINAL-YEAR AI SYSTEM',
    sub: 'Multimodal Assessment',
  },
];

export const PROJECTS = [
  {
    id: 'interview-ai',
    number: '01',
    title: 'AI-Based Smart Interview Assessment System',
    category: 'Final-Year Project • Ongoing',
    shortDesc:
      'Evaluates candidates using facial expressions, speech, and text responses with NLP and ML to produce an overall score.',
    fullDesc:
      'An ongoing final-year multimodal AI platform designed to assist interview evaluation objectively. It combines computer vision (facial expression analysis), speech-to-text processing, and NLP-based semantic evaluation of text answers—merging signals through machine learning models into a unified candidate performance score and structured feedback.',
    highlights: [
      'Real-time facial expression & engagement tracking using OpenCV',
      'Speech-to-text capture and vocal clarity assessment via Speech Recognition',
      'NLP-driven response relevance, keyword coverage, and sentiment scoring',
      'Unified ML scoring pipeline for consistent candidate evaluation reports',
    ],
    tags: ['Python', 'OpenCV', 'NLP', 'Machine Learning', 'Speech Recognition'],
    defaultImage: '/assets/project-interview.jpg',
    visualType: 'interview',
    status: 'Ongoing',
    venue: 'B.Tech IT Final-Year Capstone',
  },
  {
    id: 'rl-zeroday',
    number: '02',
    title: 'RL-Based Zero-Day Attack Mitigation Framework',
    category: 'Project Expo',
    shortDesc:
      'Presented at the Project Expo hosted by St. Anne\'s College of Engineering.',
    fullDesc:
      'A cybersecurity research and prototype showcase exploring how Reinforcement Learning (RL) agents can adaptively detect anomalous traffic patterns and trigger mitigation policies against previously unseen zero-day threats. Presented and demonstrated at the Project Expo hosted by St. Anne\'s College of Engineering.',
    highlights: [
      'Adaptive defense modeling using Reinforcement Learning principles',
      'Conceptual mitigation pipeline for anomaly & zero-day threat response',
      'Live poster/prototype demonstration and technical Q&A session',
      'Showcased at St. Anne\'s College of Engineering Project Expo',
    ],
    tags: ['Reinforcement Learning', 'Cybersecurity', 'AI Modeling', 'Project Expo'],
    defaultImage: null,
    visualType: 'zeroday',
    status: 'Presented',
    venue: "St. Anne's College of Engineering",
  },
  {
    id: 'xai-workshop',
    number: '03',
    title: 'Explainable AI (XAI) Workshop Showcase',
    category: 'Workshop',
    shortDesc:
      'One-day workshop on "Explainable AI (XAI): Methods, Metrics and Model Transparency" at Idhaya Engineering College.',
    fullDesc:
      'Participated in a focused one-day technical workshop titled "Explainable AI (XAI): Methods, Metrics and Model Transparency" at Idhaya Engineering College. Explored how black-box machine learning predictions can be interpreted, evaluated with transparency metrics, and communicated reliably for real-world trust.',
    highlights: [
      'Hands-on exploration of post-hoc & intrinsic explainability methods',
      'Model transparency evaluation metrics and interpretability tradeoffs',
      'Bridging black-box ML accuracy with trustworthy human decision support',
      'Hosted by Idhaya Engineering College',
    ],
    tags: ['Explainable AI', 'XAI Methods', 'Model Transparency', 'Metrics'],
    defaultImage: null,
    visualType: 'xai',
    status: 'Completed',
    venue: 'Idhaya Engineering College',
  },
];

export const EDUCATION = [
  {
    period: 'Sep 2023 – Apr 2027',
    degree: 'B.Tech in Information Technology',
    institution: 'A.K.T Memorial College of Engineering and Technology, Kallakurichi',
    score: 'CGPA: 7.95 / 10',
    badge: 'Current',
  },
  {
    period: 'Higher Secondary',
    degree: 'Class XII (HSC)',
    institution: 'Mount Park Higher Secondary School',
    score: '63.00%',
    badge: 'Completed',
  },
  {
    period: 'Secondary School',
    degree: 'Class X (SSLC)',
    institution: 'Mount Park Higher Secondary School',
    score: 'Passed',
    badge: 'Completed',
  },
];

export const INTERNSHIP = {
  role: 'Intern Trainee',
  company: 'Hannon System Pvt. Ltd.',
  location: 'Chennai',
  period: 'July 2025',
  summary:
    'Gained practical industrial exposure in an automotive manufacturing environment, focusing on quality-aligned production workflows and operational discipline.',
  points: [
    'Automotive manufacturing floor workflows & quality systems',
    'Target pressure management and parameter monitoring',
    'Process monitoring across operational stations',
    'Contributing to daily operational efficiency & documentation',
  ],
};

export const CERTIFICATIONS = [
  {
    id: 'nptel-java',
    title: 'Programming in Java',
    issuer: 'NPTEL',
    detail: 'Score: 92%',
    highlight: '92%',
    category: 'Technical',
    date: 'Certified',
  },
  {
    id: 'oci-ai',
    title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
    issuer: 'Oracle',
    detail: 'Cloud & AI Foundations Credential',
    highlight: 'Oracle AI',
    category: 'Credentials',
    date: '2025',
  },
  {
    id: 'tcs-nqt',
    title: 'TCS iON NQT — Cognitive Assessment',
    issuer: 'TCS iON',
    detail: 'Score: 54.47%',
    highlight: '54.47%',
    category: 'Credentials',
    date: 'Aug 2026',
  },
  {
    id: 'nm-uiux',
    title: 'UI/UX Design',
    issuer: 'Naan Mudhalvan (Govt. of Tamil Nadu)',
    detail: 'State Skilling Initiative',
    highlight: 'Govt. Program',
    category: 'Government',
    date: 'Completed',
  },
  {
    id: 'nm-ebpl',
    title: 'EBPL',
    issuer: 'Naan Mudhalvan (Govt. of Tamil Nadu)',
    detail: 'State Skilling Initiative',
    highlight: 'Govt. Program',
    category: 'Government',
    date: 'Completed',
  },
  {
    id: 'cisco-html',
    title: 'HTML Essentials',
    issuer: 'Cisco Networking Academy & JS Institute',
    detail: 'Web Fundamentals & Semantic Markup',
    highlight: 'Web',
    category: 'Technical',
    date: 'Certified',
  },
  {
    id: 'dca',
    title: 'Diploma in Computer Application',
    issuer: 'JP Sajitha Technical Solutions (P) Ltd.',
    detail: 'Core Office & Computing Foundations',
    highlight: 'Diploma',
    category: 'Credentials',
    date: 'Completed',
  },
  {
    id: 'python-basics',
    title: 'Basics of Python & Oracle Credentials',
    issuer: 'Uniatheena • Oracle',
    detail: 'Python Programming Fundamentals & Oracle Digital Badges',
    highlight: 'Python',
    category: 'Technical',
    date: 'Completed',
  },
];

export const SKILL_GROUPS = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Object-oriented & scripting foundations',
    items: ['Java', 'Python'],
  },
  {
    id: 'web',
    title: 'Web Technologies',
    subtitle: 'Semantic markup & responsive layouts',
    items: ['HTML'],
  },
  {
    id: 'core',
    title: 'Core Concepts',
    subtitle: 'Computer science & engineering pillars',
    items: ['OOP', 'Data Structures', 'DBMS'],
  },
  {
    id: 'additional',
    title: 'Additional Skills',
    subtitle: 'Analytical & insight-driven thinking',
    items: ['Data Analytics'],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    subtitle: 'Modern development & version control',
    items: ['VS Code', 'GitHub'],
  },
  {
    id: 'emerging',
    title: 'AI & ML Exposure',
    subtitle: 'Applied academic & workshop focus',
    items: ['OpenCV', 'NLP', 'Explainable AI'],
  },
];

export const TECH_STACK = [
  { id: 'java', name: 'Java', category: 'Language', color: '#f89820' },
  { id: 'python', name: 'Python', category: 'Language', color: '#3776ab' },
  { id: 'html', name: 'HTML5', category: 'Web', color: '#e34f26' },
  { id: 'oop', name: 'OOP', category: 'Concept', color: '#ff1e42' },
  { id: 'dsa', name: 'DSA', category: 'Concept', color: '#fb7185' },
  { id: 'dbms', name: 'DBMS', category: 'Database', color: '#38bdf8' },
  { id: 'analytics', name: 'Data Analytics', category: 'Additional', color: '#10b981' },
  { id: 'vscode', name: 'VS Code', category: 'Tool', color: '#007acc' },
  { id: 'github', name: 'GitHub', category: 'Tool', color: '#f4f4f5' },
];
