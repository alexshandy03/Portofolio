"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function Footer() {
  const { lang } = useLanguage();
  const footer = PORTFOLIO_DATA[lang].footer;

  return (
    <footer className="mt-auto border-t border-emerald-900/10 bg-white py-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <p className="text-xs font-medium text-slate-600">{footer.rights}</p>
        <p className="font-mono text-xs text-emerald-800">{footer.builtWith}</p>
      </div>
    </footer>
  );
}
