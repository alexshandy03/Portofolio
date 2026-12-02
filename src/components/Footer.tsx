"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function Footer() {
  const { lang } = useLanguage();
  const footer = PORTFOLIO_DATA[lang].footer;

  return (
    <footer className="mt-auto border-t border-emerald-900/10 bg-white py-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-center sm:flex-row sm:gap-2 sm:px-6 sm:text-left lg:px-8">
        <p className="max-w-sm text-xs font-medium leading-relaxed text-slate-600 sm:max-w-none">
          {footer.rights}
        </p>
        <p className="max-w-sm font-mono text-[11px] leading-relaxed text-emerald-800 sm:max-w-none sm:text-xs">
          {footer.builtWith}
        </p>
      </div>
    </footer>
  );
}
