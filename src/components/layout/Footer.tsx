import Link from "next/link";
import { Cpu, Github, Linkedin, Mail } from "lucide-react";
import { profileData } from "@/data/profile";
import { isConfiguredUrl } from "@/lib/utils";

const FOOTER_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Education", href: "/#education" },
  { label: "Resume", href: "/#resume" },
  { label: "Contact", href: "/#contact" },
];

export function Footer() {
  const year = new Date().getFullYear();
  const hasGithub = isConfiguredUrl(profileData.githubUrl);
  const hasLinkedin = isConfiguredUrl(profileData.linkedinUrl);
  const hasEmail = Boolean(profileData.email);

  return (
    <footer className="border-t border-slate-400/15 bg-[#06080F]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center lg:gap-6">
          <div className="space-y-2.5 lg:max-w-xs">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#38BDF8]/30 bg-[#0C111E] text-[#38BDF8]">
                <Cpu className="h-4 w-4" />
              </span>
              <span className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-tight text-[#F8FAFC]">
                Soham<span className="text-[#38BDF8]">Labs</span>
              </span>
            </Link>
            <p className="max-w-sm text-xs leading-relaxed text-[#94A3B8]">
              {profileData.ownerName} ({profileData.roleTitle}) — AI/ML
              engineering portfolio presenting SentinelAI, VisionGuard AI,
              NeuralSearch, and PredictIQ.
            </p>
            {profileData.isAvailable && profileData.availabilityText ? (
              <div className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-3 py-1 font-mono text-[11px] text-[#10B981]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                <span>{profileData.availabilityText}</span>
              </div>
            ) : null}
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#94A3B8] lg:flex-nowrap lg:gap-x-4 xl:gap-x-5"
          >
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="whitespace-nowrap transition-colors hover:text-[#38BDF8]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {hasGithub ? (
              <a
                href={profileData.githubUrl!}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-400/15 bg-[#0C111E] text-[#94A3B8] transition-colors hover:border-[#38BDF8]/40 hover:text-[#F8FAFC]"
              >
                <Github className="h-4 w-4" />
              </a>
            ) : null}
            {hasLinkedin ? (
              <a
                href={profileData.linkedinUrl!}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-400/15 bg-[#0C111E] text-[#94A3B8] transition-colors hover:border-[#38BDF8]/40 hover:text-[#F8FAFC]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            ) : null}
            {hasEmail ? (
              <a
                href={`mailto:${profileData.email}`}
                aria-label="Send Email"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-400/15 bg-[#0C111E] text-[#94A3B8] transition-colors hover:border-[#38BDF8]/40 hover:text-[#F8FAFC]"
              >
                <Mail className="h-4 w-4" />
              </a>
            ) : null}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-slate-400/10 pt-6 font-mono text-xs text-[#64748B] sm:flex-row sm:items-center">
          <p>
            © {year} {profileData.brandName}. Built with Next.js, TypeScript,
            Tailwind CSS & Framer Motion.
          </p>
          <p>Obsidian Neural Lab</p>
        </div>
      </div>
    </footer>
  );
}
