# Adding a project

Each project lives in one trusted, local `content/projects/*.mdx` file. Metadata,
index cards/rows, categories, featured homepage entries and detail routes are all
derived from that file. The filename need not match the slug. Restart/rebuild to
publish a new file in production; there is no external CMS or GitHub request.

## Authoring

Copy `content/templates/project.mdx` into `content/projects/your-project.mdx`.
Keep `draft: true` while verifying facts. Write Markdown below the YAML frontmatter.
Sections are suggestions, not a required case-study structure. Start body headings
at `##`; the reusable template supplies the only h1. Heading IDs and the table of
contents are generated from the parsed MDX syntax tree, not a regex over code blocks.
Repeated headings receive numbered IDs. Only `##` headings appear in the sidebar; `###` and lower headings retain anchors without adding sidebar entries.

## Frontmatter

| Field | Rules |
| --- | --- |
| title, description | Required nonempty strings |
| slug | Required unique lowercase kebab-case URL segment |
| type | professional, personal, academic, experimental |
| categories | Required nonempty array from Full-stack, Backend, AI, Unix, Networking, DevOps, Graphics, Algorithms |
| technologies | Required string array; can be empty only while draft |
| status | completed, in-progress, production, archived |
| startDate | Required ISO calendar date `YYYY-MM-DD`; `null` is allowed only for drafts |
| endDate | Optional ISO date or null, cannot precede startDate |
| featured | Required boolean; controls homepage inclusion |
| order | Required nonnegative integer; lower values appear first |
| github, demo, website | Optional HTTP(S) URL |
| cover | Optional `/public` asset URL, e.g. `/projects/demo/overview.png` |
| organization, role | Optional nonempty strings |
| collaborators | Optional string array |
| relatedArticles | Optional array of Writing slugs; these must identify published writing when used |
| draft | Required boolean |

Unknown keys, malformed dates/URLs, duplicate YAML keys and duplicate slugs fail
validation with a filename. All files are validated, including drafts, so mistakes
are visible during the build. Order ties use newest startDate, then slug. Related
projects share at least one category and follow the same order, excluding self.
Dates must be verified facts. Do not replace unknown dates with today's date.

## Project categories

The Projects navigation always displays `All`, then `Full-stack`, `Backend`, `AI`,
`Unix`, `Networking`, `DevOps`, `Graphics`, `Algorithms`, in that order. Empty
categories show the existing empty state. Categories are validated against
`PROJECT_CATEGORIES` in `src/lib/content/project-schema.ts`; `All` is only a filter,
not frontmatter metadata. Draft exclusion still applies to project listings.

Use the owner's classification when authoring these case studies:

| Project | Categories |
| --- | --- |
| Paketfix | Full-stack, Backend |
| Royal Air Maroc | AI, Backend |
| COD Confirmation | AI, Backend |
| WhatsApp SDK | Backend |
| Ft_Transcendence | Full-stack, Networking |
| CRM System | Full-stack, Backend |
| FocusTracker | Full-stack |
| Webserv | Networking, Unix |
| Minishell | Unix |
| Pipex | Unix |
| Dining Philosophers | Unix, Algorithms |
| Cub3D | Graphics, Algorithms |
| So Long | Graphics |
| Inception | DevOps, Unix |
| Born2beroot | Unix, DevOps |
| Push Swap | Algorithms |
| Libft | Algorithms |

Only projects with an authored MDX file appear in listings. This classification
does not create or publish case studies or supply unverified project details.

## MDX components

Technology frontmatter automatically uses the shared `TechnologyStack` and
`TechnologyBadge` components on project pages, listings and homepage featured
projects. Keep using labels such as `Next.js`, `NestJS` and `PostgreSQL`; aliases
like `nextjs`, `postgres` and `cpp` resolve through `src/lib/technology-icons.ts`.
The original label stays visible. Unknown technologies render as text-only badges.
All SVGs live in `public/icons/technologies/`; monochrome dark variants switch with
the existing theme CSS, without client JavaScript or a CDN. To extend the registry,
add the local SVG and its registry entry (and aliases if needed).

These components are also available inside MDX:

```mdx
<TechnologyStack technologies={["Next.js", "TypeScript", "PostgreSQL"]} />
<TechnologyBadge technology="Docker" />
```

`TechnologyStack` accepts `technologies: readonly string[]` and an optional accessible
`label` (default `Technologies`). `TechnologyBadge` accepts `technology: string`.
For other React pages, import from `@/components/technologies/technology-stack`
or `@/components/technologies/technology-badge`.

Fenced code automatically receives server-rendered Shiki highlighting and a copy
button. Unknown language names fall back to plain text. Only the copy control ships
client JavaScript. Markdown GFM tables scroll inside their own container on mobile.

```mdx
<Callout title="Trade-off">Explain a decision and its constraints.</Callout>

<Figure src="/projects/example/screenshot.png" alt="Descriptive screenshot alternative" caption="What this figure demonstrates." />

<ArchitectureDiagram src="/projects/example/architecture.svg" alt="Describe the system and connections" caption="System boundary and data flow." />

<Terminal>{`npm run build\nBuild completed`}</Terminal>

<Video src="/projects/example/demo.webm" title="A demonstration of the workflow" poster="/projects/example/poster.png" />
```

Put screenshots, authored SVG diagrams and videos in `public/projects/<slug>/`.
Use `Figure` for captions; avoid remote assets and add informative alternatives.
For a smaller overview screenshot, add `size="compact"` (maximum 416px wide,
shrinking to fit mobile). Optional numeric `width` and `height` props describe the
source image dimensions and reserve its aspect ratio while it loads.
Architecture diagrams are local SVG/image figures; no Mermaid client runtime or
third-party drawing service is installed. Video uses native accessible controls.

To embed a custom React component, implement it in `src/components/mdx/` and register
it in `mdxComponents` in `components.tsx`. Use `"use client"` only for browser state
or event handlers, and pass serializable props across that boundary. MDX is executed
JavaScript, so only reviewed repository content is accepted. Never evaluate submitted
or remote MDX. The file loader and compiler use `server-only` boundaries.

## Publishing and featuring

Set a verified startDate and stack, complete the case study, then set `draft: false`.
Use `featured: true` and `order` to feature it without editing the homepage.
Set `draft: true` again to unpublish it and rebuild/redeploy. In development, drafts
are previewable with a notice and noindex metadata. Production excludes them from
all getters, categories, homepage, related/previous/next navigation, static params,
metadata and direct detail URLs (404). No draft-preview override exists in production.
An invalid or unknown slug returns 404. Removing a published slug may require a
separately configured redirect; none is invented automatically.

The initial Paketfix and Webserv texts use the repository specification and approved
UI reference only. Minishell has no verified technical source here. All three remain
drafts; consequently a production build initially has an empty Projects index and
no featured projects. This is intentional, rather than publishing incomplete claims.
CRM's earlier UI mock has been removed as the requested initial collection changed.

## Verification

Run `node tooling/content/check.mjs`, `npm run typecheck` and `npm run build`.
No application lint script is currently configured. Do not claim a lint pass.
Open `/projects`, test its URL filters, then inspect `/projects/<slug>` on desktop
and mobile in both themes. For production visibility, use `npm start` after building.
