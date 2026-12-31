export type ProjectCategory = 'All' | 'AI & Web' | 'Web Systems' | 'Systems';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  role: string;
  summary: string;
  story: string;
  highlights: string[];
  tags: string[];
  metric: string;
  repoUrl?: string;
  liveUrl?: string;
  illustration:
    | 'tala'
    | 'chicos'
    | 'gcscan'
    | 'gcwya'
    | 'temptrack'
    | 'cookbot'
    | 'coursetrackr'
    | 'greenguardian'
    | 'inventory';
}

export const PROFILE = {
  fullName: 'Lianne Dale Espiritu Tamaño',
  shortName: 'Lianne Dale Tamaño',
  brandMark: 'inks.',
  location: 'Olongapo City, PH',
  email: 'tamanoliannedale@gmail.com',
  phone: '0912 531 3526',
  phoneHref: '+639125313526',
  githubUrl: 'https://github.com/inksierivs',
  cvUrl: './Lianne-Dale-Tamano-CV.pdf',
  school: 'Gordon College · BSIT',
  gwa: '1.3 GWA · Dean’s List',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'tala-system',
    index: '01',
    title: 'T.A.L.A. System / Brgy. New Banicain',
    category: 'AI & Web',
    year: '2026',
    role: 'Web Developer & Systems Builder',
    summary:
      'Official Barangay New Banicain website and AI-enabled Information & Service Management PWA built for automated ticketing and tamper-proof civic records.',
    story:
      'Developed as a modern progressive web application combining AI-assisted resident service workflows with blockchain-secured record integrity and Supabase persistence.',
    highlights: [
      'Automated service ticketing flow with AI-assisted inquiry triage for barangay residents',
      'Tamper-proof document & records management architecture backed by Supabase',
      'Responsive civic portal designed for fast, accessible everyday community use',
    ],
    tags: ['Next.js', 'TypeScript', 'Supabase', 'AI Integration'],
    metric: 'AI + Civic PWA',
    liveUrl: 'https://barangaynewbanicainportal.vercel.app',
    repoUrl:
      'https://github.com/pvrylle/AI-Enhanced-PWA-for-Automated-Service-Ticketing-and-Blockchain-Secured-Records-Management',
    illustration: 'tala',
  },
  {
    id: 'chicos-pos',
    index: '02',
    title: "CHICO'S POS & Kitchen Display",
    category: 'Web Systems',
    year: '2026',
    role: 'Full-Stack Developer & UI Designer',
    summary:
      "Cloud-synced restaurant Point of Sale and real-time Kitchen Display System (KDS) built for CHICO'S with smart combo flavor/dip modifiers, 80mm thermal receipts, and calendar Z-reading.",
    story:
      'Engineered with React, TypeScript, Tailwind CSS, and Supabase (PostgreSQL, Auth, RLS, Realtime, and Edge Functions) to keep counter registers and kitchen tablets synchronized live with granular role-based module permissions.',
    highlights: [
      'Smart combo modifier engine enforcing flavor & dip rules, Philippine SC/PWD VAT-exempt discounts, and Cash/GCash/Maya/Split checkout',
      'Real-time Kitchen Display System (KDS) splitting kitchen prep actions from counter serving with live timers and 86’d controls',
      'Owner-managed staff accounts with customizable module access, calendar date-range sales reports, and Postgres-enforced RBAC',
    ],
    tags: ['React', 'TypeScript', 'Supabase', 'Realtime KDS'],
    metric: 'Cloud POS + KDS',
    liveUrl: 'https://chicos-pos-phi.vercel.app',
    illustration: 'chicos',
  },
  {
    id: 'gc-scan',
    index: '03',
    title: 'GC Scan — Smart Exam Checker',
    category: 'Web Systems',
    year: '2026',
    role: 'Full-Stack Developer',
    summary:
      'Web-based smart exam checking and academic management platform for organizing student records, conducting assessments, and analyzing performance.',
    story:
      'Built with Next.js, TypeScript, and Firebase to streamline exam evaluation workflows and give educators clear, real-time insights into student outcomes.',
    highlights: [
      'Centralized student records and exam administration dashboard',
      'Automated score computation and academic performance analytics',
      'Real-time cloud persistence powered by Firebase with clean role workflows',
    ],
    tags: ['Next.js', 'TypeScript', 'Firebase'],
    metric: 'Smart Exam SIA',
    liveUrl: 'https://web-based-for-sia.vercel.app',
    repoUrl: 'https://github.com/Cristineddd/Web-Based-for-SIA',
    illustration: 'gcscan',
  },
  {
    id: 'gc-wya',
    index: '04',
    title: 'GC WYA — Attendance Tracking',
    category: 'Web Systems',
    year: '2025',
    role: 'Web Developer & UI Designer',
    summary:
      'Modern campus attendance tracking web app for Gordon College pairing secure QR student ID scanning, selfie/face verification, and real-time class reporting.',
    story:
      'Built for both students and teachers to replace manual roll calls with quick QR ID verification, class management dashboards, and printable attendance summaries backed by Firebase.',
    highlights: [
      'Student & teacher portals with QR code ID scanning and selfie/face verification',
      'Real-time class management, attendance history, and automated time tracking',
      'Live web deployment hosted on Firebase with PDF attendance export',
    ],
    tags: ['HTML/CSS', 'JavaScript', 'Firebase', 'QR & Face Verify'],
    metric: 'Campus Attendance',
    liveUrl: 'https://wya-gc.web.app',
    repoUrl: 'https://github.com/inksierivs/ayan-bago',
    illustration: 'gcwya',
  },
  {
    id: 'temptrack',
    index: '05',
    title: 'TEMPTRACK — IoT Monitoring Station',
    category: 'Systems',
    year: '2026',
    role: 'IoT & Web Developer',
    summary:
      'Real-time IoT temperature and humidity monitoring station streaming live environmental telemetry to a responsive React & Firebase dashboard.',
    story:
      'Built as a connected IoT monitoring platform combining sensor readings, Firebase Firestore & Cloud Functions, and clean live telemetry visualization for continuous environmental tracking.',
    highlights: [
      'Real-time temperature & humidity station dashboard powered by React and Vite',
      'Cloud-backed telemetry storage and serverless rules via Firebase & Cloud Functions',
      'Live web deployment providing instant environmental status and historical trends',
    ],
    tags: ['React', 'Vite', 'Firebase', 'IoT'],
    metric: 'IoT Telemetry',
    liveUrl: 'https://testiot-8abfb.web.app',
    repoUrl: 'https://github.com/tintnnn/temptrack',
    illustration: 'temptrack',
  },
  {
    id: 'cookbot',
    index: '06',
    title: 'CookBot — AI Recipe Generator',
    category: 'AI & Web',
    year: '2025',
    role: 'Frontend & AI Integrator',
    summary:
      'An AI-powered culinary companion that crafts delicious Filipino recipes tailored directly from whatever ingredients you already have on hand.',
    story:
      'Designed with a calm, approachable React interface paired with AI prompt integration and Firebase so users can turn pantry staples into step-by-step dishes in seconds.',
    highlights: [
      'Ingredient-first recipe generation tailored to Filipino home cooking',
      'Clean, distraction-free step-by-step recipe cards with Firebase storage',
      'Responsive React UI built for quick kitchen browsing on desktop and mobile',
    ],
    tags: ['React', 'JavaScript', 'AI Integration', 'Firebase'],
    metric: 'Filipino AI Kitchen',
    repoUrl: 'https://github.com/hamsoool/group-5',
    illustration: 'cookbot',
  },
  {
    id: 'coursetrackr',
    index: '07',
    title: 'CourseTrackr',
    category: 'Web Systems',
    year: '2025',
    role: 'UI/UX & Frontend Developer',
    summary:
      'Academic management platform crafted for Filipino working students to track courses, manage deadlines, monitor grades, and collaborate with study groups.',
    story:
      'Created with empathy for busy working students—bringing schedules, grade projections, and peer study rooms into one uncluttered, SQL-backed web workspace.',
    highlights: [
      'Unified course schedule, deadline tracker, and live grade monitoring',
      'Built-in study group collaboration spaces tailored to working students',
      'Structured relational database design using TypeScript and SQL',
    ],
    tags: ['React', 'TypeScript', 'SQL'],
    metric: 'For Working Students',
    repoUrl: 'https://github.com/inksie/CourseTrackr',
    illustration: 'coursetrackr',
  },
  {
    id: 'greenguardian',
    index: '08',
    title: 'GreenGuardian',
    category: 'Web Systems',
    year: '2025',
    role: 'Collaborative Web Developer',
    summary:
      'Collaborative environmental sustainability web application translating climate change and waste-reduction research into accessible digital action.',
    story:
      'Extending earlier award-winning research in environmental innovation into an interactive React platform that promotes sustainable habits and community eco-tracking.',
    highlights: [
      'Aligned with prior research in climate awareness and waste reduction',
      'Clean, responsive React interface built for effortless community engagement',
      'Collaborative team development following structured agile milestones',
    ],
    tags: ['React', 'JavaScript', 'HTML/CSS'],
    metric: 'Eco Sustainability',
    repoUrl: 'https://github.com/ceijey/GreenGuardian-',
    illustration: 'greenguardian',
  },
  {
    id: 'office-supply-inventory',
    index: '09',
    title: 'Office Supply Inventory System',
    category: 'Systems',
    year: '2024',
    role: 'Systems Developer',
    summary:
      'Project management and inventory tracking software built to streamline organizational supply monitoring, stock accountability, and resource efficiency.',
    story:
      'Engineered with Java and SQL to replace manual spreadsheets with structured inventory tracking, clear stock alerts, and reliable relational reporting.',
    highlights: [
      'End-to-end item tracking, supply issuance logs, and stock level visibility',
      'Normalized SQL database schema for dependable organizational record keeping',
      'Designed around clarity and speed for daily administrative operations',
    ],
    tags: ['Java', 'SQL', 'Inventory Management'],
    metric: 'Resource Ops',
    repoUrl:
      'https://github.com/Dekuu000/Project-Management-Group-1-Office-Supply-Inventory-System',
    illustration: 'inventory',
  },
];

