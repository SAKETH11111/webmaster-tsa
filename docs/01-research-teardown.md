# Phase 1: Research Teardown

This document distills the Phase 1 research for the TSA Webmaster "Community Resource Hub" project into an implementation-friendly reference. It is based on the attached research PDF and reframed for faster build decisions.

## Goal

Identify the best UX patterns, visual references, and component ideas for a community resource hub that feels:

- trustworthy
- warm
- civic-minded
- modern
- original enough to avoid template vibes

## Best Reference Sites

| Reference | URL | What it does well | What to borrow | What to avoid |
|---|---|---|---|---|
| PA 211 Search | https://search.pa211.org/ | Search-first landing, category-led browsing, location awareness | Search-centric hero, large category entry points, location-aware discovery | Generic visual identity and plain card treatment |
| NJ 211 | https://nj211.org/ | Trust-building service copy, broad category guidance, mission clarity | Reassuring copy, novice-friendly category grouping, 24/7 support positioning | Cluttered secondary navigation and over-emphasis on categories at the expense of search |
| Findhelp | https://www.findhelp.org/ | Simple plain-language search flow, category framing, welcoming tone | "What + where" mental model, large approachable buttons, supportive copy | Corporate enterprise feel and product-marketing sections |
| Interlochen Center for the Arts | https://www.interlochen.org/ | Strong nonprofit storytelling, full-width imagery, polished responsiveness | High-quality spotlight storytelling, immersive but restrained imagery, concise forms | Heavy media treatment or video dependence |
| charity: water | https://www.charitywater.org/ | Strong CTA placement, impact metrics, emotional storytelling | Impact strip, high-trust CTA hierarchy, human-centered visuals | Donation-first framing or nonprofit-gala aesthetics |
| North Shore Animal League | https://www.animalleague.org/ | Consistent branding and clear guided flows | Cohesive visual language across pages, clarity in calls to action | Mission-specific imagery or overly branded nonprofit motifs |
| Eleken Map UI Guide | https://www.eleken.co/blog-posts/map-ui-design | Excellent explanation of map/list clarity and map clutter risks | Styled maps, strong list-map hierarchy, reduced visual noise, intuitive map controls | Default map styling and overloaded pins/labels |
| NN/G Menu Design Checklist | https://www.nngroup.com/articles/menu-design/ | Clear guidance for visible desktop navigation and contrast | Persistent desktop nav, obvious active states, clean footer + utility patterns | Hamburger-first behavior on desktop or icon-only nav |
| NN/G Web Form Usability | https://www.nngroup.com/articles/web-form-design/ | Form completion best practices, label placement, single-column guidance | Short forms, grouped fields, visible labels, inline errors, no reset button | Long or multi-column form layouts |
| Triptych Subtle Motion | https://www.triptych.co/insights/how-subtle-motion-design-can-improve-user-experience-on-websites | Purposeful motion guidance and feedback design | Small hover feedback, reveal-on-scroll, meaningful response cues | Decorative or constant motion |

## Best Component Inspirations

These are the strongest patterns to adapt into an original TSA-safe implementation.

### Cards

- Modular resource cards: clear title, short summary, category tags, action row, consistent spacing.
- Feature cards with stats: useful for spotlight resources or impact content.
- Collapsible detail cards: good for progressive disclosure when resource metadata gets long.

### Navigation

- Visible desktop header with text-first navigation.
- Sticky top bar with subtle shadow after scroll.
- Mobile slide-in menu with large tap targets and a persistent crisis action.

### Search Inputs

- Search-first hero with dominant query field.
- Optional secondary location input or "use my location" enhancement.
- Search that still works without JavaScript, then gets enhanced client-side.

### Filter Chips

- Dismissible applied-filter chips above results.
- Keyboard-operable chip toggles.
- Filter drawer on mobile and persistent controls on desktop.

### Forms

- Single-column form layout.
- Labels above inputs, helper text below.
- Inline validation messages that preserve entered values.

### CTA Sections

- Contrasting call-to-action bar for "Submit a Resource."
- Small impact/stat strip to build confidence.
- Secondary community-engagement CTA such as sharing or volunteering.

### Spotlight Sections

- Story-driven highlight cards with imagery and a short human-centered narrative.
- Resource spotlights that combine a quick stat with a quote or proof point.

### Motion

- 150 to 220 ms hover and focus transitions.
- Scroll-triggered reveal for below-the-fold sections.
- Subtle loading or feedback states during form submission and filtering.

## UX Pattern Decisions

