/**
 * Crisp inline SVG brand/technology icons for skill pills and competency cards.
 * Any unrecognized key falls back to a clean code-brackets icon so newly added
 * entries in `src/data/skills.js` always render cleanly.
 */
export default function TechIcon({ iconKey, className = "h-5 w-5" }) {
  switch (iconKey) {
    case "html":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none">
          <path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3Z" fill="#E34F26" />
          <path d="M12 4.5v15l5.1-1.4L18.3 4.5H12Z" fill="#EF652A" />
          <path
            d="M7.8 8h8.4l-.2 2H10l.2 2.2h5.6l-.5 4.8-3.3.9-3.3-.9-.2-2.4h2l.1 1 1.4.4 1.4-.4.2-1.8H8.4L7.8 8Z"
            fill="#fff"
          />
        </svg>
      );

    case "css":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none">
          <path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3Z" fill="#1572B6" />
          <path d="M12 4.5v15l5.1-1.4L18.3 4.5H12Z" fill="#33A9DC" />
          <path
            d="M7.8 8h8.4l-.2 2H9.9l.2 2h5.7l-.5 5-3.3.9-3.3-.9-.2-2.4h2l.1 1 1.4.4 1.4-.4.2-1.8H8.2L8 10.2h3.9l-4.1-.2V8Z"
            fill="#fff"
          />
        </svg>
      );

    case "javascript":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="#F7DF1E" />
          <path
            d="M11.2 16.9c0 1.4-.8 2.1-2.1 2.1-.9 0-1.6-.4-2-1.1l1.1-.7c.2.4.4.7.9.7.4 0 .7-.2.7-.9v-4.8h1.4v4.7Zm5.9-.3c0 1.5-1 2.4-2.6 2.4-1.3 0-2.2-.6-2.7-1.5l1.1-.7c.3.6.8.9 1.6.9.7 0 1.2-.3 1.2-.8 0-.5-.4-.8-1.3-1.1l-.5-.2c-1.3-.5-2-1.1-2-2.4 0-1.3 1-2.2 2.4-2.2 1.1 0 1.9.4 2.4 1.3l-1.1.7c-.3-.5-.7-.7-1.2-.7-.6 0-.9.3-.9.7 0 .5.3.7 1.2 1.1l.5.2c1.5.5 2 1.2 2 2.3Z"
            fill="#17161e"
          />
        </svg>
      );

    case "react":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            stroke="#61DAFB"
            strokeWidth="1.4"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            stroke="#61DAFB"
            strokeWidth="1.4"
            transform="rotate(120 12 12)"
          />
        </svg>
      );

    case "tailwindcss":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none">
          <path
            d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4-1-1-2.1-2.1-4.6-2.1ZM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4-1-1-2.1-2.1-4.6-2.1Z"
            fill="#38BDF8"
          />
        </svg>
      );

    case "bootstrap":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none">
          <rect x="2.5" y="3.5" width="19" height="17" rx="4" fill="#7952B3" />
          <path
            d="M9 7.5h3.7c1.6 0 2.6.8 2.6 2.1 0 .9-.5 1.6-1.3 1.9v.1c1 .2 1.7 1 1.7 2.1 0 1.5-1.1 2.4-2.9 2.4H9V7.5Zm1.9 3.6h1.6c.7 0 1.1-.4 1.1-1s-.4-.9-1.1-.9h-1.6v1.9Zm0 3.5h1.8c.8 0 1.2-.4 1.2-1.1 0-.7-.4-1.1-1.3-1.1h-1.7v2.2Z"
            fill="#fff"
          />
        </svg>
      );

    case "nodejs":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none">
          <path
            d="M12 2.4 20 7v10l-8 4.6L4 17V7l8-4.6Z"
            fill="#5FA04E"
          />
          <path
            d="M12 6.8v10.4M7.8 9.2l4.2 2.4 4.2-2.4"
            stroke="#17161e"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.45"
          />
        </svg>
      );

    case "express":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none">
          <rect
            x="2.5"
            y="4"
            width="19"
            height="16"
            rx="4"
            fill="#2b2a36"
            stroke="#e2e8f0"
            strokeOpacity="0.35"
          />
          <path
            d="M6.5 14.5c0-2 1.2-3.5 2.8-3.5 1.5 0 2.6 1.2 2.6 3.1v.5H8c.2.9.8 1.4 1.7 1.4.6 0 1.1-.2 1.5-.6l.8.9c-.6.6-1.4.9-2.4.9-1.9 0-3.1-1.2-3.1-2.7Zm1.6-.9h2.3c-.1-.8-.5-1.3-1.1-1.3-.6 0-1.1.5-1.2 1.3Zm5.2-2.4h1.6l1 1.6 1-1.6h1.6l-1.7 2.6 1.8 2.8H17l-1.1-1.7-1.1 1.7h-1.6l1.8-2.8-1.7-2.6Z"
            fill="#f5f5f8"
          />
        </svg>
      );

    case "mysql":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none">
          <ellipse cx="12" cy="6.5" rx="7" ry="2.8" stroke="#00758F" strokeWidth="1.8" />
          <path
            d="M5 6.5v5c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-5"
            stroke="#F29111"
            strokeWidth="1.8"
          />
          <path
            d="M5 11.5v5c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-5"
            stroke="#00758F"
            strokeWidth="1.8"
          />
        </svg>
      );

    case "postgresql":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none">
          <path
            d="M12 3.5c-4.2 0-7.2 2.7-7.2 6.6 0 2.5 1.1 4.8 2.9 6.1l1.2-4.2c.6-2.1 1.7-3.2 3.1-3.2 1.4 0 2.5 1.1 3.1 3.2l1.2 4.2c1.8-1.3 2.9-3.6 2.9-6.1 0-3.9-3-6.6-7.2-6.6Z"
            fill="#336791"
          />
          <path
            d="M10.2 12.2c0 2.4.7 5.5 1.8 7.8.4.7 1.3.7 1.7 0 .6-1.2 1.1-2.8 1.4-4.5"
            stroke="#7eb3e0"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="9.8" cy="8.2" r="0.9" fill="#fff" />
          <circle cx="14.2" cy="8.2" r="0.9" fill="#fff" />
        </svg>
      );

    case "mongodb":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none">
          <path
            d="M12 2.6c2.8 3.2 5.2 6.5 5.2 10.2 0 3.4-2 6-5.2 7.4-3.2-1.4-5.2-4-5.2-7.4 0-3.7 2.4-7 5.2-10.2Z"
            fill="#47A248"
          />
          <path d="M12 5.5v16" stroke="#c8f5c9" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );

    case "java":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none">
          <path
            d="M7 12h9.5v3.2a4.5 4.5 0 0 1-4.5 4.5h-.5A4.5 4.5 0 0 1 7 15.2V12Z"
            stroke="#F89820"
            strokeWidth="1.8"
          />
          <path
            d="M16.5 13h1.3a1.7 1.7 0 0 1 0 3.4h-1.3"
            stroke="#F89820"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M10 9c0-1.1 1-1.6 1-2.7M13.5 9c0-1.1 1-1.6 1-2.7"
            stroke="#5382A1"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case "cpp":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none">
          <path d="M12 2.5 20.2 7.2v9.6L12 21.5l-8.2-4.7V7.2L12 2.5Z" fill="#00599C" />
          <path
            d="M12.6 14.5a3.2 3.2 0 1 1 0-5"
            stroke="#fff"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M14.5 12h2.2m-1.1-1.1v2.2m2.2-1.1H20m-1.1-1.1v2.2"
            stroke="#fff"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );

    default:
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className={className}
          fill="none"
          stroke="#f8d49a"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m8 9-3 3 3 3M16 9l3 3-3 3M13 6l-2 12" />
        </svg>
      );
  }
}
