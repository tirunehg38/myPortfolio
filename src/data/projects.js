/**
 * Curated projects showcase data.
 *
 * Adding more projects (10+ supported seamlessly):
 * Append an entry to `projects` below. When a category has more than
 * `INITIAL_VISIBLE_PROJECTS` items, the Projects section automatically
 * shows a "Show All" toggle button.
 *
 * Item shape:
 * {
 *   id: string,
 *   slug: string,
 *   title: string,
 *   subtitle?: string,
 *   category: "AI & ML" | "Full-Stack" | "Frontend" | "Tools & Systems",
 *   categories?: string[],     // Optional multi-category filter tags
 *   featured?: boolean,        // Highlights card border & title in warm gold
 *   summary: string,
 *   highlights?: string[],
 *   stack: string[],
 *   images: { src: string, alt: string, caption?: string }[],
 *   repoUrl?: string,          // Renders "Code Repo" button when provided
 *   demoUrl?: string,          // Renders "Live App" button when provided
 * }
 */

export const INITIAL_VISIBLE_PROJECTS = 6;

export const projectsSectionMeta = {
  eyebrow: "FEATURED CREATIONS",
  title: "Curated",
  accentTitle: "Projects",
  description:
    "Real-world full-stack applications, AI-powered platforms, and interactive web interfaces engineered with modern tech stacks.",
};

export const projectFilterCategories = [
  "All",
  "AI & ML",
  "Full-Stack",
  "Frontend",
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
    summary:
      "AI-powered Blood Supply Intelligence and Emergency Coordination Platform built to improve blood availability, donor matching, and emergency response. Features a donor dashboard with 90-day cooldown tracking, eligibility screening, QR donation receipts, and live GPS emergency hospital routing.",
    highlights: [
      "90-Day Cooldown Status ring, Next Appointment management, and Eligibility pre-screening",
      "Active Emergency Alerts with arrival ETA and live GPS route tracking to nearby hospitals",
      "Donation History & Receipts with downloadable QR verification certificates",
      "Full-stack platform combining ML donor matching with React, Node.js, FastAPI, and PostgreSQL",
    ],
    stack: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "FastAPI",
      "Machine Learning",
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
    id: "chatq",
    slug: "chatq",
    title: "ChatQ — Real-Time Chat & Q&A",
    subtitle: "Chat · Ask · Learn · Together Community Platform",
    category: "Full-Stack",
    categories: ["Full-Stack"],
    featured: false,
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
  {
    id: "youtube-clone",
    slug: "youtube-clone",
    title: "YouTube Clone",
    subtitle: "Dark-Mode Video Streaming & Discovery Web App",
    category: "Frontend",
    categories: ["Frontend"],
    featured: false,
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
];
