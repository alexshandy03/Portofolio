"use client";

import React from "react";
import { BarChart3, Code2, Database, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const MARQUEE_ITEMS = [
  { label: "Python", kind: "code" },
  { label: "MySQL / SQL", kind: "db" },
  { label: "Power BI", kind: "viz" },
  { label: "Tableau", kind: "viz" },
  { label: "Microsoft Excel", kind: "db" },
  { label: "Google Sheets", kind: "db" },
  { label: "Pandas", kind: "code" },
  { label: "NumPy", kind: "code" },
  { label: "Matplotlib", kind: "viz" },
  { label: "Seaborn", kind: "viz" },
  { label: "Scikit-learn", kind: "code" },
  { label: "Jupyter Notebook", kind: "code" },
  { label: "Exploratory Data Analysis (EDA)", kind: "ai" },
  { label: "Data Cleaning", kind: "db" },
  { label: "Data Visualization", kind: "viz" },
  { label: "Statistical Modeling", kind: "ai" },
  { label: "Descriptive Statistics", kind: "ai" },
  { label: "Business Intelligence", kind: "viz" },
  { label: "Data Storytelling", kind: "viz" },
  { label: "KPI Dashboarding", kind: "viz" },
  { label: "ETL Pipeline", kind: "db" },
  { label: "PostgreSQL", kind: "db" },
] as const;

function MarqueeIcon({ kind }: { kind: (typeof MARQUEE_ITEMS)[number]["kind"] }) {
  switch (kind) {
    case "code":
      return <Code2 className="h-3.5 w-3.5 text-emerald-400" />;
    case "db":
      return <Database className="h-3.5 w-3.5 text-teal-300" />;
    case "viz":
      return <BarChart3 className="h-3.5 w-3.5 text-emerald-300" />;
    default:
      return <Sparkles className="h-3.5 w-3.5 text-teal-200" />;
  }
}

export function TechMarquee() {
  const { lang } = useLanguage();

  const labelText =
    lang === "id"
      ?"Tech Stack & Istilah Data Science / Data Analytics"
      : "Data Science & Data Analytics Tech Stack";

  const renderTrack = (keyPrefix: string) =>
    MARQUEE_ITEMS.map((item, idx) => (
      <div
        key={`${keyPrefix}-${idx}`}
        className="mx-2 inline-flex shrink-0 items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-950/60 px-4 py-2 font-mono text-xs font-semibold text-emerald-100 shadow-xs transition-colors hover:border-emerald-300 hover:bg-emerald-800/80 hover:text-white"
      >
        <MarqueeIcon kind={item.kind} />
        <span>{item.label}</span>
      </div>
    ));

  return (
    <section
      aria-label={labelText}
      className="marquee-wrapper relative overflow-hidden border-b border-emerald-900/15 bg-gradient-to-r from-[#042f24] via-[#064e3b] to-[#042f24] py-4 text-white"
    >
      {/* Left/Right edge fade */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#042f24] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#042f24] to-transparent" />

      <div className="animate-marquee items-center">
        <div className="flex items-center">{renderTrack("track-a")}</div>
        <div className="flex items-center" aria-hidden="true">
          {renderTrack("track-b")}
        </div>
      </div>
    </section>
  );
}
