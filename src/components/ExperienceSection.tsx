"use client";

import React from "react";
import {
  Briefcase,
  Calendar,
  Check,
  Leaf,
  MapPin,
  Mic2,
  SunMoon,
} from "lucide-react";
import { ScrollRevealCard } from "@/components/ScrollRevealCard";
import { useLanguage } from "@/context/LanguageContext";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function ExperienceSection() {
  const { lang } = useLanguage();
  const exp = PORTFOLIO_DATA[lang].experience;

  const getRoleIcon = (id: string) => {
    if (id === "sga-cakrawala") return <Mic2 className="h-5 w-5" />;
    if (id === "lingkungan") return <Leaf className="h-5 w-5" />;
    return <Briefcase className="h-5 w-5" />;
  };

  return (
    <section
      id="experience"
      className="border-y border-emerald-900/10 bg-white/70 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-700">
            {exp.eyebrow}
          </p>
          <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            {exp.title}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
            {exp.subtitle}
          </p>
        </div>

        {/* Working-Professional Schedule Banner */}
            <ScrollRevealCard className="mt-7 rounded-2xl border border-emerald-800/15 bg-gradient-to-r from-emerald-900 to-emerald-800 p-5 text-white shadow-sm sm:p-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15 text-emerald-200 transition-transform duration-300 group-hover:scale-105">
                  <SunMoon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">
                    {exp.balanceBannerTitle}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-emerald-100/90">
                    {exp.balanceBannerBody}
                  </p>
                </div>
              </div>
        </ScrollRevealCard>

        {/* Experience Content Cards */}
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {
              exp.items.map((item, index) => {
                const isOrg = item.type === "organization";
                return (
                    <ScrollRevealCard
                key={item.id}
                    delayMs={index * 90}
                    className="rounded-2xl border border-emerald-900/12 bg-white p-6 shadow-xs"
                  >
                      <article className="flex h-full flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-semibold ${isOrg
                                  ? "bg-teal-100 text-teal-900"
                                  : "bg-emerald-100 text-emerald-900"
                                }`}
                            >
                              {isOrg ? exp.orgLabel : exp.workLabel}
                            </span>
                            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800 transition-colors duration-300 group-hover:bg-emerald-800 group-hover:text-white">
                              {getRoleIcon(item.id)}
                            </span>
                          </div>

                          <h3 className="mt-4 text-lg font-bold leading-snug text-slate-900 transition-colors group-hover:text-emerald-900">
                            {item.role}
                          </h3>
                          <p className="mt-1 text-sm font-semibold text-emerald-800">
                            {item.organization}
                          </p>

                            <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-slate-500">
                              <span className="inline-flex items-center gap-1">
                                <Calendar className="h-3.5 w-3.5 text-emerald-700" />
                                {item.period}
                              </span>
                              <span className="inline-flex items-center gap-1">
                                <MapPin className="h-3.5 w-3.5 text-emerald-700" />
                                {item.location}
                              </span>
                            </div>

                            <p className="mt-4 border-t border-slate-100 pt-3.5 text-sm leading-relaxed text-slate-700">
                              {item.summary}
                            </p>

                            <ul className="mt-3.5 space-y-2">
                              {item.highlights.map((bullet, idx) => (
                                <li
                                  key={idx}
                                  className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 sm:text-[13px]"
                                >
                                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-emerald-50 px-2.5 py-1 font-mono text-[11px] font-medium text-emerald-900 transition-colors group-hover:bg-emerald-100"
                      >
                        {tag}
                      </span>
                            ))}
                    </div>
                  </article>
              </ScrollRevealCard>
        );
          })}
      </div>
    </div>
    </section >
  );
}
