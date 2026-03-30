# Phase 3: Information Architecture And Content Model

This document is the structural blueprint for the TSA Webmaster "Community Resource Hub" project. It defines the sitemap, page hierarchy, content strategy, taxonomy, data schemas, compliance needs, and implementation priorities for the build phase.

## Sitemap

| Page | File | Primary Purpose | TSA Value |
|---|---|---|---|
| Home | `index.html` | Introduce the hub, guide users into search/category browsing, highlight featured resources | Strong first impression, clear UX, enrichment content, originality |
| Directory | `directory.html` | Full searchable/filterable resource browser with list/map behavior | Core challenge requirement: interactive directory |
| Submit a Resource | `submit.html` | Let users suggest new resources through a structured form | Core challenge requirement: user submission form |
| About | `about.html` | Explain mission, service area, methodology, accessibility, and trust model | Adds civic credibility, depth, and judging polish |
| References | `references.html` | Centralize citations, attributions, disclosures, and compliance links | Critical for rules compliance and professionalism |

## Global Navigation Model

Nav order:

- `Home`
- `Directory`
- `Submit a Resource`
- `About`
- `References`

Persistent header utility:

- `Crisis Help` button visible on every page

Footer links:

- all primary pages
- `Crisis Help`
- `Accessibility`
- `Service Area`
- `Sources`
- `Submission Review Process`

Cross-link rules:

- Home links into Directory search, filtered category views, and spotlight resource details in Directory.
- Directory links to Submit when a resource is missing.
- Submit links to About methodology and References disclosure if needed.
- About links back to Directory and Submit.
- References links back to About and Home.
- Crisis Help should point to a dedicated anchored section or modal pattern available globally, not hidden in nav.

## Page-By-Page Section Outline

### `index.html`

| Section | Purpose | Required Content | Optional Content | CTA | Notes |
|---|---|---|---|---|---|
| Hero | Immediate orientation | Plain-language headline, short support copy, keyword search, location/service area cue, crisis link | seasonal note | `Search Resources` | Must clearly communicate who it serves |
| Category Browse | Fast exploration | 6-8 top categories with icons and short labels | short descriptions | `Browse Directory` | Supports novice users |
| Spotlight Resources | Highlight at least 3 key resources | 3 featured cards with image/icon, summary, why it matters, link | quote or stat | `View Resource` | Required enrichment feel |
| Trust / Impact Strip | Build credibility | service area, number of resources, update/review note, contact/trust copy | partner-style badges if factual | `Explore All Resources` | Good rubric signal |
| Enrichment Content | Add depth beyond directory | quick guide like "How to ask for help," "What to expect," or "Community quick facts" | language/accessibility note | `Learn More` | Satisfies enrichment |
| Submit CTA | Invite participation | short copy explaining community contribution | moderation promise | `Submit a Resource` | Connects challenge element |
| Crisis Help Block | Safety-first access | hotline/text info, urgent assistance note, 988/211/local crisis items | emergency disclaimer | `Get Crisis Help` | Must be obvious and fast |

### `directory.html`

| Section | Purpose | Required Content | Optional Content | CTA | Notes |
|---|---|---|---|---|---|
| Directory Header | Set task context | title, short instructions, results count | last updated note | none | Reinforces clarity |
| Search + Filters Toolbar | Main control area | search input, category filters, clear filters, sort, map/list toggle | tag chips, service area note | `Clear Filters` | Core interaction area |
| Active Filters Row | Maintain context | dismissible chips, results count | `reset all` | `Reset` | Keyboard accessible |
| Results Area | Show filtered resources | cards in consistent hierarchy | saved/bookmark later if time permits | `View Details` or `Get Help` | Essential |
| Map Panel | Spatial discovery | synced markers, current filtered set | cluster/pin color logic | none | Nice but important if included |
| Empty State | Recovery when no matches | friendly no-results copy, clear filters, broaden search, submit missing resource | suggested categories | `Submit a Resource` | Must exist |
| Directory Help Strip | Assist users | note about calling ahead / checking hours / how data is reviewed | update suggestion note | `Submit Update` | Good trust polish |

### `submit.html`

