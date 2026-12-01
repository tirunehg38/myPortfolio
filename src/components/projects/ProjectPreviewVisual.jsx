import {
  Bike,
  Calculator,
  IdCard,
  Landmark,
  ShieldCheck,
  ShoppingBag,
  Terminal,
  Utensils,
} from "lucide-react";

const THEME_CONFIG = {
  campus: {
    backdrop:
      "bg-[radial-gradient(circle_at_50%_30%,rgba(124,58,237,0.28),rgba(13,16,32,0.96)_72%)]",
    gridTint: "rgba(167,139,250,0.16)",
    emblemBorder: "border-violet-300/35",
    emblemBg: "from-[#1e1b4b]/90 to-[#0f172a]/95",
    emblemGlow: "shadow-[0_14px_34px_rgba(0,0,0,0.6),0_0_28px_rgba(139,92,246,0.26)]",
    iconColor: "text-violet-200",
    PrimaryIcon: IdCard,
    SecondaryIcon: ShieldCheck,
    tag: "React • Express • MySQL",
  },
  food: {
    backdrop:
      "bg-[radial-gradient(circle_at_55%_30%,rgba(248,212,154,0.22),rgba(18,16,30,0.96)_72%)]",
    gridTint: "rgba(248,212,154,0.12)",
    emblemBorder: "border-[#f8d49a]/40",
    emblemBg: "from-[#2d2128]/90 to-[#141320]/95",
    emblemGlow: "shadow-[0_14px_34px_rgba(0,0,0,0.6),0_0_28px_rgba(248,212,154,0.2)]",
    iconColor: "text-[#f8d49a]",
    PrimaryIcon: Bike,
    SecondaryIcon: Utensils,
    tag: "React • JavaScript • Tailwind",
  },
  ecommerce: {
    backdrop:
      "bg-[radial-gradient(circle_at_50%_30%,rgba(99,102,241,0.3),rgba(13,15,30,0.97)_72%)]",
    gridTint: "rgba(129,140,248,0.15)",
    emblemBorder: "border-indigo-300/35",
    emblemBg: "from-[#1e2652]/90 to-[#11152c]/95",
    emblemGlow: "shadow-[0_14px_34px_rgba(0,0,0,0.6),0_0_28px_rgba(99,102,241,0.28)]",
    iconColor: "text-indigo-200",
    PrimaryIcon: ShoppingBag,
    SecondaryIcon: null,
    tag: "CodeAlpha Internship",
  },
  calculator: {
    backdrop:
      "bg-[radial-gradient(circle_at_50%_30%,rgba(168,85,247,0.24),rgba(15,15,28,0.97)_74%)]",
    gridTint: "rgba(248,212,154,0.1)",
    emblemBorder: "border-[#f8d49a]/35",
    emblemBg: "from-[#232038]/90 to-[#131220]/95",
    emblemGlow: "shadow-[0_14px_34px_rgba(0,0,0,0.6),0_0_24px_rgba(168,85,247,0.22)]",
    iconColor: "text-[#f8d49a]",
    PrimaryIcon: Calculator,
    SecondaryIcon: null,
    tag: "HTML • CSS",
  },
  bank: {
    backdrop:
      "bg-[radial-gradient(circle_at_50%_30%,rgba(139,92,246,0.22),rgba(12,15,24,0.98)_74%)]",
    gridTint: "rgba(248,212,154,0.1)",
    emblemBorder: "border-[#f8d49a]/35",
    emblemBg: "from-[#1b2234]/95 to-[#101420]/98",
    emblemGlow: "shadow-[0_14px_34px_rgba(0,0,0,0.6),0_0_24px_rgba(139,92,246,0.2)]",
    iconColor: "text-[#f8d49a]",
    PrimaryIcon: Landmark,
    SecondaryIcon: Terminal,
    tag: "C++ • Data Structures • MySQL",
  },
};

export default function ProjectPreviewVisual({ theme = "campus" }) {
  const cfg = THEME_CONFIG[theme] ?? THEME_CONFIG.campus;
  const { PrimaryIcon, SecondaryIcon } = cfg;

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden ${cfg.backdrop}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage: `linear-gradient(to right, ${cfg.gridTint} 1px, transparent 1px), linear-gradient(to bottom, ${cfg.gridTint} 1px, transparent 1px)`,
          backgroundSize: "22px 22px",
        }}
      />

      <div className="relative flex items-center gap-3">
        <div
          className={`flex h-20 w-20 items-center justify-center rounded-2xl border bg-gradient-to-b ${cfg.emblemBorder} ${cfg.emblemBg} ${cfg.emblemGlow} ${cfg.iconColor}`}
        >
          <PrimaryIcon className="h-9 w-9" />
        </div>

        {SecondaryIcon && (
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#d4d3e0] backdrop-blur-md">
            <SecondaryIcon className="h-5 w-5" />
          </div>
        )}
      </div>

      <span className="absolute bottom-2.5 right-3 rounded-full border border-white/12 bg-[#0d0e1a]/80 px-2.5 py-0.5 font-mono text-[9px] font-medium text-[#d4d3e0] backdrop-blur-md">
        {cfg.tag}
      </span>
    </div>
  );
}
