import type { Experience, ProfileCard, SocialLink, TechCategory ,Project} from '@/types';

export const techStack: TechCategory[] = [
  {
    title: 'Programming Languages',
    items: [
      { name: 'JavaScript' },
      { name: 'TypeScript' },
      { name: 'Python' },
      { name: 'Java' },
      { name: 'C' },
      { name: 'SQL' },
    ],
  },
  {
    title: 'Frontend Development',
    items: [
      { name: 'React.js' },
      { name: 'Next.js' },
      { name: 'Tailwind CSS' },
      { name: 'shadcn/ui' },
      { name: 'daisyUI' },
      { name: 'Framer Motion' },
    ],
  },
  {
    title: 'Backend Development',
    items: [
      { name: 'Node.js' },
      { name: 'Express.js' },
      { name: 'Django' },
      { name: 'REST APIs' },
      { name: 'JWT & Authentication' },
      { name: 'Role-Based Access Control' },
    ],
  },
  {
    title: 'Databases & ORMs',
    items: [
      { name: 'PostgreSQL' },
      { name: 'MySQL' },
      { name: 'MongoDB' },
      { name: 'SQLite' },
      { name: 'Prisma' },
      { name: 'Drizzle ORM' },
    ],
  },
  {
    title: 'AI / Machine Learning',
    items: [
      { name: 'Generative AI' },
      { name: 'LLM APIs' },
      { name: 'LangChain (Basics)' },
      { name: 'Prompt Engineering' },
      { name: 'Pandas & NumPy' },
      { name: 'scikit-learn' },
      { name: 'TensorFlow' },
      { name: 'PyTorch' },
    ],
  },
  {
    title: 'Cloud & DevOps',
    items: [
      { name: 'AWS' },
      { name: 'Docker' },
      { name: 'Git & GitHub' },
      { name: 'GitHub Actions' },
      { name: 'CI/CD Pipelines' },
      { name: 'YAML Workflows' },
      { name: 'Vercel' },
      { name: 'Render' },
    ],
  },
  {
    title: 'Android & Security',
    items: [
      { name: 'Android Security' },
      { name: 'Reverse Engineering' },
      { name: 'Android Bootloaders' },
      { name: 'KernelSU' },
      { name: 'APK Build & Signing' },
      { name: 'Low-Level Debugging' },
    ],
  },
  {
    title: 'Tools & Engineering Practices',
    items: [
      { name: 'Postman' },
      { name: 'API Testing' },
      { name: 'Debugging' },
      { name: 'Vitest' },
      { name: 'Agile / Scrum' },
    ],
  },
];


export const experiences: Experience[] = [
  {
    company: 'Stealth Startup',
    role: 'Full Stack Engineer',
    type: 'Full-time',
    duration: 'Jan 2026 — Jul 2026',
    current: true,
    achievements: [
      'Worked on Android bootloaders, reverse engineering and kernel-level privilege escalation.',
      'Developed TempRoot applications targeting a wide range of Android devices.',
      'Customized KernelSU-based root managers.',
      'Worked on boot images, APK builds, signing and low-level debugging.',
    ],
    skills: [
      'Android Security',
      'Reverse Engineering',
      'Bootloader',
      'APK Signing',
    ],
  },
  {
    company: 'St. Fox Consultancy',
    role: 'Full Stack + AI Engineer',
    duration: 'Sep 2025 — Jan 2026',
    achievements: [
      'Developed full-stack features using React.js and Node.js for data-driven web applications, focusing on clean UI, reusable components, and scalable frontend architecture.',
      'Built and integrated RESTful APIs using Node.js and Express.js to support dynamic dashboards and real-time data rendering.',
      'Worked on AI-integrated features, including basic recommendation logic and data processing workflows using Python.',
      'Collaborated with senior engineers on system design discussions, performance optimization, and best practices for full-stack development.',
      'Assisted in implementing real-time functionality and improving application responsiveness through efficient state management and API optimization.',
    ],
    skills: [
      'Gen AI',
      'LLM',
      'TensorFlow',
      'REST APIs',
      'PyTorch',
      'React.js',
      'Node.js',
      'Express.js',
      'JavaScript',
      'Python',
      
    ],
  },

];


export const profiles: ProfileCard[] = [
  {
    platform: 'GitHub',
    username: 'chaitanya-92',
    link: 'https://github.com/chaitanya-92',
    description: 'Code enthusiast',
  },
  {
    platform: 'LeetCode',
    username: 'BIbYAqKocA',
    link: 'https://leetcode.com/u/chaitanyaiku/',
    description: '40+ problems solved focusing on Data Structures & Algorithms, and System Design.',
  },
];

export const socialLinks: SocialLink[] = [
  {
    name: 'GitHub',
    url: 'https://github.com/chaitanya-92',
    icon: 'github',
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/chaitanya-shinde-21a978246',
    icon: 'linkedin',
  },
  {
    name: 'LeetCode',
    url: 'https://leetcode.com/u/chaitanyaiku/',
    icon: 'leetcode',
  },
  {
    name: 'Twitter',
    url: 'https://x.com/Chaitanya_21c',
    icon: 'twitter', 
  },
];




const TEMP_LINK = 'https://github.com/chaitanya-92';

