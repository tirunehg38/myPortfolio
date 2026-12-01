/**
 * Dynamic technical skills & competency data.
 * Add or remove entries in `techStack` or `competencyLevels` anytime;
 * the dual-row marquee and competency grid update automatically.
 */

export const skillsSectionMeta = {
  eyebrow: "TECH ARSENAL & STACK",
  title: "Technical",
  accentTitle: "Skills",
  description:
    "Technologies, frameworks, and databases I utilize to engineer reliable full-stack applications and scalable systems.",
  marqueeLead: "I am currently building with the following Technologies.",
};

export const techStack = [
  { id: "html", name: "HTML5", iconKey: "html", category: "Frontend" },
  { id: "css", name: "CSS3", iconKey: "css", category: "Frontend" },
  { id: "javascript", name: "JavaScript", iconKey: "javascript", category: "Frontend" },
  { id: "react", name: "React", iconKey: "react", category: "Frontend" },
  { id: "tailwindcss", name: "Tailwind CSS", iconKey: "tailwindcss", category: "Frontend" },
  { id: "bootstrap", name: "Bootstrap", iconKey: "bootstrap", category: "Frontend" },
  { id: "nodejs", name: "Node.js", iconKey: "nodejs", category: "Backend" },
  { id: "express", name: "Express.js", iconKey: "express", category: "Backend" },
  { id: "mysql", name: "MySQL", iconKey: "mysql", category: "Database" },
  { id: "postgresql", name: "PostgreSQL", iconKey: "postgresql", category: "Database" },
  { id: "mongodb", name: "MongoDB", iconKey: "mongodb", category: "Database" },
  { id: "java", name: "Java", iconKey: "java", category: "Systems" },
  { id: "cpp", name: "C++", iconKey: "cpp", category: "Systems" },
];

export const competencyLevels = [
  {
    id: "comp-frontend-core",
    name: "HTML5, CSS3 & Responsive UI",
    level: 85,
    accent: "peach",
    iconKey: "html",
  },
  {
    id: "comp-react-js",
    name: "React & Modern JavaScript",
    level: 82,
    accent: "coral",
    iconKey: "react",
  },
  {
    id: "comp-css-frameworks",
    name: "Tailwind CSS & Bootstrap",
    level: 83,
    accent: "emerald",
    iconKey: "tailwindcss",
  },
  {
    id: "comp-node-express",
    name: "Node.js & Express.js APIs",
    level: 79,
    accent: "coral",
    iconKey: "nodejs",
  },
  {
    id: "comp-sql",
    name: "MySQL & PostgreSQL",
    level: 77,
    accent: "emerald",
    iconKey: "postgresql",
  },
  {
    id: "comp-mongodb",
    name: "MongoDB & NoSQL Modeling",
    level: 75,
    accent: "peach",
    iconKey: "mongodb",
  },
  {
    id: "comp-java",
    name: "Java Programming & OOP",
    level: 72,
    accent: "emerald",
    iconKey: "java",
  },
  {
    id: "comp-cpp",
    name: "C++ & Data Structures",
    level: 70,
    accent: "coral",
    iconKey: "cpp",
  },
  {
    id: "comp-fullstack",
    name: "Full-Stack Architecture",
    level: 80,
    accent: "peach",
    iconKey: "express",
  },
];
