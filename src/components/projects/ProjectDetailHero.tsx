"use client";

import Link from "next/link";
import { ArrowLeft, ExternalLink, Github, ServerOff, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { defaultTransition } from "@/lib/motion";
import { TechBadge } from "@/components/ui/TechBadge";
import type { ProjectItem } from "@/types/portfolio";
import { isConfiguredUrl } from "@/lib/utils";

export function ProjectDetailHero({ project }: { project: ProjectItem }) {
  const hasGithub = isConfiguredUrl(project.githubUrl);
  const hasLiveDemo = isConfiguredUrl(project.liveDemoUrl);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={defaultTransition}
      className="border-b border-slate-400/15 pb-10"
    >
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 font-mono text-xs text-[#94A3B8] transition-colors hover:text-[#38BDF8]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Featured Projects</span>
      </Link>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <span className="rounded border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-2.5 py-0.5 font-mono text-xs text-[#38BDF8]">
          CASE STUDY {project.index}
        </span>
        <span className="rounded-full border border-[#818CF8]/30 bg-[#818CF8]/10 px-3 py-0.5 font-mono text-xs text-[#818CF8]">
          {project.domain}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-400/20 bg-[#0C111E] px-3 py-0.5 font-mono text-xs text-[#94A3B8]">
          <CheckCircle className="h-3 w-3 text-[#10B981]" />
          <span>{project.statusLabel}</span>
        </span>
      </div>

      <h1 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl md:text-5xl">
        {project.title}
      </h1>
      <p className="mt-2 text-lg font-medium text-[#94A3B8] sm:text-xl">
        {project.subtitle}
      </p>

      <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#F8FAFC]/90">
        {project.problemStatement}
      </p>

      {/* Action buttons */}
      <div className="mt-7 flex flex-wrap items-center gap-3">
        {hasGithub ? (
          <a
            href={project.githubUrl!}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#38BDF8] px-4 py-2.5 text-sm font-medium text-[#06080F] transition-colors hover:bg-[#5ccbfa]"
          >
            <Github className="h-4 w-4" />
            <span>View GitHub Repository</span>
          </a>
        ) : (
          <div className="inline-flex items-center gap-2 rounded-lg border border-slate-400/20 bg-[#0C111E] px-4 py-2.5 font-mono text-xs text-[#94A3B8]">
            <Github className="h-4 w-4 text-[#64748B]" />
            <span>
              GitHub link pending — configure in{" "}
              <code className="text-[#38BDF8]">src/data/projects.ts</code>
            </span>
          </div>
        )}

        {hasLiveDemo ? (
          <a
            href={project.liveDemoUrl!}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-[#10B981]/35 bg-[#10B981]/10 px-4 py-2.5 text-sm font-medium text-[#10B981] transition-colors hover:bg-[#10B981]/20"
          >
            <ExternalLink className="h-4 w-4" />
            <span>Open Live Demo</span>
          </a>
        ) : (
          <div className="inline-flex items-center gap-2 rounded-lg border border-slate-400/15 bg-[#111829] px-4 py-2.5 font-mono text-xs text-[#94A3B8]">
            <ServerOff className="h-4 w-4 text-[#64748B]" />
            <span>{project.demoStatusNote}</span>
          </div>
        )}
      </div>

      {/* Verified tech stack */}
      <div className="mt-8 flex flex-wrap gap-2">
        {project.technologies.map((tech) => (
          <TechBadge key={tech} label={tech} />
        ))}
      </div>
    </motion.div>
  );
}
