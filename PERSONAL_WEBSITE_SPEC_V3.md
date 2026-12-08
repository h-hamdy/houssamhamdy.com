# houssamhamdy.com — Project Specification & Engineering Brief

> **Audience:** Codex, acting as a collaborative software engineering agent.  
> **Project:** A personal engineering website, technical blog, and long-term knowledge base.  
> **Status:** Pre-implementation. This document records the owner's decisions, visual preferences, proposed architecture, and development workflow. It is not evidence that any feature has already been built.  
> **Core principle:** Visually calm, technically sophisticated, content-driven.
> **Revision:** 3 — 2026-11-30. Incorporates the owner’s five confirmed website vision decisions. Supersedes V2 while preserving technical approvals, dependency gates, and unresolved architecture choices.

---

## 1. Mission and product identity

Build `houssamhamdy.com`, the personal website of Houssam Hamdy, a software engineer based in Morocco. It should be a lasting home for technical writing, engineering projects, learning notes, professional experience, and personal interests. The site is also intended to become a public, demonstrable software engineering project that can be included in the owner's CV.

This is **not a conventional developer portfolio**, a SaaS landing page, a marketing funnel, a dashboard, or a documentation product for a commercial service. It is a personal website with the organization, readability, and technical character of a high-quality documentation site.

The visitor should feel they have entered a real engineer's corner of the internet: a place where someone documents what they learn, explains how systems work, shares useful code, and records things they build. The personal identity and professional experience should emerge naturally through the content rather than through constant self-promotion.

The site should communicate:

- **Technical credibility:** a software engineer interested in fundamentals, architecture, and how systems work internally.
- **Intellectual curiosity:** an ongoing habit of learning, experimentation, and writing.
- **Professional maturity:** simplicity, restraint, thoughtful design, and maintainable engineering.
- **Authenticity:** a personal website written by a human, not a generic collection of AI-generated résumé keywords.
- **Longevity:** an established-looking website that can be maintained and extended for years.

The confirmed editorial scope is mostly software engineering and technology, with room for personal interests, experiences, and thoughts. Traditional articles, code blocks, and explanatory diagrams are the core publishing format; interactive engineering simulations and a dedicated laboratory are outside the current scope. Ordinary site interactions such as navigation, theme switching, and code-copy controls are not excluded by this decision.

A recruiter should be able to discover the owner's work, access the CV, and inspect the project's implementation. Another engineer should be able to read and navigate a useful technical article comfortably. Neither audience should feel that the entire website exists only to advertise its owner.

## 2. Decision authority and collaboration rules

The owner has explicitly requested approval of each new tool before adoption. Codex must act as a collaborative engineer, not silently select a stack and implement everything at once.

### 2.1 Decision status definitions

- **APPROVED:** explicitly selected by the owner. May be used as part of the project, subject to the existing repository and normal setup requirements.
- **OWNER PREFERENCE:** an explicit product or visual preference. Preserve it in implementation; exact technical details may still need agreement.
- **PROPOSED:** a recommendation discussed previously but not explicitly approved. Explain it and obtain approval before adopting it.
- **PENDING:** unresolved choice. Do not silently turn it into a permanent decision.

### 2.2 Tool approval protocol

Before adding an unapproved direct dependency, framework, component package, external service, paid product, development tool, or infrastructure system:

1. Identify the concrete problem it solves in this website.
2. Explain what it does and how it works, using this project's requirements rather than generic descriptions.
3. Explain what Next.js, React, the browser, or the existing stack already provides.
4. Compare reasonable alternatives, including the option of adding nothing.
5. Discuss type safety, compatibility, bundle size, server/client boundaries, accessibility, maintenance, cost, and operational implications where relevant.
6. Recommend the simplest appropriate approach and describe the proposed implementation scope.
7. Ask the owner for explicit approval and stop at that decision boundary. Do not install or integrate the proposed tool before approval.

Do not repeatedly ask for approval of technologies already approved. React and React DOM are intrinsic to the approved Next.js stack; TypeScript and Tailwind have normal required build dependencies. shadcn/ui may generate source files and install dependencies required by selected components. Before running a setup or component-add command, disclose the direct packages and relevant component primitives it is expected to introduce, and distinguish unavoidable framework dependencies from optional choices. Do not introduce extras silently through a template or CLI preset. Explain any important choices made by scaffolding (package manager, linting configuration, component primitive backend, icon library, etc.). Do not require separate approval for every transitive dependency once the owner has approved the relevant setup.

Use the same process for major architectural decisions, particularly content storage, rendering/caching behavior, state management, and the design system. Small reversible implementation details within an approved design can be handled normally and summarized afterward. If the owner asks to build a specific feature, that authorizes the feature, not every conceivable new dependency.

### 2.3 Working with the repository

- Inspect existing files, configuration, dependency manifests, lockfiles, and Git status before initializing or editing anything. Do not assume the repository is empty.
- Respect existing user changes and repository instructions. Do not overwrite unrelated files or run destructive Git operations.
- Do not create an external repository, deploy, change DNS, or enable paid services unless authorized.
- Do not change the approved framework or design direction to suit a template.
- Prefer small, reviewable implementation steps. Explain relevant architectural trade-offs before major changes.
- After each implementation step, report changed files, decisions, verification commands and actual results, remaining limitations, and the next decision or task.
- Never claim tests passed, a deployment succeeded, a feature exists, or a performance score was achieved without verification.

## 3. Confirmed application foundation

| Technology | Status | Intended role |
| --- | --- | --- |
| Next.js | APPROVED | Main web application framework |
| Next.js App Router | APPROVED | File-based routing, layouts, rendering, metadata |
| React | Part of approved framework | Component model and native state primitives |
| TypeScript | APPROVED | Strict, end-to-end static type safety |
| Tailwind CSS | APPROVED | Styling, responsive layout and design tokens |
| shadcn/ui | APPROVED | Source-owned, customizable UI components |
| Vercel | APPROVED | Target hosting and deployment platform |
| Source Serif 4, Inter, JetBrains Mono | OWNER PREFERENCE (latest visual reference; families verified) | Editorial headings, body/UI, code/technical labels respectively; exact weights and scale to review |
| CSS custom properties | Foundation direction | Centralized, theme-aware tokens integrated with Tailwind and shadcn |

