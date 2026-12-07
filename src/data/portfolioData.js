/**
 * CENTRALIZED PORTFOLIO DATA
 * --------------------------
 * Edit anything here (bio, experience, projects, links, skills)
 * and the entire portfolio updates automatically.
 */

export const PROFILE = {
  name: 'Himanshu Vishwakarma',
  firstName: 'Himanshu',
  lastName: 'Vishwakarma',
  initials: 'HV',
  headline: 'Jr. Full Stack Developer @ Real IT Solutions Pune',
  roles: [
    'Java & Spring Boot Engineer',
    'Full Stack React Developer',
    'AI-Powered Systems Builder',
    'Android & API Architect',
  ],
  location: 'Varanasi / Mirzapur, Uttar Pradesh, India',
  shortLocation: 'Varanasi, India',
  availability: 'Jr. Full Stack Developer @ RIS · Open to Impactful Collaborations',
  email: 'yourshimanshu146@gmail.com',
  altEmail: 'iamcoolhimanshu.9636@gmail.com',
  phone: '+91 6392085869',
  phoneRaw: '+916392085869',
  github: 'https://github.com/iamcoolhimanshu',
  linkedin: 'https://www.linkedin.com/in/himanshu146/',
  summary:
    'Java Full Stack Developer passionate about engineering scalable, secure, and user-focused applications. I bridge rock-solid Spring Boot backends and relational databases with crisp React frontends — while expanding into Android mobile apps and AI-assisted workflows.',
  aboutParagraphs: [
    'At Real IT Solutions Pune, I grew from a Full Stack Developer Intern into a full-time Jr. Full Stack Developer — owning end-to-end enterprise workflows, REST API architecture, authentication & authorization, database operations, and production React interfaces.',
    'My core foundation is deeply rooted in Core Java, Spring Boot, Spring Security (JWT & OAuth2), Hibernate/JPA, and SQL optimization. On the frontend, I build responsive, maintainable React & TypeScript experiences, and I am actively expanding into Android and Flutter mobile development integrated with backend services.',
  ],
  stats: [
    { label: 'Industry Experience', value: '1+ Yr', sub: 'Real IT Solutions & Elevate Labs' },
    { label: 'B.Tech CSE (AKTU)', value: '7.47', sub: 'CGPA · Class of 2026' },
    { label: 'Public Repositories', value: '25+', sub: 'Java, Spring Boot, React & AI' },
    { label: 'Core Focus', value: 'Full Stack', sub: 'Backend · React · Mobile · AI' },
  ],
  interests: [
    'Backend Engineering',
    'Full Stack Architecture',
    'REST API Design',
    'Android Development',
    'AI-Assisted Systems',
    'Problem Solving & DSA',
  ],
  languages: [
    { name: 'English', level: 'Professional Working' },
    { name: 'Hindi', level: 'Native / Bilingual' },
  ],
}

export const EXPERIENCES = [
  {
    company: 'Real IT Solutions Pune',
    totalDuration: '11 mos · Feb 2026 – Present',
    location: 'Remote',
    badge: 'Current',
    roles: [
      {
        title: 'Jr. Full Stack Developer',
        type: 'Full-time',
        period: 'Sep 2026 – Present',
        duration: '4 mos',
        highlight: true,
        summary:
          'Promoted to full-time Jr. Full Stack Developer, leading feature delivery across enterprise Java/Spring Boot backends and React frontends.',
        bullets: [
          'Architecting and shipping full-stack enterprise features with Java, Spring Boot, React, and MySQL.',
          'Implementing secure authentication & authorization flows, REST API integrations, and business workflow automation.',
          'Driving debugging, API testing, code reviews, and production reliability improvements across the stack.',
        ],
      },
      {
        title: 'Full Stack Developer Intern',
        type: 'Internship',
        period: 'Feb 2026 – Sep 2026',
        duration: '8 mos',
        highlight: false,
        summary:
          'Developed and enhanced enterprise web applications end-to-end using Java, Spring Boot, React.js, and MySQL.',
        bullets: [
          'Built responsive, reusable React.js UI components integrated seamlessly with Spring Boot REST endpoints.',
          'Contributed to enterprise workflows, database management with Hibernate/JPA, and AI-assisted automation.',
          'Collaborated closely with senior engineers on API testing, debugging, and performance optimization.',
        ],
      },
    ],
    tech: ['Java', 'Spring Boot', 'React.js', 'REST APIs', 'Hibernate/JPA', 'MySQL', 'Git', 'Maven', 'Postman'],
  },
  {
    company: 'Elevate Labs',
    totalDuration: '3 mos · Sep 2025 – Nov 2025',
    location: 'Remote',
    badge: 'Internship',
    roles: [
      {
        title: 'Java Developer Intern',
        type: 'Internship',
        period: 'Sep 2025 – Nov 2025',
        duration: '3 mos',
        highlight: false,
        summary:
          'Focused on backend engineering with Core Java, Spring Boot, RESTful service design, and MySQL performance.',
        bullets: [
          'Developed backend microservices and REST APIs using Core Java and Spring Boot.',
          'Designed and optimized SQL queries in MySQL to improve data retrieval efficiency and reliability.',
          'Practiced clean coding, Git version control, and unit-level debugging within an Agile workflow.',
        ],
      },
    ],
    tech: ['Core Java', 'Spring Boot', 'REST APIs', 'MySQL', 'SQL Optimization', 'Git', 'Agile'],
  },
]

