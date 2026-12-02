"use client";

import React from "react";
import Image from "next/image";
import {
  Clock,
  Download,
  FileText,
  MapPin,
  Sparkles,
  Terminal,
} from "lucide-react";
import { DownloadPortfolioButton } from "@/components/DownloadPortfolioButton";
import { ScrollRevealCard } from "@/components/ScrollRevealCard";
import { useLanguage } from "@/context/LanguageContext";
import { CV_FILES, PORTFOLIO_DATA } from "@/data/portfolio";

export function HeroAbout() {
  const { lang } = useLanguage();
  const hero = PORTFOLIO_DATA[lang].hero;

  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-emerald-900/10 bg-data-grid"
    >
      {/* Ambient botanical emerald glow */}
      <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-emerald-400/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-0 h-80 w-80 rounded-full bg-teal-400/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Short About Me & Bilingual CV Download */}
          <div className="lg:col-span-7">
            <div className="mb-4 inline-flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-700/20 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 shadow-2xs">
                <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
                {hero.statusBadge}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 font-mono text-xs font-medium text-slate-700 shadow-2xs">
                <Clock className="h-3.5 w-3.5 text-emerald-700" />
                {hero.scheduleBadge}
              </span>
            </div>

            <p className="font-mono text-sm font-medium text-emerald-700">
              {hero.greeting}
            </p>
            <h1 className="mt-1 text-[1.75rem] font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              {hero.name}
            </h1>
            <p className="mt-3 text-sm font-semibold leading-snug text-emerald-900/90 sm:text-lg">
              {hero.roleHeadline}
            </p>

            {/* About Me Card */}
            <ScrollRevealCard
              initialVisible
              className="mt-6 rounded-2xl border border-emerald-900/10 bg-white/90 p-4 shadow-sm backdrop-blur-xs sm:p-6"
            >
              <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-800">
                  <Terminal className="h-4 w-4 shrink-0 text-emerald-600" />
                  {hero.aboutTitle}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-emerald-700" />
                  {hero.location}
                </span>
              </div>
              <div className="space-y-3 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                {hero.aboutBody.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </ScrollRevealCard>

            {/* Bilingual CV Download Controls */}
            <div className="mt-6">
              <p className="mb-2.5 flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-slate-600">
                <FileText className="h-3.5 w-3.5 text-emerald-700" />
                {hero.cvSectionLabel}
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={CV_FILES.id}
                  download="CV-Alexandra-Brigita-Shandy-ID.pdf"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-800 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-emerald-950/20 transition-all hover:bg-emerald-900 [@media(hover:hover)]:hover:-translate-y-0.5"
                >
                  <Download className="h-4 w-4 shrink-0" />
                  {hero.downloadCvId}
                </a>
                <a
                  href={CV_FILES.en}
                  download="CV-Alexandra-Brigita-Shandy-EN.pdf"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-emerald-800/25 bg-white px-5 py-3 text-sm font-semibold text-emerald-900 shadow-xs transition-all hover:border-emerald-700 hover:bg-emerald-50 [@media(hover:hover)]:hover:-translate-y-0.5"
                >
                  <Download className="h-4 w-4 shrink-0 text-emerald-700" />
                  {hero.downloadCvEn}
                </a>
                <DownloadPortfolioButton />
              </div>
            </div>
          </div>

          {/* Right Column: Profile Photo + Data Science KPI Snapshot */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm">
              {/* Decorative botanical green card frame */}
              <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-emerald-800/20 via-emerald-500/15 to-teal-700/20 blur-sm" />
              <div className="relative overflow-hidden rounded-3xl border border-emerald-900/15 bg-white p-3 shadow-xl shadow-emerald-950/10 transition-transform duration-300 hover:-translate-y-1">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-emerald-950">
                  <Image
                    src="/images/profile.jpg"
                    alt="Alexandra Brigita Shandy"
                    fill
                    priority
                    sizes="(max-width: 768px) 90vw, 380px"
                    className="object-cover object-top"
                  />
                  {/* Subtle bottom overlay badge matching green foliage */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-emerald-950/85 via-emerald-950/40 to-transparent p-4 text-white">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-wider text-emerald-300">
                          Cakrawala University
                        </p>
                        <p className="text-sm font-bold">
                          Data Science · Semester 1
                        </p>
                      </div>
                      <span className="rounded-lg bg-emerald-500/25 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-100 ring-1 ring-emerald-300/30 backdrop-blur-xs">
                        Python · SQL · BI
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 3 KPI Mini Cards */}
            <div className="mt-5 grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-3 sm:gap-3">
              {hero.kpis.map((kpi, idx) => (
                <ScrollRevealCard
                  key={kpi.label}
                  delayMs={idx * 60}
                  initialVisible
                  className="rounded-2xl border border-emerald-900/10 bg-white p-3 shadow-xs"
                >
                  <p className="font-mono text-sm font-bold text-emerald-800 sm:text-base">
                    {kpi.value}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-slate-900">
                    {kpi.label}
                  </p>
                  <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-slate-500">
                    {kpi.sub}
                  </p>
                </ScrollRevealCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
