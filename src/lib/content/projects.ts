import "server-only";
import { cache } from "react";
import { join } from "node:path";
import { readProjects, visibleProjects } from "./project-reader";
import { PROJECT_CATEGORIES } from "./project-schema";

const load = cache(async()=>visibleProjects(await readProjects(join(process.cwd(),"content/projects")), process.env.NODE_ENV === "production"));
export const getAllProjects = cache(async()=>(await load()).map(document=>document.metadata));
export async function getProjectBySlug(slug:string){return (await load()).find(document=>document.metadata.slug===slug);}
export async function getFeaturedProjects(){return (await getAllProjects()).filter(project=>project.featured);}
export async function getProjectsByCategory(category:string){return (await getAllProjects()).filter(project=>project.categories.some(value=>value.toLowerCase()===category.toLowerCase()));}
export async function getProjectCategories(){return [...PROJECT_CATEGORIES];}
export async function getProjectSlugs(){return (await getAllProjects()).map(project=>project.slug);}
export async function getRelatedProjects(slug:string){const projects=await getAllProjects();const current=projects.find(p=>p.slug===slug);return current ? projects.filter(p=>p.slug!==slug && p.categories.some(c=>current.categories.includes(c))).slice(0,3):[];}
