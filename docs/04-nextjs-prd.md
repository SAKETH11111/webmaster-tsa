# Product Requirements Document

## Status

This PRD is the current implementation source of truth for the TSA Webmaster project. It **supersedes the earlier prompt path that leaned toward plain static HTML**. The recommended stack is:

- Next.js App Router
- TypeScript
- Tailwind CSS
- `shadcn/ui`
- static-friendly deployment on Vercel or Netlify

The product should still feel like a **public-interest website**, not a SaaS app.

## Product Name

**Cedar Compass**

Alternate names worth keeping in reserve:

- Cedar Valley Resource Hub
- Cedar Connect
- Neighborly Cedar Valley

`Cedar Compass` is the strongest name because it implies direction, calm, help, and local identity without sounding corporate.

## Executive Summary

Build a beautifully designed community resource website for Cedar Falls, Waterloo, and the broader Cedar Valley that helps people quickly find real local support. The site should feel like a civic product with agency-grade polish: warm, trustworthy, modern, and easy to use under stress.

The differentiator is **not** "we made a directory." Many teams will do that. The differentiator is:

- the directory is genuinely useful
- the design feels original and premium
- the content is locally grounded
- the site reduces friction for people who may be overwhelmed
- every major product decision is easy to justify in the interview

## Official Competition Constraints

The product must satisfy the official 2025-2026 Webmaster theme: `Community Resource Hub`. The site must include:

- an interactive directory that allows users to search and filter resources
- a highlight section that spotlights at least three resources
- a form for users to submit new resources
- additional content that enhances the experience for end users

The site also needs:

- a minimum of three completed pages
- pages that are separate pages, linked from the home page
- links to the student copyright checklist and student work log
- public access with no login barrier

These requirements are reflected on the Washington TSA Webmaster page, which cites the 2025-2026 theme and page/link expectations. See Sources at the end of this document.

## Winning Product Thesis

The site should win by feeling like a **real local service**, not a school assignment.

The strongest concept is:

> A search-first, situation-aware resource hub that helps Cedar Valley residents find support quickly, understand what a service offers, and know what to do next before they ever call or visit.

That means the website should optimize for:

- clarity over cleverness
- speed over novelty
- trust over trendiness
- guidance over content dumping

## Core Product Strategy

### What Most Teams Will Probably Build

- a directory page with search
- a homepage with some cards
- a submission form
- a plain references page

### What We Should Build Instead

A **guided community navigation experience** with three layers:

1. **Immediate discovery**
   Search, filters, categories, urgent help access.

2. **Guided support**
   Situation-based shortcuts like:
   - I need food today
   - I need housing help
   - I need mental health support now
   - I need help paying bills

3. **Trust and readiness**
   Practical guidance such as:
   - what to bring
   - when to call ahead
   - what services may require appointments
   - how this list is reviewed

This turns the site from a resource list into a **resource navigator**, which is a stronger product story for judging.

## Primary Users

### 1. A resident seeking help quickly

Needs:

- fast search
- obvious categories
- crisis access
- confidence that the information is relevant and local

### 2. A resident or volunteer helping someone else

Needs:

- easy browsing by category
- comparison-friendly resource cards
- clear contact and service information

### 3. A community member submitting a missing resource

Needs:

- a short, respectful form
- confidence the submission will be reviewed
- no friction or confusing wording

### 4. TSA judges

Needs:

- immediate recognition that the challenge requirements are satisfied
- evidence of thoughtful research and professional execution
- strong design choices that can be explained in the interview

## Product Concept

### Homepage concept

The homepage should open with a strong local message and a search bar, then immediately give users three paths:

- search directly
- browse by category
- start with a guided need

That means the homepage should not just be "hero + cards." It should feel like the front door to a real civic platform.

### Product differentiators

These are the features most likely to make the project feel first-place caliber:

- search-first hero with calm, non-corporate language
- "Need help with..." quick-start journeys
- premium spotlight cards that feature three meaningful resources
- directory cards with genuinely helpful metadata, not clutter
- thoughtful crisis pathway available from every page
- transparent methodology and local focus

## Information Architecture

Recommended routes:

- `/` Home
- `/directory` Directory
- `/guides` Get Help / Need-Based Guides
- `/submit` Submit a Resource
- `/about` About
- `/references` References

Why add `/guides`:

- it gives you stronger "additional content"
- it makes the site more than a directory
- it gives judges a product-level reason to remember the site

### Route roles

#### `/`

Purpose:

- orient the user
- provide immediate search and category access
- showcase three resource spotlights
- introduce quick-start guidance

#### `/directory`

Purpose:

- deliver the core challenge requirement
- support search, filters, and optional map behavior
- let users find the right resource fast

#### `/guides`

Purpose:

- add meaningful enrichment content
- reduce user uncertainty
- provide task-oriented help like "what to do before calling"

#### `/submit`

Purpose:

- deliver the submission challenge element
- encourage thoughtful community contribution

#### `/about`

Purpose:

- explain service area, methodology, accessibility, and trust model

