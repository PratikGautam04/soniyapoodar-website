
import { notFound } from "next/navigation";

import { getProjectBySlug, PROJECTS } from "@/data/portfolio";
import { ProjectDetail } from "@/components/ProjectDetail";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const relatedProjects = PROJECTS
    .filter((item) => item.id !== project.id)
    .sort((a, b) => {
      const aSameCategory = a.category === project.category;
      const bSameCategory = b.category === project.category;

      if (aSameCategory && !bSameCategory) return -1;
      if (!aSameCategory && bSameCategory) return 1;

      return 0;
    })
    .slice(0, 3);

  return (
    <ProjectDetail
      project={project}
      relatedProjects={relatedProjects}
    />
  );
}
