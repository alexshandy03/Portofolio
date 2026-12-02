"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, FolderKanban } from "lucide-react";
import { ScrollRevealCard } from "@/components/ScrollRevealCard";
import { useLanguage } from "@/context/LanguageContext";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { PROJECTS } from "@/data/projects";

export function ProjectsSection() {
  const { lang } = useLanguage();
  const section = PORTFOLIO_DATA[lang].projectsSection;
  const projects = PROJECTS[lang];

  return (
    <section
      id="projects"
      className="border-y border-emerald-900/10 bg-gradient-to-b from-[#f6fbf8] via-white/80 to-[#f6fbf8] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-700">
            {section.eyebrow}
          </p>
          <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            {section.title}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
            {section.subtitle}
          </p>
        </div>

        <div className="mt-7 grid gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5">
          {projects.map((project, index) => (
            <ScrollRevealCard
              key={project.slug}
              delayMs={index * 70}
              className="h-full rounded-2xl border border-emerald-900/10 bg-white/95 p-4 shadow-xs sm:p-6"
            >
              <Link
                href={`/projects/${project.slug}`}
                prefetch={true}
                className="group flex h-full flex-col justify-between rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex max-w-[calc(100%-1.5rem)] items-start gap-1.5 rounded-full bg-emerald-100 px-2.5 py-1 font-mono text-[10px] font-semibold leading-snug text-emerald-900">
                      <FolderKanban className="mt-0.5 h-3 w-3 shrink-0" />
                      <span className="break-words">{project.courseLabel}</span>
                    </span>
                    <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </div>
                  <p className="mt-3 font-mono text-[10px] font-semibold uppercase tracking-widest text-emerald-700 sm:mt-4 sm:text-[11px]">
                    {project.eyebrow}
                  </p>
                  <h3 className="mt-1.5 text-base font-bold leading-snug text-slate-900 transition-colors group-hover:text-emerald-900 sm:text-lg">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:mt-2.5">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-4 sm:mt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tools.slice(0, 4).map((tool) => (
                      <span
                        key={tool}
                        className="rounded-lg border border-emerald-900/10 bg-emerald-50/80 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-900"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                  <span className="mt-3.5 inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-emerald-800 sm:mt-4">
                    {section.viewProjectCta}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </ScrollRevealCard>
          ))}
        </div>
      </div>
    </section>
  );
}
