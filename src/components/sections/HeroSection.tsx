"use client";

import { motion } from "framer-motion";
import {
  ArrowDownRight,
  Download,
  FileText,
  MapPin,
  Sparkles,
} from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { profileData } from "@/data/profile";
import { defaultTransition, NEURAL_EASE } from "@/lib/motion";

export function HeroSection({ resumeAvailable }: { resumeAvailable: boolean }) {
  return (
    <section
      id="hero"
      className="relative scroll-mt-16 overflow-hidden border-b border-slate-400/12 pt-14 pb-18 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28"
    >
      {/* Subtle neural grid and restrained radial spotlight */}
      <div
        aria-hidden="true"
        className="neural-grid-bg pointer-events-none absolute inset-0 opacity-65"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[440px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.12),rgba(129,140,248,0.05)_45%,transparent_75%)] blur-2xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={defaultTransition}
          className="max-w-3xl"
        >
          {/* Status / Brand Pill */}
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/30 bg-[#0C111E]/90 px-3.5 py-1 font-mono text-xs text-[#38BDF8]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                {profileData.ownerName} {"//"} {profileData.roleTitle}
              </span>
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-400/20 bg-[#0C111E]/85 px-3 py-1 font-mono text-xs text-[#94A3B8]">
              <MapPin className="h-3 w-3 text-[#38BDF8]" />
              <span>{profileData.location}</span>
            </span>

            {profileData.isAvailable && profileData.availabilityText ? (
              <span className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-3 py-1 font-mono text-xs text-[#10B981]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                <span>{profileData.availabilityText}</span>
              </span>
            ) : null}
          </div>

          <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
            {profileData.headline}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
            {profileData.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <MagneticButton href="/#projects" variant="primary">
              <span>Explore Featured Projects</span>
              <ArrowDownRight className="h-4 w-4" />
            </MagneticButton>

            {resumeAvailable ? (
              <MagneticButton
                href={profileData.resumePublicPath}
                download={profileData.resumeFileName}
                variant="secondary"
              >
                <Download className="h-4 w-4 text-[#38BDF8]" />
                <span>Download Resume</span>
              </MagneticButton>
            ) : (
              <MagneticButton href="/#resume" variant="secondary">
                <FileText className="h-4 w-4 text-[#38BDF8]" />
                <span>Resume Overview</span>
              </MagneticButton>
            )}
          </div>
        </motion.div>

        {/* Engineering highlights strip */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.14, ease: NEURAL_EASE }}
          className="mt-14 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {profileData.heroHighlights.map((item, idx) => (
            <div
              key={item.label}
              className="surface-card rounded-xl bg-[#0C111E]/90 p-4 backdrop-blur-sm"
            >
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[#64748B]">
                <span>{item.label}</span>
                <span className="text-[#38BDF8]">0{idx + 1}</span>
              </div>
              <div className="mt-2 font-[family-name:var(--font-display)] text-lg font-semibold text-[#F8FAFC]">
                {item.value}
              </div>
              <p className="mt-1 text-xs text-[#94A3B8]">{item.detail}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