No exact framework versions or package manager have been selected in the discussion. Inspect the repository if one already exists. Otherwise, propose a compatible stable setup using official documentation and explain version choices before scaffolding. Avoid unnecessary experimental features or canary versions. Keep versions reproducible with the selected lockfile.

### 3.1 What is not approved yet

The following were discussed or are possible future choices, but are **not approved dependencies**:

| Decision area | Candidates / previous proposals |
| --- | --- |
| Repository organization | Hybrid modular vs feature-based vs simple layer-based |
| Global state | Native React and Next.js recommended; Context where useful; Zustand or Redux only if justified |
| Content source | Local Markdown/MDX, headless CMS, database, Git-based publishing |
| Content tooling | MDX integration, frontmatter parser, runtime schema validation such as Zod |
| Code rendering | Shiki or another syntax highlighting approach |
| Diagrams | Mermaid or another approach |
| Search | Build-time index, Fuse.js, other search implementations |
| Package manager | pnpm previously suggested; not yet selected |
| Component setup | shadcn configuration, component primitives, icon choices |
| Typography implementation | Source Serif 4 / Inter / JetBrains Mono are the requested reference direction; exact roles, weights, loading and scale to review; Open Sans is superseded |
| Tooling | ESLint, Prettier, test frameworks, Git hooks and commit tooling |
| Tests | Vitest, Playwright, accessibility and performance audit tools |
| Delivery | GitHub Actions, preview workflows and branch rules |
| Observability | Vercel Analytics, Speed Insights or alternatives |
| Theme | Warm paper light default and optional dark mode are approved product preferences; dark tokens, persistence and implementation tooling remain pending |

Do not install everything in this table. Tools are adopted only when their purpose becomes relevant to an approved feature and the owner approves the choice. Do not add a database, authentication, API service, NestJS, Redis, Docker, a monorepo, or global state library simply to make the stack look impressive.

## 4. Visual identity and references — revised direction

### 4.1 Primary visual reference: Zack Proser (latest owner preference)

- https://zackproser.com/blog/the-tokenizer#s7 — technical article / engineering drawing reference.
- https://zackproser.com/demos — the exact Interactives page shown in the owner's screenshot.
- Owner-supplied screenshot: `Screenshot 2026-11-29 133747.png` (provided in the design discussion; ask for it if it is not present in the workspace).

The owner explicitly likes the typography, default colors and crossed-line decoration of this site and describes the atmosphere as calm (“chill”). This is the primary visual reference going forward. The old Scott Hanselman dark-first/Open Sans direction is superseded. Do not blend incompatible heading systems or default to the previous dark palette just because it was selected earlier.

The target is an **engineering notebook / blueprint-inspired editorial website**: warm off-white paper, deep ink-blue text, burnt-orange accents, thin blue-gray graph-paper lines, elegant serif titles, highly legible sans-serif prose and small monospace technical annotations. The design should make technical writing feel approachable, considered and quietly sophisticated. It is a personal website, not a commercial dashboard or a clone of Zack's content.

Evidence and limits:

- The public Interactives page was inspected on 2026-11-30. Its footer explicitly names `Source Serif 4 / Inter / JetBrains Mono`. The supplied screenshot matches the page's heading, statistics, search/filter strip, terminal-like panel and catalogue content. The three font families are therefore verified as reference-site typography. Exact role assignments are inferred from the visible letterforms and are the proposed mapping for our site; exact CSS weights, sizes and loaded font files have not been verified.
- The linked Tokenizer article presents a technical-drawing motif with numbered sections, structured metadata, diagram captions, explanatory figures and interactive demonstrations. Use this as inspiration for rich technical writing, not as authorization to recreate its content, newsletter, or interactive features.
- The screenshot is the source of the observed paper texture, fine and coarse square grid, colors and UI proportions. Pixel samples are not authoritative CSS values, because rasterization, scaling, opacity, texture, and compositing affect the displayed colors.
- The owner's request is to adopt the visual language, not Zack's stack, branding, assets, text, business model, subscriber features, statistics or catalogue. Use original copy, real personal content and original diagrams.

### 4.2 Structural reference: Tania Rascia (retained)

Reference: https://www.taniarascia.com/

Keep the previously agreed content-led and documentation-inspired organization: clear navigation, readable long-form articles, compact writing indexes, categories and dates, straightforward personal pages and a practical independent-web feeling. Tania remains the reference for information architecture and reading usability, while Zack now leads the visual language. If a visual choice conflicts with the latest Zack-inspired direction, prefer the latest direction without sacrificing accessibility or content clarity.

### 4.3 Historical reference: Scott Hanselman (superseded)

The earlier reference was https://www.hanselman.com/about/ with an Open Sans 700 uppercase heading, measured size 27.36px, line height 1.4 and color `#F8F1EB`. These remain historical decision context only. Do not implement them as the default heading system or palette. No further approval is needed merely to remove this obsolete direction. Restrained orange accents and the established personal-developer-site personality remain compatible with the new direction.

### 4.4 Visual synthesis and design guardrails

Combine Tania's information architecture with Zack's warm technical editorial visual language and Houssam's authentic content. The intended impression is calm, curious, precise, mature and deeply technical without being corporate or sterile.

Favor:

- A paper-like canvas with restrained technical graph lines and a navy ink foreground.
- Serif editorial titles in natural sentence case, occasionally using an italic or orange word for emphasis rather than shouting in uppercase.
- Inter for comfortable reading and functional controls; monospace for labels, dates, figure identifiers, terminal snippets and code.
- Thin separators, subtle rectangular outlines, compact metadata, deliberate alignments and a strong hierarchy of information.
- Text-first article lists, useful technical diagrams, and small catalogue-style project previews when actual images are available.
- A limited amount of dark terminal-like contrast within the otherwise light composition, where meaningful to the content.

Avoid:

- Generic portfolio hero sections, giant marketing slogans, default shadcn dashboards, excessive pills or rounded cards.
- Neon/cyberpunk styling, heavy shadows, glassmorphism, animated grids, parallax and flashy decoration.
- A distracting or high-contrast graph pattern behind every paragraph, a pure-white clinical canvas, or mechanically copying the reference's exact layout.
- Fake metrics, mock testimonials, invented articles or terminal output presented as facts.
- Making every heading uppercase or every label monospace. Typography must support comprehension.