export const CAPABILITIES = [
  {
    title: 'Web & UI/UX Development',
    desc: 'React, React Native, Next.js, TypeScript, JavaScript, HTML5, CSS3, and Figma prototyping focused on clean, intuitive interfaces.',
  },
  {
    title: 'Systems & Databases',
    desc: 'System architecture, RBAC, QA analysis, Supabase, Firebase, MySQL, PostgreSQL, Java, and PHP.',
  },
  {
    title: 'AI & Creative Tools',
    desc: 'Integrating Gemini API & Google AI Studio into practical web apps, plus visual design with Figma, Canva, and CapCut.',
  },
  {
    title: 'Networking & Security',
    desc: 'CCNA-trained in networking, switching, routing, and cybersecurity, alongside TESDA CSS NC II and Dahua access & IP surveillance systems.',
  },
];

export const EXPERIENCE = [
  {
    period: '2026',
    role: 'IT & Creative Intern',
    place: 'Barangay New Banicain',
    detail:
      'Assisted in developing and designing the official barangay website, created promotional graphics & merchandise, and supported daily data & social operations.',
  },
  {
    period: '2026',
    role: 'Head of Financial & Sponsorship Committee',
    place: 'Startup Tech Booth 2026 · Gordon College CCS',
    detail:
      'Directed outreach initiatives and managed the end-to-end B2B sponsorship pipeline to fund the 2026 college tech showcase.',
  },
  {
    period: '2025 — 2026',
    role: 'Project Collaborator',
    place: 'VERSES ARCHITECT Project',
    detail:
      'Organized agile workflows using Trello boards and contributed to shared digital workspaces to keep delivery on schedule.',
  },
];

