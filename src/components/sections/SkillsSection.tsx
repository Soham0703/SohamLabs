"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TechBadge } from "@/components/ui/TechBadge";
import { skillCategories } from "@/data/skills";
import { fastTransition } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const visibleCategories =
    selectedCategory === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="skills"
      className="scroll-mt-16 border-b border-slate-400/12 bg-[#0C111E]/35 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            index="02"
            eyebrow="Technical Stack"
            title="Verified skills across ML, data & delivery."
            description="Synchronized with Soham Akre's resume and verified project implementations."
          />

          <div
            role="group"
            aria-label="Filter skill categories"
            className="mb-10 flex flex-wrap gap-2 md:mb-12"
          >
            <button
              type="button"
              aria-pressed={selectedCategory === "all"}
              onClick={() => setSelectedCategory("all")}
              className={cn(
                "rounded-lg px-3 py-1.5 font-mono text-xs transition-colors",
                selectedCategory === "all"
                  ? "border border-[#38BDF8]/40 bg-[#38BDF8]/15 text-[#38BDF8]"
                  : "border border-slate-400/15 bg-[#0C111E] text-[#94A3B8] hover:text-[#F8FAFC]"
              )}
            >
              All ({skillCategories.length})
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                aria-pressed={selectedCategory === cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={cn(
                  "rounded-lg px-3 py-1.5 font-mono text-xs transition-colors",
                  selectedCategory === cat.id
                    ? "border border-[#38BDF8]/40 bg-[#38BDF8]/15 text-[#38BDF8]"
                    : "border border-slate-400/15 bg-[#0C111E] text-[#94A3B8] hover:text-[#F8FAFC]"
                )}
              >
                {cat.title.split(" ")[0]}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category) => (
            <motion.div
              key={category.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={fastTransition}
              className="surface-card flex flex-col rounded-2xl p-6"
            >
              <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#F8FAFC]">
                {category.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">
                {category.description}
              </p>

              <div className="mt-5 space-y-2.5 border-t border-slate-400/12 pt-4">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-start justify-between gap-3 text-xs"
                  >
                    <TechBadge label={skill.name} className="shrink-0" />
                    <span className="pt-1 text-right text-[11px] leading-snug text-[#64748B]">
                      {skill.context}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