| Area | Recommendation | Why it helps | Complexity / Risk |
|---|---|---|---|
| Homepage | Search-first hero, categories directly below, spotlight trio, CTA strip | Improves discoverability and signals the site purpose immediately | Must progressively enhance search so the page is still understandable without JS |
| Directory | List-first results with optional map view | Strongest match for the rubric and real-world scanning behavior | Map integration and syncing are high-effort polish, not first-pass essentials |
| Resource cards | One-card-one-concept, with optional expansion for details | Improves scannability and keeps cards from feeling dense | Too many chips or icons can quickly create clutter |
| Search / filter | Keyword search plus faceted category filters | Highly rubric-aligned and easy for judges to demo | Must support empty states and graceful filter resets |
| Map / list sync | Clicking a card can highlight a map pin and vice versa | Adds sophistication and practical utility | Harder to make accessible and bug-free on mobile |
| Mobile nav | Hamburger only on small screens, but keep crisis access visible | Preserves space while keeping urgent actions reachable | Needs a good focus trap and clear close behavior |
| Crisis visibility | Persistent crisis button on every page | Strengthens trust and usability for urgent needs | Must never be buried in the menu |
| Submission flow | Keep it short and single-column; multi-step only if truly necessary | Higher completion odds and less user friction | Multi-step adds more state and validation complexity |

## Visual Direction Options

### Option A: Warm Civic Modern

- Mood: approachable, civic, trustworthy, modern
- Color direction: rich blues and greens with warm accents
- Typography direction: refined, readable, human
- Component feel: soft corners, gentle shadows, restrained motion
- Why it works: balances professionalism and warmth for a public-interest tool
- Risks: could drift into "municipal template" territory if the palette feels too generic

### Option B: Minimalist and Data-Driven

- Mood: efficient, sleek, analytical
- Color direction: monochrome base with one bright accent
- Typography direction: sans-serif dominant, minimal ornament
- Component feel: thin borders, stat-heavy, dashboard-like
- Why it works: emphasizes transparency and clarity
- Risks: can feel too clinical or startup-like for a help-oriented resource hub

### Option C: Playful and Youth-Oriented

- Mood: energetic, expressive, community-centric
- Color direction: bright multi-color palette with gradients
- Typography direction: expressive display paired with clean body text
- Component feel: layered, animated, visually loud
- Why it works: stands out and could appeal to a younger audience
- Risks: lowers trust for critical needs and is easier to overdo

## Recommended Direction

Choose **Warm Civic Modern**.

Why:

- it feels service-oriented rather than transactional
- it supports trust-heavy content like healthcare, housing, and crisis resources
- it allows polished micro-interactions without looking like a tech product
- it gives us room for editorial warmth and local identity

## Anti-Patterns To Avoid

- SaaS dashboard aesthetics
- over-animation
- inaccessible chip/filter UI
- generic Tailwind-template composition
- cluttered or overly dense cards
- weak text contrast
- "student project" signals like inconsistent spacing, random stock imagery, and mixed visual systems

## Final Build Guidance

### Top 5 Homepage Ideas

1. Search-first hero with supportive local-language copy.
2. Browsable category chips or cards directly below the hero.
3. Three spotlight resources with images and concise narratives.
4. Impact strip with key numbers and crisis access.
5. Closing CTA band for resource submissions or sharing.

### Top 5 Directory Ideas

1. List and map dual-view strategy.
2. Card-based results with consistent action rows.
3. Faceted filters with dismissible chips.
4. Persistent search/filter controls while scrolling.
5. Friendly no-results state with recovery suggestions.

### Top 5 Form Ideas

1. Keep the form short and single-column.
2. Use labels and helper text, never placeholder-only labeling.
3. Group fields logically.
4. Add category selection and optional evidence links or uploads only if needed.
5. Provide a confident success state and clear next-step messaging.

### Top 5 Polish Ideas

1. Use restrained micro-interactions.
2. Prioritize accessibility throughout.
3. Use custom-consistent icons.
4. Make mobile feel intentional, not compressed.
5. Keep performance high with optimized images and minimal JS overhead.

### Top 5 Things To Ignore

1. Glassmorphism and neon gradients.
2. Heavy parallax.
3. Gamified filtering.
4. Multi-column forms.
5. Icon-only navigation.

## Build Takeaways

- The site should feel like a public-interest product, not a startup app.
- Search and category discovery should both be visible immediately.
- The directory is the crown jewel; polish there matters most.
- The submission form should feel calm and easy, not bureaucratic.
- The map is valuable, but only after the core list experience is excellent.

## Key Sources

- https://search.pa211.org/
- https://nj211.org/
- https://www.findhelp.org/
- https://www.interlochen.org/
- https://www.charitywater.org/
- https://www.animalleague.org/
- https://www.eleken.co/blog-posts/map-ui-design
- https://www.nngroup.com/articles/menu-design/
- https://www.nngroup.com/articles/web-form-design/
- https://www.triptych.co/insights/how-subtle-motion-design-can-improve-user-experience-on-websites
