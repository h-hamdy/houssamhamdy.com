---
name: engineering-quality-review
description: Review implementation changes, architecture, pull requests, and completed website milestones for engineering quality, regressions, and compliance with approved decisions.
---

# Engineering quality review
Read AGENTS.md, relevant specification sections/ADRs, the changed files and their callers. Inspect both Git diff and relevant untracked files. Use official React guidance for implementation patterns, web-design-guidelines for detailed UI checks, and shadcn guidance for actual component APIs; do not duplicate their catalogs here.

Review evidence, not aspirational requirements:
- Architecture: responsibility boundaries, coupling, needless abstraction, RSC/client boundaries, justified dependencies, feature ownership and maintainability against accepted decisions. Proposed ADRs are not accepted architecture.
- Types: unnecessary any/casts, suppressed errors, nullable/optional handling, inconsistent interfaces, duplicated definitions, unsupported assumptions and validation at external boundaries.
- Performance: avoidable client components/re-renders/JS, asset/font loading, layout shifts, network waterfalls and unnecessary rendering complexity. Measure before recommending speculative optimization.
- Security: exposed secrets, unsafe external content/input, vulnerable dependencies, server-data leaks, excessive permissions and unsafe configuration. Do not print credentials in findings. Distinguish exploitable paths from unverified advisory applicability.
- Accessibility: semantic landmarks/names/headings, keyboard and focus behavior, contrast on actual grid surfaces, responsive reading and reduced motion. Browser checks support but do not establish full WCAG compliance.

Run available relevant checks, explaining their scope: typecheck, configured lint/tests, appropriate production build and browser verification for meaningful UI changes. Never add a runner or perform unrelated refactoring during review. Preserve existing changes and dependency approvals.

Report actual findings by severity with file/line, triggering condition, impact and a focused recommendation:
- Critical issues
- Important issues
- Minor improvements
- Successful checks
- Checks that could not be performed
- Recommended next actions
Omit empty finding categories; do not invent findings to fill them. Distinguish pass, failure, not applicable and not run. State residual risks and pending owner decisions.
