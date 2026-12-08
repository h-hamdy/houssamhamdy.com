import "server-only";
import { cache } from "react";
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { parseDocument } from "yaml";
import { z } from "zod";

const momentSchema = z.object({
  title: z.string().trim().min(1),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  description: z.string().trim().min(1),
  publishedAt: z.iso.date().nullable(),
  draft: z.boolean(),
  cover: z.string().regex(/^\/(?!\/)[^\s]*$/).optional(),
  coverAlt: z.string().trim().min(1).optional(),
}).strict().superRefine((moment, context) => {
  if (!moment.draft && !moment.publishedAt) context.addIssue({ code: "custom", message: "Published moments require a publication date" });
  if (moment.cover && !moment.coverAlt) context.addIssue({ code: "custom", message: "A cover image requires coverAlt" });
});

export interface MomentDocument {
  metadata: z.infer<typeof momentSchema>;
  body: string;
}

export function parseMoment(source: string, filename: string): MomentDocument {
  const match = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)([\s\S]*)$/.exec(source);
  if (!match || match[1] === undefined) throw new Error(`${filename}: YAML frontmatter required`);
  const yaml = parseDocument(match[1], { uniqueKeys: true });
  if (yaml.errors.length) throw new Error(`${filename}: ${yaml.errors.map(error => error.message).join("; ")}`);
  const metadata = momentSchema.safeParse(yaml.toJS({ maxAliasCount: 20 }));
  if (!metadata.success) throw new Error(`${filename}: ${metadata.error.message}`);
  return { metadata: metadata.data, body: match[2] ?? "" };
}

export async function readMoments(directory: string): Promise<MomentDocument[]> {
  const files = (await readdir(directory)).filter(file => file.endsWith(".mdx")).sort();
  const documents = await Promise.all(files.map(async file => parseMoment(await readFile(join(directory, file), "utf8"), file)));
  const slugs = new Set<string>();
  for (const { metadata } of documents) {
    if (slugs.has(metadata.slug)) throw new Error(`Duplicate moment slug: ${metadata.slug}`);
    slugs.add(metadata.slug);
  }
  return documents.sort((a, b) => (b.metadata.publishedAt ?? "").localeCompare(a.metadata.publishedAt ?? "") || a.metadata.slug.localeCompare(b.metadata.slug));
}

export const getAllMoments = cache(async () => (await readMoments(join(process.cwd(), "content/moments")))
  .filter(moment => process.env.NODE_ENV !== "production" || !moment.metadata.draft));
export async function getMomentBySlug(slug: string) {
  return (await getAllMoments()).find(moment => moment.metadata.slug === slug);
}
