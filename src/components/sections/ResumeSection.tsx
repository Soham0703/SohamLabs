import {
  CheckCircle2,
  Download,
  ExternalLink,
  FileWarning,
  FileText,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeUp } from "@/components/ui/MotionPrimitives";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { profileData } from "@/data/profile";

export function ResumeSection({
  resumeAvailable,
}: {
  resumeAvailable: boolean;
}) {
  return (
    <section
      id="resume"
      className="scroll-mt-16 border-b border-slate-400/12 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="06"
          eyebrow="Resume"
          title="Recruiter summary & curriculum vitae."
          description="Concise engineering overview with direct PDF access once uploaded."
        />

        <FadeUp>
          <div className="surface-card relative overflow-hidden rounded-2xl p-6 sm:p-8 lg:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.1),transparent_70%)]"
            />

            <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 font-mono text-xs text-[#38BDF8]">
                  <FileText className="h-4 w-4" />
                  <span>{profileData.resumeFileName}</span>
                </div>

                <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl font-semibold text-[#F8FAFC] sm:text-2xl">
                  Core AI/ML Engineering Qualifications
                </h3>

                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#94A3B8]">
                  {profileData.qualificationSummary.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-3 lg:col-span-4">
                {resumeAvailable ? (
                  <>
                    <MagneticButton
                      href={profileData.resumePublicPath}
                      download={profileData.resumeFileName}
                      variant="primary"
                      className="w-full py-3"
                    >
                      <Download className="h-4 w-4" />
                      <span>Download Resume (PDF)</span>
                    </MagneticButton>
                    <MagneticButton
                      href={profileData.resumePublicPath}
                      external
                      variant="secondary"
                      className="w-full py-3"
                    >
                      <ExternalLink className="h-4 w-4 text-[#38BDF8]" />
                      <span>View PDF in New Tab</span>
                    </MagneticButton>
                  </>
                ) : (
                  <div className="rounded-xl border border-amber-400/25 bg-[#06080F]/80 p-4">
                    <div className="flex items-center gap-2 font-mono text-xs font-medium text-amber-300">
                      <FileWarning className="h-4 w-4 shrink-0" />
                      <span>Resume PDF Not Added Yet</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
                      Place your file at{" "}
                      <code className="rounded bg-[#111829] px-1.5 py-0.5 font-mono text-[11px] text-[#38BDF8]">
                        public/resume/Soham_Resume.pdf
                      </code>{" "}
                      to activate direct PDF download and preview automatically.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