export const projects: Project[] = [
  {
    title: "Munnicato",
    subtitle: "AI-powered Communication & Language Learning Platform",
    description: "A full-stack communication coaching platform combining AI-powered voice conversations, speech analysis, personalized training, gamified language learning and private recording tools.",
    highlights: [
      "Live AI Coach with Groq-powered speech transcription and structured feedback, plus optional Gemini Live voice sessions",
      "Personalized learning journeys, placement assessments, daily practice and progress tracking",
      "Gamified speaking, vocabulary, listening and reasoning exercises with leaderboards",
      "Video and audio recording studios with editing, trimming, listen-only and muted self-review",
      "Groq Whisper transcription with timestamped segments and transcript-based coaching via GPT-OSS models",
      "Vocabulary, grammar, pronunciation, reading comprehension, presentations and conversation practice",
      "Speaking topics, story bank, growth journal and speaking inspiration exercises",
      "Practice analytics, filler-word and speaking-rate metrics, recording comparisons and activity insights",
      "Google OAuth, user-owned private Google Drive media storage and Firestore-backed learning history",
      "Responsive daisyUI themes, Redux state management and accessible media controls",
      "pnpm/Turborepo workspace with a core-web and games microfrontend pilot, unit and Playwright regression tests",
    ],
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "Groq API",
      "Gemini Live API",
      "Whisper",
      "GPT-OSS",
      "OpenAI API (Optional Fallback)",
      "daisyUI",
      "Tailwind CSS",
      "Redux",
      "Google Drive API",
      "Google OAuth",
      "Firebase Firestore",
      "Web Audio API",
      "Vite",
      "Turborepo",
      "Playwright",
    ],
    github: "https://github.com/chaitanya-92/Munnicato",
    live: "https://munnicato.vercel.app/",
    category: "personal",
  },
  {
    title: "Root Lab",
    subtitle: "Android Build & Signing Automation (In Development)",
    description: "A work-in-progress Android engineering platform for independently configuring, building, signing and verifying KernelSU and KernelSU Next Manager APKs.",
    highlights: [
      "Independent build architecture for KernelSU and KernelSU Next managers",
      "APK configuration, build automation, signing and verification research",
      "Upstream source pinning and reproducible build workflow design",
      "Android bootloader and manager compatibility research",
    ],
    tech: [
      "Android",
      "KernelSU",
      "KernelSU Next",
      "GitHub Actions",
      "CI/CD",
      "APK Signing",
    ],
    github: "https://github.com/chaitanya-92/rootlab",
    live: "",
    category: "personal",
  },
  {
    title: 'Tellme',
    subtitle: 'Web-to-Audio Browser Extension',
    description:
      'A Chromium browser extension that turns webpages and threaded discussions into structured spoken audio, letting users listen while browsing, studying or working.',
    highlights: [
      'Manifest V3 extension with webpage and Reddit thread extraction',
      'Natural text-to-speech narration of posts, comments and nested replies',
      'Offscreen audio playback across tabs with pause, resume, skip and stop controls',
      'Multiple voice assignments for distinct speakers and conversational narration',
      'Context-menu actions, keyboard shortcuts and browser-local state',
      'Responsive Next.js product website; AI summarization and conversational Q&A are planned',
    ],
    tech: [
      'JavaScript',
      'Chrome Extension API',
      'Manifest V3',
      'Web Speech API',
      'Next.js',
      'React.js',
      'TypeScript',
      'Tailwind CSS',
      'Framer Motion',
      'shadcn/ui',
    ],
    github: 'https://github.com/chaitanya-92/Tellme',
    live: '',
    category: 'personal',
  },
  {
  title: 'ShieldShare',
  subtitle: 'Secure Temporary File Sharing Platform',
  description:
    'A secure file sharing platform that allows users to upload files and generate temporary shareable links that automatically expire, ensuring controlled access and improved data privacy.',
  highlights: [
    'Secure file upload with temporary shareable links',
    'Automatic file expiration and deletion after a defined time period',
    'Backend logic for secure file access and lifecycle management',
    'REST APIs for upload, retrieval, and secure file deletion',
    'Simple and responsive interface for quick and secure file sharing',
  ],
  tech: [
    'Next.js',
    'Node.js',
    'Express.js',
    'Cloudinary',
    'REST APIs',
    'Tailwind CSS',
  ],
  github: 'https://github.com/chaitanya-92/shield-share',
  live: 'https://shield-share.vercel.app/',
  category: 'personal',
},
  {
    title: 'Pathology Lab Management System',
    subtitle: 'Healthcare Management System',
    description:
      'A healthcare management system built for diagnostic labs to handle appointments, reports, billing, and secure payments efficiently.',
    highlights: [
      'Online appointment scheduling and patient management',
      'Automated test report generation and digital delivery',
      'Billing and invoicing with integrated payment gateway',
      'Secure online payments and transaction tracking',
      'Admin dashboard for lab operations and report approvals',
      'Improved operational efficiency by approximately 40%',
    ],
    tech: [
      'React.js',
      'Node.js',
      'Express.js',
      'SQL / MySQL',
      'REST APIs',
      'Payment Gateway Integration (Razorpay)',
    ],
    github: TEMP_LINK,
    live: 'http://relativepathlab.site/',
    category: 'client',
  },
  {
    title: 'Custom Android Root Managers',
    subtitle: 'Freelance Android Development',
    description:
      'Freelance development and customization of multiple Android root managers based on open-source KernelSU projects, including branding, build configuration and APK signing.',
    highlights: [
      'Customized multiple Android root manager projects for client requirements',
      'Worked with KernelSU-based Android managers and upstream source repositories',
      'Configured automated build workflows and managed build dependencies',
      'Implemented APK signing and artifact delivery using CI/CD workflows',
      'Troubleshot build failures and maintained project-specific configurations',
    ],
    tech: [
      'Android',
      'KernelSU',
      'KernelSU Next',
      'GitHub Actions',
      'CI/CD',
      'APK Signing',
    ],
    github: 'https://github.com/chaitanya-92/rootlab',
    live: '',
    category: 'client',
  },
];