## 5. Design system and typography — revised

### 5.1 Typography

| Semantic role | Font family | Direction |
| --- | --- | --- |
| Display and editorial titles | Source Serif 4 | Expressive, book-like serif; normal sentence case, occasional italic emphasis |
| Body, navigation, buttons and form controls | Inter | Clear, modern sans-serif with a neutral editorial feel |
| Code, terminal and technical metadata | JetBrains Mono | Precise technical character; compact labels, code and figure IDs |

These are the three families named in the reference site's Interactives footer. Use them as the owner's current design target; do not substitute Open Sans or introduce a fourth family without discussing the reason. The specific font-to-role mapping is inferred from the screenshot, not a verified inspection of each computed style. The following size/weight ranges are **proposed for our prototype**, not claims about Zack's CSS and not rigid requirements:

| Element | Suggested starting scale | Weight / treatment |
| --- | --- | --- |
| Page title / article h1 | 32–48px responsive | Serif 600–700, line height 1.15–1.25 |
| Section headings | 24–32px | Serif 600–700, line height 1.25–1.35 |
| Body/article prose | 16–18px | Inter 400, line height 1.65–1.8 |
| Navigation / controls | 14–16px | Inter 500–600 |
| Small technical metadata | 11–13px | Mono 400–500, uppercase selectively, slight tracking |
| Code / terminal | 13–15px | Mono 400–500, adequate line spacing |

Review these against actual article content on mobile and desktop. Use semantic HTML headings independently of visual styling. Do not use uppercase as a default for editorial titles, tiny monospace for essential instructions, or serif for dense controls. Provide an adequate fallback stack and sensible wrapping for long words, code, and headings.

Implementation direction: use Next.js's built-in `next/font` if supported by the installed version, no new font-loading package required. The proposed configuration below illustrates the role-based CSS variable approach. Verify font exports, supported subsets, licensing, weights and build behavior before implementation. Use only the weights actually needed; `next/font/google` fetches fonts at build time and serves the resulting assets locally. If the build environment cannot reach the font provider, discuss a licensed local-font setup instead of silently falling back in production.

```tsx
import { Source_Serif_4, Inter, JetBrains_Mono } from 'next/font/google';

const editorial = Source_Serif_4({
  subsets: ['latin'],
  variable: '--font-editorial',
  display: 'swap',
});
const body = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});
const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-code',
  display: 'swap',
});
// Apply all three .variable classes to the root layout and map semantic font tokens.
```

Map the actual generated variables into the installed Tailwind version and shadcn theme. Avoid hard-coded font family strings in individual components. Check the rendered fonts in the browser, not only the stylesheet. Additional language/script support remains a decision if needed.

### 5.2 Color system: warm blueprint paper (default target)

Use a warm light paper aesthetic as the default appearance. An optional user-selectable dark mode is now approved as a product requirement. Its exact palette, toggle placement, preference persistence, system preference behavior and implementation tooling remain to be agreed. Preserve the blueprint pattern in both themes with appropriate contrast. Do not make the global theme dark by default or add a theme package without approval.

The following are **screenshot-derived seed values or clearly marked proposals** for a coherent accessible palette. They are not extracted source CSS. The screenshot contains variations in paper color around `#F9F7EF`–`#FAF8F1`, likely due to rendering/texture; use one base token rather than recreating pixel noise. The owner should review a rendered sample before finalizing exact values.

| Semantic token | Seed value | Basis / role |
| --- | --- | --- |
| `background` | `#FAF8F1` | Sampled warm paper canvas |
| `foreground` / `heading` | `#19263D` | Sampled deep ink navy |
| `muted-foreground` | `#5A677C` | Sampled slate body text, secondary information |
| `primary` / `link` | `#C4550E` | Sampled burnt-orange primary button; verify text and button contrast |
| `primary-foreground` | `#FFFFFF` | Sampled button text; contrast review required |
| `border` | `#C8CED6` | Sampled blue-gray card outline; decorative border candidate |
| `surface` | `#FFFDF8` | Proposed slightly lighter reading/card surface |
| `code-background` | `#151428` | Sampled deep ink-purple terminal background |
| `code-foreground` | `#F8F1EB` | Proposed light terminal text, not sampled from the new reference |
| `grid-minor` | `rgb(53 92 138 / 0.08)` | Proposed faint graph-paper line |
| `grid-major` | `rgb(53 92 138 / 0.17)` | Proposed stronger graph-paper line |
| `ring` | `#A64108` | Proposed darker orange focus indicator; test contrast |

The exact link/hover/focus colors, status colors and functional input borders require accessible variants. Do not use the subtle decorative outline alone for essential control boundaries. Check WCAG contrast on real composited backgrounds (including the grid): at least 4.5:1 for ordinary text, 3:1 for large text and relevant non-text indicators. Darken orange for small text or white-on-orange controls if needed; preserve its warm character. Use visible focus states, link underlines where appropriate, and non-color cues for selected states and errors.

### 5.3 Blueprint graph-paper decoration (new owner requirement)

The crossed lines in the screenshot are a major visual requirement, not an incidental flourish. The pattern is a two-axis square graph grid with fine subdivisions and a darker major line every few cells (roughly four fine cells per major cell in the provided screenshot). It resembles an engineering drawing on graph paper. The screenshot is scaled, so do not treat observed raster spacing as CSS pixels.

Implement a reusable, static decorative CSS background using layered linear gradients. No SVG asset, canvas, JS animation, image-generation tool or additional package is needed. This is an illustrative implementation using approved CSS/Tailwind capabilities; exact sizes, opacity and surface scope should be reviewed visually with the owner:

