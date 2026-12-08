# ADR-001: Application foundation
Status: Accepted — owner approved in the preceding project discussion.

## Context
A single-author, read-heavy personal engineering publication needs a maintainable foundation with minimal client JavaScript.
## Decision
Use Next.js App Router/RSC, strict TypeScript, Tailwind, customized shadcn with Radix Button/Sheet, npm and its lockfile. Adopt static-first/server-first rendering, lightweight hybrid organization and native React state/typed props. Initial pages: Home, Writing (/writing), Projects, About, Resume. Warm paper blueprint identity and the three approved fonts remain established. Vercel is the hosting target; deployment is not authorized by this decision.
## Alternatives considered
Layer-only or full feature-based organization; pnpm; a global state library; mandatory static export.
## Trade-offs
A small hybrid avoids scaffolding empty features but requires clear ownership. Build-time content is a direction, not selection of a content engine. Native state avoids dependencies but may need reevaluation for future complex client behavior.
## Consequences
Preserve existing conventions; add modules only when useful. Webpack commands already exist due to the original environment restriction; no framework switch is authorized. Exact installed versions are in package.json/package-lock.json, not policy in this ADR.
