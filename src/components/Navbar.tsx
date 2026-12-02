"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Globe, Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function Navbar() {
  const { lang, setLang } = useLanguage();
  const content = PORTFOLIO_DATA[lang].nav;
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-emerald-900/10 bg-[#f6fbf8]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#about"
          className="group flex items-center gap-2.5 text-left focus:outline-none"
        >
          <span className="relative h-10 w-10 overflow-hidden rounded-xl border border-emerald-900/10 shadow-sm shadow-emerald-900/15 transition-transform group-hover:scale-105">
            <Image
              src="/images/quadrifoglio-logo.png"
              alt="Quadrifoglio logo"
              fill
              sizes="40px"
              className="object-cover"
              priority
            />
          </span>
          <div>
            <span className="block text-sm font-bold tracking-tight text-slate-900 sm:text-base">
              Alexandra Shandy
            </span>
            <span className="block font-mono text-[11px] font-medium text-emerald-700">
              {content.brandRole}
            </span>
          </div>
        </a>

        {/* Desktop Nav + Language Toggle */}
        <div className="hidden items-center gap-3 md:flex">
          <nav aria-label="Primary Navigation" className="flex items-center gap-1.5">
            {content.links.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="rounded-lg px-3.5 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-emerald-100/70 hover:text-emerald-900"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="h-5 w-px bg-emerald-900/15" />

          {/* Language Switcher */}
          <div
            role="group"
            aria-label="Language Switcher"
            className="flex items-center rounded-xl border border-emerald-900/15 bg-white p-1 shadow-xs"
          >
            <Globe className="ml-1.5 mr-1 h-3.5 w-3.5 text-emerald-700" />
            <button
              type="button"
              onClick={() => setLang("id")}
              className={`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold transition-all cursor-pointer ${
                lang === "id"
                  ? "bg-emerald-800 text-white shadow-xs"
                  : "text-slate-600 hover:text-emerald-800"
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold transition-all cursor-pointer ${
                lang === "en"
                  ? "bg-emerald-800 text-white shadow-xs"
                  : "text-slate-600 hover:text-emerald-800"
              }`}
            >
              EN
            </button>
          </div>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <div className="flex items-center rounded-lg border border-emerald-900/15 bg-white p-0.5">
            <button
              type="button"
              onClick={() => setLang("id")}
              className={`rounded-md px-2 py-1 font-mono text-xs font-semibold ${
                lang === "id" ? "bg-emerald-800 text-white" : "text-slate-600"
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`rounded-md px-2 py-1 font-mono text-xs font-semibold ${
                lang === "en" ? "bg-emerald-800 text-white" : "text-slate-600"
              }`}
            >
              EN
            </button>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="rounded-lg border border-emerald-900/15 bg-white p-2 text-slate-700 hover:bg-emerald-50"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-emerald-900/10 bg-white px-4 py-3 md:hidden">
          <nav className="flex flex-col gap-1">
            {content.links.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-900"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
