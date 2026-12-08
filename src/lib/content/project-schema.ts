import { z } from "zod";

export const PROJECT_CATEGORIES = [
 "Full-stack", "Backend", "AI", "Unix", "Networking", "DevOps", "Graphics", "Algorithms",
] as const;

const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine(value => !Number.isNaN(Date.parse(value)) && new Date(value).toISOString().slice(0,10) === value, "Invalid calendar date");
const localPath = z.string().regex(/^\/(?!\/)[^\s]*$/, "Use a local /public asset path");
const url = z.url().refine(value => ["https:", "http:"].includes(new URL(value).protocol), "Use HTTP(S)");
export const projectSchema = z.object({
 title: z.string().trim().min(1), slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
 description: z.string().trim().min(1), type: z.enum(["professional","personal","academic","experimental"]),
 categories: z.array(z.enum(PROJECT_CATEGORIES)).min(1), technologies: z.array(z.string().trim().min(1)),
 status: z.enum(["completed","in-progress","production","archived"]),
 startDate: date.nullable(), endDate: date.nullable().optional(), featured: z.boolean(), order: z.number().int().nonnegative(),
 github: url.optional(), demo: url.optional(), website: url.optional(), cover: localPath.optional(), organization: z.string().min(1).optional(),
 role: z.string().min(1).optional(), collaborators: z.array(z.string().min(1)).optional(),
 relatedArticles: z.array(z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)).optional(), draft: z.boolean(),
}).strict().superRefine((p, ctx) => {
 if(!p.draft && (!p.startDate || p.technologies.length === 0)) ctx.addIssue({code:"custom",message:"Published projects require a verified startDate and technology stack"});
 if(p.startDate && p.endDate && p.endDate < p.startDate) ctx.addIssue({code:"custom",message:"endDate precedes startDate"});
});
export type ProjectMetadata = z.infer<typeof projectSchema>;
