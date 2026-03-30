# Master AI Coder Prompt

Use this prompt to hand the project to an implementation agent.

```md
You are building a TSA Webmaster competition website in this repository.

## Read first

Before changing any code, read these docs carefully:

- `docs/01-research-teardown.md`
- `docs/02-design-system.md`
- `docs/03-ia-content-model.md`
- `docs/04-nextjs-prd.md`
- `docs/05-competition-build-brief.md`

Treat `docs/04-nextjs-prd.md` and `docs/05-competition-build-brief.md` as the primary implementation direction.

## Core assignment

Build a polished **Next.js + TypeScript + Tailwind + shadcn/ui** website for the TSA Webmaster 2025-2026 theme: **Community Resource Hub**.

The site should feel like a real civic product for Cedar Valley residents, not a startup dashboard and not a generic student project.

## Required pages

Build these routes:

- `/`
- `/directory`
- `/guides`
- `/submit`
- `/about`
- `/references`

## Required challenge elements

The final site must include:

1. an interactive searchable/filterable directory
2. a spotlight section featuring at least 3 resources
3. a user submission form for new resources
4. additional enrichment content

The `/guides` page is the primary enrichment-content strategy.

## Technical requirements

- Next.js App Router
- TypeScript
- Tailwind CSS
- `shadcn/ui`
- static-friendly architecture
- no authentication
- no unnecessary backend complexity
- local typed content/data modules for resources and supporting content

Prefer local content in files such as:

- `content/resources.ts`
- `content/taxonomy.ts`
- `content/spotlights.ts`
- `content/guides.ts`
- `content/site.ts`

Use Formspree or an equally simple submission flow for the form unless the repo already has a clearly better static-friendly submission path.

## Product direction

This is a **resource navigator**, not just a resource list.

Product traits:

- calm
- trustworthy
- warm
- civic
- editorial
- premium

Avoid:

- dashboard aesthetics
- generic `shadcn/ui` defaults
- copied 21st.dev sections
- over-animated landing-page behavior
- cluttered cards

## Design direction

Follow the existing Warm Civic Modern design system, but execute it with stronger React component craft.

Important:

- use `Fraunces` selectively, not everywhere
- use `Public Sans` for interface text
- heavily customize `shadcn/ui` primitives
- prioritize spacing and hierarchy over visual effects

## UX priorities

### Highest priority

1. `/directory`
2. `/`
3. `/submit`
4. `/references`

### Directory requirements

Build the strongest part of the product here.

- strong search across meaningful fields
- category filters
- polished resource cards
- mobile-friendly filter behavior
- supportive empty states
- optional map only if stable and helpful

The list experience matters more than the map.

### Homepage requirements

Include:

- search-first hero
- quick need paths
- category browser
- 3 spotlight resources
- trust strip
- practical guidance
- submit CTA
- visible crisis help

### Guides requirements

Include genuinely helpful content such as:

- how to ask for help
- what to prepare before calling
- when to call 211 or 988
- how to help someone else find support

### Submit requirements

Make the form:

- short
- respectful
- clearly moderated
- accessible

### References requirements

This page must include:

- factual/research citations
- design/UX citations
- asset attributions
- technical disclosure
- no-template statement
- copyright checklist link
- work log link

## Accessibility requirements

From the beginning, include:

- skip link
- semantic landmarks
- visible focus states
- keyboard-operable filters and forms
- reduced-motion support
- strong contrast
- `aria-live` results count on the directory
- labeled fields and inline validation

## Build strategy

Work in this order:

1. initialize the Next app foundation
2. install and customize `shadcn/ui`
3. create typed content/data files
4. build `/directory`
5. build `/`
6. build `/guides`
7. build `/submit`
8. build `/about`
9. build `/references`
10. polish, accessibility, and responsive QA

## Quality bar

The finished site should feel:

- like a real product
- locally grounded
- premium but calm
- easy to explain to judges

It should not feel:

- generic
- overbuilt
- template-derived
- like a marketing website for a startup

## Important implementation notes

- keep shared layout and styling systems clean
- create reusable high-quality components
- use data-driven rendering where appropriate
- do not duplicate content structures carelessly
- prefer a small number of excellent components over lots of mediocre ones

## Output expectations

When you finish any major phase, report:

- files created
- files updated
- what now works
- what is intentionally deferred
- any content or data limitations still remaining
```
