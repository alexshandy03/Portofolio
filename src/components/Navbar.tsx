"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe, Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function Navbar() {
  const { lang, setLang } = useLanguage();
  const content = PORTFOLIO_DATA[lang].nav;
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  const sectionHref = (id: string) => (isHome ? `#${id}` : `/#${id}`);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-emerald-900/10 bg-[#f6fbf8]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-3.5 lg:px-8">
        <Link
          href="/#about"
          className="group flex min-w-0 items-center gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
          onClick={() => setMobileOpen(false)}
        >
          <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-xl border border-emerald-900/10 shadow-sm shadow-emerald-900/15 transition-transform group-hover:scale-105 sm:h-10 sm:w-10">
            <Image
              src="/images/quadrifoglio-logo.png"
              alt="Quadrifoglio logo"
              fill
              sizes="40px"
              className="object-cover"
              priority
            />
          </span>
          <div className="min-w-0">
            <span className="block truncate text-sm font-bold tracking-tight text-slate-900 sm:text-base">
              Alexandra Shandy
            </span>
            <span className="block truncate font-mono text-[10px] font-medium text-emerald-700 sm:text-[11px]">
              {content.brandRole}
            </span>
          </div>
        </Link>

        <div className="hidden items-center gap-2 lg:flex xl:gap-3">
          <nav aria-label="Primary Navigation" className="flex items-center gap-0.5 xl:gap-1.5">
            {content.links.map((item) => (
              <Link
                key={item.id}
                href={sectionHref(item.id)}
                className="rounded-lg px-2.5 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-emerald-100/70 hover:text-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 xl:px-3.5"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="h-5 w-px bg-emerald-900/15" />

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

        <div className="flex items-center gap-2 lg:hidden">
          <div className="flex items-center rounded-lg border border-emerald-900/15 bg-white p-0.5">
            <button
              type="button"
              onClick={() => setLang("id")}
              className={`min-h-9 rounded-md px-2.5 py-1.5 font-mono text-xs font-semibold ${
                lang === "id" ? "bg-emerald-800 text-white" : "text-slate-600"
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`min-h-9 rounded-md px-2.5 py-1.5 font-mono text-xs font-semibold ${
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
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg border border-emerald-900/15 bg-white p-2 text-slate-700 hover:bg-emerald-50"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={`border-t border-emerald-900/10 bg-white lg:hidden ${
          mobileOpen ? "block" : "hidden"
        }`}
      >
        <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3 sm:px-6">
          {content.links.map((item) => (
            <Link
              key={item.id}
              href={sectionHref(item.id)}
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
