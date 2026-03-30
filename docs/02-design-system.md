# Phase 2: Design System

This document is the approved design-system source of truth for the TSA Webmaster "Community Resource Hub" project.

## Design Direction

**Warm Civic Modern** is the chosen direction: editorial warmth, civic clarity, and polished restraint.

Why it fits:

- it feels service-oriented rather than transactional
- it supports trust-heavy categories like healthcare, housing, and crisis support
- it feels custom and high-end without drifting into startup-template aesthetics
- it gives the site a stronger identity for TSA judging

Implementation guardrails:

- Use `Fraunces` selectively for hero, page, and section headings, plus spotlight titles. Do not let serif typography overtake the interface.
- Treat advanced list-map synchronization and a full sticky filter rail as high-polish features. The directory should still work beautifully before those enhancements are finished.

## Design Tokens

### Color Palette

| Group | Token | Value | Use |
|---|---|---:|---|
| Primary | `river-700` | `#1F4D6B` | nav, primary buttons, links, key headings |
| Primary | `river-600` | `#2D6488` | hover states, active chips, map accents |
| Secondary | `evergreen-700` | `#2F5A4F` | directory cues, secondary highlights, category emphasis |
| Secondary | `evergreen-500` | `#4D7A6E` | supportive accents, icons, subtle fills |
| Accent | `harvest-500` | `#D88C2D` | spotlight emphasis, stats, small calls to action |
| Accent | `clay-500` | `#C76843` | warm emphasis, banners, selected states |
| Neutral | `ink-900` | `#1E2A32` | primary text |
| Neutral | `slate-700` | `#52606D` | secondary text |
| Neutral | `slate-300` | `#D8E0E6` | borders, dividers |
| Neutral | `mist-100` | `#EEF3F5` | muted panels, inputs, cards on darker zones |
| Surface | `canvas` | `#FAF7F0` | page background |
| Surface | `paper` | `#FFFFFF` | cards, menus, forms |
| Surface | `tint-blue` | `#F2F7FA` | hero/search surfaces, info panels |
| Semantic | `success-600` | `#2F7A55` | confirmation, valid states |
| Semantic | `warning-600` | `#A36A12` | caution banners |
| Semantic | `error-700` | `#A33B32` | validation, crisis emphasis |
| Semantic | `focus-ring` | `#0F7DB7` | 3px focus outline with 2px offset |

### Shadow System

- `shadow-sm`: `0 2px 8px rgba(20,42,56,.08)`
- `shadow-md`: `0 8px 24px rgba(20,42,56,.10)`
- `shadow-lg`: `0 16px 40px rgba(20,42,56,.14)`

### Radius Scale

- `8`
- `12`
- `18`
- `24`
- `pill`

Usage:

- `12` for inputs
- `18` for standard cards
- `24` for hero/search and map containers
- `pill` for chips and rounded buttons

### Spacing Scale

`4, 8, 12, 16, 24, 32, 48, 64, 80, 96`

Default component rhythm should lean on `16 / 24 / 32`, not cramped `8 / 12` spacing.

## Typography

Use `Fraunces` for display-facing serif moments and `Public Sans` for everything else.

| Role | Size / Line Height | Weight | Notes |
|---|---|---:|---|
| Display XL | `clamp(2.75rem, 6vw, 4.75rem) / .98` | 600 | homepage hero only |
| H1 | `clamp(2.25rem, 4.5vw, 3.5rem) / 1.02` | 600 | page headers |
| H2 | `2rem / 1.08` | 600 | major sections |
| H3 | `1.5rem / 1.15` | 600 | cards, form section titles |
| H4 | `1.125rem / 1.25` | 600 | labels inside panels |
| Body LG | `1.125rem / 1.65` | 400 | hero support copy, About page |
| Body MD | `1rem / 1.65` | 400 | default body |
| Body SM | `.9375rem / 1.55` | 400 | metadata, helper text |
| Caption | `.8125rem / 1.45` | 500 | chips, counters, references meta |

Rules:

- Keep body text to a max line length of `65ch`.
- Avoid centered paragraphs longer than two lines.
- Use negative letter spacing only on large serif headings.
- Keep all interface text in `Public Sans`.
- Reserve serif typography for headings, pull quotes, and select spotlight moments.
- Never take body text below `16px`.

## Layout System

### Max Widths

- `1280px` page shell
- `1160px` standard content
- `720px` reading width
- `680px` form width

### Breakpoints

- `640`
- `768`
- `1024`
- `1280`

### Containers

- mobile padding: `20px`
- tablet padding: `28px`
- desktop padding: `40px`

### Section Spacing

- mobile: `64px`
- desktop: `88px`
- hero to next section: up to `104px`

### Grid

- 12-column desktop
- 6-column tablet
- 1-column mobile
- standard gap: `24px`

### Page Rhythm

- Homepage: hero, category browse, spotlight trio, impact strip, enrichment section, submit CTA, footer
- Directory: sticky controls on desktop if feasible, list-first flow on mobile, optional side-by-side map on larger screens
- Forms: single-column, calm pacing, obvious section breaks

## Core Components

### Top Navigation

- Purpose: orientation and trust
- Visual: 72px sticky bar on `canvas`, subtle bottom border, wordmark left, page links right, crisis button anchored visibly
- States: active link gets a 2px `river-700` underline; hover darkens text; scroll adds `shadow-sm`
- Accessibility: semantic `<nav>`, skip link, visible focus, text labels always visible on desktop

### Mobile Navigation

- Purpose: compact wayfinding on small screens
- Visual: icon button opens a right-side panel on `paper`, max width 320px, large stacked links
- States: overlay fade, panel slide, obvious close button
- Accessibility: focus trap, ESC closes, `aria-expanded`, body scroll lock

