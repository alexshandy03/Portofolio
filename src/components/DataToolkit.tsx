"use client";

import React, { useState } from "react";
import {
  BarChart2,
  CheckCircle2,
  Code2,
  Database,
  FileSpreadsheet,
  Layers,
  PieChart,
  Table2,
} from "lucide-react";
import { ScrollRevealCard } from "@/components/ScrollRevealCard";
import { useLanguage } from "@/context/LanguageContext";
import { PORTFOLIO_DATA } from "@/data/portfolio";

function ToolIcon({ id }: { id: string }) {
  switch (id) {
    case "python":
      return <Code2 className="h-5 w-5" />;
    case "mysql":
      return <Database className="h-5 w-5" />;
    case "powerbi":
      return <BarChart2 className="h-5 w-5" />;
    case "tableau":
      return <PieChart className="h-5 w-5" />;
    case "excel":
      return <FileSpreadsheet className="h-5 w-5" />;
    default:
      return <Table2 className="h-5 w-5" />;
  }
}

export function DataToolkit() {
  const { lang } = useLanguage();
  const toolkit = PORTFOLIO_DATA[lang].toolkit;
  const [activeTab, setActiveTab] = useState<"python" | "sql" | "bi">("python");

  const currentTab =
    toolkit.tabs.find((t) => t.id === activeTab) ?? toolkit.tabs[0];

  const statusBadgeStyle = (type: "learning" | "daily" | "exploring") => {
    if (type === "daily") {
      return "bg-emerald-800 text-white";
    }
    if (type === "learning") {
      return "bg-emerald-100 text-emerald-900 border border-emerald-700/20";
    }
    return "bg-teal-50 text-teal-900 border border-teal-700/20";
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
      <div className="max-w-2xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-700">
          {toolkit.eyebrow}
        </p>
        <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          {toolkit.title}
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
          {toolkit.subtitle}
        </p>
      </div>

      {/* 6 Data Science & Productivity Tool Cards */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {toolkit.tools.map((tool, idx) => (
              <ScrollRevealCard
                key={tool.id}
                delayMs={idx * 60}
                className="rounded-2xl border border-emerald-900/10 bg-white p-5 shadow-xs"
              >
                      <div className="flex h-full flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <div
                              className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${tool.accent} text-white shadow-xs transition-transform duration-300 group-hover:scale-105`}
                            >
                              <ToolIcon id={tool.id} />
                            </div>
                            <span
                              className={`rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold ${statusBadgeStyle(
                                tool.statusType
                              )}`}
                            >
                              {tool.status}
                            </span>
                          </div>
                          <h3 className="mt-4 text-lg font-bold text-slate-900 transition-colors group-hover:text-emerald-900">
                            {tool.name}
                          </h3>
                          <p className="font-mono text-xs font-medium text-emerald-700">
                            {tool.category}
                          </p>
                          <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                            {tool.description}
                          </p>
                        </div>
                      </div>
                  </ScrollRevealCard>
        ))}
                </div>

                {/* Interactive Data Science Workspace Preview (Python / MySQL / BI) */}
                <div className="mt-10 grid gap-6 lg:grid-cols-12">
                    <ScrollRevealCard
                      delayMs={60}
                      className="rounded-2xl border border-emerald-950/20 bg-[#06281e] text-emerald-50 shadow-lg lg:col-span-7"
                    >
                      <div className="flex flex-col gap-3 border-b border-emerald-800/60 bg-[#041d15] px-3 py-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-4">
                        <div className="flex min-w-0 items-center gap-2">
                          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-400" />
                          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-teal-400/70" />
                          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-200/40" />
                          <span className="ml-2 truncate font-mono text-xs text-emerald-200/80">
                            {currentTab.filename}
                          </span>
                        </div>

                        <div className="flex w-full items-center gap-1 rounded-lg bg-emerald-950/90 p-1 sm:w-auto">
                          {toolkit.tabs.map((tab) => (
                            <button
                              key={tab.id}
                              type="button"
                              onClick={() => setActiveTab(tab.id)}
                              className={`min-h-9 flex-1 rounded-md px-2.5 py-1.5 font-mono text-[11px] font-semibold transition-colors cursor-pointer sm:flex-none sm:text-xs ${activeTab === tab.id
                                  ? "bg-emerald-500 text-emerald-950"
                                  : "text-emerald-200/80 hover:text-white"
                                }`}
                            >
                              {tab.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="p-3.5 sm:p-5">
                        <p className="mb-3 text-xs leading-relaxed text-emerald-200/90">
                          {currentTab.caption}
                        </p>

                        {currentTab.id !== "bi" && currentTab.code ? (
                          <pre className="max-w-full overflow-x-auto rounded-xl border border-emerald-800/50 bg-[#031610] p-3 font-mono text-[11px] leading-relaxed text-emerald-100 sm:p-4 sm:text-xs">
                            <code>{currentTab.code}</code>
                          </pre>
                        ) : (
                          /* Power BI / Tableau style visual metric preview */
                          <div className="space-y-4 rounded-xl border border-emerald-800/50 bg-[#031610] p-4">
                            <div className="flex items-center justify-between text-xs text-emerald-200">
                              <span className="font-mono font-semibold uppercase tracking-wider">
                                {lang === "id"
                                  ? "Preview Visualisasi KPI Operasional & Lab"
                                  : "Lab & Event KPI Visual Preview"}
                              </span>
                              <span className="rounded bg-emerald-500/20 px-2 py-0.5 font-mono text-[11px] text-emerald-300">
                                Power BI / Tableau Style
                              </span>
                            </div>

                            {[
                              {
                                label:
                                  lang === "id"
                                    ? "Kesiapan Alat & Bahan Praktikum"
                                    : "Practicum Equipment Readiness",
                                pct: "92%",
                                width: "w-[92%]",
                              },
                              {
                                label:
                                  lang === "id"
                                    ? "Pencatatan Inventaris & LPJ Terdokumentasi"
                                    : "Inventory Logs & LPJ Documentation",
                                pct: "100%",
                                width: "w-full",
                              },
                              {
                                label:
                                  lang === "id"
                                    ? "Koordinasi Rundown & Matriks Cakrawala Arena"
                                    : "Cakrawala Arena Matrix & Rundown Sync",
                                pct: "95%",
                                width: "w-[95%]",
                              },
                            ].map((bar) => (
                              <div key={bar.label} className="space-y-1.5">
                                <div className="flex justify-between text-xs">
                                  <span className="text-emerald-100">{bar.label}</span>
                                  <span className="font-mono font-semibold text-emerald-300">
                                    {bar.pct}
                                  </span>
                                </div>
                                <div className="h-2.5 w-full overflow-hidden rounded-full bg-emerald-950">
                                  <div
                                    className={`h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-300 ${bar.width}`}
                                  />
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-emerald-200/75">
                          <span>{toolkit.codeSectionTitle}</span>
                          <span className="font-mono text-emerald-400">
                            #DataScience · #Analytics
                          </span>
                        </div>
                      </div>
              </ScrollRevealCard>

        {/* Admin, Operational & Personal Strengths Card */ }
                    <ScrollRevealCard
                      delayMs={140}
                      className="rounded-2xl border border-emerald-900/10 bg-white p-6 shadow-xs lg:col-span-5"
                    >
                      <div className="flex h-full flex-col justify-between">
                        <div>
                          <div className="flex items-center gap-2 text-emerald-800">
                            <Layers className="h-5 w-5" />
                            <h3 className="text-base font-bold text-slate-900">
                              {toolkit.softAndAdminTitle}
                            </h3>
                          </div>
                          <p className="mt-2 text-xs leading-relaxed text-slate-500">
                            {toolkit.codeSectionSubtitle}
                          </p>

                              <div className="mt-5 space-y-4">
                                <div>
                                  <p className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-800">
                                    {lang === "id"
                                      ? "Administrasi & Operasional"
                                      : "Administration & Operations"}
                                  </p>
                                  <ul className="space-y-2">
                                    {toolkit.adminSkills.map((skill) => (
                                      <li
                                        key={skill}
                                        className="flex items-center gap-2 text-sm text-slate-700"
                                      >
                                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                                        <span>{skill}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>

                                <div className="border-t border-slate-100 pt-4">
                                  <p className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-800">
                                    {lang === "id" ? "Keterampilan Personal" : "Soft Skills"}
                                  </p>
                                  <div className="flex flex-wrap gap-2">
                                    {toolkit.personalSkills.map((skill) => (
                                      <span
                                        key={skill}
                                        className="rounded-lg border border-emerald-800/15 bg-emerald-50/80 px-2.5 py-1 text-xs font-medium text-emerald-950 transition-colors group-hover:bg-emerald-100/80"
                                      >
                                        {skill}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                    </ScrollRevealCard>
                  </div>
                </section>
                );
}
