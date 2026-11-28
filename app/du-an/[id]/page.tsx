import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { vi } from "@/i18n/vi";
import { PROJECTS, findProject } from "@/data/projects";
import { ProjectDetail } from "@/components/project-detail";

// Static export: one page per project, nothing rendered on demand.
export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ id: p.id }));
}

/** Static HTML is Vietnamese, so search engines get the Vietnamese description of each project. */
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const project = findProject(id);
  return project ? { description: vi.projects[project.id].challenge } : {};
}

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = findProject(id);
  if (!project) notFound();
  return <ProjectDetail id={project.id} />;
}
