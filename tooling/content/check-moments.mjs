import assert from "node:assert/strict";
import { stripTypeScriptTypes } from "node:module";
import { readFile, writeFile, mkdir, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

await mkdir("output/content-check", { recursive: true });
const source = await readFile("src/lib/content/moments.ts", "utf8");
await writeFile("output/content-check/moments.mjs", stripTypeScriptTypes(source.replace('import "server-only";', "")));
const { parseMoment, readMoments, getAllMoments, getMomentBySlug } = await import("../../output/content-check/moments.mjs");
const template = await readFile("content/templates/moment.mdx", "utf8");
assert.equal(parseMoment(template, "template").metadata.draft, true);
assert.throws(() => parseMoment(template.replace("draft: true", "draft: false"), "undated-publication"));
assert.throws(() => parseMoment(template.replace("publishedAt: null", "publishedAt: 2026-02-30"), "invalid-date"));
assert.throws(() => parseMoment(template.replace("slug: your-moment", "slug: ../escape"), "invalid-slug"));
assert.throws(() => parseMoment(template.replace("draft: true", "draft: true\ncover: /moments/photo.webp"), "missing-alt"));
assert.throws(() => parseMoment(template.replace("draft: true", "draft: true\ncover: https://example.com/photo.webp\ncoverAlt: Photo"), "remote-cover"));
assert.throws(() => parseMoment(template.replace("draft: true", "draft: true\ndraft: false"), "duplicate-key"));
const directory = await mkdtemp(join(tmpdir(), "moment-content-check-"));
try {
  await writeFile(join(directory, "one.mdx"), template);
  await writeFile(join(directory, "two.mdx"), template);
  await assert.rejects(readMoments(directory), /Duplicate moment slug/);
  await writeFile(join(directory, "two.mdx"), template.replace("slug: your-moment", "slug: another-moment").replace("publishedAt: null", 'publishedAt: "2026-01-02"'));
  assert.deepEqual((await readMoments(directory)).map(document => document.metadata.slug), ["another-moment", "your-moment"]);
  const content = join(directory, "content/moments");
  await mkdir(content, { recursive: true });
  await writeFile(join(content, "draft.mdx"), template);
  await writeFile(join(content, "published.mdx"), template.replace("slug: your-moment", "slug: published-moment").replace("publishedAt: null", 'publishedAt: "2026-01-02"').replace("draft: true", "draft: false"));
  const cwd = process.cwd();
  const environment = process.env.NODE_ENV;
  try {
    process.chdir(directory);
    process.env.NODE_ENV = "production";
    assert.deepEqual((await getAllMoments()).map(moment => moment.metadata.slug), ["published-moment"]);
    assert.equal(await getMomentBySlug("your-moment"), undefined);
    assert.equal(await getMomentBySlug("../missing"), undefined);
    process.env.NODE_ENV = "development";
    assert.equal((await getAllMoments()).length, 2);
  } finally {
    process.chdir(cwd);
    if (environment === undefined) delete process.env.NODE_ENV;
    else process.env.NODE_ENV = environment;
  }
} finally {
  await rm(directory, { recursive: true, force: true });
}
console.log("Moment checks passed: template, dates, publishing requirements, image alternatives, local assets, duplicate keys/slugs, ordering, draft exclusion and invalid slugs.");
