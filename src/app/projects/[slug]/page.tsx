import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Database,
  FlaskConical,
  Layers,
  Scale,
  Server,
  AlertTriangle,
  LayoutGrid,
} from "lucide-react";
import {
  getAdjacentProjects,
  getProjectBySlug,
  projectsData,
} from "@/data/projects";
import { ProjectDetailHero } from "@/components/projects/ProjectDetailHero";
import { SentinelAILab } from "@/components/projects/SentinelAILab";
import { MetricsGrid } from "@/components/projects/MetricsGrid";
import { ArchitecturePipeline } from "@/components/projects/ArchitecturePipeline";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeUp } from "@/components/ui/MotionPrimitives";

export function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} — ${project.subtitle}`,
    description: project.problemStatement,
    openGraph: {
      title: `${project.title} | SohamLabs Case Study`,
      description: project.implementationSummary,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { previous, next } = getAdjacentProjects(project.slug);

  const deepDiveBlocks = [
    {
      title: "1. Problem & Business Context",
      content: project.deepDive.businessContext,
      icon: Layers,
    },
    {
      title: "2. Dataset & Data Processing",
      content: project.deepDive.datasetAndProcessing,
      icon: Database,
    },
    {
      title: "3. Feature Engineering & Representations",
      content: project.deepDive.featureEngineering,
      icon: Cpu,
    },
    {
      title: "4. Model Architecture & Training",
      content: project.deepDive.modelArchitecture,
      icon: FlaskConical,
    },
    {
      title: "5. Evaluation Methodology",
      content: project.deepDive.evaluationMethodology,
      icon: CheckCircle2,
    },
    {
      title: "6. Engineering Decisions & Trade-offs",
      content: project.deepDive.engineeringTradeoffs,
      icon: Scale,
    },
    {
      title: "7. Deployment & Application Stack",
      content: project.deepDive.deploymentStack,
      icon: Server,
    },
  ];

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ProjectDetailHero project={project} />

        {project.slug === "sentinelai" ? (
          <section
            id="live-lab"
            className="scroll-mt-16 border-b border-slate-400/12 py-14"
          >
            <SectionHeader
              index="00"
              eyebrow="Live Inference Lab"
              title="Interactive fraud risk simulator."
              description="Send synthetic demo transactions to the live SentinelAI backend on Render to inspect ensemble risk scores, heuristic rules, and TreeSHAP explanations."
            />
            <SentinelAILab />
          </section>
        ) : null}

        {/* Quantitative Metrics */}
        <section className="border-b border-slate-400/12 py-14">
          <SectionHeader
            index="01"
            eyebrow="Evaluation"
            title="Verified benchmark metrics."
            description={project.testSummary}
          />
          <MetricsGrid metrics={project.metrics} />
        </section>

        {/* Architecture Pipeline */}
        <section className="border-b border-slate-400/12 py-14">
          <SectionHeader
            index="02"
            eyebrow="System Architecture"
            title="End-to-end execution pipeline."
            description="Stages derived directly from the repository implementation."
          />
          <ArchitecturePipeline stages={project.architectureStages} />
        </section>

        {/* Technical Deep Dive */}
        <section className="border-b border-slate-400/12 py-14">
          <SectionHeader
            index="03"
            eyebrow="Technical Deep Dive"
            title="Design, methodology & trade-offs."
          />

          <div className="grid gap-5 md:grid-cols-2">
            {deepDiveBlocks.map((block) => {
              const Icon = block.icon;
              return (
                <FadeUp key={block.title}>
                  <div className="surface-card flex h-full flex-col rounded-2xl p-6">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#38BDF8]/25 bg-[#38BDF8]/10 text-[#38BDF8]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-[#F8FAFC]">
                        {block.title}
                      </h3>
                    </div>
                    <p className="mt-3.5 text-sm leading-relaxed text-[#94A3B8]">
                      {block.content}
                    </p>
                  </div>
                </FadeUp>
              );
            })}

            {/* Limitations & Future Work */}
            <FadeUp>
              <div className="surface-card flex h-full flex-col rounded-2xl p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-amber-400/25 bg-amber-400/10 text-amber-300">
                    <AlertTriangle className="h-4 w-4" />
                  </div>
                  <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-[#F8FAFC]">
                    8. Limitations & Future Improvements
                  </h3>
                </div>
                <ul className="mt-3.5 mb-5 space-y-2 text-sm leading-relaxed text-[#94A3B8]">
                  {project.deepDive.limitationsAndFuture.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
                <div className="mt-auto border-t border-slate-400/12 pt-4 font-mono text-xs text-[#64748B]">
                  Recommended Cloud Host:{" "}
                  <span className="text-[#38BDF8]">
                    {project.recommendedPlatform}
                  </span>
                </div>
              </div>
            </FadeUp>
          </div>
        </section>

        {/* Project Navigation */}
        <nav
          aria-label="Project Case Study Navigation"
          className="pt-12"
        >
          <div className="grid gap-4 sm:grid-cols-3">
            <Link
              href={`/projects/${previous.slug}`}
              className="surface-card group flex flex-col justify-between rounded-xl p-5"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#64748B] group-hover:text-[#38BDF8]">
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Previous Project</span>
              </span>
              <span className="mt-2 font-[family-name:var(--font-display)] text-base font-semibold text-[#F8FAFC]">
                {previous.title}
              </span>
              <span className="mt-0.5 text-xs text-[#94A3B8]">
                {previous.domain}
              </span>
            </Link>

            <Link
              href="/#projects"
              className="surface-card group flex flex-col items-center justify-center rounded-xl p-5 text-center"
            >
              <LayoutGrid className="h-5 w-5 text-[#38BDF8]" />
              <span className="mt-2 font-mono text-xs font-medium text-[#F8FAFC] group-hover:text-[#38BDF8]">
                Back to All Projects
              </span>
            </Link>

            <Link
              href={`/projects/${next.slug}`}
              className="surface-card group flex flex-col items-end justify-between rounded-xl p-5 text-right"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#64748B] group-hover:text-[#38BDF8]">
                <span>Next Project</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
              <span className="mt-2 font-[family-name:var(--font-display)] text-base font-semibold text-[#F8FAFC]">
                {next.title}
              </span>
              <span className="mt-0.5 text-xs text-[#94A3B8]">
                {next.domain}
              </span>
            </Link>
          </div>
        </nav>
      </div>
    </div>
  );
}