```css
:root {
  --grid-step: 24px;
  --grid-major-step: 96px;
  --grid-minor: rgb(53 92 138 / 0.08);
  --grid-major: rgb(53 92 138 / 0.17);
}
.blueprint-surface {
  background-color: var(--background);
  background-image:
    linear-gradient(to right, var(--grid-major) 1px, transparent 1px),
    linear-gradient(to bottom, var(--grid-major) 1px, transparent 1px),
    linear-gradient(to right, var(--grid-minor) 1px, transparent 1px),
    linear-gradient(to bottom, var(--grid-minor) 1px, transparent 1px);
  background-size:
    var(--grid-major-step) var(--grid-major-step),
    var(--grid-major-step) var(--grid-major-step),
    var(--grid-step) var(--grid-step),
    var(--grid-step) var(--grid-step);
}
```

Apply the pattern coherently across the page canvas, including outer margins, homepage, writing index and project browsing. Maintain consistent grid origin across contiguous regions and avoid restarting the grid on each card. Keep the underlying paper color if gradients are disabled. The owner has confirmed a site-wide grid, including article reading pages, personal pages, project pages and both themes. Do not remove the pattern from entire routes or cover the whole article reading column with an opaque background by default. Tune line contrast and opacity so the pattern remains visible but unobtrusive behind prose; individual code blocks, figures and controls may use solid surfaces for legibility. Accessibility overrides may suppress decorative patterns where necessary.

Do not put the grid above interactive controls, images, code blocks or text. If a decorative pseudo-element is used instead, keep it non-interactive (`pointer-events: none`) and behind content. Reduce or disable decoration under forced-colors/high-contrast modes when appropriate. No animation, runtime measurements or global client context for the grid. Keep the grid a CSS design token so it can be adjusted without editing page components. Test zoom, narrow screens, scrolling, and the pattern's effect on text contrast.

### 5.4 Engineering-publication visual details

Use subtle technical annotations as a design vocabulary, not as clutter. Possible components for the owner's review:

- A compact introductory section with a serif heading, short personal description and restrained orange text link or button.
- Small monospace section indexes, article dates, tags, reading time (only if actually calculated), and project references; use meaningful data, not fabricated statistics.
- Thin rules separating content groups, outline filters or controls only where filtering exists, and square-ish project previews with original screenshots when available.
- Article figures with a descriptive caption, accessible text alternative and optional figure number; a readable table of contents and clear technical section headings. Technical diagrams may come later through the approval protocol.
- A small dark terminal-like panel only where it adds authentic value (e.g. a real code example or actual project list). Do not reproduce the reference terminal's content or make it a compulsory homepage widget.

Use a readable article measure (roughly 65–75 characters as an initial target), natural spacing and a calm page rhythm. Any technical identifiers or blueprint drawing labels must correspond to real content; never add meaningless fake engineering decoration just to appear technical. The owner has selected traditional articles, code blocks and diagrams. An interactive laboratory, interactive technical demos, simulation engine, metrics system and dedicated demos catalogue are outside the current scope. Do not implement them unless the owner later changes the scope.

### 5.5 shadcn/ui customization (approved direction)

Use shadcn/ui for interaction primitives and appropriate reusable UI components, not as the visual identity of the whole website. Its source-ownership model should let us adapt components to our own design tokens and accessibility requirements.

Potential components include a Button, Dialog, mobile navigation Sheet, Separator, Input, Tooltip, Dropdown Menu, or Command palette **only when an approved feature needs them**. Do not add the entire registry or use a Card for every article. Select the primitives and dependencies deliberately, with owner approval as described in Section 2.

Keep generated reusable UI primitives separate from feature-specific compositions. Prefer semantic HTML for editorial content (`article`, `nav`, `main`, `aside`, `header`, `footer`, lists, headings, anchors) instead of using UI components unnecessarily. Preserve keyboard behavior, labels, focus management, and accessibility semantics when customizing component code. Avoid creating wrappers that merely forward every prop without adding meaningful behavior.

### 5.6 Layout and responsiveness

The owner has confirmed a hybrid layout: global top navigation and article-local sidebars. The exact dimensions, sidebar position and responsive presentation remain to be refined. Implement the following direction:

- A compact site header with the owner's name, primary navigation, and optional utilities.
- A constrained, readable central content area rather than a full-width marketing hero.
- A homepage with a short personal introduction, recent writing, and selected projects.
- Technical article pages with a comfortable reading column and an article-local sidebar for a table of contents on wider screens; keep headings and navigation accessible on smaller screens.
- On small screens, natural content order, a compact accessible menu, and no horizontal page overflow. Code and genuinely wide tables may scroll inside their own containers.
- A minimal footer with relevant links and, when implemented, RSS.

Do not introduce a permanent documentation sidebar on every page. Use the global top navigation throughout, and scope the documentation sidebar to technical articles. A right-hand table of contents is a proposed starting placement, not a confirmed requirement. Use responsive units, a clear spacing scale, and mobile-first behavior. Avoid absolute-positioned layout tricks and fixed widths that only work on one monitor.

## 6. Information architecture and scope

The owner wants a personal website that contains a technical blog, a CV, and projects. Earlier discussions also included About, Contact, and Shelves. Treat the following navigation and routes as a proposal to review, not an immutable sitemap.

| Page | Candidate route | Intended role |
| --- | --- | --- |
| Home | `/` | Personal introduction and editorial overview |
| Writing / Blog | `/blog` | Browse technical articles and notes |
| Article | `/blog/[slug]` | Long-form, documentation-style article |
| Projects | `/projects` | Selected engineering work and project write-ups |
| Project detail | `/projects/[slug]` | Optional deeper case study |
| About | `/about` | Background, interests, journey, contact links |
| Resume | `/resume` | Professional experience and downloadable CV if supplied |
| Shelves | `/shelves` | Optional books, resources, or personal recommendations |
| Contact | `/contact` or About section | Optional dedicated page, avoid duplicating information |

Navigation labels such as Home, Writing, Projects, Shelves, About were previously proposed. Decide whether to expose Resume in navigation and whether Contact needs its own page. Do not create empty pages just to fill a menu. Add links only to routes that exist or intentionally show a real, useful page.

### 6.1 Home

A proposed compact headline is `Hi, I'm Houssam Hamdy.` Present it in Source Serif 4 with natural sentence case, on the warm blueprint canvas. The exact copy and heading scale remain subject to owner review. Introduce the owner in a short paragraph, provide a clear path into the writing and professional work, and show recent articles in a compact dated list. A small authentic portrait or illustration may be used only if the owner supplies or approves one; do not invent a likeness.

