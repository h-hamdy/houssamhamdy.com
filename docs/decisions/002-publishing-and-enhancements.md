# ADR-002: Publishing and future enhancements
Status: Proposed — unresolved; no implementation authorized.

## Context
Articles, code blocks, diagrams and long-lived URLs need a deliberate publishing lifecycle.
## Decision
Pending owner approval: content source/Markdown vs MDX, metadata validation, slug/date/draft rules, highlighter, diagram tooling, search/RSS, detailed theme persistence/palette, article sidebar placement, testing/linting/CI and deployment workflow.
## Alternatives considered
Local Markdown, trusted MDX, a CMS, or database-backed publishing; native platform capabilities before new packages.
## Trade-offs
Local source is portable; MDX adds code-capable compilation; services add operational dependencies. None is selected by this record.
## Consequences
Do not install or implement these systems until the relevant decision is approved. Optional dark mode is approved as a product direction but its interaction is deferred. Existing extra strict compiler flags are observed configuration; discuss further changes rather than inferring fresh approval.
