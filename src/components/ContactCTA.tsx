"use client";

import React from "react";
import { ArrowUpRight, Mail, Send } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { CONTACT_LINKS, PORTFOLIO_DATA } from "@/data/portfolio";

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
    </svg>
  );
}

export function ContactCTA() {
  const { lang } = useLanguage();
  const cta = PORTFOLIO_DATA[lang].cta;

  const socialButtons = [
    {
      label: cta.buttons.emailLabel,
      sub: CONTACT_LINKS.email,
      href: CONTACT_LINKS.mailto,
      icon: <Mail className="h-5 w-5" />,
      primary: true,
    },
    {
      label: cta.buttons.linkedinLabel,
      sub: "alexandra-brigita-shandy",
      href: CONTACT_LINKS.linkedin,
      icon: <LinkedInIcon />,
      primary: false,
    },
    {
      label: cta.buttons.instagramLabel,
      sub: "@rigitashan",
      href: CONTACT_LINKS.instagram,
      icon: <InstagramIcon />,
      primary: false,
    },
    {
      label: cta.buttons.githubLabel,
      sub: "alexshandy03/Portofolio",
      href: CONTACT_LINKS.github,
      icon: <GitHubIcon />,
      primary: false,
    },
  ];

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl px-4 pb-12 pt-4 sm:px-6 sm:pb-16 lg:px-8"
    >
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#042f24] via-[#064e3b] to-[#047857] p-5 text-white shadow-xl shadow-emerald-950/15 sm:rounded-3xl sm:p-10 lg:p-12">
        {/* Decorative subtle grid & glow */}
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-emerald-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-teal-300/15 blur-3xl" />

        <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-3 py-1 font-mono text-xs font-semibold text-emerald-200 ring-1 ring-emerald-300/25">
              <Send className="h-3.5 w-3.5" />
              {cta.eyebrow}
            </span>
            <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
              {cta.title}
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-emerald-100/90 sm:text-base">
              {cta.description}
            </p>
            <p className="mt-4 font-mono text-xs text-emerald-200/85">
              ● {cta.availabilityNote}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-5">
            {socialButtons.map((btn) => (
              <a
                key={btn.label}
                href={btn.href}
                target={btn.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={
                  btn.href.startsWith("mailto:")
                    ? undefined
                    : "noopener noreferrer"
                }
                className={`group flex min-h-[4.25rem] items-center justify-between gap-3 rounded-2xl p-3.5 transition-all sm:p-4 [@media(hover:hover)]:hover:-translate-y-0.5 ${
                  btn.primary
                    ? "bg-white text-emerald-950 shadow-md hover:bg-emerald-50"
                    : "border border-emerald-300/25 bg-emerald-950/35 text-white hover:border-emerald-200/50 hover:bg-emerald-950/55"
                }`}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                      btn.primary
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-white/10 text-emerald-200"
                    }`}
                  >
                    {btn.icon}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-bold">{btn.label}</p>
                    <p
                      className={`truncate font-mono text-[11px] ${
                        btn.primary ? "text-emerald-700" : "text-emerald-200/80"
                      }`}
                    >
                      {btn.sub}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className={`h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                    btn.primary ? "text-emerald-800" : "text-emerald-200"
                  }`}
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
