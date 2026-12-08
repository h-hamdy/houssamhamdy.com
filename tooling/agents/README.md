# Project agent tooling

This setup is repository-scoped. Application source, root package.json, root package-lock.json, TypeScript settings and component configuration were not changed. The latest environment-setup request explicitly authorizes AGENTS.md, skills and engineering documentation, superseding the earlier README-only documentation constraint for this task.

## Prerequisites and reproduction

Verified environment: Ubuntu 24.04.5 LTS on WSL2, Linux filesystem, Node 26.13.1, npm 11.20.0, Codex CLI 0.169.0. npm is the only detected package manager among npm/pnpm/yarn/bun. Existing global @playwright/cli 0.1.24 and cached Chromium are reused, not installed or updated. No Playwright test runner or MCP is added.

From the repository root:

```sh
npm ci --prefix tooling/agents --ignore-scripts
codex mcp list --json
playwright-cli -s=website open http://localhost:3000 --config=.playwright/cli.config.json
playwright-cli -s=website run-code --filename=tooling/agents/browser-check.js
playwright-cli -s=website close
```

Start/reuse the existing application with npm run dev. browser-check.js targets localhost:3000; edit its local base constant for a different port. It is a CLI verification scenario, not adoption of a testing framework. The browser config enables chromiumSandbox, selects cached Chromium via the chromium channel, and writes artifacts to ignored output/playwright. Do not add --no-sandbox or weaken host security. If the shared browser/CLI is missing on another machine, inspect the official Playwright skill and agree on a project-local runtime installation; do not run a global installer.

Repository skill discovery follows .agents/skills. Codex's skills/list API recognized all six local skills with repo scope and no discovery errors. Custom skills pass the built-in skill-creator validator. The official shadcn frontmatter has upstream-specific keys; it is preserved and was accepted by Codex discovery rather than rewritten to satisfy the narrower built-in validator.

Restart/reopen the Codex session to load project MCP tools and root instructions into the active conversation. Skills can hot-reload; if missing, restart. Codex mcp list recognizes all three entries, but that alone is not an operational test. Project configs require a trusted project; no global trust setting was modified. Configured cwd and executable paths are absolute for this checkout: update only .codex/config.toml if relocating. Do not run codex mcp add, which may write global configuration.

## Official skills and provenance

All four upstream skills are unmodified snapshots in .agents/skills; source paths, exact revisions, and every installed file hash are in skills-lock.json. No global skill install command was used.

| Skill | Official source | Revision | Purpose |
| --- | --- | --- | --- |
| vercel-react-best-practices | vercel-labs/agent-skills, skills/react-best-practices | 5a37a6329fbad3666c3207392a6a7c0110e92efb | React/RSC, waterfalls, rendering and bundles |
| web-design-guidelines | vercel-labs/agent-skills, skills/web-design-guidelines | 5a37a6329fbad3666c3207392a6a7c0110e92efb | Interface and accessibility reviews |
| shadcn | shadcn-ui/ui, skills/shadcn | 0e5b2e621a9ee4cf6a604bbe6c5c0d5b70561eb4 | Registry, composition and theme APIs |
| playwright | openai/skills, skills/.curated/playwright | 49f948faa9258a0c61caceaf225e179651397431 | CLI browser inspection/screenshots |

Local skills: engineering-editorial-design and engineering-quality-review, versioned with this repository. Built-in skill-creator/skill-installer were reused. The preexisting global playwright-cli skill remains untouched; prefer the requested repository playwright skill to avoid redundant workflows. Generic Vercel/shadcn instructions never override project appearance, scope or approval policy. In particular, never execute upstream @latest/init/add-all/global-install examples without applying AGENTS.md.

To reproduce official snapshots, use the built-in skill-installer with --repo, --path, --ref and --dest "$PWD/.agents/skills" for the source paths above. Its default destination is global, so --dest is mandatory. It refuses existing destinations. For an update, first review upstream instructions/diffs at a new immutable revision, stage downloads outside the repository, compare against skills-lock.json, then replace only the selected skill after review and refresh its hashes. Avoid duplicate skill names. Source repositories: https://github.com/vercel-labs/agent-skills, https://github.com/shadcn-ui/ui, https://github.com/openai/skills.

## MCP status

All configuration is in .codex/config.toml and executables are in tooling/agents/node_modules/.bin. Exact direct versions and transitive integrity are in this folder's separate manifest/lockfile. Lifecycle scripts were disabled during installation.

| Server | Package/version | Status and actual test |
| --- | --- | --- |
| next-devtools | next-devtools-mcp 0.4.2 | Configured, recognized, deliberately disabled; not connected or operationally tested |
| context7 | @upstash/context7-mcp 4.9.1 | Initialized, tools listed, successful public Next.js library resolution without a key |
| shadcn | shadcn 4.23.1 | Initialized, tools listed, successful get_project_registries; read-only CLI info recognized existing Radix Button/Sheet |
| Playwright MCP | Not installed | Official CLI skill and existing CLI are sufficient; avoid duplicate browser automation |

