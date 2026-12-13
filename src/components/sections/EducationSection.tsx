import { GraduationCap, Award, BookOpen, Calendar, MapPin } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeUp } from "@/components/ui/MotionPrimitives";
import { TechBadge } from "@/components/ui/TechBadge";
import { educationData } from "@/data/education";

export function EducationSection() {
  return (
    <section
      id="education"
      className="scroll-mt-16 border-b border-slate-400/12 bg-[#0C111E]/35 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05"
          eyebrow="Education"
          title="Academic foundation."
          description="Undergraduate Computer Engineering program and academic details."
        />

        <div className="space-y-6">
          {educationData.map((edu) => {
            const hasCoursework = edu.coursework.length > 0;
            const hasCredentials =
              edu.certifications.length > 0 || edu.achievements.length > 0;

            return (
              <FadeUp key={edu.id}>
                <div className="surface-card relative rounded-2xl p-6 sm:p-8">
                  <div className="flex flex-col justify-between gap-4 border-b border-slate-400/12 pb-6 sm:flex-row sm:items-start">
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8]">
                        <GraduationCap className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#F8FAFC] sm:text-xl">
                          {edu.degree}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-[#94A3B8]">
                          {edu.institution}
                        </p>
                        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-[#64748B]">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="h-3.5 w-3.5 text-[#38BDF8]" />
                            <span>{edu.period}</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5 text-[#38BDF8]" />
                            <span>{edu.location}</span>
                          </span>
                        </div>
                      </div>
                    </div>

                    <span
                      className={`inline-flex shrink-0 items-center rounded-full px-3 py-1 font-mono text-[11px] ${
                        edu.isPlaceholder
                          ? "border border-amber-400/30 bg-amber-400/10 text-amber-300"
                          : "border border-[#10B981]/30 bg-[#10B981]/10 text-[#10B981]"
                      }`}
                    >
                      {edu.status}
                    </span>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-[#94A3B8]">
                    {edu.summary}
                  </p>

                  {hasCoursework || hasCredentials ? (
                    <div className="mt-6 grid gap-6 md:grid-cols-2">
                      {hasCoursework ? (
                        <div>
                          <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#F8FAFC]">
                            <BookOpen className="h-3.5 w-3.5 text-[#38BDF8]" />
                            <span>Relevant Coursework</span>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {edu.coursework.map((course) => (
                              <TechBadge key={course} label={course} />
                            ))}
                          </div>
                        </div>
                      ) : null}

                      {hasCredentials ? (
                        <div>
                          <div className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#F8FAFC]">
                            <Award className="h-3.5 w-3.5 text-[#818CF8]" />
                            <span>Certifications & Achievements</span>
                          </div>
                          <ul className="space-y-1.5 text-xs leading-relaxed text-[#94A3B8]">
                            {edu.certifications.map((cert) => (
                              <li key={cert}>• {cert}</li>
                            ))}
                            {edu.achievements.map((item) => (
                              <li key={item}>• {item}</li>
                            ))}
                          </ul>
                        </div>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
