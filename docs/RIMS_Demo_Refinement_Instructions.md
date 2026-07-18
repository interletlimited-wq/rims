# RIMS Demo Refinement - Claude Code Instruction Set

**Repository:** `interletlimited-wq/rims` (the DEMO repo, NOT `interletlimted/rims-project`)
**Deployed:** `rims-smoky.vercel.app` via Vercel auto-deploy from this repo
**Stack:** Vite + React 18 (plain JS), React Router, Tailwind CSS, lucide-react, React Context + useReducer, localStorage persistence

## Context and constraints

This demo URL was submitted to the MoICT & National Guidance innovators showcase and is under active evaluation. A screener will click it unsupervised for two to five minutes. The goal is that **nothing they touch looks broken or unfinished**. This is not about adding features.

**Hard constraints:**
- Do NOT merge anything from or into `interletlimted/rims-project`. These stay separate.
- Do NOT change the repository, the Vercel project, or the deployed URL.
- Do NOT break the localStorage store or the "Reset demo data" control.
- Keep the click-to-login demo accounts panel. It is the single most valuable usability feature for an evaluator.
- Every change must survive a production build cleanly before it is committed.

Work through the slices in order. Complete and verify each before starting the next.

---

# SLICE 1 - Tier A: remove what makes the demo look unfinished

Highest priority. Do this first even if nothing else gets done.

## 1.1 Delete all build-scaffolding language
The Government and University dashboards carry notes reading approximately "Phase 1 will make hubs fully manageable" and "Phase 2 makes this structure fully editable". Search the entire codebase for this pattern: any text mentioning Phase 1, Phase 2, "coming in phase", "will be made", "not yet editable", "planned for", or similar build-stage commentary.

Remove it, or reword to describe what the feature does rather than what it will become. An evaluator reading these concludes the product is unfinished. This is the most damaging item in the demo.

## 1.2 Seed the admission workflow so it can actually be seen
The four-console hub admission workflow is the demo's most impressive asset and it is currently invisible, because the receiver queue is empty and all three counters read zero. A visitor cannot see the workflow without first registering an account themselves.

Add to the seed data **three innovator applications sitting at three different workflow stages**:
- One awaiting intake, visible in the Application Receiver console
- One forwarded and with the Review Committee, showing at least one recorded assessment
- One that has passed committee and is awaiting Hub Manager final approval

Each must appear correctly in every console that should see it, with non-zero counters throughout. After seeding, verify the full chain end to end by logging in as the Receiver, then a Committee member, then the Hub Manager, and confirming each sees the expected application at the expected stage.

## 1.3 Fix the University dashboard counts
The University dashboard reads 7 academic nodes, 0 staff, 2 students, 0 committees, while the seed defines a fuller Makerere structure including staff with stacking roles and research committees at three tiers. Diagnose whether this is a scoping mismatch between the dashboard selectors and the seeded records, or stale local state. Fix so the counts reflect the seed.

## 1.4 Audit every route
Walk every navigation item in every console. For each, record whether it renders correctly, renders but is thin, or is broken. Report the full list before making further changes.

**Verify slice 1:** clean production build, then click every nav item in every console with a fresh localStorage state, confirming no scaffolding language remains and the admission workflow is visible without registering.

---

# SLICE 2 - Adopt the RIMS UI/UX Standard

Reference: `docs/RIMS_UI_UX_Standard.md` in `interletlimted/rims-project`. Copy that file into this repo under `docs/` for reference. Apply sections 11, 17, 18, 20, 21, 22 and 24.

## 2.1 Design tokens
Replace the current palette in the Tailwind config with the section 11.1 palette:
- Primary navy `#1F3864`, hover `#2E5496`, active `#16294A`
- Success green `#26BB68`, danger red `#E64449`, attention orange `#FF9F43`
- Ink `#13233F`, secondary `#5B6472`, muted `#8791A0`
- Page `#F7F9FC`, card `#FFFFFF`, hairline `#E2E8F0`, control border `#CBD5E1`
- Retire `#C55A11` ember, `#0F6E56`, `#A32D2D` entirely. Introduce no bright blue.

Add the section 17.2 spacing scale, the section 18.2 type tokens, radius `2px`, control heights `40px` desktop and `44px` touch, and the section 19.1 breakpoints. No component may hardcode a colour or size.

## 2.2 Typography
Per section 18.1, the authenticated consoles use **Inter** throughout. The public landing page, login, register and public career guidance keep an editorial treatment per section 18.3, but replace Fraunces with **Roboto Slab** for headings, with Inter body. Self-host both with `font-display: swap`. Enable tabular numerals in tables.

**Brand note:** the landing page retains orange as a brand accent, using the new `#FF9F43` in place of `#C55A11`. Preserve the premium dark character of the landing page. It is the demo's strongest asset and must not be flattened into an admin aesthetic.

## 2.3 Buttons
Apply section 11.2 and 11.3 everywhere: navy fill for primary, green for approve, red for destructive, navy outline for secondary emphasis, slate outline for neutral, ghost for cancel. Geometry: `2px` radius, `40px` default height, `112px` minimum width, `20px` horizontal padding, `14px/600` label, `8px` icon gap. At most one filled primary per view.

