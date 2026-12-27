export const PROFILE = {
  name: 'Alex',
  handle: 'alex',
  role: 'Full-Stack MERN Developer',
  location: 'India',
  availability: 'Open to Internships & Junior Roles',
  email: 'alex.dev@example.com',
  shortTagline:
    'Building clean, responsive, and reliable full-stack web applications with React, Node.js, Express, and MongoDB.',
  heroIntro:
    'I turn ideas into fast, user-friendly web applications—combining modern React interfaces with clean REST APIs and scalable MongoDB data models.',
  aboutSummary: [
    "I'm a passionate Full-Stack Developer focused on the MERN stack (MongoDB, Express.js, React, and Node.js). I enjoy designing responsive interfaces with Tailwind CSS, structuring clean RESTful backends, and solving real-world problems through code.",
    'During my internship projects, I built complete end-to-end applications featuring JWT authentication, role-based access control, MongoDB aggregation pipelines, interactive data visualizations, file uploads, and polished multi-page React Router experiences.',
    'When I am not shipping features, I sharpen my JavaScript fundamentals, explore clean UI patterns, and continuously refine how I write maintainable, readable code.',
  ],
  social: {
    github: 'https://github.com/your-username',
    linkedin: 'https://linkedin.com/in/your-username',
    twitter: 'https://x.com/your-username',
  },
  stats: [
    { label: 'Internship Projects', value: '3+' },
    { label: 'Core Stack', value: 'MERN' },
    { label: 'Focus', value: 'UI + API' },
    { label: 'Code Style', value: 'Clean' },
  ],
};

export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/skills', label: 'Skills' },
  { to: '/contact', label: 'Contact' },
];

export const PROJECT_CATEGORIES = ['All', 'Full-Stack MERN', 'Frontend'];

export const PROJECTS = [
  {
    slug: 'openshelf-online-book-library',
    indexLabel: '01',
    title: 'OpenShelf Digital Books',
    category: 'Full-Stack MERN',
    year: '2026',
    featured: true,
    coverClass: 'bg-[#dde5de] text-[#2f453b] dark:bg-[#232d28] dark:text-[#cedcd4]',
    accentBar: 'bg-[#4a6b5d] dark:bg-[#90ad9f]',
    tagline:
      'A full-stack online book library supporting catalog search, PDF previews, 30-day borrow scheduling, wishlists, reviews, and a librarian admin dashboard.',
    overview:
      'OpenShelf Digital Books is a complete MERN stack library management platform built for both readers and librarians. Users can browse books, preview the first 5 pages of PDFs right inside the browser, borrow digital or physical copies with pickup time slots, save favorites to a wishlist, and leave reviews.',
    problem:
      'Managing digital PDF previews alongside physical library pickup scheduling, due dates, and inventory counts often requires jumping across disconnected tools.',
    solution:
      'Unified reader discovery, JWT-protected borrowing workflows, Multer cover uploads, and role-based librarian inventory controls into a single responsive React + Express + MongoDB application.',
    techStack: [
      'MongoDB',
      'Express.js',
      'React 18',
      'Node.js',
      'React Router',
      'Tailwind CSS',
      'JWT Auth',
      'Multer',
      'Lucide React',
    ],
    highlights: [
      'JWT authentication & role-based access control (reader vs. librarian admin)',
      'In-browser PDF preview modal (first 5 pages) and 30-day borrow tracking',
      'Physical pickup scheduling (12:00 PM – 3:00 PM) with overdue status helpers',
      'Wishlist, book reviews, Multer image uploads, and Postman collection included',
      'Integration tests using Node built-in test runner against a test MongoDB database',
    ],
    githubUrl: 'https://github.com/your-username/openshelf-online-book-library',
    liveUrl: '',
  },
  {
    slug: 'spendwise-expense-tracker',
    indexLabel: '02',
    title: 'SpendWise Expense Tracker',
    category: 'Full-Stack MERN',
    year: '2026',
    featured: true,
    coverClass: 'bg-[#e8ded2] text-[#4c3c2f] dark:bg-[#2c251f] dark:text-[#e1d4c6]',
    accentBar: 'bg-[#8d664c] dark:bg-[#cfa488]',
    tagline:
      'A modern personal expense & income tracker with full CRUD, MongoDB aggregation analytics, interactive charts, advanced filtering, dark mode, and CSV export.',
    overview:
      'SpendWise helps users track daily income and expenses cleanly from one dashboard. Built with a RESTful Express + Mongoose backend and a responsive React frontend, it computes real-time net balance, savings rate, category breakdowns, and 6-month cash flow trends directly inside MongoDB.',
    problem:
      'Tracking daily spending in spreadsheets quickly becomes tedious and makes it difficult to spot category trends or filter historical transactions accurately.',
    solution:
      'Built a fast CRUD dashboard powered by server-side MongoDB aggregation pipelines, debounced search, date-range filters, pagination, and one-click CSV export.',
    techStack: [
      'MongoDB',
      'Express.js',
      'React',
      'Node.js',
      'Mongoose',
      'Recharts',
      'Lucide React',
      'CSS3',
      'Vite',
    ],
    highlights: [
      'Full CRUD REST API with schema-level Mongoose validation and error middleware',
      'Server-side MongoDB $match / $group pipelines for KPIs & 6-month trends',
      'Debounced search, type/category/method/date filtering, sorting & pagination',
      'Currency switcher (INR / USD / EUR), light/dark theme toggle & CSV export',
      'Single-command custom Node launcher to run backend & frontend together',
    ],
    githubUrl: 'https://github.com/your-username/personal-expense-tracker',
    liveUrl: '',
  },
  {
    slug: 'personal-portfolio-website',
    indexLabel: '03',
    title: 'Developer Portfolio Website',
    category: 'Frontend',
    year: '2026',
    featured: true,
    coverClass: 'bg-[#e2dfd9] text-[#3d3a35] dark:bg-[#262522] dark:text-[#dad6ce]',
    accentBar: 'bg-[#635f57] dark:bg-[#b2ada2]',
    tagline:
      'A fast, multi-page developer portfolio built with semantic HTML5, modern CSS3 animations, React Router, Tailwind CSS, and Lucide React icons.',
    overview:
      'This portfolio showcases my internship projects, skills, and engineering background through a crisp multi-page architecture. Every piece of content is driven from a single centralized configuration file so updates take seconds.',
    problem:
      'Single-page templates often feel cluttered or hide project architecture details behind cramped modals.',
    solution:
      'Created dedicated client-side routes for Home, About, Projects, dynamic Project Case Studies (/projects/:slug), Skills, and Contact with smooth transitions and dark/light theme support.',
    techStack: [
      'HTML5',
      'CSS3',
      'JavaScript (ES6+)',
      'React',
      'React Router',
      'Tailwind CSS',
      'Lucide React',
      'Vite',
    ],
    highlights: [
      'Dynamic case-study routing via React Router (/projects/:slug) with 404 fallback',
      'Filterable & searchable project catalog with clean grid cards',
      'Persistent dark & light themes with semantic HTML5 and CSS3 animations',
      'One-click copy email, validated contact form, and print-friendly resume layout',
      'Single data file (src/data/portfolioData.js) powers the entire site',
    ],
    githubUrl: 'https://github.com/your-username/personal-portfolio',
    liveUrl: '',
  },
];