### 6.2 Writing and article pages

The blog is a first-class product surface, not a small portfolio subsection. Engineering writing is the primary focus, with personal interests, experiences and reflections also welcome. Traditional long-form articles, code examples and explanatory diagrams are the approved content format; interactive engineering demonstrations are not a current requirement. It should support long-lived, linkable, navigable technical content. The owner currently writes on Medium; migrating or cross-publishing any existing articles requires a separate content review, including canonical URLs and permissions where applicable.

Desired reading features to consider in phases: clear title, publication date, optional last-updated date, tags, readable prose, semantic headings, code blocks, links, lists, tables, figures and captions, table of contents, heading anchors, and references. Later candidates include series, related articles, full-text search, RSS, and copyable code. No dependency or feature is automatically approved simply because it appears in this brief.

### 6.3 Projects and professional content

The owner is a software engineer with experience in TypeScript, React, Next.js, NestJS, APIs, PostgreSQL, and automation. Existing work discussed includes:

- **Paketfix:** co-maintained last-mile delivery management platform used in production.
- **CRM project:** a React/NestJS CRM application.
- **Webserv:** a C++ web server implemented from scratch as a school project.
- **Professional background:** 1337 School (42 Network), UM6P internship, and GoMobile Africa software engineering experience.

These are starting references, not permission to publish confidential employer information. Ask for the current CV, approved public project details, screenshots, metrics, and links before writing final case studies. Do not invent accomplishments, traffic numbers, performance improvements, testimonials, project dates, or article titles presented as published work. Do not expose secrets, private repository contents, internal infrastructure, employer code, personal contact data, or customer information. Any placeholder should be visibly labeled in development and removed or replaced before production. Avoid describing past employment as current without confirmation.

A good project page would describe the problem, constraints, the owner's role, relevant architecture, trade-offs, results supported by evidence, and public links. Explain actual engineering work rather than merely listing technologies.

## 7. Proposed software architecture (awaiting approval)

### 7.1 Recommended high-level approach

A **static-first, server-first, modular Next.js application** is the leading proposal. It is a natural fit for a primarily public, read-heavy publishing website, but the detailed architecture and content model remain pending owner decisions.

- Static-first: pre-render public pages and articles when the selected content source permits it. Do not confuse static generation with mandatory `output: "export"`; Vercel can host a normal Next.js application that contains statically rendered routes.
- Server-first: keep App Router pages and layouts as Server Components by default. Perform content loading and non-interactive transformations on the server or at build time. Add client boundaries only for features that genuinely need browser-side state, effects, event handlers, or APIs.
- Modular: keep routing, feature logic, reusable UI, content retrieval, and global configuration separate where useful. Avoid excessive boilerplate for a small site.
- Type-safe: use strict TypeScript and validate untrusted data at runtime once the relevant content boundary is chosen.
- Minimal dependencies: native platform capabilities first, external packages only when justified.

Static-first does not mean every feature must be static. If an approved feature requires request-time rendering, a server endpoint, revalidation, or browser interaction, discuss its implications for caching, performance, and Vercel operation. Do not introduce rendering directives or caching APIs without a concrete requirement and version-specific verification.

### 7.2 Proposed dependency direction

```text
App Router (route composition, layouts, metadata)
    |
    +--> Feature modules (writing, projects, search when needed)
    |       |
    |       +--> Content/data access and processing
    |       +--> Shared UI, types and utilities
    |
    +--> Shared layout and UI primitives

Shared UI must not depend on application routes or feature internals.
Content/data access must not depend on React presentation components.
Feature-to-feature dependencies should be explicit and justified.
```

Use simple, testable functions for content processing rather than hiding all behavior behind an unnecessary service class or generic repository interface. Keep server-only logic from being imported into client bundles. Keep browser globals out of server execution. Be intentional about module boundaries and avoid circular imports. Shared utility folders should not become dumping grounds.

### 7.3 Candidate repository structure

This is the hybrid modular architecture proposed earlier. It has **not** been explicitly approved; present it alongside simpler alternatives before adopting. Do not create every empty directory on day one.

```text
houssamhamdy.com/
├── src/
│   ├── app/                       # Next.js routing and page composition
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   ├── not-found.tsx
│   │   ├── blog/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   ├── projects/
│   │   ├── about/
│   │   └── resume/
│   ├── components/
│   │   ├── ui/                    # shadcn primitives
│   │   └── layout/                # site header, navigation, footer
│   ├── features/
│   │   ├── blog/
│   │   │   ├── components/
│   │   │   ├── lib/
│   │   │   └── types.ts
│   │   ├── projects/
│   │   └── search/                # only if adopted
│   ├── lib/                       # genuinely shared infrastructure/utilities
│   ├── config/                    # typed site configuration where needed
│   ├── hooks/                     # shared hooks only when justified
│   └── providers/                 # scoped providers only when needed
├── public/                        # owner-approved static assets
├── content/                       # only if Git-based content is chosen
├── docs/
│   └── decisions/                 # architecture decision records (proposed)
├── components.json                # shadcn configuration
├── next.config.ts
├── tsconfig.json
├── package.json
├── [chosen package manager lockfile]
└── README.md
```

Route directories should not become large feature implementations; page files primarily compose the relevant components and data. Colocate feature-specific types and helpers with their feature rather than maintaining a huge global `types.ts`. Introduce separate layers only when they simplify actual code. An alias such as `@/` is a proposed import convention; use existing repository conventions if present and avoid elaborate import machinery.

## 8. Data flow and state management (awaiting approval)

The owner previously asked whether a context tool is needed for passing data between components. No external state library has been approved.

The recommended decision is **native React and Next.js first**, with typed props and narrowly scoped state. Explain this decision to the owner and confirm it before adopting a project-wide state policy.