## 2.4 Status display
Per sections 11.4 and 11.4.1, replace the coloured status pills with **dot and text**: a `6px` vivid dot, `8px` gap, then `13px/600` label. No background, no border, never wraps. Dot and text colours:
- Success dot `#26BB68` text `#15803D`
- Attention dot `#FF9F43` text `#B45309`
- Negative dot `#E64449` text `#B42318`
- Informational dot and text `#1F3864`
- Neutral dot `#94A3B8` text `#475569`

Build one Status component and one status-to-treatment mapping file. Map every status in the demo (Active, Pending, Approved, Onboarding, Forwarded, Awaiting Intake, and any others found) to a treatment from section 11.4.1. If a status is not in the registry, list it and report rather than choosing a colour.

## 2.5 Form controls
Per section 11.5: `40px` height, `2px` radius, `12px` padding, `1px #CBD5E1` border, `14px` text, navy focus ring, `13px/600` labels, `20px` field rhythm, `18px` checkboxes and radios, `44x24px` toggles.

## 2.6 Layout
Per section 17.2: content gutter `24px` desktop, `20px` tablet, `16px` mobile, enforced once in the app shell with no page adding its own outer padding. All elements share one content edge. Card padding `24px`, section gaps `24px`. Forms capped at `720px` single-column, left-aligned.

## 2.7 Icons
Section 21 specifies Tabler Icons. The demo currently uses lucide-react. **Do not migrate icon libraries for this demo.** Keep lucide-react, but apply the section 21 sizing rules (`16px` inline and in buttons, `20px` in navigation, `24px` standalone, `40px` in empty states), ensure one concept maps to one icon throughout, and confirm no icon-only destructive actions exist without a label.

**Verify slice 2:** clean production build, then compare every console before and after at 1440px, 1024px and 375px. Confirm the landing page still reads as premium.

---

# SLICE 3 - Tier B: the screener's actual path

## 3.1 Landing page
- Wire the stat strip to the live store instead of the hardcoded "4 Regional hubs". Counts must reflect actual seeded data.
- Refresh the four pillars and ecosystem copy to match the current concept note. Report the existing copy first so it can be reviewed before replacement.
- Verify all anchor links, the Career Guidance link and both calls to action work.

## 3.2 Login page
Keep the click-to-login demo accounts panel. Relabel it explicitly as evaluation credentials, for example "Demo accounts for evaluation - click any card to sign in". Framed this way it reads as deliberate rather than as exposed passwords. Ensure every listed account signs in successfully and routes to the correct console.

## 3.3 Thin pages
The audit in 1.4 will identify these. Known candidates: Resources, Programmes, Collaboration Standards, Staff & Committees, Research & Innovations.

For each, choose one of two treatments and report which you chose and why:
- **Fill it** with meaningful content from the seed, if that is achievable quickly.
- **Replace it with a designed Coming Soon page** per the UI/UX standard: icon, a specific headline, one or two lines describing what the feature will do, and settled navigation. A deliberate Coming Soon page reads as roadmap confidence. A thin page reads as inability.

Anything that can be neither filled nor gated gracefully should be removed from the navigation entirely.

## 3.4 Depth on the Government console
MoICT is the audience for this showcase. After the above, add depth to the Government / STI console specifically: Regional Hubs, University Onboarding, Innovator Approvals and Collaboration Standards should each be genuinely usable rather than thin.

---

# SLICE 4 - Tier C: polish

## 4.1 Button and label wording
Per section 11.7, audit every button, menu item, tab and action-menu entry. Title Case with short prepositions lowercase, imperative verb rather than noun, no trailing punctuation. `Save` not `save`, `Approve` not `Approval`, `Save to Proceed` not `Save To Proceed`.

## 4.2 Empty states
Per section 22.1, every empty state gets the full anatomy: `40px` muted icon, a specific headline, one explanatory line, and the action that resolves it. Distinguish "nothing created yet", which offers the create action, from "nothing matches your filter", which offers Clear Filters and never the create action.

## 4.3 Data formatting
Per section 20, route every date, time, number and count through one shared formatting utility. Dates display as `17 Jul 2026`, times in 24-hour, empty values as a muted hyphen rather than a blank cell.

## 4.4 Tables
Where the demo has list or table views, apply the section 24 essentials: `44px` navy sticky header, `48px` rows, no zebra striping, hairline separators, `#F1F5F9` hover, proportional column widths, right-aligned action menu, and a fixed-width left-aligned status column.

---

# Final verification before the last commit

1. Clean production build, zero errors.
2. Fresh localStorage. Click every navigation item in every console.
3. Confirm: no scaffolding or Phase language anywhere; the admission workflow is visible without registering; no thin or broken pages remain in the navigation; the demo login panel works for every account.
4. Check at 1440px, 1024px and 375px.
5. Confirm the Vercel deployment succeeds and the live URL loads correctly in an incognito window.

Report at the end: the route audit from 1.4, every page filled versus gated, any status not found in the registry, and anything that could not be completed without a decision from me.
