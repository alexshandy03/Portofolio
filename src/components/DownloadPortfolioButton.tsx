"use client";

import React, { useState } from "react";
import { FileDown, LoaderCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function DownloadPortfolioButton() {
  const { lang } = useLanguage();
  const hero = PORTFOLIO_DATA[lang].hero;
  const [loading, setLoading] = useState(false);

  const handleDownload = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const { downloadPortfolioPdf } = await import(
        "@/components/pdf/downloadPortfolioPdf"
      );
      await downloadPortfolioPdf(lang);
    } catch (error) {
      console.error("Failed to generate portfolio PDF", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleDownload}
      disabled={loading}
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-emerald-800/25 bg-white px-5 py-3 text-sm font-semibold text-emerald-900 shadow-xs transition-all hover:border-emerald-700 hover:bg-emerald-50 disabled:cursor-wait disabled:opacity-70 [@media(hover:hover)]:hover:-translate-y-0.5"
    >
      {loading ? (
        <LoaderCircle className="h-4 w-4 shrink-0 animate-spin text-emerald-700" />
      ) : (
        <FileDown className="h-4 w-4 shrink-0 text-emerald-700" />
      )}
      {loading ? hero.downloadPortfolioLoading : hero.downloadPortfolioPdf}
    </button>
  );
}