export const SKILL_CATEGORIES = [
  {
    id: 'backend',
    label: 'Backend & Java',
    tagline: 'Production-grade APIs, security & persistence',
    items: [
      'Java 8+ (Streams, Lambdas)',
      'Spring Boot 3',
      'Spring MVC',
      'Spring Security',
      'Spring Data JPA',
      'Hibernate',
      'Spring AI',
      'RESTful API Design',
      'JWT & OAuth2',
      'Microservices Basics',
      'Multithreading & OOP',
      'Thymeleaf',
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    tagline: 'Crisp, responsive & component-driven UIs',
    items: [
      'React.js',
      'TypeScript',
      'JavaScript (ES6+)',
      'Tailwind CSS',
      'HTML5 & CSS3',
      'REST API Integration',
      'Responsive Design',
    ],
  },
  {
    id: 'database',
    label: 'Databases',
    tagline: 'Relational modeling & query tuning',
    items: ['MySQL', 'PostgreSQL', 'Database Schema Design', 'SQL Query Optimization'],
  },
  {
    id: 'mobile-ai',
    label: 'Mobile & AI',
    tagline: 'Expanding into mobile apps & intelligent workflows',
    items: [
      'Android Development',
      'Flutter',
      'Groq AI Integration',
      'AI-Assisted Development',
      'Prompt & Workflow Automation',
      'Data Structures & Algorithms',
    ],
  },
  {
    id: 'tools',
    label: 'Tools & Cloud',
    tagline: 'Version control, containers & deployments',
    items: [
      'Git & GitHub',
      'Maven',
      'Docker',
      'Postman',
      'IntelliJ IDEA',
      'VS Code',
      'CI/CD Basics',
      'Vercel · Netlify · Render',
    ],
  },
]

/**
 * PROJECTS SECTION
 * ----------------
 * You can easily add, edit, or hide projects here anytime!
 * Set `featured: false` to hide a project without deleting it.
 */
export const PROJECTS = [
  {
    id: 'lifeos',
    title: 'LifeOS',
    subtitle: 'AI-Powered Personal Productivity Platform',
    category: 'AI & Full Stack',
    year: '2026',
    featured: true,
    accent: '#E5A93C',
    architectureTag: 'Spring Boot · React · Groq AI · OAuth2',
    description:
      'A unified full-stack workspace that centralizes personal knowledge, documents, tasks, and schedules with AI-powered contextual search and workflow automation.',
    highlights: [
      'Spring Security with JWT-based role access & Google OAuth2 login',
      'Groq AI-powered smart search and contextual task automation',
      'Modular RESTful backend connected to a MySQL database & React UI',
    ],
    tech: ['Java', 'Spring Boot', 'React.js', 'MySQL', 'Spring Security', 'JWT', 'Google OAuth', 'Groq AI'],
    github: 'https://github.com/iamcoolhimanshu/LifeOS',
    demo: '',
  },
  {
    id: 'vantoor-medcity',
    title: 'Vantoor Medcity',
    subtitle: 'Enterprise Hospital Management System',
    category: 'Full Stack',
    year: '2026',
    featured: true,
    accent: '#38BDF8',
    architectureTag: 'Multi-Module Spring Boot · React · MySQL',
    description:
      'An end-to-end hospital operations suite covering patients, doctors, appointments, pharmacy, inventory, billing, insurance, and lab management with a drag-and-drop builder.',
    highlights: [
      'Multi-module Spring Boot REST API with JWT role-based access control',
      'No-code form builder & drag-and-drop dashboard builder in React.js',
      'Integrated AI appointment chatbot & medicine recommendation features',
    ],
    tech: ['Java', 'Spring Boot', 'React.js', 'MySQL', 'JWT', 'REST API', 'AI Chatbot'],
    github: 'https://github.com/iamcoolhimanshu/Vantoor-Medcity',
    demo: '',
  },
  {
    id: 'codebase-copilot',
    title: 'AI Codebase Copilot',
    subtitle: 'Intelligent Developer Codebase Assistant',
    category: 'AI & Full Stack',
    year: '2026',
    featured: true,
    accent: '#34D399',
    architectureTag: 'AI Workflows · Code Analysis · Full Stack',
    description:
      'An AI-assisted developer tool designed to navigate, explain, and reason over software repositories faster — streamlining onboarding and debugging workflows.',
    highlights: [
      'Built to accelerate code comprehension and architectural Q&A',
      'Clean API-first backend design for repository parsing and context retrieval',
      'Developer-focused interface for rapid inspection and querying',
    ],
    tech: ['Java', 'Spring Boot', 'React', 'AI APIs', 'REST'],
    github: 'https://github.com/iamcoolhimanshu/AI-Developer-Codebase-Copilot',
    demo: '',
  },
  {
    id: 'cravora',
    title: 'Cravora',
    subtitle: 'Full-Stack Food & Ordering Platform',
    category: 'Backend & Full Stack',
    year: '2025',
    featured: true,
    accent: '#FB923C',
    architectureTag: 'Spring Boot · React · Relational DB',
    description:
      'A full-stack ordering and discovery web application built with structured backend domain models, clean REST endpoints, and a responsive storefront experience.',
    highlights: [
      'Structured relational database schema for menus, carts, and orders',
      'RESTful backend APIs with clean service and repository layering',
      'Responsive modern frontend built for fast browsing and checkout',
    ],
    tech: ['Java', 'Spring Boot', 'React.js', 'MySQL', 'REST API'],
    github: 'https://github.com/iamcoolhimanshu/Cravora',
    demo: '',
  },
]

export const EDUCATION = [
  {
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'Dr. A.P.J. Abdul Kalam Technical University (AKTU)',
    location: 'Lucknow, Uttar Pradesh',
    period: 'Aug 2022 – Jun 2026',
    score: 'CGPA: 7.47',
    coursework: ['DSA', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks', 'Software Engineering'],
  },
  {
    degree: 'Intermediate (PCM)',
    institution: 'Adarsh Inter College, Adalhat',
    location: 'Mirzapur, Uttar Pradesh',
    period: 'Jul 2020 – Mar 2022',
    score: 'Physics · Chemistry · Mathematics',
    coursework: [],
  },
]

export const CERTIFICATIONS = [
  { name: 'Spring 6 & Spring Boot 3', issuer: 'Udemy', group: 'Backend & Java' },
  { name: 'Java: Data Structures', issuer: 'LinkedIn', group: 'Backend & Java' },
  { name: 'Java (Basic)', issuer: 'HackerRank', group: 'Backend & Java' },
  { name: 'MySQL', issuer: 'HackerRank', group: 'Databases & Core' },
  { name: 'Introduction to Programming Using Java', issuer: 'Udemy', group: 'Databases & Core' },
  { name: 'Introduction to Programming Using Python', issuer: 'Udemy', group: 'Databases & Core' },
  { name: 'Introduction to Generative AI', issuer: 'Google', group: 'AI & Cloud' },
  { name: 'Define a Microsoft AI Strategy', issuer: 'Microsoft', group: 'AI & Cloud' },
]
