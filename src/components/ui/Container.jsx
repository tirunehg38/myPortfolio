import { cn } from "../../lib/cn";

export default function Container({
  as = "div",
  children,
  className,
  ...props
}) {
  const Tag = as;

  return (
    <Tag
      className={cn("mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8", className)}
      {...props}
    >
      {children}
    </Tag>
  );
}
