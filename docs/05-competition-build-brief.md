# Competition Build Brief

## Purpose

This brief compresses the broader PRD into the actual strategy for building a TSA-winning site. If the PRD is the full product vision, this doc is the "what matters most to win" version.

## Stack Decision

Build the site with:

- Next.js App Router
- TypeScript
- Tailwind CSS
- `shadcn/ui`
- static-friendly deployment

Why this stack wins:

- React component quality without needing a full app feel
- clean route-based pages that still satisfy the multi-page requirement
- faster iteration on premium components
- easier to customize than a plain static scaffold
- strong polish ceiling while still being explainable in interviews

## Winning Thesis

The site should feel like a **real local service platform** for Cedar Valley residents, not a student project and not a tech startup product.

The strongest framing is:

> We designed a calm, trustworthy resource navigator that helps people find local support quickly and understand what to do next.

That is stronger than:

- "we built a website about resources"
- "we made a directory"
- "we made something modern"

## Scoring Priorities

### Highest-priority scoring zones

1. **Challenge**
   The directory, spotlight section, submission flow, and additional content must feel complete and intentional.

2. **Graphics and Color**
   The site needs premium visual coherence, not just competency.

3. **Layout and Navigation**
   The product must be instantly understandable and calm to use.

4. **Theme and Content**
   The theme should feel embedded into the product, not pasted on.

### What this means in practice

- the directory is the product centerpiece
- the homepage must communicate value in seconds
- the guides/enrichment content should feel useful, not filler
- the form should feel respectful and trustworthy
- the references page must be immaculate

## Product Scope

### Required routes

- `/`
- `/directory`
- `/guides`
- `/submit`
- `/about`
- `/references`

### Routes by importance

#### Tier 1

- `/directory`
- `/`
- `/submit`
- `/references`

#### Tier 2

- `/guides`
- `/about`

If time gets tight, `/guides` and `/about` can be simplified, but they should still be present and polished.

## Product Features That Actually Matter

### 1. Search-first discovery

Users should be able to type a need and get helpful results fast.

### 2. Guided need paths

This is the differentiator. The site should not just say "browse." It should help people start from real needs.

### 3. Premium spotlight storytelling

The three spotlights should look editorial and meaningful, not like reused directory cards.

### 4. Practical guidance

The enrichment content should lower anxiety and increase readiness.

### 5. Trust signals everywhere

The site should quietly signal that it is curated, local, reviewed, and designed for real people.

## Design Priorities

### Visual goal

Warm Civic Modern, interpreted with strong component craftsmanship.

### What to emphasize

- strong typography hierarchy
- generous spacing
- premium card composition
- calm surfaces
- meaningful iconography
- local-feeling imagery

### What to avoid

- dashboard aesthetics
- overbuilt animated hero sections
- generic `shadcn` defaults
- loud gradients
- trying to make every section flashy

## Page Strategy

### Home

Must communicate:

- local help exists here
- search is easy
- categories are clear
- this is trustworthy

### Directory

Must prove:

- the core challenge element is excellent
- filtering is intuitive
- cards are useful
- mobile behavior is thoughtful

### Guides

Must justify its existence by being genuinely useful.

Best content:

- how to ask for help
- what to prepare before calling
- how to help someone else
- when to use 211 and 988

### Submit

Must feel respectful, short, and well moderated.

### About

Must communicate:

- mission
- service area
- methodology
- accessibility commitment

### References

Must be the cleanest page in the project from a compliance standpoint.

## Feature Priorities

### Must-have

- strong directory search
- category filters
- polished resource cards
- 3 spotlight resources
- working submission form
- crisis path on every page
- references page with required files
- complete mobile support

### Nice-to-have

- map/list synchronization
- richer badges
- advanced guide interactions
- subtle count-up stats

### Not worth spending time on

- auth
- user accounts
- saved resources
- dark mode
- complex personalization

## Component Priorities

Customize these heavily:

- `Card`
- `Button`
- `Badge`
- `Input`
- `Select`
- `Textarea`
- `Sheet`
- `Accordion`
- `Tabs`

If the implementation looks like stock `shadcn/ui`, it is not done.

## Data Strategy

Use local typed content files and build the experience around real structured data.

Recommended content modules:

- `resources`
- `taxonomy`
- `spotlights`
- `guides`
- `site metadata`

The directory and homepage should share the same source data wherever possible.

## Accessibility Strategy

The site should be visibly accessible, not just technically passable.

Priorities:

- focus visibility
- keyboard operability
- semantic structure
- readable forms
- good contrast
- reduced-motion support
- supportive empty states

## Interview Strategy

The site should make it easy to answer:

- Why Next.js?
- Why `shadcn/ui`?
- Why did you make the site search-first?
- Why did you add guides?
- How did accessibility shape the build?
- How did you ensure the site felt trustworthy for people seeking help?

## Build Order

1. Initialize the Next app and design foundation.
2. Install and customize `shadcn/ui`.
3. Build the resource schema and content modules.
4. Build `/directory` first.
5. Build `/` using real data from the directory layer.
6. Build `/guides`.
7. Build `/submit`.
8. Build `/about` and `/references`.
9. Add polish and audit accessibility.

## Final Principle

Do not optimize for "most features."

Optimize for:

- calm confidence
- meaningful usefulness
- design maturity
- product clarity
- interview explainability
