import { Cpu, Layers, ShieldCheck, Terminal } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  FadeUp,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";
import { profileData } from "@/data/profile";
import type { FocusArea } from "@/types/portfolio";

const iconMap: Record<FocusArea["icon"], typeof Cpu> = {
  cpu: Cpu,
  layers: Layers,
  shield: ShieldCheck,
  terminal: Terminal,
};

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-16 border-b border-slate-400/12 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          eyebrow="About"
          title="Applied AI/ML engineering built on measurable rigor."
          description={profileData.aboutIntro}
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <FadeUp className="space-y-4 lg:col-span-5">
            {profileData.aboutDetails.map((paragraph) => (
              <p
                key={paragraph}
                className="text-sm leading-relaxed text-[#94A3B8] sm:text-base"
              >
                {paragraph}
              </p>
            ))}

            <div className="surface-elevated mt-6 rounded-xl p-4">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">
                Engineering Standard
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">
                Every system in this portfolio separates training from test
                distributions, documents empirical limitations honestly, and
                pairs models with automated test suites.
              </p>
            </div>
          </FadeUp>

          <StaggerContainer className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {profileData.focusAreas.map((area) => {
              const Icon = iconMap[area.icon];
              return (
                <StaggerItem key={area.title}>
                  <div className="surface-card flex h-full flex-col rounded-xl p-5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#38BDF8]/25 bg-[#38BDF8]/10 text-[#38BDF8]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="mt-4 font-[family-name:var(--font-display)] text-base font-semibold text-[#F8FAFC]">
                      {area.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#94A3B8] sm:text-sm">
                      {area.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
