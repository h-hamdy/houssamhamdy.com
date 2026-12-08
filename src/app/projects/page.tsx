import type { Metadata } from "next";
import { contact } from "@/config/contact";
import { ProjectFilters } from "@/components/projects/project-filters";
import { ProjectsList } from "@/components/projects/projects-list";
import { getAllProjects, getProjectCategories, getProjectsByCategory } from "@/lib/content/projects";
export const metadata:Metadata={title:"Projects",description:"Engineering projects and technical case studies by Houssam Hamdy."};
export default async function ProjectsPage({searchParams}:{searchParams:Promise<{category?:string|string[]}>}){
 const categories=await getProjectCategories();const value=(await searchParams).category;
 const selected=categories.find(c=>c.toLowerCase()===value)??"All";
 const projects=selected==="All"?await getAllProjects():await getProjectsByCategory(selected);
 return <div data-compact-page><h1 className="sr-only">Projects</h1><ProjectFilters selected={selected} categories={categories}/><ProjectsList projects={projects}/>
 <p className="mt-8 text-sm text-muted-foreground">More projects on <a href={contact.github} className="text-link">GitHub <span aria-hidden="true">↗</span></a>.</p></div>;
}