#### `/references`

Purpose:

- satisfy compliance and documentation needs cleanly

## Homepage Experience Blueprint

### Section 1: Hero

The hero should answer three questions immediately:

- who is this for?
- what kind of help is here?
- how do I start?

Recommended headline direction:

- "Find local help in the Cedar Valley."
- "Search community resources for food, housing, health, and support."

Recommended subcopy direction:

- calm
- direct
- supportive
- not self-congratulatory

### Section 2: Quick Need Paths

This is the strongest enrichment idea to separate the site from standard directories.

Examples:

- I need food today
- I need housing help
- I need mental health support now
- I need transportation
- I need help for my family

Each card should route into the directory with preset filters or into a focused guide.

### Section 3: Category Browser

Show 6 to 8 primary categories with icons and short descriptors.

Recommended primary categories:

- Food Assistance
- Housing and Shelter
- Mental Health and Crisis
- Health and Medical
- Employment and Financial Help
- Family and Child Support
- Education and Community Services
- Transportation

### Section 4: Spotlight Resources

Feature exactly three resources that represent breadth and urgency.

Recommended spotlight types:

1. `211 / general assistance`
2. `Food pantry / food bank network`
3. `Mental health or crisis response`

Spotlights should feel editorial, not like regular directory cards.

### Section 5: Trust Strip

Show:

- number of resources
- service area
- review note
- student-built / source-cited line

### Section 6: Practical Guidance

This section should help users act.

Examples:

- what to prepare before calling
- why you may want to check hours
- how to use the directory if you're helping someone else

### Section 7: Submit CTA

Invite users to contribute a missing resource with gentle, community-oriented framing.

### Section 8: Crisis Help

End with a high-clarity crisis block even if crisis help is already visible in the header.

## Directory Experience Blueprint

This is the most important page in the whole product.

### Core UX goals

- make the first search successful
- make filtering obvious
- make cards easy to scan
- never make the user feel lost

### Search behavior

Search across:

- name
- summary
- services
- city
- service area
- category
- tags
- languages
- eligibility

Search should support fuzzy matching. If the user types an imperfect phrase like "food help" or "mental crisis," the system should still give useful results.

### Filter behavior

Essential filters:

- primary category
- city / service area
- crisis
- accessibility features if available

Nice-to-have filters:

- languages
- appointment required
- youth / family / senior focus

### Results behavior

Each card should prioritize:

1. resource name
2. category and location
3. short summary
4. useful service tags
5. primary action
6. secondary trust metadata

### Map behavior

Map is helpful, but secondary.

Recommended strategy:

- desktop: split view or toggle
- mobile: hidden behind a toggle or tab
- filtered results only
- pins synced to results only if stable

If map sync introduces fragility, simplify it.

### Empty state

The empty state should be a moment of guidance, not failure.

Required actions:

- clear filters
- browse all resources
- submit a resource

## Guides Page Strategy

This is the enrichment page that can make the project memorable.

Recommended modules:

- how to ask for help
- what to bring or ask about
- when to call ahead
- how to use 211 and 988
- how to help someone else find support

Possible page structure:

- intro
- quick links
- accordion or tabbed guide sections
- crisis reminder
- submit/update CTA

This page is also useful in the interview because it shows we designed for real user anxiety, not just rubric compliance.

## Submission Experience Blueprint

The submission form should feel short, respectful, and credible.

### Must include

- organization name
- category
- summary
- services
- city
- address if applicable
- phone
- website if available
- submitter name
- submitter email
- confirmation checkbox

### Product requirements

- do not auto-publish submissions
- clearly state the review process
- prevent spam with a honeypot and Formspree rate limits or equivalent
- include a crisis misuse warning

## About Page Strategy

This should not read like a school report. It should read like a transparent product note.

Required sections:

- mission
- service area
- how resources are organized
- how data is reviewed
- accessibility commitment
- student-built disclosure

## References Page Strategy

This page must feel complete and professional.

Required content:

- factual/research citations
- design/UX research citations
- asset attributions
- technical stack disclosure
- no-template statement
- work log PDF link
- copyright checklist PDF link

## Design Direction

Use the previously chosen **Warm Civic Modern** direction, but interpret it through a stronger React component system.

The look should feel:

- civic
- editorial
- warm
- premium
- confident

It should not feel:

- like a dashboard
- like an admin panel
- like a startup landing page
- like a copy of a 21st.dev block

## Component Strategy

### `shadcn/ui` components to use as the base system

Recommended base components:

- `Card`
- `Badge`
- `Button`
- `Input`
- `Select`
- `Textarea`
- `Sheet`
- `Drawer`
- `Command`
- `Accordion`
- `Tabs`
- `Separator`
- `Dialog` if needed

How they should map to the product:

- `Card`: directory cards, spotlight cards, guide cards
- `Badge`: category tags, metadata, status indicators
- `Command`: optional enhanced search palette or guided search overlay
- `Sheet` or `Drawer`: mobile filters and mobile nav
- `Accordion`: guide content and FAQ-style help sections
- `Tabs`: list/map view or guide categories

