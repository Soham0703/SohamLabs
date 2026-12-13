import { StaggerContainer, StaggerItem } from "@/components/ui/MotionPrimitives";
import type { ProjectMetric } from "@/types/portfolio";

export function MetricsGrid({ metrics }: { metrics: ProjectMetric[] }) {
  if (metrics.length === 0) return null;

  return (
    <StaggerContainer className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric) => (
        <StaggerItem key={metric.label}>
          <div className="surface-card flex h-full flex-col justify-between rounded-xl p-5">
            <div className="font-mono text-xs uppercase tracking-wider text-[#64748B]">
              {metric.label}
            </div>
            <div className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold text-[#10B981] sm:text-3xl">
              {metric.value}
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
              {metric.context}
            </p>
          </div>
        </StaggerItem>
      ))}
    </StaggerContainer>
  );
}
