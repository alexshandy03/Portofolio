import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ProjectDetail } from "@/components/ProjectDetail";
import {
  getAllProjectSlugs,
  getProjectBySlug,
} from "@/data/projects";

export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug("en", slug) ?? getProjectBySlug("id", slug);

  if (!project) {
    return {
      title: "Project not found",
    };
  }

  return {
    title: `${project.title} · Alexandra Shandy`,
    description: project.summary,
  };
}

function ProjectDetailFallback() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="h-4 w-36 animate-pulse rounded bg-emerald-100" />
      <div className="mt-5 h-8 w-full max-w-xl animate-pulse rounded bg-emerald-100 sm:mt-6 sm:h-10" />
      <div className="mt-4 h-16 w-full max-w-2xl animate-pulse rounded bg-emerald-50 sm:h-20" />
      <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-6 lg:grid-cols-3">
        <div className="h-36 animate-pulse rounded-2xl bg-white sm:h-40" />
        <div className="h-36 animate-pulse rounded-2xl bg-white sm:h-40 lg:col-span-2" />
      </div>
    </div>
  );
}

async function ProjectPageContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug("id", slug);

  if (!project) {
    notFound();
  }

  return <ProjectDetail slug={slug} />;
}

export default function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<ProjectDetailFallback />}>
      <ProjectPageContent params={params} />
    </Suspense>
  );
}
