# TSA Webmaster Planning Docs

These docs are the source of truth for the early planning phases of the TSA Webmaster project.

- `01-research-teardown.md`: UX/UI research, reference-site teardown, component inspiration, UX decisions, anti-patterns, and build guidance.
- `02-design-system.md`: approved visual direction, tokens, typography, layout rules, component specs, motion rules, and build handoff.
- `03-ia-content-model.md`: sitemap, page structure, taxonomy, data schemas, submission model, compliance checklist, and implementation priorities.
- `04-nextjs-prd.md`: the current implementation-facing product requirements document for a Next.js + shadcn/ui build. This is the recommended build direction.
- `05-competition-build-brief.md`: a tighter, execution-focused brief optimized for TSA scoring, scope control, and judging strategy.
- `06-ai-coder-master-prompt.md`: the single master prompt to hand to an implementation agent building the site in Next.js + shadcn/ui.

Suggested reading order:

1. `01-research-teardown.md`
2. `02-design-system.md`
3. `03-ia-content-model.md`
4. `04-nextjs-prd.md`
5. `05-competition-build-brief.md`
6. `06-ai-coder-master-prompt.md`

Notes:

- Phase 1 was adapted from `/Users/saketh/Downloads/TSA Webmaster Site Research.pdf` into cleaner markdown for reuse.
- Phase 2 reflects the current approved design direction and should guide implementation decisions unless we explicitly revise it.
- Phase 4 is the current build-direction doc and supersedes the earlier static-HTML implementation assumption. The preferred implementation stack is Next.js + `shadcn/ui`.
- The deleted top-level `.html` files were part of an abandoned direction and should not be used as a reference for implementation.
