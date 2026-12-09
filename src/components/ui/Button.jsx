import { cn } from "../../lib/cn";

const VARIANT_CLASSES = {
  primary:
    "btn-hover-glow-gold bg-[#f8d49a] text-[#17161e] border border-[#f8d49a] shadow-[0_8px_24px_rgba(248,212,154,0.22)]",
  secondary:
    "btn-hover-glow-dark bg-[#223243] text-[#f1f5f9] border border-[#364d64] shadow-[0_4px_18px_rgba(0,0,0,0.25)]",
  ghost:
    "btn-hover-glow-dark bg-transparent text-[#b4b3c0] border border-transparent",
};

const SIZE_CLASSES = {
  sm: "px-4 py-2 text-xs font-semibold",
  md: "px-6 py-3 text-sm font-semibold",
  lg: "px-7 py-3.5 text-base font-semibold",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  className,
  type = "button",
  ...props
}) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50",
    VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.primary,
    SIZE_CLASSES[size] ?? SIZE_CLASSES.md,
    className
  );

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
