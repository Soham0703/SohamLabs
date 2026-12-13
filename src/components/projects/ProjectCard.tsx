"use client";

import Link from "next/link";
import { ArrowRight, ExternalLink, Github, ServerOff } from "lucide-react";
import { SpotlightCard } from "@/components/ui/MotionPrimitives";
import { TechBadge } from "@/components/ui/TechBadge";
import type { ProjectItem } from "@/types/portfolio";
import { isConfiguredUrl } from "@/lib/utils";

export function ProjectCard({ project }: { project: ProjectItem }) {
  const hasGithub = isConfiguredUrl(project.githubUrl);
  const hasLiveDemo = isConfiguredUrl(project.liveDemoUrl);
  const previewMetrics = project.metrics.slice(0, 2);
  const previewTech = project.technologies.slice(0, 6);
  const extraTechCount = Math.max(
    0,
    project.technologies.length - previewTech.length
  );

  return (
    <SpotlightCard className="group flex h-full flex-col p-6 sm:p-7">
      <div className="flex h-full flex-col">
        {/* Top metadata row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-[#64748B]">
              {project.index}
            </span>
            <span className="rounded-full border border-[#818CF8]/30 bg-[#818CF8]/10 px-2.5 py-0.5 font-mono text-[11px] text-[#818CF8]">
              {project.domain}
            </span>
          </div>

          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#64748B]">
            <ServerOff className="h-3 w-3" />
            <span>{hasLiveDemo ? "Live Demo" : "Not deployed"}</span>
          </span>
        </div>

        {/* Title & subtitle */}
        <div className="mt-4">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-2 focus-visible:rounded"
          >
            <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold tracking-tight text-[#F8FAFC] transition-colors group-hover:text-[#38BDF8] sm:text-2xl">
              {project.title}
            </h3>
          </Link>
          <p className="mt-1 text-sm font-medium text-[#94A3B8]">
            {project.subtitle}
          </p>
        </div>

        {/* Problem & implementation summary */}
        <div className="mt-4 space-y-2.5 text-sm leading-relaxed">
          <p className="text-[#F8FAFC]/90">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">
              Problem:{" "}
            </span>
            {project.problemStatement}
          </p>
          <p className="text-[#94A3B8]">{project.implementationSummary}</p>
        </div>

        {/* Verified metrics */}
        {previewMetrics.length > 0 ? (
          <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-slate-400/12 bg-[#06080F]/70 p-3.5">
            {previewMetrics.map((metric) => (
              <div key={metric.label} className="min-w-0">
                <div className="font-mono text-[11px] text-[#64748B]">
                  {metric.label}
                </div>
                <div className="mt-0.5 font-[family-name:var(--font-display)] text-lg font-semibold text-[#10B981]">
                  {metric.value}
                </div>
                <div className="mt-0.5 text-[11px] leading-snug text-[#94A3B8]">
                  {metric.context}
                </div>
              </div>
            ))}
          </div>
        ) : null}

        {/* Verified technologies */}
        <div className="mt-5 mb-6 flex flex-wrap gap-1.5">
          {previewTech.map((tech) => (
            <TechBadge key={tech} label={tech} />
          ))}
          {extraTechCount > 0 ? (
            <TechBadge label={`+${extraTechCount} more`} variant="subtle" />
          ) : null}
        </div>

        {/* Action footer */}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-slate-400/12 pt-5">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#38BDF8]/10 px-3.5 py-2 font-mono text-xs font-medium text-[#38BDF8] border border-[#38BDF8]/30 transition-colors hover:bg-[#38BDF8] hover:text-[#06080F]"
          >
            <span>Case Study</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            {hasGithub ? (
              <a
                href={project.githubUrl!}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-400/20 bg-[#111829] px-3 py-2 font-mono text-xs text-[#F8FAFC] transition-colors hover:border-[#38BDF8]/40 hover:text-[#38BDF8]"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-400/10 bg-[#06080F]/60 px-2.5 py-1.5 font-mono text-[11px] text-[#64748B]">
                <Github className="h-3 w-3" />
                <span>Repo URL pending</span>
              </span>
            )}

            {hasLiveDemo ? (
              <a
                href={project.liveDemoUrl!}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#10B981]/30 bg-[#10B981]/10 px-3 py-2 font-mono text-xs text-[#10B981] transition-colors hover:bg-[#10B981]/20"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Live Demo</span>
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}
