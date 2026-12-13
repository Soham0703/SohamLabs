import { cn } from "@/lib/utils";

interface TechBadgeProps {
  label: string;
  variant?: "default" | "accent" | "subtle";
  className?: string;
}

export function TechBadge({
  label,
  variant = "default",
  className,
}: TechBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2.5 py-1 font-mono text-xs transition-colors",
        variant === "default" &&
          "border border-slate-400/15 bg-[#111829] text-[#94A3B8] hover:border-[#38BDF8]/40 hover:text-[#F8FAFC]",
        variant === "accent" &&
          "border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8]",
        variant === "subtle" &&
          "border border-slate-400/10 bg-[#0C111E] text-[#64748B]",
        className
      )}
    >
      {label}
    </span>
  );
}
