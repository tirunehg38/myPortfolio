import { cn } from "../../lib/cn";

export default function SectionHeading({
  eyebrow,
  title,
  accentTitle,
  description,
  centered = true,
  className,
}) {
  return (
    <div className={cn(centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl", className)}>
      {eyebrow && (
        <p className="inline-flex items-center rounded-full border border-[#d88278]/30 bg-[#a65555]/15 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#d9a49c]">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-4 text-[1.75rem] font-extrabold tracking-tight text-[#f5f5f8] sm:text-4xl lg:text-5xl">
        {title}
        {accentTitle && (
          <>
            {" "}
            <span className="text-[#f8d49a]">{accentTitle}</span>
          </>
        )}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-[#a8a7b5]">
          {description}
        </p>
      )}
    </div>
  );
}
