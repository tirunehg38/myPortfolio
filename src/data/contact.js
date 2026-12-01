/**
 * Contact section copy and delivery configuration.
 *
 * To enable direct form submissions:
 * - Set `formEndpoint` to your API route or form service URL (e.g. Formspree/Web3Forms), OR
 * - Set `email` in `src/data/profile.js` (or here) to open a pre-filled `mailto:` draft.
 */

export const contactSectionMeta = {
  eyebrow: "GET IN TOUCH",
  title: "Let's",
  accentTitle: "Collaborate",
  description:
    "Have an innovative project in mind or want to discuss full-stack engineering? Let's build something extraordinary together.",
};

export const contactConfig = {
  email: "",
  formEndpoint: "",
  namePlaceholder: "Tiruneh G",
  emailPlaceholder: "tiruneh@company.com",
  subjectPlaceholder: "Collaboration / Project Inquiry",
  messagePlaceholder: "Tell me about your ideas or inquiry...",
  submitLabel: "Send Message",
  sendingLabel: "Sending...",
};