| Requirement | Preferred native approach | Why |
| --- | --- | --- |
| Article content / project content | Server-side content loading and Server Components | Public data does not require a global browser store |
| Passing metadata into components | Typed props | Explicit, predictable dependencies |
| Mobile menu open state | Local `useState` | State belongs close to the component using it |
| Search dialog state | Local state or nearest shared owner | No global store needed unless requirements expand |
| Complex local transitions | `useReducer` when justified | Explicit transitions without another library |
| Shared client-side theme preferences | A narrowly scoped client Context provider if needed | Share values without unnecessary prop drilling |
| Shareable filters and queries | URL search parameters when appropriate | Bookmarkable, navigable and shareable state |
| Site configuration | Typed modules | Static configuration is not mutable UI state |

React Context is a native React mechanism, not an external dependency. It is useful for client-side shared values, not a replacement for server-side data loading. Context providers belong in Client Components; a Server Component can compose a provider around children without converting every child into a Client Component. Keep providers as deep as practical and avoid a giant app-wide store. Do not place the full article index, content corpus, or server data into context without a concrete need.

Consider Zustand only if a real feature introduces nontrivial cross-component client state that native approaches cannot manage cleanly; Redux Toolkit is not a baseline requirement. If a theme-management library is later proposed, explain persistence, initial rendering, system preference, and hydration behavior before asking for approval.

## 9. Type safety and code quality

Strict TypeScript is an approved requirement. The project should use type safety as an engineering practice rather than merely a `.ts` file extension.

- Ensure `strict: true` is enabled in the effective TypeScript configuration.
- Type component props, content models, public function inputs/outputs, and configuration appropriately. Let TypeScript infer simple internal types where inference is clear.
- Avoid implicit or unjustified explicit `any`, broad casts, non-null assertions used to silence errors, and `@ts-ignore` as a default workaround.
- Use discriminated unions for genuinely distinct states and `unknown` plus narrowing for untrusted input.
- Type optional content and absence explicitly; handle missing posts, unknown slugs, and invalid inputs without inventing data.
- Remember that TypeScript is erased at runtime. Validation of frontmatter, CMS payloads or other external data requires a deliberate boundary strategy.
- Do not disable build-time TypeScript checks to make a deployment pass.

Additional compiler options suggested previously, **pending review** against the actual framework and dependencies:

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true
  }
}
```

Do not replace Next.js's generated `tsconfig.json` wholesale with this fragment. Review the trade-offs and compatibility of each additional flag. Prefer small focused components, meaningful names, accessible markup, clear error handling, and comments that explain why rather than narrate obvious code. Keep styling consistent with the approved token system and avoid unnecessary code duplication.

## 10. Content architecture and publishing (important pending decision)

Content is the heart of this website. Before building the article engine, compare:

| Option | Benefits | Trade-offs |
| --- | --- | --- |
| Local Markdown | Simple, portable, readable, version-controlled | Limited interactive authoring without a rendering pipeline |
| Local MDX | Markdown plus custom React components for richer engineering articles | More build tooling and security considerations; content is code-capable |
| Headless CMS | Browser editing, structured content, possible editorial workflows | External service, credentials, networking, cost, and additional complexity |
| Database-backed content | Flexible dynamic publishing and querying | Database, schema, migrations, editing/authentication and operational burden |

The earlier recommendation was **Git-based local Markdown/MDX with static generation**. The owner has not approved it yet. Explain Markdown versus MDX, the authoring workflow, what is compiled at build time, how metadata is represented, what React components inside MDX enable, and why a database or CMS might not be needed for a single-author site. If proposing any MDX package or frontmatter library, get approval first.

A proposed content lifecycle is:

```text
Author writes a local article
  -> validate metadata and slug
  -> compile/render trusted content
  -> generate article and listing data
  -> generate optional indexes, sitemap and RSS
  -> build verification
  -> deploy on Vercel