| Section | Purpose | Required Content | Optional Content | CTA | Notes |
|---|---|---|---|---|---|
| Page Intro | Explain form purpose | who should submit, what qualifies, review note | expected response time | `Start Submission` | Builds confidence |
| Submission Form | Collect data | required fields, grouped clearly, single-column | optional image/logo URL, accessibility features | `Submit Resource` | Core challenge requirement |
| Review / Guidelines Block | Improve quality | criteria, no guarantee note, moderation notice | examples of strong submissions | none | Helps better submissions |
| Success/What Happens Next | Set expectations | thank-you, review process, not immediate publication | contact follow-up note | `Browse Directory` | Must preserve trust |
| Crisis Reminder | Prevent misuse | instruction not to use form for emergencies | hotline links | `Get Crisis Help` | Important safety note |

### `about.html`

| Section | Purpose | Required Content | Optional Content | CTA | Notes |
|---|---|---|---|---|---|
| Mission Intro | Explain site intent | mission, audience, service area | brief origin story | `Explore Directory` | Humanizes project |
| Service Area | Geographic scope | Cedar Falls, Waterloo, Cedar Valley, Black Hawk County | coverage map | none | Avoids ambiguity |
| How Resources Are Organized | Explain taxonomy | categories, search/filter logic, map note | update frequency | `Browse by Category` | Useful for users and judges |
| Review Methodology | Trust model | source standards, verification approach, limitations | last reviewed cadence | `Submit an Update` | Strong credibility |
| Accessibility Commitment | Accessibility intent | keyboard support, semantic HTML, contrast, alt text, reduced motion | language note | none | Rubric relevance |
| Team / Project Context | TSA framing | student-built disclosure, educational purpose | process summary | `View References` | Good transparency |

### `references.html`

| Section | Purpose | Required Content | Optional Content | CTA | Notes |
|---|---|---|---|---|---|
| References Intro | Explain page | what is cited and why | citation format note | none | Sets compliance tone |
| Research Sources | Core citations | all factual/research sources used in content/design/UX | grouped by type | none | Must be complete |
| Asset Credits | Attribution | image/icon/font/map tile/library attributions | license notes | none | Important |
| Technical Disclosure | Transparency | frameworks/libraries, what was custom-built, no-template statement if true | version notes | none | Avoids ambiguity |
| Required PDFs / Files | TSA compliance links | copyright checklist PDF, work log PDF | optional planning docs | none | Must not be omitted |
| Compliance Note | Final reminder | ownership/originality/disclosure statement | contact note | none | Good safeguard |

## Homepage Content Strategy

- The hero must communicate who the site is for, what kinds of help it contains, and how to start in one glance.
- The headline should focus on finding community resources in the Cedar Valley, not on the project itself.
- Category browse should expose the top 6 to 8 primary categories and link directly to filtered Directory views.

Featured spotlight resources should show breadth and human relevance:

1. `211 / general community assistance`
2. `Food access / pantry network`
3. `Mental health or crisis support`

Best enrichment choice:

- `How to use the directory`
- `When to call ahead / what info to prepare`

Crisis resources should appear:

- in the header
- in the hero support area
- again near the footer or homepage end

Proof signals:

- number of listed resources
- service area served
- review/update note
- local focus statement
- transparent "student-built, source-cited" trust line

## Directory Content Strategy

Essential search fields:

- `name`
- `description`
- `services`
- `city`
- `category`
- `tags`

Essential filters:

- primary category
- city/service area
- eligibility flags
- accessibility features if available
- `open now` only if data is reliable

Nice-to-have subfilters:

- language support
- phone/text availability
- appointment required
- youth/family/senior focus

Sort behavior:

1. relevance when searching
2. alphabetical A-Z when not searching
3. optional category or city sort if simple

Card content hierarchy:

1. organization/resource name
2. one-line category + location
3. short description
4. key service tags
5. primary action: phone / website / details
6. secondary metadata: hours, languages, accessibility badges

Map behavior:

- show only filtered results
- clicking a card highlights its pin and vice versa
- default to hidden or secondary on mobile
- pins colored by primary category

Empty state logic:

- preserve entered query/filters
- show `Clear filters`
- show `Browse all categories`
- show `Submit a Resource`

Mobile behavior:

- list-first
- sticky search/filter button
- map behind a toggle
- filters in a drawer
- active chips in a horizontally scrollable row

## Resource Taxonomy