Important:

- use `shadcn/ui` as a **primitive system**, not as the finished aesthetic
- heavily customize spacing, radius, typography, surfaces, and interactions
- do not ship the default `shadcn` look

### `21st.dev` usage

Use `21st.dev` for inspiration on:

- hero layouts
- spotlight compositions
- section backgrounds
- premium cards
- transitions

Do **not** copy a block directly.

Recommended usage pattern:

- borrow a composition idea
- rebuild it with your own tokens and content
- simplify it until it feels civic and original

## Technical Architecture

### Framework

Use Next.js App Router with a static-friendly approach.

This is a strong fit because current Next.js static export guidance explicitly supports generating an HTML file per route and supports static export via `output: 'export'`, while still letting us build with App Router and React Server Components where appropriate.

### Recommended architecture

- route-based pages in `app/`
- local typed data in `content/` or `lib/data/`
- lightweight client components only where needed
- as much server-rendered/static-rendered output as possible

### Data strategy

Use local JSON/TS data for the resource directory.

Suggested structure:

- `content/resources.ts`
- `content/taxonomy.ts`
- `content/spotlights.ts`
- `content/guides.ts`

This keeps the project deterministic and easy to explain to judges.

### Submission handling

Two viable options:

1. **Formspree**
   Fastest and safest for the competition.

2. **Next.js route + external email service**
   Better product control, but more moving parts.

Recommendation:

Use Formspree unless you already have a reliable transactional-email path ready.

## Content Strategy

### Voice

Use language that is:

- plain
- respectful
- direct
- calm
- hopeful, but not sugary

### Avoid

- marketing copy
- startup/product jargon
- inflated social-good language
- overly academic explanations

### Good microcopy patterns

- "Find help for food, housing, health, and more."
- "Call ahead to confirm hours and eligibility."
- "Know a resource we should include?"
- "If you need urgent help, use crisis support options instead of this form."

## Accessibility And Performance Requirements

Accessibility is not optional. It should be visible in both implementation and interview language.

Required:

- keyboard-operable filters and nav
- visible focus states
- semantic landmarks
- strong contrast
- proper labels and errors
- reduced-motion support
- alt text
- `aria-live` for result counts

Performance goals:

- fast first render
- optimized images
- minimal client JS where possible
- avoid unnecessary animation libraries

## Judging Strategy

### What should impress judges immediately

- clear local focus
- premium but calm visual execution
- obvious challenge compliance
- a genuinely useful directory
- a product that feels intentional

### What you should be able to explain in the interview

- why Next.js instead of plain HTML or a heavy app architecture
- why `shadcn/ui` was used as a foundation rather than a template
- why the site is search-first
- why the guides page exists
- why crisis access is global
- how accessibility and trust shaped the design

## MVP Scope

If implementing under time pressure, the must-win scope is:

- Home
- Directory
- Guides
- Submit
- About
- References
- resource dataset
- three spotlight resources
- working search/filter
- visible crisis path
- complete compliance docs/links

## Anti-Goals

Do not spend time on:

- auth
- user accounts
- bookmarking systems unless trivial
- complex CMS integration
- excessive motion
- dark mode
- map-heavy interaction before list quality

## Build Order Recommendation

1. Create the Next.js app and theme foundation.
2. Install and customize `shadcn/ui` primitives.
3. Implement the data layer and typed resource schema.
4. Build the directory page first.
5. Build the homepage around real directory data.
6. Build the guides page.
7. Build the submission flow.
8. Finish About and References.
9. Run accessibility and polish passes.

## Sources Informing This PRD

Official competition/theme references:

- [Washington TSA Webmaster page](https://www.washingtontsa.org/high-school-events/webmaster)
- [TSA competitions / eligibility reference](https://tsaweb.org/docs/default-source/competitions/hs-competitve-events-eligibility.pdf?sfvrsn=3c2d885_1)

Technical references:

- [Next.js static export guide](https://nextjs.org/docs/app/guides/static-exports)
- [`shadcn/ui` Card docs](https://ui.shadcn.com/docs/components/radix/card)
- [`shadcn/ui` Badge docs](https://ui.shadcn.com/docs/components/radix/badge)
- [`shadcn/ui` Sheet docs](https://ui.shadcn.com/docs/components/radix/sheet)
- [`shadcn/ui` Drawer docs](https://ui.shadcn.com/docs/components/radix/drawer)
- [`shadcn/ui` Command docs](https://ui.shadcn.com/docs/components/radix/command)
- [`shadcn/ui` Input docs](https://ui.shadcn.com/docs/components/radix/input)
- [`shadcn/ui` Select docs](https://ui.shadcn.com/docs/components/radix/select)

Product and UX inspiration:

- [PA 211 Search](https://search.pa211.org/)
- [Findhelp](https://www.findhelp.org/)
- [21st forms components](https://21st.dev/community/components/s/forms)
- [21st hero section backgrounds](https://21st.dev/community/components/s/hero-section-bg)