```

Potential article metadata (shape only, not a finalized schema):

```ts
type ArticleMetadata = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt?: string;
  tags: readonly string[];
  draft?: boolean;
};
```

Define the canonical source of slugs, date format, sorting rules, tags, draft semantics, and optional series only after the content architecture is chosen. Avoid maintaining duplicate manual article indexes. Validate duplicate slugs, invalid dates, missing required fields, and broken references with an agreed validation strategy. If drafts are supported, they must not leak through direct production URLs, search indexes, RSS, related-article lists, sitemaps, or generated metadata. Do not rely on hiding them only in the blog index.

If using MDX, treat it as trusted author-controlled source code. Do not execute arbitrary remote/user-submitted MDX. Do not choose MDX merely to support interactive simulations: the current scope is traditional articles, code blocks and diagrams. If MDX is selected for useful static editorial components, keep embedded components deliberate and small. Discuss runtime schema validation such as Zod separately; TypeScript alone is not runtime validation, and a dependency is not required until justified.

## 11. Feature roadmap and dependency decision gates

The following is a product roadmap, not authorization to implement every feature immediately. Prioritize a useful, polished reading experience before advanced features.

| Feature | Candidate implementation direction | Decision gate |
| --- | --- | --- |
| Article rendering | Approved Markdown/MDX strategy, semantic prose styles | Content architecture |
| Code blocks | Static syntax highlighting, optional copy action | Highlighter/tool choice |
| Article navigation | Heading anchors and article-local sidebar/table of contents (approved layout) | Heading extraction approach |
| Search | Static full-text index or appropriate client search | Search UX, indexing, library choice |
| Command palette | shadcn primitives when useful | Need, dependency and accessibility review |
| Tags / categories | Content-derived navigation and URL filters | Content model |
| Series / related articles | Explicit metadata or simple deterministic relationships | Content model and relevance rules |
| RSS | Standards-compatible feed from published content | Publishing strategy |
| SEO metadata | Native Next.js APIs where available | URL model and rendering strategy |
| Sitemap / robots | Native Next.js conventions where appropriate | Deployment and publication rules |
| Open Graph images | Native Next.js image generation or static assets | Design and rendering requirements |
| Technical diagrams | Explanatory diagrams, e.g. static images/SVG or an approved tool such as Mermaid | Format and tooling approval |
| Theme switching | Approved optional dark mode; CSS tokens and native mechanisms or approved provider | Theme UX, persistence, dependencies |
| CV download | Owner-provided PDF | Actual current approved file |
| Contact | Simple approved contact links initially | Privacy and spam considerations |

Avoid building accounts, comments, likes, admin panels, analytics dashboards, AI chatbots, and subscription systems without a real owner-approved use case. No feature should exist only to add a buzzword to the CV.

### 11.1 Search considerations

If search is approved, first define what users need to search (titles, descriptions, tags, full article text, headings). For a small static website, a build-generated index may be sufficient and avoid sending an entire raw content corpus or unnecessary search infrastructure to the browser. Compare simple native filtering, an indexed client-side library such as Fuse.js, or other options when content volume warrants it. Keep draft content out of public indexes. Accessible search should support keyboard use, clear empty states, and meaningful result links. Do not import or initialize a search library before approval.

### 11.2 Article experience

For long articles, reading should remain fast and comfortable. Code, tables, quotations, callouts, and diagrams must work on narrow screens. Consider build-time syntax highlighting instead of shipping a large browser highlighter if the chosen pipeline permits it. Keep code-copy, expandable examples, and table-of-contents tracking as isolated client interactions. The basic article must be usable without optional client-side enhancements.

## 12. Non-functional requirements

### 12.1 Accessibility

Aim for WCAG 2.2 AA as a proposed quality target, not a claim of compliance. Include semantic landmarks and heading structure, keyboard access, visible focus, sensible link names, contrast checks, proper form labels where relevant, reduced-motion support, meaningful alternative text, accessible shadcn customization, and responsive behavior at different viewport widths and zoom levels. Ensure dialogs and menus can be closed with standard keyboard interactions and restore focus appropriately. Test rather than assume accessibility from the component library alone.

### 12.2 Performance

Favor fast initial rendering and minimal JavaScript for reading pages. Use optimized assets, appropriately sized images, intentional font loading, static rendering where suitable, and lazy loading of expensive optional interactions when appropriate. Avoid loading analytics, search, or diagram libraries on unrelated pages merely for convenience. Avoid unnecessary network requests and layout shifts. Measure before adding optimizations.

Proposed performance goals for representative production-like pages (not measured results):

- Lighthouse Performance, Accessibility, Best Practices and SEO: target 95+ where practical, using agreed and reproducible test conditions.
- LCP <= 2.5 s, INP <= 200 ms, CLS <= 0.1 as Core Web Vitals targets. Field thresholds refer to the 75th percentile of real user experiences; local lab scores are not a substitute for actual field data.
- Article pages should remain functional and readable if optional interactive JavaScript is unavailable.

Record the measurement device/profile, route, and build mode. Do not publish unverified metrics on the site or CV. Lighthouse, Vercel Speed Insights, or other tooling require selection/approval as appropriate.

### 12.3 SEO and URL stability

Use semantic HTML and the relevant native Next.js metadata capabilities where available. Define canonical domain and URL policy, per-page titles/descriptions, stable slugs, social preview metadata, and an appropriate not-found experience. Implement sitemap, robots rules and RSS when publication requirements are decided. Use accurate structured data where justified; do not invent identity or credentials. Plan redirects for changed published slugs. Drafts and preview content need explicit publication and indexing rules; `robots.txt` is not an access-control mechanism.

### 12.4 Security and privacy

Keep secrets out of source control, logs, browser bundles, and public content. Do not add public environment variables unless truly public. Avoid arbitrary HTML or MDX execution from untrusted sources. Use safe output handling, carefully review external embeds and links, and validate input for any future server action or endpoint. Prefer an architecture with a small attack surface. Evaluate analytics and other third-party scripts for privacy and performance before enabling them. Do not introduce invasive tracking or publish private professional/personal details. Any security headers or policies should be chosen with concrete compatibility requirements and verified, not copied blindly.

### 12.5 Reliability and maintainability

Ensure production builds fail for meaningful content or type errors rather than silently publishing broken pages. Handle unknown routes and missing content cleanly. Keep configuration typed and centralized where useful, use reproducible dependency installation, and maintain clear setup instructions. Prefer stable public URLs, small modules, and understandable implementation over clever abstractions.

## 13. Testing, tooling and delivery proposals

No specific test runner, linting/formatting setup, CI service, or analytics tool has been approved yet. Explain each when needed. The engineering quality goals below should guide decisions regardless of the tools selected.

Potential verification layers:

- Type checking and production build verification.
- Unit tests for pure content logic (metadata validation, sorting, slug handling, filtering, draft exclusion, search ranking when applicable).
- Integration tests for content loading and route/data behavior where useful.
- Browser tests for critical user flows: navigation, reading an article, mobile navigation, keyboard interaction, search or theme persistence if implemented, and missing-page behavior.
- Accessibility checks plus manual keyboard and responsive review.
- Broken-link and generated metadata checks before publishing.

Vitest and Playwright were previously suggested as potential tools; compare them with alternatives and explain the scope of each before adoption. Avoid unnecessary tests for trivial presentation details; prioritize regressions that matter. Do not add an entire test stack before the features it should verify are understood.

The intended hosting target is Vercel. A Git-based workflow with a public GitHub repository (if the owner approves public visibility), preview deployments, and automated checks was proposed. The owner has not yet approved GitHub Actions or exact branching and CI rules. Vercel hosting alone does not authorize account changes, domain registration, DNS changes, or paid products. Verify actual deployment configuration, domain ownership and environment needs before making such changes. Keep preview and production behavior explicit. Where possible, avoid unnecessary persistent servers, databases and external services for a static-first personal site.

Suggested engineering documentation: README with purpose, setup, commands, structure, content authoring workflow and deployment instructions; architecture notes and ADRs for meaningful decisions. Documentation should reflect implemented behavior, not merely this aspirational plan.

### 13.1 Proposed ADR format

```md
# ADR-NNN: Decision title

Status: Proposed | Accepted | Rejected | Superseded

## Context
What concrete problem are we solving?

## Options
What alternatives were considered, including no new dependency?

## Decision
What did the owner approve and why?

