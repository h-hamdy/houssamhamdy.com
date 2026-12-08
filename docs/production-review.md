# Production cleanup review

Reviewed on December 8, 2026.

## Launch findings

- All 12 project MDX files have `draft: true`. Production correctly excludes them from the Projects index, featured homepage projects, related projects, and detail routes. Publishing case studies requires the owner's content decision and verified metadata. This cleanup keeps the draft rules intact.
- `/resume` is an accessible placeholder, although its navigation link was removed earlier. Decide whether to complete it or retire the route before launch.
- Writing is retained at `/writing`, including its typed fixtures, filtering, empty state, and components. It is absent from global navigation and the homepage. Its metadata already prevents indexing. Article detail routes remain future work.
- The owner confirmed that the contact form delivers messages successfully. Automated checks exercise native field validation. The server validates fields, checks configuration, uses an eight-second timeout, and provides an email fallback.
- Application and development dependencies in the root lockfile returned zero npm security advisories at review time. The isolated agent-tooling lockfile is separate. Its documented security limitation remains in `tooling/agents/README.md`.

## Removed and simplified

- Removed `src/components/contact/flying-envelope.tsx`, which had no inbound imports.
- Removed `src/assets/houssam-hamdy.jpeg`, the unused earlier portrait. The homepage imports the transparent PNG.
- Removed unused About, Projects, and Contact CSS and the commented-out form reply note.
- Consolidated redundant TOC and project-header declarations while preserving their final styles.
- Removed the contact form's grid-snapping layout effect, ResizeObservers, ref, and CSS offset variables. Native grid layout now aligns the card with its container and the QR code. Tablet social links use natural grid rows.
- Updated the ambient sound control to use one native audio element. Source assignment waits for a click. Native play/pause events drive the icon, rapid cancellation is handled, and failures have an accessible status message.
- Encoded seven large public PNGs as lossless WebP and updated references in components, preview data, and MDX. Removed the replaced PNGs. No image resizing was applied.

## Dependency and content boundaries

Every declared root package has a current use. MDX compilation, schema validation, syntax highlighting, and local technology assets serve existing content or the retained Writing architecture. Removing those packages would remove supported authoring features.

The module audit found no remaining unreferenced application component after removing the envelope. Exported content getters and registered MDX components are intentional authoring APIs, including components not currently used by a published story. Local technology icons remain available through the registry for future MDX frontmatter.

Source originals and authoring documents outside `public` are user materials. They are distinct from public media served by the application.

## Asset savings

Lossless WebP conversion reduced the seven affected assets from 6,341,301 to 4,023,600 bytes, saving 2,317,701 bytes. Removing the earlier portrait saved a further approximately 2.6 MB. These are repository asset savings, not measured page-load speed improvements.

Changed assets include the RAM and final Toubkal photos, all four certificate images, and the Paketfix route-management screenshot. Current application and MDX asset references resolve to local files.

## Verification

- `npm run typecheck` and production build.
- Existing project-content, moments, and technology-registry checks.
- `npm audit --json` and `npm audit --omit=dev --json` against the root lockfile.
- Production server checks for ten routes, including Writing and Resume.
- Overflow checks at 320, 390, 768, and 1440 pixels.
- Desktop and mobile screenshots for Home, Education, Contact, and the Toubkal story in both themes. Contact and Education screenshots were visually inspected.
- Browser image decoding for those pages, native contact validation, mobile menu navigation, Writing category filtering, theme persistence, lazy audio source assignment, playback, pause, and rapid toggle cancellation.
- Invalid moment and draft project URLs return 404 in production. Build traces include the local project files needed by the dynamic Projects index.
- No browser JavaScript exceptions during the route sweep. Deliberate 404 navigation produced expected resource-error console messages.
- No lint or general test runner is configured. Additional unused-symbol analysis flagged only generated Next.js validator declarations. Compiler settings were not changed.

Screenshots are under the ignored `output/playwright/production-cleanup-*` paths. Browser checks do not establish full accessibility compliance or live email delivery.

## Component performance follow-up

The owner subsequently confirmed contact-form delivery. This follow-up changes loading behavior in four component areas.

- The mobile menu dialog is split into `src/components/layout/mobile-navigation.tsx` and downloaded when the menu is first opened. The small trigger and desktop navigation remain immediately available. Keyboard focus returns to the trigger when closing.
- Certificate previews use responsive Next.js images. Clicking a certificate still opens its existing credential link.
- MDX Figure optimizes local raster images when width and height are supplied. SVGs, remote images, and existing figures without dimensions keep their supported behavior. The final Toubkal photo now supplies its dimensions.
- Shiki is imported when a code block renders, avoiding initialization for stories without code.

Measured build-script gzip totals (each script compressed independently with Node's gzip default):

| Route | Before | After |
| --- | ---: | ---: |
| Home | 208,442 bytes | 197,112 bytes |
| Education | 203,342 bytes | 198,011 bytes |
| Toubkal story | 209,374 bytes | 198,044 bytes |

These totals cover script tags in the generated HTML. They exclude later prefetches and the menu chunk loaded on demand. They are repeatable bundle comparisons, not field performance or timing measurements.

At a 390px viewport, the four optimized certificate responses totalled 41,544 bytes. The corresponding full-size WebP originals total 769,842 bytes. Responsive optimization uses the framework's default image quality.

TypeScript, content checks, and the production build passed. Browser checks verified menu opening, Escape, focus restoration, navigation, closing at desktop width, optimized image decoding, and the contact form's presence. Education and story screenshots were inspected. No dependencies were added or removed in this follow-up.
