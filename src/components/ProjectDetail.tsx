"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  ExternalLink,
  Play,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getProjectBySlug, type ProjectItem } from "@/data/projects";

const COPY = {
  id: {
    back: "Kembali ke Proyek",
    problem: "Masalah",
    approach: "Pendekatan",
    outcomes: "Hasil",
    tools: "Tools",
    highlights: "Sorotan",
    gallery: "Galeri hasil",
    downloads: "Unduhan",
    demo: "Demo interaktif",
    openDemo: "Buka di tab baru",
    openDemoMobile: "Buka simulasi penuh",
    demoHint:
      "Demo paling nyaman dibuka di layar lebih lebar. Di ponsel, gunakan tombol di bawah.",
  },
  en: {
    back: "Back to Projects",
    problem: "Problem",
    approach: "Approach",
    outcomes: "Outcomes",
    tools: "Tools",
    highlights: "Highlights",
    gallery: "Output gallery",
    downloads: "Downloads",
    demo: "Interactive demo",
    openDemo: "Open in new tab",
    openDemoMobile: "Open full simulation",
    demoHint:
      "This demo works best on a wider screen. On mobile, use the button below.",
  },
} as const;

export function ProjectDetail({ slug }: { slug: string }) {
  const { lang } = useLanguage();
  const project = getProjectBySlug(lang, slug);
  const labels = COPY[lang];

  if (!project) {
    return null;
  }

  return (
    <article className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      <Link
        href="/#projects"
        className="inline-flex min-h-10 items-center gap-2 rounded-lg px-1 py-1 text-sm font-semibold text-emerald-800 transition-colors hover:text-emerald-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
      >
        <ArrowLeft className="h-4 w-4 shrink-0" />
        {labels.back}
      </Link>

      <header className="mt-5 max-w-3xl sm:mt-6">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-700 sm:text-xs">
          {project.eyebrow}
        </p>
        <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
          {project.title}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
          {project.summary}
        </p>
        <p className="mt-4 inline-flex max-w-full rounded-full bg-emerald-100 px-3 py-1 font-mono text-[10px] font-semibold leading-snug text-emerald-900 sm:text-[11px]">
          <span className="break-words">{project.courseLabel}</span>
        </p>
      </header>

      <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-6 lg:grid-cols-3">
        <DetailBlock title={labels.problem} body={project.problem} />
        <DetailBlock
          title={labels.approach}
          body={project.approach}
          className="lg:col-span-2"
        />
      </div>

      <div className="mt-4 grid gap-4 sm:mt-8 sm:gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-emerald-900/10 bg-white p-4 shadow-xs sm:p-6">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-700 sm:text-xs">
            {labels.outcomes}
          </h2>
          <ul className="mt-3 space-y-3 sm:mt-4">
            {project.outcomes.map((item) => (
              <li
                key={item}
                className="flex gap-2.5 text-sm leading-relaxed text-slate-700"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                <span className="min-w-0 break-words">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-emerald-900/10 bg-white p-4 shadow-xs sm:p-6">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-700 sm:text-xs">
            {labels.highlights}
          </h2>
          <ul className="mt-3 space-y-3 sm:mt-4">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="flex gap-2.5 text-sm leading-relaxed text-slate-700"
              >
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                <span className="min-w-0 break-words">{item}</span>
              </li>
            ))}
          </ul>

          <h3 className="mt-5 font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-700 sm:mt-6 sm:text-xs">
            {labels.tools}
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-lg border border-emerald-900/10 bg-emerald-50 px-2.5 py-1 font-mono text-[11px] font-medium text-emerald-900"
              >
                {tool}
              </span>
            ))}
          </div>
        </section>
      </div>

      {project.demoHref ? <DemoPanel project={project} labels={labels} /> : null}

      {project.gallery.length > 0 ? (
        <section className="mt-8 sm:mt-10">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-700 sm:text-xs">
            {labels.gallery}
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 sm:gap-4">
            {project.gallery.map((item) => (
              <figure
                key={item.src}
                className="overflow-hidden rounded-2xl border border-emerald-900/10 bg-white shadow-xs"
              >
                <div className="relative aspect-[4/3] w-full bg-emerald-50/40">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-contain p-2"
                  />
                </div>
                <figcaption className="border-t border-emerald-900/10 px-3 py-2.5 text-xs leading-relaxed text-slate-600 sm:px-4 sm:py-3">
                  {item.alt}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      ) : null}

      {project.downloads.length > 0 ? (
        <section className="mt-8 pb-2 sm:mt-10">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-700 sm:text-xs">
            {labels.downloads}
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {project.downloads.map((file) => (
              <a
                key={file.href}
                href={file.href}
                download
                className="inline-flex min-h-12 items-center justify-between gap-3 rounded-xl border border-emerald-900/10 bg-white px-4 py-3 text-sm font-semibold text-slate-800 shadow-xs transition-colors hover:border-emerald-700/30 hover:bg-emerald-50/70 hover:text-emerald-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
              >
                <span className="min-w-0 break-words leading-snug">{file.label}</span>
                <Download className="h-4 w-4 shrink-0 text-emerald-700" />
              </a>
            ))}
          </div>
        </section>
      ) : null}
    </article>
  );
}

function DetailBlock({
  title,
  body,
  className = "",
}: {
  title: string;
  body: string;
  className?: string;
}) {
  return (
    <section
      className={`rounded-2xl border border-emerald-900/10 bg-white p-4 shadow-xs sm:p-6 ${className}`}
    >
      <h2 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-700 sm:text-xs">
        {title}
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-slate-700">{body}</p>
    </section>
  );
}

function DemoPanel({
  project,
  labels,
}: {
  project: ProjectItem;
  labels: (typeof COPY)[keyof typeof COPY];
}) {
  if (!project.demoHref) return null;

  return (
    <section className="mt-8 sm:mt-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-700 sm:text-xs">
          {labels.demo}
        </h2>
        <a
          href={project.demoHref}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-1.5 text-sm font-semibold text-emerald-800 hover:text-emerald-950 md:inline-flex"
        >
          {labels.openDemo}
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      <div className="mt-4 rounded-2xl border border-emerald-900/10 bg-gradient-to-br from-emerald-50 to-white p-5 shadow-xs md:hidden">
        <p className="text-sm leading-relaxed text-slate-600">{labels.demoHint}</p>
        <a
          href={project.demoHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-800 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-900"
        >
          <Play className="h-4 w-4" />
          {labels.openDemoMobile}
        </a>
      </div>

      <div className="mt-4 hidden overflow-hidden rounded-2xl border border-emerald-900/10 bg-white shadow-xs md:block">
        <iframe
          src={project.demoHref}
          title={project.demoLabel ?? project.title}
          className="h-[min(70vh,720px)] w-full min-h-[420px]"
          sandbox="allow-scripts allow-same-origin"
        />
      </div>
    </section>
  );
}