### Hero Search Bar

- Purpose: the primary entry point into the site
- Visual: large rounded search shell on a soft blue-tinted surface, white form controls, icon-led fields
- States: clear focus ring, supportive hover on submit button, stacked layout on mobile
- Implementation: semantic form first, JS only enhances

### Buttons

#### Primary Button

- Solid `river-700`, white text, `16px 22px`, pill radius
- Typography: `Public Sans`, `15px / 600`
- Hover: `river-600`
- Active: slight inset shadow
- Minimum height: 44px

#### Secondary Button

- `paper` fill, `river-700` text, `1px solid slate-300` border
- Hover adds `mist-100` background

#### Crisis Help Button

- `error-700` fill with white text
- Always present in header and footer
- No flashy animation; urgency comes from contrast and placement

### Category Chip

- Pill shape with icon + label
- Default: `mist-100` background, `ink-900` text
- Active: `river-700` background, white text
- Interaction: keyboard-operable toggle

### Spotlight Card

- Purpose: featured resources or stories
- Includes: 4:3 image, eyebrow label, serif title, short summary, optional stat/quote, CTA link
- Hover: tiny lift and shadow change only
- Layout: no more than three per row

### Resource Directory Card

- Purpose: rapid scanning of useful details
- Includes: title, category chips, 2-line summary, address/contact row, optional badges, CTA row
- Surface: `paper`, 18px radius, generous whitespace
- Behavior: expanded details appear inline; do not unexpectedly navigate away

### Search Input

- 52px height
- Left icon
- Clear button appears when populated
- Visible label above the field

### Filter Toolbar

- Contains search, map/list toggle, sort, and filter controls
- Sticky below the header on directory pages when practical
- Must stay obvious, not compressed into tiny controls

### Results Counter

- Small meta block above results
- Example: "42 resources found"
- Updates after filtering and announces changes with `aria-live="polite"`

### Empty State

- Warm helpful panel with one icon, direct copy, and recovery actions
- Include at least:
  - `Clear filters`
  - `Submit a resource`

### Form Controls

#### Input

- Single-column
- Label above
- Helper text below
- 52px minimum height
- `paper` background
- `slate-300` border
- 12px radius

#### Select

- Same shell as inputs
- Visible caret
- Prefer styled native select over over-engineered custom dropdowns

#### Textarea

- Minimum height: 140px
- Resize vertical only
- Helper text should clarify what belongs there

#### Validation Message

- Inline beneath field
- `Body SM`
- `error-700` text
- Preserve user-entered values

### Footer

- Deep `river-700` or `ink-900` band
- Three zones:
  - mission
  - nav
  - references/accessibility/crisis
- Include emergency pathways clearly

### Section Header

- Eyebrow label
- Serif heading
- Short supporting copy
- Optional action link aligned to the right on larger screens

### Info Banner

- Soft-tinted strip for notices, language/accessibility help, or seasonal alerts
- Icon + short text + optional link

### Map Container

- Rounded `24px`
- Muted custom tile palette
- Visible controls
- Category-colored pins if implemented
- Mobile height around `320px`
- Desktop minimum height around `560px`

## Motion And Interaction Rules

- Buttons and links: `150ms`
- Chips and inputs: `180ms`
- Cards and panels: `220ms`
- Easing: `cubic-bezier(.2,.8,.2,1)`
- Card lift: max `translateY(-3px)`
- Focus should be stronger than hover
- Scroll reveals: once-only, fade + `12px` upward motion
- Respect `prefers-reduced-motion`
- Search/filter feedback should feel immediate

## Imagery And Iconography

- Icon style: simple outline icons with slightly rounded corners and consistent stroke weight
- Photos: local, human, documentary-feeling, warm natural light
- Avoid: glossy corporate stock, fake handshakes, generic office scenes
- Spotlight imagery: real community spaces, services, people, libraries, transit, clinics, distribution efforts
- Alt text: describe the image purposefully, not by repeating nearby headings

## Page Intent

### Home

- Feel: reassuring, welcoming, action-first
- Priorities: hero search, category browse, spotlight trio, impact strip, submit CTA

### Directory

- Feel: efficient, confident, highly scannable
- Priorities: search, filter clarity, results count, strong cards, optional map sync

### Submit

- Feel: calm and supportive
- Priorities: trust copy, short form sections, helper text, review-before-submit flow

### About

- Feel: credible and human
- Priorities: mission, methodology, resource-review process, community impact, accessibility commitment

### References

- Feel: transparent and academically clean
- Priorities: citations, external source grouping, compliance docs, clear disclosure

## Do / Don't Rules

### Do

- prioritize whitespace
- make filters obvious
- keep navigation visible
- use strong headings and human imagery
- keep forms short and clearly labeled
- keep crisis access visible on every page
- make mobile layouts intentional and calm

### Don't

- use startup dashboard aesthetics
- use glassmorphism or trend-chasing effects
- overload cards with metadata
- hide key actions behind extra clicks
- use placeholder-only labels
- weaken contrast for style
- use decorative motion without purpose

## Build Handoff

Build first:

1. global tokens and typography
2. header and footer
3. buttons, chips, and form controls
4. section header and info banner
5. resource card and directory toolbar
6. homepage hero

Highest-risk areas:

- list-map synchronization
- mobile filter drawer
- form validation and submission flow

Where polish matters most:

- hero search experience
- spotlight cards
- card spacing and hierarchy
- consistency of type and color usage

Where simplicity wins:

- submission form
- references page
- secondary notices and banners
