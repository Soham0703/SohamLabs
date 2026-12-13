import { FadeUp } from "@/components/ui/MotionPrimitives";

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <FadeUp className="mb-10 max-w-2xl md:mb-12">
      <div className="mb-3 flex items-center gap-2.5 font-mono text-xs tracking-widest uppercase text-[#38BDF8]">
        <span className="rounded border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-2 py-0.5 text-[11px]">
          {index}
        </span>
        <span className="text-[#64748B]">{"//"}</span>
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-[#F8FAFC] sm:text-3xl md:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
          {description}
        </p>
      ) : null}
    </FadeUp>
  );
}
