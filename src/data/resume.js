/**
 * Resume & CV metadata and highlight cards.
 *
 * You can attach/update a PDF anytime directly via the PDF icon button in the UI
 * (stored in browser IndexedDB), or publish a static file at `public/resume.pdf`
 * and set `pdfUrl: "/resume.pdf"` below.
 */

export const resumeSectionMeta = {
  eyebrow: "CURRICULUM VITAE",
  title: "My",
  accentTitle: "Resume",
  description:
    "Preview my engineering foundation, full-stack competencies, and project achievements — or download an offline PDF copy.",
};

export const resumeHighlights = [
  {
    id: "resume-focus",
    eyebrow: "PRIMARY ROLE",
    title: "Full-Stack Developer",
    subtitle: "Responsive UI, REST APIs & Databases",
    iconKey: "graduation",
    accent: "coral",
  },
  {
    id: "resume-specialization",
    eyebrow: "SPECIALIZATION",
    title: "Web & Systems Stack",
    subtitle: "React, Node.js, Express, SQL & MongoDB",
    iconKey: "layers",
    accent: "peach",
  },
  {
    id: "resume-foundations",
    eyebrow: "FOUNDATIONS",
    title: "Core CS & Engineering",
    subtitle: "Java OOP, C++ Data Structures & Architecture",
    iconKey: "code",
    accent: "coral",
  },
];

export const resumeDocument = {
  pdfUrl: "",
  pdfFileName: "Tiruneh-Getachew-Resume.pdf",
  pdfSizeLabel: "",
  ctaHeading: "Want to inspect the complete CV?",
  ctaDescription:
    "Click Preview Resume to render the full document directly inside this page, or grab a downloadable copy.",
  previewButtonLabel: "Preview Resume",
  hidePreviewButtonLabel: "Hide Preview",
  downloadButtonLabel: "Download PDF",
  emptyNotice:
    "No resume PDF is attached yet. Click the file icon above to upload your PDF.",
};
