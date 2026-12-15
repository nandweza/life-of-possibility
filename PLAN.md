# How to America — Improved Web App Project Plan

**Mission:** From surviving to building a life.  
**Tagline:** Your practical guide to life in the USA.  
**Motto:** Learn. Build. Belong.

> This is a refined implementation plan based on the supplied `PLAN.md`. It preserves the original vision and migration goals while clarifying launch priorities, trust safeguards, and operations. New proposals are identified as recommendations rather than existing functionality.

## 1. Vision and audience

Evolve **A Life of Possibility** into **How to America**, a practical, multilingual, mobile-first guide that helps immigrants, refugees, newcomers, and long-term U.S. residents who still find everyday systems difficult to navigate. Help people understand options, find reliable resources, and choose manageable next steps toward stability and opportunity. Do not suggest that personal effort alone overcomes legal, financial, caregiving, discrimination, or credential barriers.

**Primary audiences:** people learning to navigate U.S. systems; people working hard but struggling with finances or career progression; people exploring education and training; people supporting family or community members. Do not presume immigration status or English proficiency.

**Core promise:** Find a clear next step, understand why it matters, and reach a trustworthy source for details.

## 2. Product principles

1. **Practical first:** actionable, short, plain-language steps and checklists.
2. **Trust before breadth:** reviewed sources, review dates, explicit geographic and eligibility limits.
3. **Respect and agency:** visitors choose their goals; no shaming or guaranteed outcomes.
4. **Language access:** reviewed translations for critical content; transparent fallbacks.
5. **Privacy by default:** no account or immigration-status disclosure needed for core use.
6. **Accessible and low-bandwidth:** mobile-first, keyboard and screen-reader support, printable guides.
7. **Progressive enhancement:** useful guidance remains readable without advanced interactions.
8. **Maintainability:** publish only content and features the team can keep current.

## 3. Primary user journey — Start Here / My Next Step

The home page asks **“What would you like help with today?”** and offers choices such as work and careers, money and bills, education and training, health and daily life, housing, community resources, and starting a business.

After a choice, the visitor sees:

- A plain-language explanation of the goal and what the guide can and cannot verify.
- One achievable first step and a short adjustable checklist.
- Relevant trusted resources, filtered by state only if the visitor chooses to supply one.
- An optional **Save on this device** action, plus a clear **Clear saved progress** control.
- A printable summary and links to related How to America videos when available.

Do not require sign-in, sensitive identifiers, or personal circumstances to access basic guidance. Offer an easy way to return to all topics without completing a questionnaire.

## 4. Proposed information architecture

- **Home / Start Here:** choose a goal, browse popular tasks, access language selection.
- **Getting Settled:** practical first steps, documents and systems explained at a general level, reliable referrals.
- **Work and Careers:** job search, workplace basics, transferable skills, training, apprenticeships, career exploration.
- **Money and Financial Foundations:** bills, budgeting, banking, credit, debt, taxes, saving, investing literacy, scam awareness.
- **Education and Scholarships:** education pathways, existing state resource directory, funding and scholarship guides.
- **Health and Daily Life:** healthcare navigation, housing, transportation, communication, community resources.
- **Business and Digital Skills:** business idea exploration, permits and referrals, beginner technology and AI literacy.
- **Events and Opportunities:** initially a limited, source-attributed state pilot; expand based on maintenance capacity.
- **Resource Library and Glossary:** searchable official and community resources, plain-language explanations of unfamiliar terms.
- **About / Contact / Content Standards:** mission, editorial policy, privacy, correction and feedback mechanisms.

**Navigation guidance:** Keep top-level navigation compact on mobile; use topic landing pages for subtopics. Clearly label information that varies by state, eligibility, or individual circumstances.

## 5. Feature definitions and safeguards

### 5.1 Guided pathways and checklists

Each guide includes: intended audience, summary, estimated effort where meaningful, possible costs, preparation needed, steps, official or qualified sources, geographic/eligibility caveats, last review date, and a report-an-issue link. Time estimates are illustrative, not promises.

### 5.2 Career roadmap builder

Allow visitors to enter a career title and optionally choose state, experience, education, timeframe, and priority. Generate **exploration steps**, not definitive qualification determinations. Link to verified occupation profiles, licensing boards, workforce centers, training providers, and funding sources. Clearly label unverified or inferred suggestions. Never imply that a visitor is eligible for a credential, job, or license based solely on form inputs. Provide a manual browse alternative and avoid collecting sensitive personal information.

### 5.3 Resource directory

Store resource title, description, category, provider, authoritative link, coverage, languages if verified, eligibility caveat, date checked, review owner, and status. Support filters by topic and state; show an honest empty state when coverage is unavailable. Detect broken links and provide a correction channel.

### 5.4 Events and opportunities