## Consequences
Trade-offs, risks and what this enables or prevents.
```

Suggested first ADRs: application foundation (approved choices), project structure, state/data flow, content/publishing, design system, and deployment/quality workflow. Do not label a proposed architecture as accepted until the owner confirms it.

## 14. Suggested phased implementation

### Phase 0 — Discovery and alignment

Inspect the actual workspace and determine whether the project already exists. Report its current state, versions, dependencies and relevant conventions. Preserve existing work. Confirm package manager and scaffolding choices if necessary. Review pending architecture decisions with the owner, starting with repository organization and native state management. Do not proceed to unrelated tooling before these questions are addressed.

**Exit criteria:** known repository state, agreed initialization path, and clear record of approved versus pending decisions.

### Phase 1 — Application foundation and minimal design shell

Initialize or adapt the approved Next.js App Router, strict TypeScript, Tailwind and shadcn foundation using the agreed tooling. Apply the Source Serif 4 / Inter / JetBrains Mono typography direction, warm paper and navy/orange semantic tokens, and the static two-scale blueprint grid. Present a responsive design shell for owner review, including homepage, representative article typography, code/metadata and shadcn control samples. Use the screenshot-derived seed palette, not the superseded Hanselman palette; validate contrast, font loading and grid legibility before finalizing tokens. Build a small semantic layout with global top navigation, main content and footer, plus a representative technical article with an article-local sidebar. Demonstrate the site-wide blueprint grid on all prototype pages and plan the approved optional dark mode without adding unapproved dependencies. Keep the prototype useful and responsive. Do not pretend placeholder content is real.

**Exit criteria:** local application runs; applicable build/type checks pass; no unapproved dependencies; owner can inspect a design shell that reflects the Zack-inspired warm blueprint editorial aesthetic and Tania-inspired organization, with legible content, visible focus and no horizontal overflow.

### Phase 2 — Content architecture and first publishing flow

Compare content options and obtain approval. Implement the smallest useful content pipeline, writing index, and article page once the relevant decisions are made. Add article typography, heading hierarchy and code presentation based on real content needs. Define production draft and missing-content behavior. Confirm the owner can author a new article without modifying unrelated application code.

**Exit criteria:** one real owner-approved article (or clearly labeled development fixture), stable article navigation, type-safe metadata, correct publication rules, and a documented authoring flow.

### Phase 3 — Personal and professional pages

Add the homepage content, project pages/list, About and Resume using owner-approved material. Consider Shelves and Contact only when useful content exists. Do not publish invented case studies. Reuse the same design tokens and layout conventions across pages.

**Exit criteria:** coherent personal identity, accurate professional content, useful navigation, responsive pages, and no unfinished links in the intended launch scope.

### Phase 4 — Documentation-style enhancements

Implement the approved article-local sidebar/table of contents, traditional code blocks and diagram presentation as appropriate to the selected content pipeline. Complete the approved optional dark mode using the agreed approach if not already implemented. Consider heading anchors, code-copy controls, RSS, search, tags or other enhancements according to actual content and owner approval. Do not build interactive engineering demonstrations. Introduce tooling individually after explaining requirements. Keep enhancements optional and isolated from the reading experience.

**Exit criteria:** selected enhancements work, are accessible and do not introduce unjustified dependencies or significant performance regressions.

### Phase 5 — Production quality and launch

Select and implement a justified verification strategy. Verify production build, representative routes, accessibility, metadata, mobile and desktop behavior, publication rules, and performance. Review deployment and domain configuration. Deploy to Vercel only with the necessary authorization and account access. Document the actual implementation, authoring workflow and maintenance practices.

**Exit criteria:** verified production build, agreed quality checks, accurate content, documented architecture, and verified deployment if the owner authorizes launch.

## 15. CV and portfolio value

This project should be a credible engineering artifact. Its value comes from intentional architecture, useful content, a thoughtful design system, accessibility, performance, well-defined publication behavior, and reproducible development practices—not from maximizing the number of libraries.

Once actually implemented, possible résumé language could describe a static-first technical publishing platform, type-safe content processing, custom documentation components, search, accessible interfaces, and automated delivery. Only include technologies and outcomes that exist and can be demonstrated. Save measured performance results or test evidence if useful, and record what trade-offs were made and why.

A public repository, if approved and safe to publish, should be understandable to another engineer: clear README, clean code, reproducible setup, meaningful commits and relevant architecture decisions. Do not expose confidential work or credentials to make the project seem more impressive.

## 16. First instructions for Codex

**Do not implement the entire roadmap immediately.** Read this brief, inspect the workspace, and respond with a grounded plan for the next small step.

Your first response should include:

1. Your understanding of the product and the revised visual direction in your own words, including why it is not a typical portfolio. Explicitly acknowledge that Zack is the primary visual reference, Tania remains the structural reference, and the prior Hanselman/Open Sans design is superseded. Explicitly acknowledge the five confirmed vision decisions: global top navigation with article-local sidebars, site-wide blueprint grid, warm paper default with optional dark mode, engineering-first personal writing, and traditional articles/code blocks/diagrams without an interactive laboratory. Review Section 5 and the supplied reference screenshot if available; distinguish verified font-family names from screenshot-derived colors and proposed implementation values.
2. Actual workspace status: whether the repository is empty or initialized, current framework/configuration if present, and any relevant constraints. If you cannot inspect a file or run a command, say so.
3. Approved technologies and decisions, separated from outstanding proposals. Do not present a proposal as already accepted.
4. A comparison of simple layer-based organization, feature-based organization and a lightweight hybrid approach for this particular website. Recommend the smallest appropriate structure and explain why.
5. A short explanation of how native React/Next.js data flow would work here and when React Context or an external store might be justified.
6. If initialization is needed, propose a compatible scaffold, package manager, and any setup choices or additional direct dependencies, with reasons. Do not run installers or choose unapproved tools without the owner's permission.
7. Ask for approval of the next architectural decision or tightly related setup choices. Keep the discussion focused; do not ask the owner to approve the entire roadmap at once.

After approval, implement the agreed step, verify it using the available environment, summarize the actual changes and results, then continue collaboratively. When a new tool or major decision becomes relevant, repeat the approval process rather than inventing an answer on the owner's behalf.

---

## Final guiding principle

Build an original, thoughtful personal engineering website: the content organization and documentation-style readability of Tania Rascia's site, the warm graph-paper engineering-publication aesthetic and three-font typography of Zack Proser's site, and the personal voice of Houssam Hamdy. Make the implementation as simple as the requirements allow, as rigorous as the project deserves, and understandable enough that its owner can defend every important engineering decision in an interview.
