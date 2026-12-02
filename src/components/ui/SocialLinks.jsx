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
      {links.map((item) => {
        const url = item.href || item.url;
        return (
          <li key={item.id || url}>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium text-[#b4b3c0] transition-colors hover:text-[#f8d49a]"
            >
              {item.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
