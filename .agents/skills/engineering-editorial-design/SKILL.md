---
name: engineering-editorial-design
description: Design, implement, modify, or visually review this website’s interfaces, layouts, typography, styling, and visual components while preserving its engineering editorial identity.
---

# Engineering editorial design
Read AGENTS.md, relevant PERSONAL_WEBSITE_SPEC_V3.md sections, design notes and existing tokens/components before UI work. This skill specializes the official React, web-design-guidelines and shadcn guidance; it does not authorize installations.

## Identity
Create an original personal engineering notebook, technical publication and documentation-oriented knowledge base: calm, readable, intentional, timeless and personal. Engineering leads; interests and experiences are welcome. The portfolio is one part of the site. Never turn it into a generic developer portfolio, SaaS landing page or dashboard.

References: https://zackproser.com/demos and https://zackproser.com/blog/the-tokenizer lead the warm technical visual language; https://www.taniarascia.com/ guides editorial structure; https://www.hanselman.com/ informs personal-site philosophy only. V3 supersedes earlier styling. Do not copy third-party source, assets, content or branding. Check docs/design/references for actual supplied evidence; missing screenshots are not permission to invent them.

## Typography and surfaces
Use Source Serif 4 for editorial titles, Inter for prose/navigation/controls, JetBrains Mono for code/dates/technical metadata. Prefer next/font. Reuse the existing typography classes and scale; no arbitrary new families or reversion to Open Sans. Keep semantic heading order independent of appearance, readable line heights and roughly 65–75 character prose measures.

Reference seed colors: paper #FAF8F1, navy #19263D, orange #C4550E, slate #5A677C, outline #C8CED6, code #151428. These are starting values, not immutable CSS. Inspect src/app/globals.css: existing orange/slate were darkened for contrast on composited grid intersections. Do not reset tested values to screenshot samples. Use semantic CSS/Tailwind tokens, testing actual background, hover, focus and disabled states.

Preserve the continuous site-wide CSS graph grid, including article reading surfaces and any future dark theme: subtle minor/major lines, consistent origin, no JavaScript, animated canvas, pointer interception or rendering overhead. Avoid opaque page-sized surfaces hiding it. Local code/figure/control surfaces may be solid. Forced-colors overrides may suppress decoration.

## Composition
Global top navigation, article-local sidebar/TOC, comfortable content width, deliberate spacing, thin separators and restrained borders. Sidebar side/dimensions remain reviewable. Warm paper is default; dark mode remains optional and deferred pending its implementation decision. Preserve the supplied portrait and user-approved software engineer wording.

Customize shadcn source through semantic tokens and deliberate variants: small radii, minimal shadows, accessible focus, consistent type, functional reduced-motion-aware transitions. Prefer semantic editorial HTML. No new components/dependencies merely to satisfy generic skill examples. Avoid excessive rounded cards, badges, gradients, glass, giant marketing heroes, floating decoration, skill bars and excessive animation.

Support traditional articles, code, diagrams, captions, tables, references, metadata and TOCs when authorized. No interactive laboratory or simulations in the initial scope. Use accurate owner content; label development fixtures.

## Required visual workflow
1. Read relevant spec sections, existing tokens/components and inspect the current page.
2. Identify relevant reference evidence and implement the smallest coherent change.
3. Start/reuse the local server and open it using browser automation without disabling security mechanisms.
4. Capture and inspect screenshots at desktop 1440×900, laptop 1280×800, tablet 768×1024, mobile 390×844 and small mobile 320×568 as relevant.
5. Check overflow, font loading, spacing, grid, navigation, keyboard/focus, console/hydration errors, and article/TOC behavior when implemented. Check both themes only when they exist; report missing features as pending.
6. Correct visual inconsistencies, run appropriate type/build checks, review the diff and report actual results and unavailable checks. A passing compilation is insufficient.

Keep screenshots/traces in ignored output/playwright; no new package, account or deployment is authorized by this skill.
