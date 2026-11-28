import { cn } from "../../lib/cn";

export default function SocialLinks({ links = [], className }) {
  if (!links.length) {
    return null;
  }

  return (
    <ul
      aria-label="Social links"
      className={cn("flex flex-wrap items-center gap-4", className)}
    >
      {links.map(({ label, href }) => (
        <li key={href}>
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-medium text-slate-600 transition-colors hover:text-blue-600"
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
