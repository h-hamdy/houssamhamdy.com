import { readFile, writeFile } from "node:fs/promises";

const file = new URL("../../public/projects/paketfix/diagrams/architecture.svg", import.meta.url);
const svg = await readFile(file, "utf8");
// Mermaid's inline !important colors otherwise override the embedded dark palette.
await writeFile(file, svg.replace(/style="[^"]*"/g, style => style.replace(/\s*!important/g, "")));
