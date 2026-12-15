import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import ProjectDetails from "@/components/portfolio/project-details";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ lang?: string }>;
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





async function ProjectContent({ params, searchParams }: Props) {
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

export default function ProjectPage(props: Props) {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-background">
          <div className="text-sm text-muted animate-pulse">
            Cargando proyecto...
          </div>
        </main>
      }
    >
      <ProjectContent {...props} />
    </Suspense>
  );
}