Pilot with a few trusted organizations or public feeds in explicitly named states. Require permitted reuse or partner submissions. Store source URL, organizer, title, event time and time zone, location/online format, cost, language, eligibility as published, last checked, and expiration. Deduplicate, expire past events, and provide report/correction workflows. Do not claim endorsement or guaranteed availability. Avoid nationwide claims until nationwide coverage exists.

### 5.5 Financial, legal, healthcare, and business information

Present educational information, not individualized professional advice. Link to qualified organizations and authoritative agencies for rules and eligibility. Distinguish stable general explanations from time-sensitive rates, deadlines, and requirements. Never promise returns, approval, immigration outcomes, employment, or benefits.

### 5.6 Scam prevention (recommended addition)

Create concise guides for employment, rental, financial, training, and impersonation scams. Explain common warning signs and link to appropriate official reporting resources. Review frequently; avoid asking visitors to submit sensitive scam evidence through an unsecured form.

### 5.7 Glossary and “Before you begin” panels (recommended additions)

Provide short definitions in context and a reusable guide header stating estimated effort, potential cost, required preparation, jurisdiction, and review date. Use clear distinctions between a requirement, an example, and an optional suggestion.

### 5.8 Videos, print, and offline-friendly resources (recommended additions)

Link website guides with matching How to America YouTube videos and Shorts, but keep the essential guidance in text. Offer print-friendly checklists and lightweight pages. Do not auto-play video or make video the only accessible explanation.

## 6. Language experience

The existing site lists English, French, Swahili, Spanish, Arabic, Kirundi, Kinyarwanda, Ukrainian, Amharic, Bosnian, Portuguese, and Somali as candidates. **Do not advertise all as supported until each has reviewed, usable coverage.** Prioritize launch languages based on community needs and review capacity.

Use stable locale codes, centralized translation resources, persistent selection, language switching on every route, correct `lang` attributes, right-to-left support for Arabic, locale-aware dates/numbers, and tested font coverage. Maintain a translation glossary and version tracking. If a page is untranslated, clearly label the fallback language and never silently imply a translation is human-reviewed. Prioritize qualified review for health, legal, safety, and financial guidance.

## 7. Content trust and editorial operations (expanded)

Define a structured content record with:

- Unique ID, title, topic, language, geographic scope, intended audience.
- Author/editor and accountable review owner.
- Primary source links and date each was checked.
- Published date, last-reviewed date, next-review due date, and content status: draft, reviewed, published, needs review, archived.
- Risk tier: low for stable general explanations, higher for legal, health, financial, eligibility, and time-sensitive guidance.
- Translation version and reviewer status.

Set review intervals according to risk and source volatility rather than a single universal schedule. Flag or unpublish critical outdated content when it cannot be verified. Keep a correction log, escalation process, and clearly visible feedback form. Verify outgoing links and document how reports are triaged.

## 8. Privacy, safety, and accessibility

- Default to device-local checklist storage, with plain-language notice that progress may be lost if browser data is cleared or a device changes.
- Do not ask for immigration status, Social Security numbers, medical records, or documents for ordinary guidance.
- If optional contact forms are offered, explain collection, retention, who receives submissions, and how to request deletion; use spam protection and a working delivery service.
- Minimize analytics and avoid sensitive behavioral profiling. Publish a privacy notice reflecting actual implementation.
- Use HTTPS, dependency updates, content security practices, validation, rate limits where relevant, and backup/recovery procedures for any backend.
- Target WCAG 2.2 AA, with keyboard access, visible focus, readable contrast, accessible forms, captions/transcripts, screen-reader testing, and right-to-left testing.
- Include clear urgent-help referrals when relevant, without presenting the site as an emergency or crisis service.

## 9. Technical architecture

**Frontend:** React with Vite if compatible with deployment requirements; TypeScript is recommended for data models and maintainability. Use a routing solution with reliable nested-route refresh behavior and appropriate metadata handling. Evaluate pre-rendering or server rendering for public, search-oriented guides if necessary; do not assume a client-only SPA is optimal for discoverability.

**Content:** Separate editorial content from UI strings. Prefer structured Markdown/MDX or a maintainable content system, with schema validation, review metadata, and translation relationships. Avoid hard-coding guides into React components.

**Data:** Start with validated static datasets for resources and any small event pilot where feasible. Introduce a backend or scheduled ingestion only when source refresh, moderation, and operational capacity justify it. Never expose private API credentials in frontend code.

**Testing:** Type checking, linting, unit tests for core logic, accessibility checks, end-to-end tests for key user journeys, broken-link monitoring, and deployment smoke tests. Confirm hosting, forms, redirects, privacy, and backups before launch.

**Migration:** Audit `index.html`, `home.html`, `about.html`, `contact.html`, `education.html`, `livingwell.html`, `scholarships.html`, `Js/script.js`, `Js/educationData.js`, and the `jp/` page. Preserve useful content and existing URL traffic with redirects or route mapping. Replace DOM manipulation and the Google Translate widget with React state and genuine localization. The existing contact form's local confirmation must not be mistaken for successful delivery.

