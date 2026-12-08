import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { parseDocument } from "yaml";
import { projectSchema } from "./project-schema";
import type { Project } from "@/features/projects/types";

export interface ProjectDocument { metadata: Project; body: string }
export function parseProject(source: string, filename: string): ProjectDocument {
 const match = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)([\s\S]*)$/.exec(source);
 if(!match || match[1] === undefined) throw new Error(`${filename}: YAML frontmatter required`);
 const yaml = parseDocument(match[1], { uniqueKeys: true });
 if(yaml.errors.length) throw new Error(`${filename}: ${yaml.errors.map(e=>e.message).join("; ")}`);
 const result = projectSchema.safeParse(yaml.toJS({maxAliasCount: 20}));
 if(!result.success) throw new Error(`${filename}: ${result.error.message}`);
 return {metadata:{...result.data,id:result.data.slug},body:match[2] ?? ""};
}
export async function readProjects(directory: string): Promise<ProjectDocument[]> {
 const files = (await readdir(directory)).filter(name=>name.endsWith(".mdx")).sort();
 const documents = await Promise.all(files.map(async file=>parseProject(await readFile(join(directory,file),"utf8"),file)));
 const seen = new Set<string>();
 for(const {metadata} of documents){if(seen.has(metadata.slug)) throw new Error(`Duplicate project slug: ${metadata.slug}`);seen.add(metadata.slug);}
 return documents.sort((a,b)=>a.metadata.order-b.metadata.order || (b.metadata.startDate ?? "").localeCompare(a.metadata.startDate ?? "") || a.metadata.slug.localeCompare(b.metadata.slug));
}
export function visibleProjects(documents: readonly ProjectDocument[], production: boolean) {
 return documents.filter(document=>!production || !document.metadata.draft);
}