export const SKILL_GROUPS = [
  {
    title: 'Frontend Development',
    description: 'Accessible, responsive, component-driven user interfaces.',
    items: [
      { name: 'HTML5', level: 92 },
      { name: 'CSS3', level: 88 },
      { name: 'JavaScript (ES6+)', level: 86 },
      { name: 'React.js', level: 85 },
      { name: 'React Router', level: 84 },
      { name: 'Tailwind CSS', level: 88 },
      { name: 'Lucide React', level: 90 },
    ],
  },
  {
    title: 'Backend & Databases',
    description: 'Structured REST APIs, authentication, and data modeling.',
    items: [
      { name: 'Node.js', level: 80 },
      { name: 'Express.js', level: 82 },
      { name: 'MongoDB & Mongoose', level: 80 },
      { name: 'REST API Design', level: 84 },
      { name: 'JWT Authentication', level: 76 },
    ],
  },
  {
    title: 'Tools & Workflow',
    description: 'Daily tooling for fast iteration, debugging, and collaboration.',
    items: [
      { name: 'Git & GitHub', level: 82 },
      { name: 'Vite', level: 85 },
      { name: 'Postman', level: 84 },
      { name: 'VS Code', level: 92 },
      { name: 'Responsive Design', level: 90 },
    ],
  },
];

export const EXPERIENCE_TIMELINE = [
  {
    period: '2026',
    role: 'MERN Stack Intern',
    organization: 'Full-Stack Web Development Internship',
    type: 'Internship',
    description:
      'Designed and built end-to-end web applications using MongoDB, Express.js, React, and Node.js—including OpenShelf Digital Books, SpendWise Expense Tracker, and this multi-page portfolio website.',
    highlights: [
      'Implemented REST APIs, Mongoose schemas, JWT auth, and server-side aggregations',
      'Built responsive React + Tailwind CSS interfaces with React Router and Lucide icons',
      'Documented endpoints with Postman and structured clean, reusable component architectures',
    ],
  },
  {
    period: '2024 – 2026',
    role: 'Self-Directed Web Development',
    organization: 'Continuous Learning & Projects',
    type: 'Learning',
    description:
      'Focused on strengthening core HTML5, CSS3, modern JavaScript (ES6+), React hooks, routing, and full-stack deployment fundamentals through hands-on project building.',
    highlights: [
      'Mastered Flexbox, CSS Grid, Tailwind utility architecture, and mobile-first layouts',
      'Practiced async/await, Fetch/Axios API integration, and clean error handling',
    ],
  },
];

export const EDUCATION = [
  {
    period: 'Expected Graduation',
    degree: 'Bachelor’s Degree in Computer Science / Engineering',
    institution: 'Your College / University Name',
    details: 'Update this entry inside src/data/portfolioData.js with your exact degree, CGPA, and graduation year.',
  },
];
