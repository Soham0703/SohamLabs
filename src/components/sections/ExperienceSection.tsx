import { Briefcase, Calendar, Globe, CheckCircle2 } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeUp } from "@/components/ui/MotionPrimitives";
import { TechBadge } from "@/components/ui/TechBadge";
import { experienceData } from "@/data/experience";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-16 border-b border-slate-400/12 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="04"
          eyebrow="Experience"
          title="Internship & practical ML delivery."
          description="Applied Python and machine learning internship work delivering supervised models."
        />

        <div className="space-y-6">
          {experienceData.map((exp) => (
            <FadeUp key={exp.id}>
              <div className="surface-card rounded-2xl p-6 sm:p-8">
                <div className="flex flex-col justify-between gap-4 border-b border-slate-400/12 pb-6 sm:flex-row sm:items-start">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8]">
                      <Briefcase className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#F8FAFC] sm:text-xl">
                        {exp.role}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#94A3B8]">
                        {exp.organization}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-[#64748B]">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-[#38BDF8]" />
                          <span>{exp.period}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Globe className="h-3.5 w-3.5 text-[#38BDF8]" />
                          <span>{exp.mode}</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  <span className="inline-flex shrink-0 items-center rounded-full border border-[#818CF8]/30 bg-[#818CF8]/10 px-3 py-1 font-mono text-[11px] text-[#818CF8]">
                    Internship
                  </span>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#94A3B8]">
                  {exp.summary}
                </p>

                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#94A3B8]">
                  {exp.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {exp.outcomes.length > 0 ? (
                  <div className="mt-6 grid gap-3.5 sm:grid-cols-3">
                    {exp.outcomes.map((outcome) => (
                      <div
                        key={outcome.project}
                        className="rounded-xl border border-slate-400/12 bg-[#06080F]/70 p-4"
                      >
                        <div className="font-mono text-[11px] text-[#64748B]">
                          {outcome.project}
                        </div>
                        <div className="mt-1 font-[family-name:var(--font-display)] text-base font-semibold text-[#10B981]">
                          {outcome.result}
                        </div>
                        <div className="mt-0.5 text-xs text-[#94A3B8]">
                          {outcome.detail}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : null}

                <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-400/12 pt-5">
                  {exp.technologies.map((tech) => (
                    <TechBadge key={tech} label={tech} />
                  ))}
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