| Category | Description | Homepage Browse | Custom Icon | Level |
|---|---|---:|---:|---|
| Food Assistance | pantries, meals, grocery support | Yes | Yes | Primary |
| Housing & Shelter | emergency housing, shelter, rent help | Yes | Yes | Primary |
| Mental Health & Crisis | counseling, crisis lines, urgent support | Yes | Yes | Primary |
| Health & Medical | clinics, low-cost care, insurance help | Yes | Yes | Primary |
| Employment & Financial Help | jobs, training, bills, utilities, benefits help | Yes | Yes | Primary |
| Family & Child Support | childcare, parenting, youth and family services | Yes | Yes | Primary |
| Transportation | transit, rides, mobility help | No | Yes | Secondary |
| Education & Community Services | libraries, tutoring, legal aid, community centers | Yes | Yes | Primary |
| Seniors & Disability Support | aging services, disability access, independent living | No | Yes | Secondary |
| Domestic Violence & Safety | shelters, advocacy, survivor services | No | Yes | Secondary |

Rules:

- Keep one `primaryCategory` per resource.
- Allow optional `secondaryCategories` as an array.

## Resource Data Schema

Use one normalized resource object per listing in `resources.js`.

Required fields:

- `id`: kebab-case unique slug, example `northeast-iowa-food-bank`
- `name`: display name
- `primaryCategory`: one normalized category string from taxonomy
- `city`: normalized city, example `Waterloo`
- `serviceArea`: array of normalized places, example `["Waterloo", "Cedar Falls", "Black Hawk County"]`
- `summary`: 1 to 2 sentence plain-language description
- `services`: array of short service phrases
- `contactPhone`: formatted display phone
- `website`: full URL or empty string if unavailable
- `address`: single display string if physical location exists
- `searchTerms`: optional derived array if needed for Fuse tuning, but preferably built from other fields

Optional fields:

- `secondaryCategories`
- `hours`
- `email`
- `languages`
- `eligibility`
- `cost`
- `appointmentRequired`
- `wheelchairAccessible`
- `youthFriendly`
- `familyFocused`
- `seniorFocused`
- `crisis`
- `featured`
- `latitude`
- `longitude`
- `image`
- `externalSource`
- `lastVerified`
- `notes`

Formatting rules:

- IDs are lowercase kebab-case.
- Categories must match taxonomy exactly.
- City values should come from a small whitelist:
  - `Cedar Falls`
  - `Waterloo`
  - `Waverly`
  - `Evansdale`
  - `Black Hawk County`
  - `Cedar Valley`
- `services` should be short scan-friendly phrases, not paragraphs.
- `summary` target is about 160 characters for cards, though it can run slightly longer.
- URLs must be absolute.
- `lastVerified` should use ISO date if used.

Search-supporting fields:

- `name`
- `summary`
- `services`
- `city`
- `serviceArea`
- `primaryCategory`
- `secondaryCategories`
- `languages`
- `eligibility`

Filter fields:

- `primaryCategory`
- `city`
- `serviceArea`
- `languages`
- `cost`
- `appointmentRequired`
- `wheelchairAccessible`
- `crisis`
- `youthFriendly`
- `familyFocused`
- `seniorFocused`

Badge/meta fields:

- `crisis`
- `wheelchairAccessible`
- `languages`
- `cost`
- `appointmentRequired`
- `lastVerified`

Lat/lng rule:

- `latitude` and `longitude` are optional for v1
- they are required for any resource shown on the map
- a resource without coordinates should still appear in list results even if excluded from map mode

## Spotlight Resource Schema

Spotlights should be derived from the main dataset plus a small companion config, not fully separate content. This avoids duplication and keeps homepage and directory data in sync.

Recommended spotlight object:

- `resourceId` required, linked to main dataset `id`
- `headline` required, custom homepage title if needed
- `spotlightSummary` required, slightly more editorial than the standard card summary
- `reasonForFeature` required, explains why the resource matters now
- `image` optional but recommended
- `ctaLabel` optional, default `View Resource`
- `themeTag` optional, example `Crisis Support` or `Featured Local Resource`
- `priority` required for display order

Spotlight-worthy resources should have broad usefulness, urgent relevance, strong trust value, or represent a distinct part of the ecosystem.

## Submission Form Data Model

