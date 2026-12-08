import assert from "node:assert/strict";
import { readFile, access, readdir } from "node:fs/promises";
import { stripTypeScriptTypes } from "node:module";

const root = new URL("../../", import.meta.url);
const source = await readFile(new URL("src/lib/technology-icons.ts", root), "utf8");
const { TECHNOLOGY_ICONS, getTechnologyIcon } = await import(
  `data:text/javascript;base64,${Buffer.from(stripTypeScriptTypes(source)).toString("base64")}`
);

for (const [label, icon] of Object.entries(TECHNOLOGY_ICONS)) {
  assert.equal(getTechnologyIcon(` ${label.toUpperCase()} `), icon);
  for (const asset of [icon.icon, icon.darkIcon].filter(Boolean)) {
    assert.match(asset, /^\/icons\/technologies\/[a-z0-9-]+\.svg$/);
    await access(new URL(`public${asset}`, root));
  }
}
for (const [alias, canonical] of [
  ["nextjs", "Next.js"], ["Nest.js", "NestJS"], ["postgres", "PostgreSQL"],
  ["cpp", "C++"], ["Docker Compose", "Docker"], ["react.js", "React"],
]) assert.equal(getTechnologyIcon(alias), getTechnologyIcon(canonical));
for (const unknown of ["", "Unknown Technology", "constructor", "__proto__", "toString"])
  assert.equal(getTechnologyIcon(unknown), undefined);

const assets = await readdir(new URL("public/icons/technologies/", root));
for (const name of assets.filter(name => name.endsWith(".svg"))) {
  const svg = await readFile(new URL(`public/icons/technologies/${name}`, root), "utf8");
  assert.match(svg, /<svg\s/);
  assert.doesNotMatch(svg, /<script\b|<foreignObject\b|\bon\w+\s*=|(?:href|src)\s*=\s*["']https?:/i);
}
console.log(`Technology checks passed: ${Object.keys(TECHNOLOGY_ICONS).length} registry entries, local SVGs, aliases and unknown-label fallback.`);
