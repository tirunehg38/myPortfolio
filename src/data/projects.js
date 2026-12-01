/**
 * Curated projects showcase data sourced from existing assets and src/.txt.
 */

export const projectsSectionMeta = {
  eyebrow: "Featured Work",
  title: "My",
  accentTitle: "Projects",
  description: "A showcase of my skills through real-world projects",
};

export const projectFilterCategories = [
  "All",
  "AI & ML",
  "Full-Stack",
  "Frontend",
  "Systems & C++",
];

export const projects = [
  {
    id: "pulselink",
    slug: "pulselink",
    title: "PulseLink",
    subtitle: "AI-Powered Blood Supply Intelligence & Emergency Coordination",
    category: "AI & ML",
    categories: ["AI & ML", "Full-Stack"],
    featured: true,
    cardSummary:
      "AI-powered Blood Supply Intelligence and Emergency Coordination Platform.",
    summary:
      "AI-powered Blood Supply Intelligence and Emergency Coordination Platform designed to improve blood availability, donor matching, and emergency response coordination. Features a donor dashboard with 90-day cooldown tracking, eligibility screening, QR donation receipts, and live GPS emergency hospital routing.",
    highlights: [
      "90-Day Cooldown Status ring, Next Appointment management, and Eligibility pre-screening",
      "Active Emergency Alerts with arrival ETA and live GPS route tracking to nearby hospitals",
      "Donation History & Receipts with downloadable QR verification certificates",
      "Full-stack platform combining ML donor matching with React, Node.js, FastAPI, and PostgreSQL",
    ],
    stack: [
      "React",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "FastAPI",
      "Machine Learning",
      "Tailwind CSS",
    ],
    images: [
      {
        src: "/imagesForp.f/pulslink.png",
        alt: "PulseLink donor dashboard showing cooldown ring, next appointment, donation impact, QR receipts, and live GPS route map",
        caption: "Donor Overview & Live Emergency GPS Map",
      },
    ],
    repoUrl: "",
    demoUrl: "",
  },
  {
    id: "campus-entry-exit",
    slug: "campus-entry-exit",
    title: "Campus Entry & Exit Management System",
    subtitle: "Full-Stack Backend & Campus Access Platform",
    category: "Full-Stack",
    categories: ["Full-Stack"],
    featured: false,
    cardSummary:
      "Campus Entry & Exit Management System built with React, Tailwind CSS, Node.js, Express, and MySQL.",
    summary:
      "Campus Entry & Exit Management System developed using React, Tailwind CSS, Node.js, Express.js, and MySQL, applying server-side programming, REST APIs, database integration, authentication, and application logic.",
    highlights: [
      "REST API backend built with Node.js and Express.js",
      "Relational database integration and persistence with MySQL",
      "Responsive user interface built with React and Tailwind CSS",
    ],
    stack: ["React", "Tailwind CSS", "Node.js", "Express.js", "MySQL"],
    images: [],
    previewTheme: "campus",
    repoUrl: "",
    demoUrl: "",
  },
  {
    id: "food-delivery",
    slug: "food-delivery",
    title: "Food Delivery Application",
    subtitle: "Interactive React & Tailwind CSS Application",
    category: "Frontend",
    categories: ["Frontend"],
    featured: false,
    cardSummary:
      "Dynamic Food Delivery Application built with JavaScript, React, and Tailwind CSS.",
    summary:
      "Food Delivery Application built while expanding into JavaScript and React, focusing on component-based architecture, state management, and responsive user interfaces.",
    highlights: [
      "Component-based UI architecture built with React",
      "Interactive state management with modern JavaScript",
      "Responsive interface styled with Tailwind CSS",
    ],
    stack: ["JavaScript", "React", "Tailwind CSS"],
    images: [],
    previewTheme: "food",
    repoUrl: "",
    demoUrl: "",
  },
  {
    id: "calculator-app",
    slug: "calculator-app",
    title: "Calculator Application",
    subtitle: "Web Development Foundations Project",
    category: "Frontend",
    categories: ["Frontend"],
    featured: false,
    cardSummary:
      "Interactive calculator built using HTML and CSS to strengthen layout and styling fundamentals.",
    summary:
      "Built my first calculator using HTML and CSS while entering web development, strengthening my understanding of layouts, styling, and user interaction.",
    highlights: [
      "Structured layout and grid styling using semantic HTML and CSS",
      "Focused on clean visual hierarchy and user interaction fundamentals",
    ],
    stack: ["HTML", "CSS"],
    images: [],
    previewTheme: "calculator",
    repoUrl: "",
    demoUrl: "",
  },
  {
    id: "bank-management",
    slug: "bank-management",
    title: "Bank Management System",
    subtitle: "C++ Programming & Database Foundations Training Project",
    category: "Systems & C++",
    categories: ["Systems & C++"],
    featured: false,
    cardSummary:
      "C++ training project applying data structures, algorithms, and MySQL database fundamentals.",
    summary:
      "Bank Management System training project built with C++, developing problem-solving skills and applying programming fundamentals, data structures, algorithms, and MySQL database concepts.",
    highlights: [
      "Implemented core programming fundamentals in C++",
      "Applied data structures and algorithms for structured record handling",
      "Integrated database fundamentals and MySQL concepts",
    ],
    stack: ["C++", "Data Structures", "Algorithms", "MySQL"],
    images: [],
    previewTheme: "bank",
    repoUrl: "",
    demoUrl: "",
  },
  {
    id: "youtube-clone",
    slug: "youtube-clone",
    title: "YouTube Clone",
    subtitle: "Dark-Mode Video Streaming & Discovery Web App",
    category: "Frontend",
    categories: ["Frontend"],
    featured: false,
    cardSummary:
      "Responsive dark-themed video streaming interface modeled after YouTube.",
    summary:
      "Responsive dark-themed video streaming interface modeled after YouTube. Features a category-driven navigation sidebar (Gaming, Sports, Entertainment, Technology, Music, Blogs, News), subscriptions list, top search bar, and a 4-column video discovery grid.",
    highlights: [
      "Collapsible navigation sidebar with multi-category video feeds and Subscriptions",
      "Header search bar, video creation shortcut, and notification controls",
      "Responsive video grid displaying thumbnails, duration badges, channel avatars, and view counts",
    ],
    stack: ["React", "Tailwind CSS", "JavaScript"],
    images: [
      {
        src: "/imagesForp.f/youtubeclone.png",
        alt: "YouTube Clone dark-theme home feed with sidebar categories, search bar, and 4-column video grid",
        caption: "Home Feed & Category Navigation",
      },
    ],
    repoUrl: "",
    demoUrl: "",
  },
  {
    id: "ecommerce-app",
    slug: "ecommerce-app",
    title: "E-commerce Application",
    subtitle: "CodeAlpha Internship Web Application",
    category: "Full-Stack",
    categories: ["Full-Stack", "Frontend"],
    featured: false,
    cardSummary:
      "E-commerce Web Application developed with HTML, CSS, JavaScript, and MySQL during my CodeAlpha internship.",
    summary:
      "E-commerce Web Application developed with HTML, CSS, JavaScript, and MySQL as part of my CodeAlpha internship.",
    highlights: [
      "Developed as part of the CodeAlpha internship program",
      "Frontend storefront built with HTML, CSS, and JavaScript",
      "Structured relational data integration with MySQL",
    ],
    stack: ["HTML", "CSS", "JavaScript", "MySQL"],
    images: [],
    previewTheme: "ecommerce",
    repoUrl: "",
    demoUrl: "",
  },
  {
    id: "chatq",
    slug: "chatq",
    title: "Chat Application",
    subtitle: "ChatQ — Real-Time Chat & Q&A Community Platform",
    category: "Full-Stack",
    categories: ["Full-Stack"],
    featured: false,
    cardSummary:
      "Full-stack real-time messaging and collaborative Q&A community platform.",
    summary:
      "Full-stack real-time messaging and collaborative Q&A community platform. Combines instant channel chat, online user presence, quick Q&A feeds (Recent, Popular, Unanswered), community rooms, live platform stats, and email or Google authentication.",
    highlights: [
      "Real-time chat workspace with conversation threads and live online users panel",
      "Quick Q&A feed with Recent, Popular, and Unanswered question filtering",
      "Dedicated authentication experience supporting email/password and Google Sign-In",
      "Community rooms and live platform analytics (Active Users, Questions, Answers)",
    ],
    stack: ["React", "Tailwind CSS", "Node.js", "Express.js", "PostgreSQL"],
    images: [
      {
        src: "/imagesForp.f/chatapp2.png",
        alt: "ChatQ dark-mode chat workspace with active conversation, online users list, Quick Q&A panel, and platform stats",
        caption: "Dark Mode Real-Time Chat & Q&A Workspace",
      },
      {
        src: "/imagesForp.f/chatapp.png",
        alt: "ChatQ login page with split welcome panel and email/password plus Google Sign-In form",
        caption: "Authentication & Google Sign-In Screen",
      },
    ],
    repoUrl: "",
    demoUrl: "",
  },
];
