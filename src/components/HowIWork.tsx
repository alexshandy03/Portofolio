"use client";

import React from "react";
import {
  Brain,
  Compass,
  Lightbulb,
  Link2,
  MessagesSquare,
  Sparkles,
  Workflow,
} from "lucide-react";
import { ScrollRevealCard } from "@/components/ScrollRevealCard";
import { useLanguage } from "@/context/LanguageContext";
import { PORTFOLIO_DATA } from "@/data/portfolio";

function PillarIcon({ id }: { id: string }) {
  switch (id) {
    case "probe":
      return <Lightbulb className="h-5 w-5" />;
    case "connect":
      return <Link2 className="h-5 w-5" />;
    case "build":
      return <Workflow className="h-5 w-5" />;
    case "adapt":
      return <Compass className="h-5 w-5" />;
    default:
      return <Sparkles className="h-5 w-5" />;
  }
}

export function HowIWork() {
  const { lang } = useLanguage();
  const content = PORTFOLIO_DATA[lang].howIWork;

  return (
    <section
      id="how-i-work"
      className="relative overflow-hidden border-y border-emerald-900/10 bg-gradient-to-b from-[#eef8f2] via-[#f6fbf8] to-white py-12 sm:py-16"
    >
      <div className="pointer-events-none absolute -right-16 top-10 h-64 w-64 rounded-full bg-emerald-400/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-56 w-56 rounded-full bg-teal-400/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-700">
            {content.eyebrow}
          </p>
          <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            {content.title}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
            {content.subtitle}
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <ScrollRevealCard className="rounded-2xl border border-emerald-900/10 bg-white/95 p-5 shadow-xs sm:p-6 lg:col-span-7">
            <div className="mb-4 flex items-center gap-2 text-emerald-800">
              <MessagesSquare className="h-5 w-5" />
              <h3 className="text-base font-bold text-slate-900">
                {lang === "id" ? "Narasi Gaya Kerja" : "Working Style Narrative"}
              </h3>
            </div>
            <div className="space-y-3.5 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
              {content.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </ScrollRevealCard>

          <div className="flex flex-col gap-4 lg:col-span-5">
            {content.profiles.map((profile, idx) => (
              <ScrollRevealCard
                key={profile.framework}
                delayMs={idx * 80}
                className="rounded-2xl border border-emerald-900/10 bg-white p-5 shadow-xs"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-700 to-teal-600 text-white shadow-xs">
                    {profile.framework === "MBTI" ? (
                      <Brain className="h-5 w-5" />
                    ) : (
                      <Compass className="h-5 w-5" />
                    )}
                  </div>
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                      {profile.framework}
                    </p>
                    <h3 className="mt-0.5 text-base font-bold text-slate-900">
                      {profile.value}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {profile.detail}
                    </p>
                  </div>
                </div>
              </ScrollRevealCard>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {content.pillars.map((pillar, idx) => (
            <ScrollRevealCard
              key={pillar.id}
              delayMs={idx * 50}
              className="rounded-2xl border border-emerald-900/10 bg-white p-5 shadow-xs"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800 transition-transform duration-300 group-hover:scale-105">
                  <PillarIcon id={pillar.id} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 sm:text-base">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {pillar.description}
                  </p>
                </div>
              </div>
            </ScrollRevealCard>
          ))}
        </div>

        <ScrollRevealCard
          delayMs={120}
          className="mt-8 rounded-2xl border border-emerald-900/10 bg-white p-5 shadow-xs sm:p-6"
        >
          <div className="mb-5 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-emerald-700" />
            <h3 className="text-base font-bold text-slate-900">
              {content.bigFiveTitle}
            </h3>
          </div>
          <div className="space-y-4">
            {content.bigFive.map((trait) => (
              <div key={trait.id} className="space-y-1.5">
                <div className="flex flex-wrap items-end justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {trait.label}
                    </p>
                    <p className="text-xs text-slate-500">{trait.note}</p>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-sm font-bold text-emerald-800">
                      {trait.score}%
                    </span>
                    <span
                      className={`ml-2 rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold ${
                        trait.level === "Tinggi" || trait.level === "High"
                          ? "bg-emerald-800 text-white"
                          : "bg-emerald-50 text-emerald-900"
                      }`}
                    >
                      {trait.level}
                    </span>
                  </div>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-emerald-950/10">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r from-emerald-600 to-teal-400 transition-all duration-700 ${
                      trait.id === "e" ? "shadow-sm shadow-emerald-500/40" : ""
                    }`}
                    style={{ width: `${trait.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </ScrollRevealCard>
      </div>
    </section>
  );
}
