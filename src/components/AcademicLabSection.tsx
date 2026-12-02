"use client";

import React, { useState } from "react";
import {
  BookOpen,
  FlaskConical,
  GraduationCap,
  Sparkles,
} from "lucide-react";
import { ScrollRevealCard } from "@/components/ScrollRevealCard";
import { useLanguage } from "@/context/LanguageContext";
import { PORTFOLIO_DATA } from "@/data/portfolio";

type TrackFilter = "all" | "math" | "data" | "design";

export function AcademicLabSection() {
  const { lang } = useLanguage();
  const academic = PORTFOLIO_DATA[lang].academic;
  const education = PORTFOLIO_DATA[lang].education;
  const [filter, setFilter] = useState<TrackFilter>("all");

  const filteredCourses =
    filter === "all"
      ? academic.courses
      : academic.courses.filter((c) => c.track === filter);

  const trackBadgeStyle = (track: "math" | "data" | "design") => {
    if (track === "data") return "bg-emerald-800 text-white";
    if (track === "math")
      return "bg-emerald-100 text-emerald-900 border border-emerald-700/20";
    return "bg-teal-50 text-teal-900 border border-teal-700/20";
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Section Header */}
      <div className="max-w-2xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-700">
          {academic.eyebrow}
        </p>
        <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          {academic.title}
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
          {academic.subtitle}
        </p>
      </div>

      {/* Semester 1 Coursework Filterable Cards */}
      <div className="mt-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex items-start gap-2 sm:items-center">
            <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700 sm:mt-0" />
            <h3 className="text-base font-bold leading-snug text-slate-900 sm:text-lg">
              {academic.courseworkHeading}
            </h3>
          </div>

          <div className="flex w-full flex-wrap gap-1.5 rounded-xl border border-emerald-900/10 bg-white p-1 shadow-2xs lg:w-auto lg:max-w-full">
            {(["all", "math", "data", "design"] as TrackFilter[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`min-h-9 flex-1 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer sm:flex-none sm:px-3 sm:text-xs ${filter === key
                    ? "bg-emerald-800 text-white"
                    : "text-slate-600 hover:bg-emerald-50 hover:text-emerald-900"
                  }`}
              >
                {academic.filterLabels[key]}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {filteredCourses.map((course, idx) => (
                <ScrollRevealCard
                  key={course.id}
                  delayMs={idx * 45}
                  className="rounded-2xl border border-emerald-900/10 bg-white p-4.5 shadow-xs"
                >
                    <div className="flex h-full flex-col justify-between">
                      <div>
                        <span
                          className={`inline-block rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${trackBadgeStyle(
                            course.track
                          )}`}
                        >
                          {course.trackLabel}
                        </span>
                        <h4 className="mt-3 text-sm font-bold leading-snug text-slate-900 transition-colors group-hover:text-emerald-900">
                          {course.title}
                        </h4>
                        <p className="mt-2 text-xs leading-relaxed text-slate-600">
                          {course.description}
                        </p>
                      </div>
                    </div>
                </ScrollRevealCard>
              ))}
        </div>
      </div>

      {/* Applied Learning Lab Concepts */}
      <div className="mt-12">
        <div className="flex items-center gap-2">
          <FlaskConical className="h-5 w-5 text-emerald-700" />
          <h3 className="text-lg font-bold text-slate-900">
            {academic.labHeading}
          </h3>
        </div>
        <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
          {academic.labSubtitle}
        </p>

        <div className="mt-5 grid gap-5 lg:grid-cols-3">
              {academic.labConcepts.map((item, idx) => (
                <ScrollRevealCard
                  key={item.id}
                  delayMs={idx * 80}
                  className="rounded-2xl border border-emerald-900/12 bg-gradient-to-b from-white to-emerald-50/40 p-6 shadow-xs"
                >
                      <article className="flex h-full flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-900">
                              <Sparkles className="h-3 w-3 text-emerald-700" />
                              {item.badge}
                            </span>
                            <span className="font-mono text-[11px] font-semibold text-emerald-700">
                              {item.metricValue}
                            </span>
                          </div>

                          <h4 className="mt-4 text-base font-bold text-slate-900 transition-colors group-hover:text-emerald-900">
                            {item.title}
                          </h4>
                          <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                            {item.context}
                          </p>
                          <p className="mt-2.5 rounded-xl border border-emerald-900/10 bg-white/90 p-3 text-xs leading-relaxed text-slate-700">
                            {item.outcome}
                          </p>
                        </div>

                  <div className="mt-4 flex flex-wrap gap-1.5 pt-2">
                    {item.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md border border-emerald-800/15 bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-900 transition-colors group-hover:bg-emerald-50"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </article>
            </ScrollRevealCard>
          ))}
      </div>
    </div>

      {/* Education Timeline Cards */ }
    <ScrollRevealCard className="mt-12 rounded-3xl border border-emerald-900/10 bg-white p-6 shadow-xs sm:p-8">
      <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800 transition-colors group-hover:bg-emerald-800 group-hover:text-white">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
              {education.eyebrow}
            </p>
            <h3 className="text-xl font-bold text-slate-900">
              {education.title}
            </h3>
          </div>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {education.items.map((edu) => (
            <div
              key={edu.institution}
              className="rounded-2xl border border-emerald-900/10 bg-[#f6fbf8] p-5 transition-all hover:border-emerald-500/40 hover:bg-emerald-50/70"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="text-base font-bold text-slate-900">
                  {edu.institution}
                </h4>
                <span className="font-mono text-xs font-semibold text-emerald-800">
                  {edu.period}
                </span>
              </div>
              <p className="mt-1 text-sm font-semibold text-emerald-900">
                {edu.program}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                {edu.details}
              </p>
            </div>
          ))}
        </div>
    </ScrollRevealCard>
  </section>
  );
}
