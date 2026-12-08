import type { Metadata } from "next";
import { ExternalArrow } from "@/components/ui/external-arrow";
import { contact } from "@/config/contact";
import { ProjectsBrowser } from "@/components/projects/projects-browser";
import { ProjectListItem } from "@/components/projects/project-list-item";
import { getAllProjects, getProjectCategories } from "@/lib/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Engineering projects and technical case studies by Houssam Hamdy.",
};

export default async function ProjectsPage({ searchParams }: {
  searchParams: Promise<{ category?: string | string[] }>;
}) {
  // Resolve the request query so shared category URLs render on the server.
  await searchParams;
  const [projects, categories] = await Promise.all([getAllProjects(), getProjectCategories()]);
  const entries = projects.map(project => ({
    id: project.id,
    categories: project.categories,
    content: <ProjectListItem key={project.id} project={project} />,
  }));

  return (
    <div data-compact-page>
      <h1 className="sr-only">Projects</h1>
      <ProjectsBrowser categories={categories} entries={entries} />
      <p className="mt-8 text-sm text-muted-foreground">
        More projects on <a href={contact.github} className="text-link">GitHub <span aria-hidden="true"><ExternalArrow /></span></a>.
      </p>
    </div>
  );
}
