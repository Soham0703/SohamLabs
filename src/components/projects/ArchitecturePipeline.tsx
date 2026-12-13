import { ArrowRight, CheckCircle2 } from "lucide-react";
import { StaggerContainer, StaggerItem } from "@/components/ui/MotionPrimitives";
import type { ArchitectureStage } from "@/types/portfolio";

export function ArchitecturePipeline({
  stages,
}: {
  stages: ArchitectureStage[];
}) {
  return (
    <StaggerContainer className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {stages.map((stage, idx) => (
        <StaggerItem key={stage.step} className="relative">
          <div className="surface-card flex h-full flex-col rounded-xl p-5">
            <div className="flex items-center justify-between">
              <span className="rounded border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-2 py-0.5 font-mono text-xs text-[#38BDF8]">
                STAGE {stage.step}
              </span>
              {idx < stages.length - 1 ? (
                <ArrowRight
                  aria-hidden="true"
                  className="hidden h-4 w-4 text-[#64748B] xl:block"
                />
              ) : null}
            </div>

            <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-semibold text-[#F8FAFC]">
              {stage.title}
            </h3>
            <p className="mt-1 font-mono text-xs text-[#818CF8]">
              {stage.component}
            </p>

            <ul className="mt-4 space-y-2 border-t border-slate-400/12 pt-3.5 text-xs leading-relaxed text-[#94A3B8]">
              {stage.details.map((detail) => (
                <li key={detail} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#38BDF8]/80" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </StaggerItem>
      ))}
    </StaggerContainer>
  );
}