| Label | Type | Required | Validation | Explanation | Maps To Schema |
|---|---|---:|---|---|---|
| Organization / Resource Name | text | Yes | 2-100 chars | Name of program, agency, or service | `name` |
| Primary Category | select | Yes | must match taxonomy | Best-fit main category | `primaryCategory` |
| Additional Categories | checkbox group | No | taxonomy only | Optional secondary fits | `secondaryCategories` |
| Short Description | textarea | Yes | 30-400 chars | What help this resource provides | `summary` |
| Services Offered | textarea or tokenized text | Yes | at least 1 service | Short list of services | `services` |
| City | select/text | Yes | preferred whitelist | Main city/location | `city` |
| Address | text | No | normal address string | Physical location if applicable | `address` |
| Service Area | text/checkboxes | No | normalized on review | Areas served | `serviceArea` |
| Phone Number | tel | Yes | valid phone pattern | Main public phone | `contactPhone` |
| Website | url | No | valid absolute URL | Official page if available | `website` |
| Email | email | No | valid email | Contact email if public | `email` |
| Hours | text | No | short readable string | Public hours if known | `hours` |
| Languages Offered | text/checkboxes | No | normalize on review | Languages beyond English | `languages` |
| Eligibility / Requirements | textarea | No | concise | Age, residency, income, etc. | `eligibility` |
| Cost | select | No | normalized values | Free, low-cost, varies | `cost` |
| Appointment Required | radio | No | yes/no | Whether users need appointment | `appointmentRequired` |
| Accessibility Features | checkboxes | No | controlled labels | Wheelchair access, interpretation, etc. | badge fields |
| Crisis / Immediate Help | radio | No | yes/no | Whether urgent help is offered | `crisis` |
| Submitter Name | text | Yes | 2-80 chars | For follow-up if needed | moderation only |
| Submitter Email | email | Yes | valid email | For review confirmation | moderation only |
| Notes for Review Team | textarea | No | optional | Anything important or uncertain | moderation only |
| Confirmation Checkbox | checkbox | Yes | must be checked | Confirms accuracy to best knowledge | moderation only |

Anti-spam:

- honeypot field
- timestamp
- basic Formspree rate limiting
- no open file uploads unless absolutely necessary
- optional hidden source field

Moderation notes:

- submissions should not auto-publish
- review, normalize, verify, then manually add to the local dataset

Success message goals:

- thank the user
- explain that submissions are reviewed before publication
- give a rough review expectation
- provide Directory and About links
- remind them not to use the form for emergencies

## References And Compliance Checklist

The References page must include:

- full citations for all factual content sources
- full citations for UX/design research sources
- image/photo attribution where required
- icon/font/library attribution where required
- explicit library/framework disclosure
- disclosure of whether any starter/template was used
- link to `Copyright Checklist PDF`
- link to `Work Log PDF`
- any required TSA documentation files provided in the final package
- map tile/provider attribution if Leaflet tiles are used
- statement that third-party assets remain property of their owners where applicable
- note that all external links/resources were researched and curated for educational project purposes

Do not forget:

- references for every non-original statistic or claim
- attribution for fonts if required
- attribution for stock or sourced imagery
- disclosure of AI use if TSA rules or project norms require it

## Rubric-Critical Checklist

### Must-Have Challenge Elements

- searchable/filterable directory
- spotlight section with at least 3 resources
- user submission form
- meaningful enrichment content

### Must-Have Content Elements

- clear local/community focus
- trust signals and methodology
- crisis help visibility
- complete references and disclosures

### Must-Have Accessibility Elements

- keyboard-operable nav, filters, chips, and form
- visible focus states
- semantic headings and landmarks
- alt text
- sufficient contrast
- reduced-motion respect
- form labels and inline errors

### Must-Have Technical Elements

- all primary flows work in static hosting
- local resource data file
- graceful no-results state
- responsive layout
- no broken external links at launch

### Disqualification / High-Risk Items

- missing References content or required PDFs
- inaccessible nav or form behavior
- copied/template-looking site with weak originality
- broken search/filter functionality
- missing challenge element
- unclear asset or source disclosure

### Pre-Launch Verification

- every nav link works
- every filter updates results correctly
- spotlight links resolve correctly
- form submits and success state works
- References page contains all required links/files
- mobile layout is usable on small screens
- Crisis Help is visible on every page

## Build Priorities

Build first:

1. global layout shell, header, footer, crisis access
2. resource dataset and taxonomy constants
3. directory rendering and search/filter logic
4. homepage sections that reuse real data
5. submission form and success/error states
6. about and references content pages

Dependencies:

- taxonomy must be finalized before dataset entry
- dataset structure must exist before directory UI and spotlight logic
- directory logic should exist before homepage spotlight/category linking
- References file list must be known before final packaging

If time gets tight:

- simplify map interactions before simplifying search/filter
- keep filters to primary category + city if needed
- use a simpler success page instead of a multi-step form
- reduce optional metadata badges before cutting trust content

Must never be cut:

- functional searchable/filterable directory
- 3 spotlight resources
- working submission form
- references/compliance page
- persistent crisis/help access
- accessibility fundamentals