## 10. Phased delivery and explicit scope

### Phase 0 — Discovery and validation

Confirm brand styling and domain availability, initial audience, top 3–5 tasks, target states, initial language(s), hosting, content owners, partner reviewers, existing-site inventory, and privacy constraints. Test proposed navigation and one guide with a few representative users.

**Exit:** approved MVP scope, content inventory, reviewer assignments, technical choices, and pilot coverage.

### Phase 1 — MVP: useful foundation

Build responsive React foundation, routing, accessible language selector, initial reviewed language coverage, Start Here, **three to five** thoroughly reviewed task pathways, a modest searchable resource directory, device-local checklists, About/Contact, source/review labels, and reliable deployment. Migrate existing pages that meet quality standards. Provide print styles and a simple correction mechanism.

**Explicitly out of scope for MVP:** nationwide event aggregation, automated AI career advice, accounts, community forums, and support for languages without reviewed core content.

**Exit:** a visitor can select a supported language, find a relevant step, reach a verified source, save/clear checklist progress, and complete core tasks on mobile and with a keyboard.

### Phase 2 — Career and economic mobility

Release the career exploration roadmap with clear uncertainty labels; add goal planning, transferable-skills guides, financial foundations, education and scholarship improvements, and printable plans. Validate guidance with subject-matter reviewers.

**Exit:** users can create a useful, editable action plan without receiving false qualification or eligibility claims.

### Phase 3 — Events and local opportunities pilot

Launch in limited, explicitly listed states using permitted trusted feeds and partner submissions. Add filtering, attribution, event expiration, correction workflow, and monitoring.

**Exit:** current listings, clear coverage limits, functioning source links, and documented maintenance ownership.

### Phase 4 — Expansion and optional advanced assistance

Expand reviewed languages, states, content categories, and partner coverage only when maintenance capacity exists. Consider AI-assisted navigation or richer personalization after validating content quality, privacy, costs, and failure modes. AI-generated text must not be presented as verified legal, medical, financial, or licensing requirements.

## 11. Success metrics and decision gates

Track **usefulness**, not just page views:

- Share of visitors who find a relevant first step (through voluntary, privacy-preserving feedback).
- Successful clicks to trustworthy resources and completion of optional checklist steps, measured only where privacy-appropriate.
- Task usability and comprehension across languages and devices.
- Broken-link rate, overdue reviews, correction response time, and translation coverage.
- Event listing freshness and source reliability in the declared pilot area.
- Accessibility test results, mobile performance, and successful route/form behavior.
- Content maintenance effort per topic and per language.

Avoid tracking immigration status or identifying visitors through sensitive behavior. Set numeric targets only after baseline testing.

## 12. Operations and ownership

Assign explicit responsibility for product direction, engineering/deployment, editorial review, translations, accessibility, partner relationships, event-data maintenance, and privacy/security. A small team may combine roles, but no critical responsibility should be unassigned. Document how to handle content corrections, reported scams, stale events, form failures, broken links, security issues, and major policy changes.

## 13. Relationship to the How to America media brand

Use consistent brand identity: **How to America**, **From surviving to building a life**, and **Learn. Build. Belong.** Build a repeatable content loop:

1. A YouTube tutorial explains a real-life challenge.
2. A short video introduces one key idea.
3. A corresponding website guide offers steps, definitions, and authoritative links.
4. An optional checklist or planner helps the visitor choose their next action.
5. User feedback identifies confusing information and future topics.

Avoid treating social engagement as the primary success measure. The website should remain independently useful without social media accounts.

## 14. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Scope grows faster than available time | MVP limits, staged releases, explicit out-of-scope list |
| High-stakes information becomes outdated | Risk-tiered review, owners, status flags, source checks |
| Translations are inconsistent | Limited launch languages, glossary, review and versioning |
| Career guidance sounds authoritative without verification | Label suggested steps, link to official requirements, human review |
| Event listings go stale | Small pilot, source agreements, expiry and reporting |
| Users share sensitive details | Privacy-first forms, optional state selection, no status questions |
| AI content or video scripts contain errors | Editorial review before publishing, source attribution |
| Website becomes hard to maintain | Typed data, content separation, automated tests, documented ownership |

## 15. Decisions to make before development

1. Which **three to five user tasks** are the MVP's first priority?
2. Which **one or two languages** can be reviewed fully at launch?
3. Which state(s), if any, should be the initial geographic pilot?
4. What hosting and deployment constraints apply to the existing site?
5. Who owns content verification, translation approval, and user-reported corrections?
6. Will the first release use static content and datasets, or is a backend truly necessary?
7. Which existing URLs must remain accessible through redirects?

**North star:** Every visitor should leave with a clearer understanding of their options and one realistic next step—not just more information to sort through.
