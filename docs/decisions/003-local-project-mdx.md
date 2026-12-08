# ADR-003: Local project MDX

Status: Accepted — the owner requested local MDX project content, runtime validation,
static detail pages, reusable MDX components and featured-project integration.

## Decision

Each project has one local MDX file with YAML frontmatter. Zod validates metadata;
Node discovers files. Server-only wrappers expose content to the App Router.
`@mdx-js/mdx` evaluates trusted repository content on the server, `remark-gfm`
provides tables, and Shiki highlights code on the server. Only copy buttons add
client state. Package versions are pinned in package.json and package-lock.json.
No CMS, database, remote content execution, GitHub API, or diagram runtime is used.
Local SVG/image figures support diagrams. The registered MDX component map is the
extension point for custom interactive React components.

## Alternatives and trade-offs

Plain Markdown cannot embed React components. Next.js does not parse MDX or YAML
natively. Hand-written parsers and highlighters would add correctness and maintenance
risk; the selected packages add server/build dependency weight. Static detail pages
are generated from published slugs. URL-filtered indexes use server rendering.
Publishing requires a rebuild. Draft previews are development-only and explicitly
labeled. All public getters share the production draft exclusion rule.

## Consequences

Owner update: Projects uses a fixed, validated category taxonomy and navigation
order: Full-stack, Backend, AI, Unix, Networking, DevOps, Graphics, Algorithms.
All filters remain visible even when a category has no published content. Project
membership still comes exclusively from MDX frontmatter; see the authoring guide
for the owner-approved classification.

Incomplete case studies remain drafts; missing facts are never invented to publish
them. `startDate: null` and an empty stack are permitted for drafts only. Future
Writing integration may reuse the compiler/components; its content engine is not
implemented by this decision. Canonical domain policy, CI and deployment remain
outside this implementation. See ../adding-projects.md for authoring and verification.