export const EDUCATION = [
  {
    period: '2023 — Present',
    school: 'Gordon College',
    degree: 'BS in Information Technology',
    honor: 'GWA 1.3 · Dean’s List (2023–2026)',
  },
  {
    period: '2020 — 2023',
    school: 'Central Luzon College of Science & Technology',
    degree: 'IT / STEM Track',
    honor: 'With High Honor · Best in Research Innovation',
  },
];

export const CERTIFICATES = [
  {
    title: 'DHCA - ACS: Access Control System Certified Associate',
    issuer: 'Dahua Technology',
    date: 'Aug 2026',
  },
  {
    title: 'DHCA - IPVSS: IP Video Surveillance System Certified Associate',
    issuer: 'Dahua Technology',
    date: 'Aug 2026',
  },
  {
    title: 'CCNA: Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    date: 'Apr 2026',
  },
  {
    title: 'TESDA National Certificate II (NC II): Computer Systems Servicing',
    issuer: 'TESDA',
    date: 'Feb 2026',
  },
  {
    title: 'CCNA: Switching, Routing, and Wireless Essentials',
    issuer: 'Cisco Networking Academy',
    date: 'Dec 2025',
  },
  {
    title: 'CCNA: Introduction to Networks, Networking Basics & Devices',
    issuer: 'Cisco Networking Academy',
    date: 'Jun–Jul 2025',
  },
  {
    title: 'Basic Life Support — Hands-Only CPR Training',
    issuer: 'Certified Training',
    date: 'Certified',
  },
];

export const CAT_PURR_NOTES = [
  'purr~',
  'nya ♥',
  '*slow blink*',
  '1.3 GWA!',
  'mrrp!',
  'cozy ✦',
];