Context7 exposes resolve-library-id and query-docs. Library resolution was tested; version-specific document queries were not separately tested. For unfamiliar/version-sensitive APIs resolve the library first, then request docs matching the installed version. Never include private source or credentials in queries. If authentication or quota requires a key, supply CONTEXT7_API_KEY in the launching environment; config forwards it via env_vars. Do not put keys in files or CLI args. OAuth login was not required for these stdio tests.

shadcn exposes registry discovery/list/search/view/examples, add-command generation and an audit checklist. Registry detection was tested; no add/init/apply or application dependency change was performed. Generated add commands still require dependency-policy approval.

Next DevTools offers nextjs_index, nextjs_call, nextjs_docs and browser_eval according to official docs/package source; capabilities were inspected statically, not through a running connection. Next.js 16.4.6 already exists and has a dev MCP endpoint, so application initialization is not missing. Webpack does not support the Turbopack-only compilation tools. Do not install the alternative browser tool suggested by browser_eval: the Playwright CLI is already available.

## Security limitation

npm audit reported three tooling findings: two high and one moderate, rooted in next-devtools-mcp 0.4.2 pinning @modelcontextprotocol/sdk 1.25.2 and its nested @hono/node-server. npm reports no automatic fix for the pinned SDK chain. A patched SDK release exists, but was not substituted: an override needs a compatibility/security decision. The Next server remains disabled. The vulnerable packages remain on disk in isolated agent tooling; this is not a clean audit. Review an upstream fixed release or separately approve/test a dependency override before enabling it. Do not run npm audit fix --force. Root application dependencies were not changed by this finding.

Official configuration references:
- https://developers.openai.com/codex/skills
- https://developers.openai.com/codex/mcp
- https://nextjs.org/docs/app/guides/mcp
- https://github.com/upstash/context7
- https://ui.shadcn.com/docs/skills
- https://ui.shadcn.com/docs/mcp

## Isolation verification and unavoidable state

No global npm packages, global shell instructions, unrelated repositories or global Codex configuration were intentionally modified. Before/after SHA-256 checks confirm application files and global config/user-installed skill files remain unchanged; npm global inventories match. All new project skills/configurations are local. No commits/push/deployment occurred.

Important exception: invoking the installed Codex CLI for discovery/verification automatically refreshed bundled ~/.codex/skills/.system files. Therefore global skills as a whole cannot be reported unchanged. See isolation-report.json for exact affected paths. No manual global restore was attempted because that would require further global modification. This was an unintended runtime side effect, not an authorized global skill installation. Future verification should avoid starting another Codex process unless that refresh behavior is acceptable.

Shared artifacts used/created: npm download/cache/log entries, existing Playwright browser/session cache, Codex runtime/cache/SQLite state from the discovery process, and temporary source/probe files under /tmp. No system browser was downloaded. Project screenshots/snapshots are ignored. Existing source photo, CV, IDE staging, original misnamed specification and prior implementation are preserved.

The canonical V3 specification is a byte-identical copy of the Revision 3 text previously stored under the V2 filename; this setup did not invent or revise product requirements. The reference screenshot named in that specification is still missing.

## Verification results for this setup

- All six project skills were discovered by Codex 0.169.0 as repo-scoped with no discovery errors. Both custom skills passed the built-in validator. Skill provenance checks match the staged official snapshots.
- codex mcp list recognizes Context7, shadcn and the disabled Next DevTools entry. Context7 initialization/tools/library resolution and shadcn initialization/tools/project registry detection succeeded via independent stdio probes. These connections are not injected into the current conversation; restart the session to load them.
- npm run typecheck passed; git diff --check passed. No lint or test script exists in the application. Production build was not rerun for this documentation/tooling-only task.
- Existing development server on port 3000 was reused; attempted second dev server was refused by Next.js and exited. The existing server was not stopped.
- Browser ran on WSL with Chromium sandbox enabled. All five page routes returned HTTP 200, had a single h1 and visible blueprint grid, and no horizontal overflow at 1440×900, 1280×800, 768×1024, 390×844 and 320×568. Screenshots at all five sizes were captured and inspected.
- The full browser-check.js scenario FAILED at mobile menu activation: dialog did not appear after keyboard Enter. Console inspection showed HMR WebSocket handshake failures (ERR_INVALID_HTTP_RESPONSE), JavaScript Invalid or unexpected token errors, and preload warnings. No claim of clean console, successful hydration, or working interactions is made. Focus wrapping/restoration, forced colors and final missing-route checks in that scenario were not reached. Investigate dev-server/client delivery before treating the interaction workflow as verified; no website fix was made under this environment-only assignment.
- Browser checks cover both themes and verify that the selected theme persists. Article readability and article-local sidebar checks remain pending. No accessibility compliance or performance score is claimed.

Readiness: project-scoped tooling and instructions are installed, but full readiness is qualified by disabled Next DevTools, the current dev-server interaction failure and the Codex bundled-system-skill refresh side effect.

The exact maintained file inventory is in files.json, with every upstream skill file listed. At 320px the Menu label also wraps across lines; this is a visual issue recorded for a future authorized UI fix. Generated screenshots/snapshots are ignored and not maintained source.
