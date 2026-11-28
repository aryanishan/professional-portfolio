// ─── Profile ────────────────────────────────────────────────────────────────
export const profile = {
  name: 'Aryan Gupta',
  role: 'Full-Stack Developer & Problem Solver',
  email: 'myteam034221@gmail.com',
  phone: '+91 9555886922',
  github: 'https://github.com/aryanishan',
  linkedin: 'https://www.linkedin.com/in/aryan-gupta-ag01/',
  photo: '/aryan-profile-latest.jpeg',
  resume: '/Aryan-Gupta-Resume.pdf',
  intro:
    'I build full-stack web applications, learning platforms, and machine-learning solutions — turning ideas into production-ready products with modern technologies.',
};

// ─── Navigation ─────────────────────────────────────────────────────────────
export const nav = [
  ['Home', '/'],
  ['Projects', '/projects'],
  ['Skills', '/skills'],
  ['Certifications', '/certifications'],
  ['About', '/about'],
  ['Contact', '/contact'],
];

// ─── Stats ──────────────────────────────────────────────────────────────────
export const stats = [
  { value: '6', label: 'Projects' },
  { value: '2', label: 'Certifications' },
  { value: '1000+', label: 'Problems Solved' },
];

// ─── Projects ───────────────────────────────────────────────────────────────
export const projects = [
  {
    id: 'algonotes',
    slug: 'algonotes',
    title: 'AlgoNotes',
    category: 'Full Stack',
    tagline: 'A full-stack DSA learning platform with integrated code execution.',
    description:
      'A comprehensive DSA learning platform built on Next.js 15 with 24+ MDX topic guides, LeetCode-style practice problems, in-browser code execution, full-text search, and dark mode.',
    thumbnail: '/algonotes-1.png',
    screenshots: [],
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express.js', 'Prisma', 'PostgreSQL', 'Judge0', 'Docker', 'Nginx'],
    distribution: [
      { name: 'Next.js / React', value: 30, color: '#0D3B2E' },
      { name: 'TypeScript', value: 20, color: '#2C2C28' },
      { name: 'Node.js / Express', value: 20, color: '#6B8E7B' },
      { name: 'PostgreSQL / Prisma', value: 15, color: '#A8C4B4' },
      { name: 'Docker / Nginx', value: 15, color: '#D4E5DC' },
    ],
    overview:
      'AlgoNotes is a full-stack DSA learning platform built on the Next.js 15 App Router with React 19 and Tailwind CSS. It features 24+ MDX-authored topic guides (from Arrays to Dynamic Programming), LeetCode-style practice problems with instant execution feedback, full-text search, and dark mode.',
    problem:
      'Aspiring developers need a focused, integrated platform to study DSA topics, practice problems, and execute code in one place — without switching between multiple tools.',
    solution:
      'Built a unified platform with curated topic guides, a problem set with an in-browser Monaco editor, and sandboxed code execution via Judge0 — all containerized for one-command deployment.',
    features: [
      '24+ MDX-authored topic guides from Arrays to Dynamic Programming',
      'LeetCode-style practice problems with instant execution feedback',
      'In-browser Monaco editor with C++, Java, Python, and JavaScript support',
      'Sandboxed code execution via isolated Judge0 CE instance',
      'Full-text search across topics and problems',
      'Dark mode and responsive design',
      'JWT authentication with Zod request validation and rate limiting',
      'One-command Docker Compose production deployment',
    ],
    techStack: {
      Frontend: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS', 'MDX'],
      Backend: ['Node.js', 'Express.js', 'TypeScript', 'JWT', 'Zod'],
      Database: ['PostgreSQL', 'Prisma ORM'],
      'DevOps / Infrastructure': ['Docker', 'Docker Compose', 'Nginx', 'Judge0 CE'],
    },
    architecture: [
      'Next.js frontend (App Router)',
      'Express REST API',
      'PostgreSQL + Prisma',
      'Judge0 code execution',
      'Nginx reverse proxy',
      'Docker Compose orchestration',
    ],
    challenges: [
      'Setting up isolated Judge0 CE for sandboxed multi-language code execution',
      'Designing Prisma schema for topics, problems, submissions, and user progress',
      'Containerizing the full stack with environment-based secrets for production',
    ],
    learnings: [
      'Next.js 15 App Router with server components and MDX integration',
      'Prisma ORM for type-safe database access and migrations',
      'Docker Compose orchestration for multi-service deployments',
    ],
    githubUrl: 'https://github.com/aryanishan/algonotes',
    liveUrl: '',
    date: "Jun '26 – Present",
  },
  {
    id: 'skill-gap-analyzer',
    slug: 'skill-gap-analyzer',
    title: 'Skill Gap Analyzer',
    category: 'Full Stack',
    tagline: 'A career readiness platform with skill assessments, roadmaps, and analytics.',
    description:
      'A full-stack career readiness platform where users pick a career path, assess their skills, and receive readiness scores, missing-skill analysis, and curated recommendations.',
    thumbnail: '/skill-gap-1.png',
    screenshots: [],
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Recharts'],
    distribution: [
      { name: 'React / TypeScript', value: 30, color: '#0D3B2E' },
      { name: 'Node.js / Express', value: 25, color: '#2C2C28' },
      { name: 'MongoDB / Mongoose', value: 20, color: '#6B8E7B' },
      { name: 'Tailwind / Recharts', value: 15, color: '#A8C4B4' },
      { name: 'JWT / Validation', value: 10, color: '#D4E5DC' },
    ],
    overview:
      'Skill Gap Analyzer is a career readiness platform where users pick a career path across Software/IT, Core Engineering, and Government Exams, mark known skills at basic, intermediate, or advanced levels, and receive readiness scores, missing-skill analysis, and recommendations.',
    problem:
      'Students and professionals lack a structured way to assess their readiness for specific career paths and identify exactly which skills to learn next.',
    solution:
      'Built a weighted evaluation engine with proficiency multipliers, prerequisite-dependency score penalties, category-wise breakdowns, and estimated weeks to role readiness — with curated career tracks.',
    features: [
      'Career paths across Software/IT, Core Engineering, and Government Exams',
      'Skill proficiency assessment at basic, intermediate, and advanced levels',
      'Weighted evaluation engine with proficiency multipliers (0.5/0.8/1.0)',
      'Prerequisite-dependency score penalties and category-wise breakdowns',
      'Estimated weeks to role readiness',
      'Curated career tracks (Full Stack, AI/ML, Cybersecurity, Data Science, Engineering, UPSC/SSC/GATE)',
      'Dependency-aware roadmap tracking with assessment history',
      'Recharts visualizations of category performance and trends',
    ],
    techStack: {
      Frontend: ['React 18', 'TypeScript', 'Vite', 'Tailwind CSS', 'Recharts'],
      Backend: ['Node.js', 'Express.js', 'Express Validator', 'JWT'],
      Database: ['MongoDB', 'Mongoose'],
    },
    architecture: [
      'React dashboard (Vite)',
      'Express REST API',
      'MongoDB database',
      'JWT authentication',
      'Evaluation engine',
      'Recharts analytics',
    ],
    challenges: [
      'Designing the weighted evaluation engine with prerequisite dependencies',
      'Seeding curated career tracks with accurate skill requirements',
      'Building responsive Recharts visualizations for complex data',
    ],
    learnings: [
      'Building complex evaluation logic with weighted scoring',
      'MongoDB schema design for career tracks and assessment history',
      'Data visualization with Recharts for performance analytics',
    ],
    githubUrl: 'https://github.com/aryanishan/skill-gap-analyzer',
    liveUrl: '',
    date: "Apr '26 – Sep '26",
  },
  {
    id: 'spam-sms-detector',
    slug: 'spam-sms-detector',
    title: 'Spam SMS Detector',
    category: 'AI/ML',
    tagline: 'An NLP model that classifies SMS messages as spam or ham.',
    description:
      'A machine-learning system using text preprocessing, TF-IDF vectorization, and Naive Bayes to classify SMS messages and serve real-time predictions through a Flask API.',
    thumbnail: '/spam-sms-1.png',
    screenshots: [
      '/spam-sms-1.png',
      '/spam-sms-2.png',
      '/spam-sms-3.png',
      '/spam-sms-4.png',
      '/spam-sms-5.png',
      '/spam-sms-6.png',
    ],
    technologies: ['Python', 'Scikit-learn', 'Flask', 'NLP', 'TF-IDF', 'Naive Bayes', 'HTML', 'CSS', 'JavaScript'],
    distribution: [
      { name: 'Python', value: 35, color: '#0D3B2E' },
      { name: 'Scikit-learn', value: 28, color: '#2C2C28' },
      { name: 'NLP / TF-IDF', value: 22, color: '#6B8E7B' },
      { name: 'Flask API', value: 15, color: '#A8C4B4' },
    ],
    overview:
      'Built an NLP-based machine learning system to classify SMS messages as spam or ham, using text preprocessing, TF-IDF vectorization, and a Naive Bayes classifier.',
    problem:
      'Unwanted messages are common, and users need a quick way to evaluate whether incoming content is likely spam.',
    solution:
      'Developed a Flask REST API to serve real-time predictions from the trained and exported ML model, connecting the machine learning backend to a responsive web interface.',
    features: [
      'NLP-based text preprocessing and feature extraction',
      'TF-IDF vectorization for text representation',
      'Naive Bayes classification for spam detection',
      'Flask REST API for real-time predictions',
      'Responsive web interface for instant spam/ham results',
      'Full ML workflow from preprocessing and training to API-based inference',
    ],
    techStack: {
      Frontend: ['HTML', 'CSS', 'JavaScript'],
      Backend: ['Python', 'Flask'],
      'AI/ML': ['Scikit-learn', 'NLP', 'TF-IDF', 'Naive Bayes', 'Pandas'],
    },
    architecture: [
      'Message input',
      'Text preprocessing',
      'TF-IDF vectorization',
      'Naive Bayes model',
      'Flask API response',
    ],
    challenges: [
      'Turning unstructured text into useful model features',
      'Packaging a trained model behind a simple prediction interface',
    ],
    learnings: [
      'NLP preprocessing pipelines with TF-IDF',
      'Serving machine-learning predictions through a REST API',
    ],
    githubUrl: 'https://github.com/aryanishan/Spam-message-detector',
    liveUrl: 'https://spam-message-detector-l7vv.onrender.com',
    date: "Jul '25",
  },
  {
    id: 'hackforge',
    slug: 'hackforge',
    title: 'HackForge',
    category: 'Full Stack',
    tagline: 'A full-stack hackathon management and collaboration platform.',
    description:
      'A full-stack hackathon management platform enabling organizers to create and organize hackathons while participants register, collaborate, and track event-related activities.',
    thumbnail: '/hackforge-1.png',
    screenshots: [],
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'Jenkins', 'Docker', 'AWS EC2'],
    distribution: [
      { name: 'React.js / Tailwind CSS', value: 30, color: '#0D3B2E' },
      { name: 'Node.js / Express.js', value: 25, color: '#2C2C28' },
      { name: 'MongoDB', value: 20, color: '#6B8E7B' },
      { name: 'Docker / Jenkins', value: 15, color: '#A8C4B4' },
      { name: 'AWS EC2', value: 10, color: '#D4E5DC' },
    ],
    overview:
      'Developed a full-stack hackathon management platform that enables organizers to create, manage, and organize hackathons, while allowing participants to register, collaborate, and track event-related activities.',
    problem:
      'Organizers and participants need a unified platform to coordinate hackathon schedules, registrations, team collaboration, and event updates without relying on scattered tools.',
    solution:
      'Implemented backend REST APIs with Node.js, Express.js, and MongoDB for authentication, hackathon details, and registrations, and integrated Jenkins CI/CD automation, Docker containerization, and AWS EC2 deployment.',
    features: [
      'Organizer tools to create, manage, and organize hackathons',
      'Participant registration, collaboration, and event activity tracking',
      'Backend REST APIs built with Node.js, Express.js, and MongoDB for authentication and platform data',
      'CI/CD build automation using Jenkins',
      'Containerized deployment workflow with Docker and AWS EC2',
    ],
    techStack: {
      Frontend: ['React.js', 'Tailwind CSS'],
      Backend: ['Node.js', 'Express.js', 'REST APIs'],
      Database: ['MongoDB'],
      'DevOps / Infrastructure': ['Jenkins', 'Docker', 'AWS EC2'],
    },
    architecture: [
      'React.js & Tailwind CSS client',
      'Node.js & Express REST API',
      'MongoDB database',
      'Jenkins CI/CD pipeline',
      'Docker container on AWS EC2',
    ],
    challenges: [
      'Managing user authentication, hackathon details, and registration state cleanly across REST APIs',
      'Automating builds and containerized deployment using Jenkins, Docker, and AWS EC2',
    ],
    learnings: [
      'Full-stack MERN development for event management workflows',
      'Integrating Jenkins CI/CD automation, Docker containerization, and AWS EC2 hosting',
    ],
    githubUrl: 'https://github.com/aryanishan',
    liveUrl: '',
    date: '',
  },
  {
    id: 'creator-connect',
    slug: 'creator-connect',
    title: 'Creator Connect',
    category: 'Full Stack',
    tagline: 'A full-stack collaboration platform connecting content creators and brands.',
    description:
      'A full-stack creator collaboration platform connecting content creators with brands and other creators for collaborations, partnerships, and promotional opportunities.',
    thumbnail: '/creator-connect-1.png',
    screenshots: [
      '/creator-connect-1.png',
      '/creator-connect-2.png',
      '/creator-connect-3.png',
      '/creator-connect-4.png',
      '/creator-connect-5.png',
      '/creator-connect-6.png',
      '/creator-connect-7.png',
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    distribution: [
      { name: 'React.js', value: 30, color: '#0D3B2E' },
      { name: 'Node.js', value: 25, color: '#2C2C28' },
      { name: 'Express.js', value: 18, color: '#6B8E7B' },
      { name: 'MongoDB', value: 15, color: '#A8C4B4' },
      { name: 'Tailwind CSS', value: 12, color: '#D4E5DC' },
    ],
    overview:
      'Developed a full-stack creator collaboration platform connecting content creators with brands and other creators for collaborations, partnerships, and promotional opportunities.',
    problem:
      'Content creators and brands struggle to discover compatible partners and manage collaboration requests through unstructured social media messaging.',
    solution:
      'Implemented RESTful APIs using Node.js, Express.js, and MongoDB alongside a responsive React.js and Tailwind CSS interface for discovering creators and managing collaboration activities.',
    features: [
      'Creator and brand discovery for partnerships and promotional opportunities',
      'RESTful APIs using Node.js, Express.js, and MongoDB for profiles and collaboration requests',
      'Platform interaction management for ongoing partnerships',
      'Responsive React.js UI built with reusable components and Tailwind CSS',
    ],
    techStack: {
      Frontend: ['React.js', 'Tailwind CSS'],
      Backend: ['Node.js', 'Express.js', 'REST APIs'],
      Database: ['MongoDB'],
    },
    architecture: [
      'React.js & Tailwind CSS frontend',
      'Node.js & Express REST API',
      'MongoDB profiles & collaboration requests',
    ],
    challenges: [
      'Structuring RESTful APIs and MongoDB collections for user profiles, creator data, and collaboration requests',
      'Building reusable React components for intuitive creator discovery and collaboration workflows',
    ],
    learnings: [
      'Designing full-stack MERN applications around collaborative marketplace flows',
      'Crafting responsive UIs with reusable React.js components and Tailwind CSS',
    ],
    githubUrl: 'https://github.com/aryanishan/creator-connect',
    liveUrl: '',
    date: '',
  },
  {
    id: 'travel-companion',
    slug: 'travel-companion',
    title: 'Travel Companion',
    category: 'Full Stack',
    tagline: 'A centralized full-stack travel planning and destination explorer application.',
    description:
      'A full-stack travel planning application that helps users explore destinations, organize trips, and manage travel-related information through a centralized platform.',
    thumbnail: '/travel-companion-1.png',
    screenshots: [
      '/travel-companion-1.png',
      '/travel-companion-2.png',
      '/travel-companion-3.png',
      '/travel-companion-4.png',
      '/travel-companion-5.png',
      '/travel-companion-6.png',
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    distribution: [
      { name: 'React.js', value: 30, color: '#0D3B2E' },
      { name: 'Node.js', value: 25, color: '#2C2C28' },
      { name: 'Express.js', value: 18, color: '#6B8E7B' },
      { name: 'MongoDB', value: 15, color: '#A8C4B4' },
      { name: 'Tailwind CSS', value: 12, color: '#D4E5DC' },
    ],
    overview:
      'Developed a full-stack travel planning application that helps users explore destinations, organize trips, and manage travel-related information through a centralized platform.',
    problem:
      'Travelers often keep destination research, itineraries, and trip notes fragmented across different apps while planning trips.',
    solution:
      'Implemented backend services and REST APIs using Node.js, Express.js, and MongoDB combined with a responsive React.js and Tailwind CSS interface for exploring destinations and organizing travel plans.',
    features: [
      'Destination exploration and centralized travel information management',
      'Trip creation and organization workflows',
      'Backend services and REST APIs with Node.js, Express.js, and MongoDB',
      'Responsive React.js frontend with reusable components and Tailwind CSS',
    ],
    techStack: {
      Frontend: ['React.js', 'Tailwind CSS'],
      Backend: ['Node.js', 'Express.js', 'REST APIs'],
      Database: ['MongoDB'],
    },
    architecture: [
      'React.js & Tailwind CSS frontend',
      'Node.js & Express REST API',
      'MongoDB user, destination & trip data',
    ],
    challenges: [
      'Coordinating user data, destination information, and trip management across backend REST services',
      'Designing an interactive, responsive frontend experience with reusable React components',
    ],
    learnings: [
      'Centralized full-stack trip and destination management with MERN',
      'Building interactive travel-planning interfaces with React.js and Tailwind CSS',
    ],
    githubUrl: 'https://github.com/aryanishan/Travel-Companion-Project',
    liveUrl: 'https://travel-companion-project-1.onrender.com',
    date: '',
  },
];

// ─── Certifications ─────────────────────────────────────────────────────────
export const certifications = [
  {
    id: 'oracle-ai-foundation',
    slug: 'oracle-ai-foundation',
    name: 'Oracle AI Foundation Associate',
    organization: 'Oracle',
    issueDate: '2026',
    category: 'Data Science & AI/ML',
    image: '/oracle-ai-foundation.png',
    credentialId: '',
    verificationUrl: '',
    learningOutcomes: [
      'Understanding AI and machine learning foundational concepts',
      'Working with Oracle AI services and tools',
      'Building and deploying AI-powered solutions',
      'Responsible AI principles and best practices',
    ],
    skills: ['Artificial Intelligence', 'Machine Learning', 'Oracle AI Services'],
    relatedProjects: ['spam-sms-detector'],
  },
  {
    id: 'oracle-data-platform',
    slug: 'oracle-data-platform',
    name: 'Oracle Data Platform Associate',
    organization: 'Oracle',
    issueDate: '2026',
    category: 'Cloud & DevOps',
    image: '/oracle-data-platform.png',
    credentialId: '',
    verificationUrl: '',
    learningOutcomes: [
      'Understanding Oracle Cloud data platform services',
      'Data management, integration, and governance concepts',
      'Working with Oracle Autonomous Database',
      'Data warehousing and analytics fundamentals',
    ],
    skills: ['Oracle Cloud', 'Data Platform', 'Database Management', 'Data Analytics'],
    relatedProjects: ['algonotes'],
  },
];

// ─── Skills (matched exactly to new CV) ─────────────────────────────────────
const usage = (projectSlug, detail) => ({ projectSlug, detail });

export const skills = [
  // ═══ Programming Languages ═══
  {
    slug: 'cpp',
    name: 'C++',
    icon: 'SiCplusplus',
    iconColor: '#00599C',
    category: 'Programming Languages',
    description: 'Systems-level language used for competitive programming, DSA problem solving, and understanding data structures and algorithms.',
    concepts: ['Data Structures', 'Algorithms', 'OOP', 'STL', 'Memory Management', 'Competitive Programming'],
    usages: [
      usage('algonotes', 'Supported as a Judge0 execution language for solving DSA problems in the browser.'),
    ],
  },
  {
    slug: 'go',
    name: 'Go',
    icon: 'SiGo',
    iconColor: '#00ADD8',
    category: 'Programming Languages',
    description: 'Statically typed language designed for building efficient, concurrent backend services and CLI tools.',
    concepts: ['Goroutines', 'Channels', 'Concurrency', 'Standard Library', 'Error Handling'],
    usages: [],
  },
  {
    slug: 'python',
    name: 'Python',
    icon: 'SiPython',
    iconColor: '#3776AB',
    category: 'Programming Languages',
    description: 'General-purpose language used for machine-learning development, data processing, NLP pipelines, and API services.',
    concepts: ['Data processing', 'Model development', 'API integration', 'Libraries & Packages'],
    usages: [
      usage('spam-sms-detector', 'Built the NLP classification workflow, trained the TF-IDF + Naive Bayes model, and served predictions through Flask.'),
    ],
  },
  {
    slug: 'javascript',
    name: 'JavaScript',
    icon: 'SiJavascript',
    iconColor: '#F7DF1E',
    category: 'Programming Languages',
    description: 'The language used to build interactive web features across frontend and backend.',
    concepts: ['DOM manipulation', 'Async programming', 'REST integration', 'ES6+', 'Node.js runtime'],
    usages: [
      usage('algonotes', 'Supported as a Judge0 execution language for DSA problem solving.'),
      usage('skill-gap-analyzer', 'Used across the full-stack application logic.'),
      usage('spam-sms-detector', 'Built the interactive frontend interface for spam prediction.'),
    ],
  },
  {
    slug: 'typescript',
    name: 'TypeScript',
    icon: 'SiTypescript',
    iconColor: '#3178C6',
    category: 'Programming Languages',
    description: 'Typed superset of JavaScript used for building type-safe, scalable full-stack applications.',
    concepts: ['Type safety', 'Interfaces', 'Generics', 'Type inference', 'Strict mode'],
    usages: [
      usage('algonotes', 'Used across the full stack for type-safe frontend components and backend API routes.'),
      usage('skill-gap-analyzer', 'Used for type-safe component props, API responses, and evaluation logic.'),
    ],
  },
  {
    slug: 'sql',
    name: 'SQL',
    icon: 'Database',
    iconColor: '#336791',
    category: 'Programming Languages',
    description: 'Structured query language for managing and querying relational databases.',
    concepts: ['Queries', 'Joins', 'Indexing', 'Aggregations', 'Subqueries', 'Transactions'],
    usages: [
      usage('algonotes', 'Used for PostgreSQL queries via Prisma ORM for data modeling and migrations.'),
    ],
  },

  // ═══ Frontend Development ═══
  {
    slug: 'react',
    name: 'React.js',
    icon: 'SiReact',
    iconColor: '#61DAFB',
    category: 'Frontend Development',
    description: 'Component-based UI library for building responsive, interactive web applications.',
    concepts: ['Components', 'State management', 'Hooks', 'Client-side routing', 'JSX', 'Context API'],
    usages: [
      usage('algonotes', 'Developed interactive UI components with React 19 for the DSA learning interface and code editor.'),
      usage('skill-gap-analyzer', 'Built the career readiness dashboard with React 18 components, state management, and routing.'),
      usage('hackforge', 'Built interactive organizer and participant dashboards for creating and tracking hackathons.'),
      usage('creator-connect', 'Built a responsive interface with reusable components for discovering creators and managing collaborations.'),
      usage('travel-companion', 'Designed an interactive frontend for exploring destinations and organizing travel plans.'),
    ],
  },
  {
    slug: 'nextjs',
    name: 'Next.js',
    icon: 'SiNextdotjs',
    iconColor: '#000000',
    category: 'Frontend Development',
    description: 'React meta-framework for building full-stack applications with server components, App Router, and SSR.',
    concepts: ['App Router', 'Server Components', 'SSR', 'ISR', 'Middleware', 'API Routes', 'MDX'],
    usages: [
      usage('algonotes', 'Built the full frontend using Next.js 15 App Router with server components and MDX-authored topic guides.'),
    ],
  },
  {
    slug: 'tailwind-css',
    name: 'Tailwind CSS',
    icon: 'SiTailwindcss',
    iconColor: '#06B6D4',
    category: 'Frontend Development',
    description: 'Utility-first CSS framework for building responsive, custom designs without leaving HTML.',
    concepts: ['Utility classes', 'Responsive design', 'Dark mode', 'Custom themes', 'JIT compiler'],
    usages: [
      usage('algonotes', 'Styled the entire platform with Tailwind CSS including dark mode support.'),
      usage('skill-gap-analyzer', 'Styled the dashboard interface with Tailwind CSS utility classes.'),
      usage('hackforge', 'Styled the hackathon management and participant collaboration UI.'),
      usage('creator-connect', 'Styled reusable UI components for responsive creator discovery and collaboration views.'),
      usage('travel-companion', 'Styled the responsive destination explorer and trip planning interface.'),
    ],
  },
  {
    slug: 'recharts',
    name: 'Recharts',
    icon: 'BarChart3',
    iconColor: '#FF6384',
    category: 'Frontend Development',
    description: 'React charting library for building data visualizations with composable chart components.',
    concepts: ['Bar charts', 'Pie charts', 'Line charts', 'Responsive containers', 'Tooltips', 'Legends'],
    usages: [
      usage('skill-gap-analyzer', 'Created data visualizations for category performance, readiness scores, and trend analysis.'),
    ],
  },
  {
    slug: 'vite',
    name: 'Vite',
    icon: 'Zap',
    iconColor: '#646CFF',
    category: 'Frontend Development',
    description: 'Next-generation frontend build tool for fast development and optimized production builds.',
    concepts: ['HMR', 'ESM', 'Code splitting', 'Plugin ecosystem', 'Build optimization'],
    usages: [
      usage('skill-gap-analyzer', 'Used as the build tool for fast development and optimized production builds.'),
    ],
  },

  // ═══ Backend & APIs ═══
  {
    slug: 'node-js',
    name: 'Node.js',
    icon: 'SiNodedotjs',
    iconColor: '#5FA04E',
    category: 'Backend & APIs',
    description: 'JavaScript runtime for building scalable server-side applications and API services.',
    concepts: ['HTTP services', 'Asynchronous I/O', 'npm ecosystem', 'API design', 'Middleware'],
    usages: [
      usage('algonotes', 'Built the decoupled REST API backend with Node.js and Express.'),
      usage('skill-gap-analyzer', 'Built the backend evaluation engine and API services.'),
      usage('hackforge', 'Powered backend services handling authentication, hackathons, and registrations.'),
      usage('creator-connect', 'Built server-side APIs managing creator profiles, requests, and interactions.'),
      usage('travel-companion', 'Implemented backend services for user data, destinations, and trip management.'),
    ],
  },
  {
    slug: 'express-js',
    name: 'Express.js',
    icon: 'SiExpress',
    iconColor: '#000000',
    category: 'Backend & APIs',
    description: 'Minimal web framework for building REST APIs and middleware-driven server applications.',
    concepts: ['Routing', 'Middleware', 'REST APIs', 'Error handling', 'Validation'],
    usages: [
      usage('algonotes', 'Engineered Express.js REST API with Zod validation, rate limiting, and JWT authentication.'),
      usage('skill-gap-analyzer', 'Developed Express.js REST APIs with Express Validator and JWT authentication.'),
      usage('hackforge', 'Built REST API routes for hackathon management, authentication, and participant tracking.'),
      usage('creator-connect', 'Created RESTful API endpoints for user profiles, creator details, and collaboration requests.'),
      usage('travel-companion', 'Implemented REST API routes handling destinations, user data, and trip organization.'),
    ],
  },
  {
    slug: 'django',
    name: 'Django',
    icon: 'SiDjango',
    iconColor: '#092E20',
    category: 'Backend & APIs',
    description: 'High-level Python web framework for building secure, scalable web applications rapidly.',
    concepts: ['ORM', 'Admin panel', 'Templates', 'Middleware', 'Authentication'],
    usages: [],
  },
  {
    slug: 'fastapi',
    name: 'FastAPI',
    icon: 'SiFastapi',
    iconColor: '#009688',
    category: 'Backend & APIs',
    description: 'Modern Python web framework for building fast, type-safe APIs with automatic documentation.',
    concepts: ['Async endpoints', 'Pydantic models', 'OpenAPI docs', 'Dependency injection'],
    usages: [],
  },
  {
    slug: 'rest-apis',
    name: 'REST APIs',
    icon: 'SiOpenapiinitiative',
    iconColor: '#6BA539',
    category: 'Backend & APIs',
    description: 'HTTP-based interfaces used to connect frontend clients with backend services.',
    concepts: ['Endpoints', 'HTTP methods', 'Request/Response', 'Status codes', 'Authentication'],
    usages: [
      usage('algonotes', 'Designed RESTful API endpoints for authentication, problems, submissions, and progress.'),
      usage('skill-gap-analyzer', 'Built RESTful endpoints for career paths, skill assessments, and recommendations.'),
      usage('spam-sms-detector', 'Developed Flask REST API for real-time prediction serving.'),
      usage('hackforge', 'Designed REST APIs managing authentication, hackathon details, registrations, and platform data.'),
      usage('creator-connect', 'Built RESTful APIs connecting creators and brands across profiles and partnership requests.'),
      usage('travel-companion', 'Implemented REST APIs supporting destination browsing and centralized trip planning.'),
    ],
  },

  // ═══ Databases ═══
  {
    slug: 'postgresql',
    name: 'PostgreSQL',
    icon: 'SiPostgresql',
    iconColor: '#4169E1',
    category: 'Databases',
    description: 'Advanced open-source relational database for storing structured data with strong consistency.',
    concepts: ['SQL queries', 'Indexing', 'Migrations', 'Transactions', 'Constraints', 'Relations'],
    usages: [
      usage('algonotes', 'Primary database for user data, problems, submissions, and progress tracking via Prisma ORM.'),
    ],
  },
  {
    slug: 'mongodb',
    name: 'MongoDB',
    icon: 'SiMongodb',
    iconColor: '#47A248',
    category: 'Databases',
    description: 'NoSQL document database for flexible, schema-less data storage.',
    concepts: ['Documents', 'Collections', 'Aggregation', 'Mongoose ODM', 'Indexing'],
    usages: [
      usage('skill-gap-analyzer', 'Stored career tracks, user assessments, skill data, and progress history.'),
      usage('hackforge', 'Stored user accounts, hackathon details, participant registrations, and event data.'),
      usage('creator-connect', 'Managed creator profiles, brand partnerships, and collaboration request records.'),
      usage('travel-companion', 'Persisted user data, destination information, and trip plans.'),
    ],
  },
  {
    slug: 'mysql',
    name: 'MySQL',
    icon: 'SiMysql',
    iconColor: '#4479A1',
    category: 'Databases',
    description: 'Relational database management system for structured data storage and querying.',
    concepts: ['SQL queries', 'Joins', 'Indexing', 'Data modeling', 'Stored procedures'],
    usages: [],
  },
  {
    slug: 'redis',
    name: 'Redis',
    icon: 'SiRedis',
    iconColor: '#DC382D',
    category: 'Databases',
    description: 'In-memory data store used for caching, session management, and real-time data.',
    concepts: ['Key-value store', 'Caching', 'Pub/Sub', 'TTL', 'Data structures'],
    usages: [],
  },
  {
    slug: 'prisma',
    name: 'Prisma',
    icon: 'SiPrisma',
    iconColor: '#2D3748',
    category: 'Databases',
    description: 'Next-generation TypeScript ORM for type-safe database access and migrations.',
    concepts: ['Schema definition', 'Migrations', 'Type-safe queries', 'Relations', 'Seeding'],
    usages: [
      usage('algonotes', 'Used Prisma ORM for type-safe PostgreSQL queries, migrations, and data modeling.'),
    ],
  },

  // ═══ AI / ML & NLP ═══
  {
    slug: 'scikit-learn',
    name: 'Scikit-learn',
    icon: 'SiScikitlearn',
    iconColor: '#F7931E',
    category: 'AI / ML & NLP',
    description: 'Python toolkit for classical machine-learning workflows including classification and regression.',
    concepts: ['TF-IDF', 'Naive Bayes', 'Model training', 'Pipeline', 'Evaluation', 'Cross-validation'],
    usages: [
      usage('spam-sms-detector', 'Trained the TF-IDF vectorizer and Naive Bayes spam classifier.'),
    ],
  },
  {
    slug: 'nlp',
    name: 'NLP',
    icon: 'BrainCircuit',
    iconColor: '#412991',
    category: 'AI / ML & NLP',
    description: 'Natural Language Processing techniques for understanding and classifying text data.',
    concepts: ['Text classification', 'Feature extraction', 'Tokenization', 'TF-IDF', 'Naive Bayes'],
    usages: [
      usage('spam-sms-detector', 'Applied text preprocessing and TF-IDF feature extraction for spam classification.'),
    ],
  },
  {
    slug: 'pandas',
    name: 'Pandas',
    icon: 'SiPandas',
    iconColor: '#150458',
    category: 'AI / ML & NLP',
    description: 'Python library for data manipulation, analysis, and preprocessing.',
    concepts: ['DataFrames', 'Data cleaning', 'Aggregation', 'Merging', 'Feature engineering'],
    usages: [
      usage('spam-sms-detector', 'Used for data loading, cleaning, and preprocessing of the SMS dataset.'),
    ],
  },

  // ═══ Cloud & DevOps ═══
  {
    slug: 'docker',
    name: 'Docker',
    icon: 'SiDocker',
    iconColor: '#2496ED',
    category: 'Cloud & DevOps',
    description: 'Container platform for packaging applications and their dependencies for consistent deployment.',
    concepts: ['Containers', 'Images', 'Docker Compose', 'Volumes', 'Networking', 'Multi-stage builds'],
    usages: [
      usage('algonotes', 'Containerized the full stack (PostgreSQL, backend, frontend, Nginx) with Docker Compose for one-command deployment.'),
      usage('hackforge', 'Containerized the hackathon platform for automated CI/CD deployment to AWS EC2.'),
    ],
  },
  {
    slug: 'jenkins',
    name: 'Jenkins',
    icon: 'SiJenkins',
    iconColor: '#D24939',
    category: 'Cloud & DevOps',
    description: 'Open-source automation server used to build, test, and deploy applications through CI/CD pipelines.',
    concepts: ['CI/CD pipelines', 'Build automation', 'Webhooks', 'Deployment stages'],
    usages: [
      usage('hackforge', 'Configured Jenkins pipelines for automated CI/CD builds and Docker deployments to AWS EC2.'),
    ],
  },
  {
    slug: 'nginx',
    name: 'Nginx',
    icon: 'SiNginx',
    iconColor: '#009639',
    category: 'Cloud & DevOps',
    description: 'High-performance web server and reverse proxy for load balancing and serving static files.',
    concepts: ['Reverse proxy', 'Load balancing', 'SSL termination', 'Static serving', 'Configuration'],
    usages: [
      usage('algonotes', 'Configured Nginx as a reverse proxy for the containerized production deployment.'),
    ],
  },
  {
    slug: 'git',
    name: 'Git',
    icon: 'SiGit',
    iconColor: '#F05032',
    category: 'Cloud & DevOps',
    description: 'Distributed version control system for tracking code changes and collaboration.',
    concepts: ['Branching', 'Merging', 'Commits', 'Rebasing', 'Conflict resolution'],
    usages: [
      usage('algonotes', 'Version control throughout development.'),
      usage('skill-gap-analyzer', 'Version control for all code changes and feature branches.'),
      usage('spam-sms-detector', 'Version-controlling the ML pipeline and API code.'),
    ],
  },
  {
    slug: 'github',
    name: 'GitHub',
    icon: 'SiGithub',
    iconColor: '#181717',
    category: 'Cloud & DevOps',
    description: 'Platform for hosting repositories, code review, and open-source collaboration.',
    concepts: ['Repositories', 'Issues', 'Pull requests', 'Actions', 'Code review'],
    usages: [
      usage('algonotes', 'Primary code hosting and collaboration platform.'),
      usage('skill-gap-analyzer', 'Hosting the project repository.'),
      usage('spam-sms-detector', 'Hosting the ML project repository.'),
    ],
  },
  {
    slug: 'linux',
    name: 'Linux',
    icon: 'SiLinux',
    iconColor: '#FCC624',
    category: 'Cloud & DevOps',
    description: 'Open-source operating system used for server management, development environments, and DevOps.',
    concepts: ['Shell scripting', 'File system', 'Process management', 'Permissions', 'Package management'],
    usages: [],
  },
  {
    slug: 'aws',
    name: 'AWS',
    icon: 'Cloud',
    iconColor: '#FF9900',
    category: 'Cloud & DevOps',
    description: 'Amazon Web Services cloud platform for deploying, scaling, and managing applications (hands-on / coursework).',
    concepts: ['EC2', 'S3', 'IAM', 'RDS', 'Lambda', 'CloudFormation'],
    usages: [
      usage('hackforge', 'Deployed containerized application services on AWS EC2 via Jenkins CI/CD workflows.'),
    ],
  },

  // ═══ Computer Science Fundamentals ═══
  {
    slug: 'dsa',
    name: 'Data Structures & Algorithms',
    icon: 'SiLeetcode',
    iconColor: '#FFA116',
    category: 'Computer Science Fundamentals',
    description: 'Core CS concepts for efficient problem-solving. Solved 1000+ problems across LeetCode and GeeksforGeeks.',
    concepts: ['Arrays', 'Trees', 'Graphs', 'Dynamic Programming', 'Sorting', 'Searching', 'Linked Lists', 'Stacks'],
    usages: [
      usage('algonotes', 'Built an entire DSA learning platform with 24+ topic guides and practice problems.'),
    ],
  },
  {
    slug: 'operating-systems',
    name: 'Operating Systems',
    icon: 'Monitor',
    iconColor: '#0D3B2E',
    category: 'Computer Science Fundamentals',
    description: 'Understanding of OS internals including process scheduling, memory management, and concurrency.',
    concepts: ['Process Management', 'Memory Management', 'File Systems', 'Scheduling', 'Deadlocks', 'Threads', 'Virtual Memory'],
    usages: [],
  },
  {
    slug: 'computer-networks',
    name: 'Computer Networks',
    icon: 'Network',
    iconColor: '#0D3B2E',
    category: 'Computer Science Fundamentals',
    description: 'Knowledge of networking protocols, architecture, and communication models for building connected systems.',
    concepts: ['OSI Model', 'TCP/IP', 'HTTP/HTTPS', 'DNS', 'Subnetting', 'Routing', 'Socket Programming'],
    usages: [],
  },
  {
    slug: 'dbms',
    name: 'Database Management Systems',
    icon: 'Database',
    iconColor: '#0D3B2E',
    category: 'Computer Science Fundamentals',
    description: 'Strong foundation in relational database design, query optimization, and transaction management.',
    concepts: ['Normalization', 'ER Diagrams', 'SQL', 'Transactions', 'ACID Properties', 'Indexing', 'Joins'],
    usages: [],
  },
  {
    slug: 'oops',
    name: 'Object-Oriented Programming',
    icon: 'Boxes',
    iconColor: '#0D3B2E',
    category: 'Computer Science Fundamentals',
    description: 'Proficiency in OOP principles and design patterns for building scalable, maintainable software.',
    concepts: ['Encapsulation', 'Inheritance', 'Polymorphism', 'Abstraction', 'SOLID Principles', 'Design Patterns'],
    usages: [],
  },
];

// ─── Achievements ───────────────────────────────────────────────────────────
export const achievements = [
  {
    icon: 'code',
    title: '1000+ Problems Solved',
    description: 'Solved 1000+ coding problems across LeetCode, GeeksforGeeks, and other platforms, sharpening algorithmic problem-solving skills.',
  },
  {
    icon: 'trophy',
    title: '5th Place — Code-A-Haunt Hackathon',
    description: 'Secured 5th place in Code-A-Haunt 24hrs Hackathon at LPU, competing against 100+ teams.',
  },
  {
    icon: 'graduation',
    title: 'Oracle Certified',
    description: 'Earned Oracle AI Foundation Associate and Oracle Data Platform Associate certifications.',
  },
];

// ─── Soft Skills ────────────────────────────────────────────────────────────
export const softSkills = [
  'Problem-solving',
  'Adaptability',
  'Rapid learning',
  'User-centric thinking',
  'Collaboration',
];

// ─── Education ──────────────────────────────────────────────────────────────
export const education = [
  {
    institution: 'Lovely Professional University',
    degree: 'Bachelor of Technology',
    field: 'Computer Science and Engineering (Data Science)',
    score: 'CGPA: 6.74',
    location: 'Phagwara, Punjab',
    period: "Aug '23 – Present",
    coursework: 'Data Structures & Algorithms, Operating Systems, Computer Networks, DBMS, OOP, Software Engineering',
  },
  {
    institution: 'New Stepping Stones International School',
    degree: 'Intermediate (XII)',
    field: 'PCM',
    score: 'Percentage: 60.2',
    location: 'Kanpur, Uttar Pradesh',
    period: "Apr '22 – Mar '23",
  },
];

// ─── Helpers ────────────────────────────────────────────────────────────────
export const getProject = (slug) => projects.find((p) => p.slug === slug);
export const getSkill = (slug) => skills.find((s) => s.slug === slug);
export const getCertification = (slug) => certifications.find((c) => c.slug === slug);
export const getSkillsForProject = (projectSlug) =>
  skills.filter((s) => s.usages.some((u) => u.projectSlug === projectSlug));
export const getProjectsForSkill = (skillSlug) => {
  const skill = getSkill(skillSlug);
  if (!skill) return [];
  return skill.usages.map((u) => ({ project: getProject(u.projectSlug), detail: u.detail })).filter((x) => x.project);
};
