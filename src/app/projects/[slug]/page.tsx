import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";


import { projects } from "@/data/projects";
import ProjectDetails from "@/components/portfolio/project-details";

type Props = {
  params: Promise<{
    slug: string;
  }>;
  searchParams: Promise<{
    lang?: string;
  }>;
};

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: "Project not found",
    };
  }

  return {
    title: `${project.title} | Portfolio`,
    description: project.description.es,
  };
}

export default async function ProjectPage({
  params,
  searchParams,
}: Props) {
  const { slug } = await params;
  const { lang } = await searchParams;

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const language = lang === "en" ? "en" : "es";

  return (
    <ProjectDetails
      project={project}
      language={language}
    />
  );
}
