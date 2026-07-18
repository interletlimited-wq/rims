# RIMS - UI/UX Standard

**Purpose:** A single design reference so every screen is built consistently, is easy to use, and is secure by default. Re-serve at the start of any module that builds UI. Prevents per-screen design drift and the fix-it-later back-and-forth.

**Golden rule of UX here:** The user should always know *where they are, what they can do, what happened, and what went wrong (and how to fix it).* If a screen leaves any of those unclear, it is not done.

**Relationship to other standards:** UI validation is convenience only. All real validation and authorization is server-side (see the Secure Coding Standard). Never rely on the client for security.

---

## 1. Design Language (aligned with the existing product)

Use the SAME design system as the public site so it reads as one coherent product - but adapted for admin density and function.

**Colors (from tailwind.config.js):**
- `navy` (#1F3864) - primary structure, headings, primary nav, key actions.
- `navy` (#1F3864) - primary call-to-action, active/selected, emphasis, and chrome. It means "the main action."
- `ink` (#13233F) - body text, dark surfaces.
- `parchment`/slate-50 - page backgrounds, subtle panels.
- Semantic: green #26BB68 (success/approve), red #E64449 (error/destructive), orange #FF9F43 (warning/attention/pending), navy #1F3864 (primary/info). Colours follow universal meaning; see the Color, Button, Status & Component System section. Saturated gold/amber fills remain banned; the orange used is a light tint with dark readable text. Reserve red strictly for errors and destructive actions.
- See the dedicated "Color, Button & Message System" section below for the exact, authoritative token values, button roles, and message styles. That section governs; anything general here defers to it.

**Typography:** see the authoritative Typography System section (18) for families, scale, weights and line heights. Authenticated UI and public pages deliberately use different type treatments.
- Capitalization: follow the project norm - Title Case (minor words lowercase) for short headings/labels/buttons; sentence case for long/sentence headings and all help/error text.

**Density (admin differs from marketing):**
- Tighter than the public pages. More information per screen, less hero whitespace.
- Spacing scale: use multiples of 4px (gap-2=8, gap-3=12, gap-4=16, gap-6=24). Be consistent - do not mix arbitrary values.
- Content max-width: forms `720px` single-column and `960px` two-column; reading content `75ch`. Tables/dashboards can go wider. See section 17.2.

**No em-dashes anywhere. Hyphens only.**

---

## 2. Layout & Structure

**Admin shell:** consistent left nav or top nav, a clear page header (title + optional description + primary action top-right), then content. The user always knows where they are (breadcrumbs or a highlighted nav item).

**Page anatomy (every admin page):**
1. Header: page title (Inter 24px/700, per section 18), one-line description if helpful, primary action button (top-right).
2. Content: grouped into clear sections/cards with section headings.
3. Consistent back/cancel path - never trap the user.

**Grouping:** related settings/fields grouped under labeled sections with a short description. Do not present a wall of ungrouped fields.

**Consistency:** the same action lives in the same place on every screen (primary action top-right; destructive actions separated and clearly marked).

---

## 3. Forms & Inputs (get the data type right)

**Match the input to the data type - this is both UX and safety:**
- Text -> `<input type="text">` with sensible `maxLength`.
- Email -> `type="email"`.
- Number/threshold/count -> `type="number"` with `min`, `max`, `step`. (e.g. lockout threshold: min 1, max 20.)
- Duration/minutes -> `type="number"` with unit shown in the label or a suffix ("minutes").
- Boolean/on-off setting -> a toggle switch, not a checkbox buried in text. State must be visually obvious.
- Choice from a fixed set -> `<select>` or segmented control - never a free-text field. (Enforces the allowlist; matches server-side ChoiceField.)
- Password/secret -> `type="password"`, masked, `autocomplete="off"` / `new-password`, optional show/hide toggle. Never pre-fill secrets. Never echo them back from the server.
- Date/time -> proper date/time inputs, store ISO, display localized.

**Every field has:**
- A clear label (always visible, not placeholder-as-label).
- Help text where the meaning is not obvious (short, sentence case, below the field).
- Required/optional indicated clearly.
- Sensible default where one exists (especially settings - show the current/effective value).

**Field behavior:**
- Show units and constraints up front ("Between 1 and 20", "minutes") so the user does not discover limits only by erroring.
- Disable the submit button while submitting; show a spinner/label ("Saving...").
- Preserve user input on error - never clear a form because one field failed.

---

## 4. Validation (client for convenience, server for truth)

**Client-side validation is UX only. The server re-validates everything.**

- Validate on blur and on submit (not aggressively on every keystroke for text; immediate feedback is fine for constrained inputs like numbers/toggles).
- Show the error inline, next to the field, with the label of what is wrong and how to fix it.
- Do not block typing; guide instead. Enforce hard limits (maxLength, number min/max) but explain them.
- On submit with errors: focus/scroll to the first error, summarize if many.
- Only enable the primary action when the form is in a submittable state (or allow submit and show errors - pick one pattern and keep it consistent).

**Server errors:** surface the server's validation errors mapped to the right fields. If the server rejects (e.g. "cannot lock out all admins"), show that message clearly, not a generic failure.

---

## 5. Messages & States (specific, human, actionable)

**Error messages must be:**
- Specific: say what went wrong ("Lockout threshold must be between 1 and 20").
- Actionable: say how to fix it.
- Human: no stack traces, no codes-only, no "Error 400". Sentence case, plain language.
- Safe: never leak internals, secrets, or system details (see Secure Coding Standard - generic to user, detailed in logs).

**Every screen handles four states explicitly:**
1. Loading - skeleton or spinner, never a blank frozen screen.
2. Empty - a helpful empty state ("No settings overridden yet") with next action, not a void.
3. Error - a clear message + a way to retry.
4. Success - confirm the action ("Setting saved") via toast or inline confirmation. Do not leave the user guessing whether it worked.

**Feedback timing:** confirm writes immediately. If something is async, show pending state.

---

## 6. Secure & Safe Interactions

- **Destructive or security-critical actions** (reset a setting, change a security policy, disable an admin) require explicit confirmation - a modal stating exactly what will happen and its consequence. For high-impact ones, require typing a confirmation or re-entering context.
- **Never trust disabled/hidden UI for security.** Hiding a button is UX; the server must still deny the action. (Secure Coding Standard.)
- **Secrets:** masked inputs, no autocomplete, never displayed after save, never logged, never shown in plain text in tables.
- **Show provenance where it matters:** for settings, show current value, default, who last changed it and when (from the audit trail) - transparency builds trust and aids debugging.
- **Central vs Decentralised (settings-specific):** clearly badge whether a setting is Central (MoICT-owned) or Decentralised. Security-critical settings are visibly locked/Central and cannot be delegated in the UI - and the server enforces this regardless.
- **Rate-limited/slow actions:** disable double-submit; make the pending state obvious.

---

## 7. Component Patterns

- **Buttons:** primary (navy #1F3864, one per view), approve (green #26BB68), destructive (red #E64449, clearly separated), neutral (slate outline). Radius 2px, default height 40px, min-width 112px. Disabled state visibly distinct. Full geometry in section 11.3.
- **Toggles:** for boolean settings - label + on/off state obvious + immediate save or clear save affordance.
- **Tables:** for lists of settings/records - column headers, readable density, row actions consistent (right-aligned), sort/filter where useful, pagination for long lists (never render unbounded). Empty state handled.
- **Modals:** for confirmations and focused edits - title stating the action, clear primary/cancel, escape/cancel always available, never trap.
- **Toasts:** for transient success/error feedback - auto-dismiss success, keep errors until acknowledged.
- **Badges:** for status/tier (Central/Decentralised, Active/Locked) - consistent color meaning.

---

## 8. Accessibility & Robustness (baseline)

- Labels tied to inputs (`htmlFor`/`id`). Keyboard-usable (tab order, enter to submit, escape to close).
- Sufficient color contrast (do not rely on color alone - pair with text/icon, e.g. error = red + message + icon).
- Focus states visible.
- Respect the language switcher context; user-facing strings should be translatable (t() where wired).

---

## 9. Settings-Module Specific Patterns

- **Settings dashboard:** grouped by category, each setting shows label, current effective value, default, tier badge (Central/Decentralised), and last-changed info.
- **Editing a setting:** correct input type for its data type, bounds/choices enforced and explained, save with confirmation, security-critical ones guarded with a confirmation step.
- **Reset to default:** a clear, confirmed action showing what the default is.
- **Audit visibility:** per-setting change history viewable (who, when, old -> new, reason).
- **Fail-safe display:** if a DB value is missing/invalid, the UI shows the code default clearly (never a blank or a crash).

---

## 10. The Anti-Drift Checklist (run before any UI is "done")

- [ ] Uses the design system tokens (navy primary, green/red/orange semantics, ink text) - looks like the same product?
- [ ] Correct input type per data type (number/select/toggle/password), with bounds shown?
- [ ] Every field: visible label, help where needed, required/optional clear?
- [ ] Client validation present but server is authoritative; errors inline, specific, actionable?
- [ ] Loading, empty, error, success states all handled?
- [ ] Success and failure both give clear feedback?
- [ ] Destructive/security-critical actions confirmed; secrets masked/never echoed?
- [ ] Consistent placement of primary/secondary/destructive actions?
- [ ] No em-dashes; capitalization norm followed?
- [ ] Keyboard/labels/contrast baseline met?

---

*Re-serve at the start of any UI-building module. Prioritize ease of use, clarity, correct data handling, and secure-by-default interactions. Design against this standard, not per-screen improvisation.*

---

## 11. Color, Button, Status & Component System (AUTHORITATIVE)

This section is the single source of truth for action colors, status tags, message styling, and the geometry/sizing of interactive components across all admin and authenticated UI. It exists to produce a confident, professional, naturally-coloured interface and to prevent both generic/AI-looking treatments and dull, heavy screens. When any other guidance conflicts, this section wins. New buttons/messages/tags map to an existing role here. Do NOT invent new colors per screen.

### 11.1 Palette (exact)

**Action colors (buttons, tags, messages):**
- Primary navy: `#1F3864` (hover `#2E5496`, active `#16294A`, light bg `#EEF2F9`, dark text `#1F3864`)
- Success green: `#26BB68` (hover `#1FA259`, light bg `#E8F8EF`, dark text `#15803D`)
- Danger red: `#E64449` (hover `#CF353A`, light bg `#FDECEC`, dark text `#B42318`)
- Attention orange: `#FF9F43` (hover `#F08B2A`, light bg `#FFF4E6`, dark text `#B45309`)

Navy is the brand anchor and the primary action colour. The three vivid colours above carry the semantic life of the interface. There is deliberately NO second blue: a bright blue alongside navy reads as two competing blues.

**Structure and text:**
- Navy `#1F3864` also serves as chrome (sidebar, top bar, table headers). Navy-600 `#2E5496` for hover/secondary emphasis.
- Ink (primary text): `#13233F` ; secondary text `#5B6472` ; muted `#8791A0`
- Surfaces: page `#F7F9FC` ; card/white `#FFFFFF`
- Borders: hairline `#E2E8F0` ; control border `#CBD5E1` ; strong `#94A3B8`
- Neutral/slate tag: bg `#F1F5F9`, text `#475569`

**Retired:** ember `#C55A11`, muted green `#0F6E56`, muted red `#A32D2D`. Replace all occurrences with the equivalents above. Ember was the actual source of the dull look; navy was not. Do NOT introduce a bright blue (e.g. `#2563EB`) as it clashes with navy.

### 11.2 Button system (by ROLE)

Max TWO strongly-coloured buttons per view. Everything else stays quiet (outline/ghost).

| Role | Actions | Treatment |
|------|---------|-----------|
| Primary | Save, Submit, Create, Add New | Navy fill `#1F3864`, white text. ONE per view. |
| Positive / approve | Approve, Accept, Publish, Confirm-positive | Green fill `#26BB68`, white text. |
| Destructive (hard) | Delete, Reject, Suspend, Deactivate | Red fill `#E64449`, white text. |
| Destructive (light) | Remove, Archive, Disable | Red outline: white bg, `#E64449` text, `#F5C2C4` border. |
| Attention / caution | Flag, Escalate, Mark overdue, Request changes | Orange outline: white bg, `#B45309` text, `#FFD9AE` border. Use sparingly. |
| Secondary emphasis | Edit, Assign, Manage, Configure | Navy outline: white bg, `#1F3864` text, `#C7D0E0` border. |
| Neutral / tertiary | View, Export, Filter, Back, Duplicate | Slate outline: white bg, `#334155` text, `#CBD5E1` border. |
| Cancel / dismiss | Cancel, Close | Ghost: transparent bg, `#5B6472` text, no border (or `#E2E8F0` border in dialogs). |

Rules:
- Navy fill means "the primary action." Never use a navy fill for a secondary/neutral action; those are slate outline.
- Green is reserved for approval/positive outcomes. Do NOT use green as a generic Save colour; that would blur a formal governance act.
- Approve (green) and Reject (red) are semantic opposites and may sit together; keep every other button on that row quiet.
- A navy primary button sits on a white/light content surface, so it stays distinct from the navy sidebar chrome. Never place a navy fill button directly on a navy surface.
- White-background outline buttons (navy text, red text, or slate text with a matching hairline border) are the correct treatment wherever an action must be present but quiet. Use them freely; they are what keeps a screen from looking like a wall of coloured blocks.
- On any given view: at most one filled primary, plus filled green/red only when a genuine approve/destructive decision is on screen. Everything else is an outline or ghost.
- Pair neutral actions with an outline icon (edit, eye, download, filter) for scannability.

### 11.3 Button geometry and sizing (fixes stubby, over-rounded buttons)

- **Corner radius: `2px`** on all buttons and controls. Never pill/rounded-full. Never above 4px.
- **Heights:** small `32px`, **default `40px`**, large `48px`. Default is `40px` unless a dense table row calls for small.
- **Minimum width: `112px`** for standard buttons so they never look stubby. Icon-only buttons are square at the button height (`40x40`).
- **Horizontal padding:** small `0 14px`, default `0 20px`, large `0 26px`.
- **Typography:** `14px`, weight `600`, letter-spacing `0.01em`, single line, no wrapping.
- **Icon spacing:** `8px` gap between icon and label; icon `16px` (default size).
- **States:** hover uses the hover hex (navy primary lightens to `#2E5496`); focus shows a `2px` outline in the button's own colour at `40%` opacity with `2px` offset; active darkens; disabled uses `50%` opacity with `cursor: not-allowed`.
- **Grouping:** buttons in a row are the same height and separated by `8px`. Primary action sits rightmost in dialogs, leftmost in toolbars.
- Prefer keeping actions enabled and validating on use over disabling (see section 3).

### 11.4 Status tags (badges)

Status tags are **not** buttons. They are compact, non-interactive labels: light tinted background, darker text of the same hue, `1px` border, `2px` radius.

| Status meaning | Examples | Background | Text | Border |
|---|---|---|---|---|
| Success / active / approved | Active, Approved, Verified, Completed, Published | `#E8F8EF` | `#15803D` | `#A7E8C4` |
| Pending / in-progress / attention | Pending, Under review, In progress, Awaiting, Overdue | `#FFF4E6` | `#B45309` | `#FFD9AE` |
| Rejected / failed / stopped | Rejected, Suspended, Failed, Revoked, Cancelled | `#FDECEC` | `#B42318` | `#F5C2C4` |
| Informational / system | Submitted, Scheduled, Queued | `#EEF2F9` | `#1F3864` | `#C7D0E0` |
| Neutral / inactive | Draft, Archived, Inactive, Not started | `#F1F5F9` | `#475569` | `#E2E8F0` |

Rules:
- Tag geometry: height `24px`, padding `0 10px`, font `12px` weight `600`, radius `2px`.
- Colour follows MEANING, not the literal word. A status that means "waiting on someone" is orange even if it is called something else.
- Never use a filled saturated background for a tag; tags are tinted, buttons are filled. This keeps them visually distinct.
- Optional `6px` leading dot in the text colour for faster scanning in dense tables.

### 11.4.1 Status registry (the authoritative mapping)

Every status in the product maps to one of the five treatments above. This registry is the single source of truth. **Do not invent a colour for a status; find it here.** If a genuinely new status appears, add it to this registry deliberately rather than choosing a colour on a screen.

The five treatments, restated with all three values:

| Treatment | Background | Text | Border |
|---|---|---|---|
| Success | `#E8F8EF` | `#15803D` | `#A7E8C4` |
| Attention | `#FFF4E6` | `#B45309` | `#FFD9AE` |
| Negative | `#FDECEC` | `#B42318` | `#F5C2C4` |
| Informational | `#EEF2F9` | `#1F3864` | `#C7D0E0` |
| Neutral | `#F1F5F9` | `#475569` | `#E2E8F0` |

**Accounts and users**

| Status | Treatment |
|---|---|
| Active | Success |
| Verified | Success |
| Invited | Attention |
| Unverified | Attention |
| Locked | Negative |
| Suspended | Negative |
| Deactivated | Negative |
| Inactive | Neutral |
| Archived | Neutral |

*Note: `Pending Verification` is retired. Account Status carries the lifecycle (`Invited`, `Active`, `Suspended`, `Locked`, `Deactivated`, `Archived`) and Verification Status is binary (`Verified`, `Unverified`). Do not store the same fact in both columns.*

**Entities and hubs**

| Status | Treatment |
|---|---|
| Active, Operational | Success |
| Setup Incomplete, Dormant, Near Capacity | Attention |
| Suspended | Negative |
| Archived, Inactive | Neutral |

**Accreditation and certificates**

| Status | Treatment |
|---|---|
| Certified, Accredited, Active | Success |
| Under Review, Pending, More Info Requested, Expiring Soon | Attention |
| Rejected, Expired, Revoked, Suspended | Negative |
| Not Accredited | Neutral |

**Applications, admission and transfer**

| Status | Treatment |
|---|---|
| Approved | Success |
| Under Review, With Committee, Awaiting Approval, Returned for Amendment | Attention |
| Rejected | Negative |
| Submitted, Transferred, Assigned | Informational |
| Draft, Withdrawn, Auto-cancelled | Neutral |

**Programmes, activities and events**

| Status | Treatment |
|---|---|
| Published, Open, Ongoing, Live, Registration Open, Submissions Open, Results Published, Completed | Success |
| Judging, Closing Soon | Attention |
| Called Off, Cancelled, Suspended, Deactivated | Negative |
| Scheduled, Upcoming, Queued, Distributed | Informational |
| Draft, Closed, Past, Archived | Neutral |

**Resources and facilities**

| Status | Treatment |
|---|---|
| Available | Success |
| Under Maintenance, Due Soon | Attention |
| Overdue | Negative |
| Booked, Allocated | Informational |
| Retired | Neutral |

**Reporting and compliance**

| Status | Treatment |
|---|---|
| Compliant, On Track, Accepted | Success |
| Due Soon, Not Submitted, In Progress | Attention |
| Overdue, Non-compliant, Breached, Rejected | Negative |
| Submitted, Received | Informational |
| Not Applicable, Not Started | Neutral |

**Linkage and partnerships**

| Status | Treatment |
|---|---|
| Consented, Connected, Concluded | Success |
| Awaiting Consent, Awaiting Response | Attention |
| Declined, Withdrawn by Actor | Negative |
| Open, Matched, Broadcast | Informational |
| Closed, Lapsed | Neutral |

**Two distinctions worth holding:**
- **`Due Soon` is Attention; `Overdue` is Negative.** A deadline approaching invites action; a deadline missed is a breach. Do not colour them the same.
- **`Dormant` is Attention, not Neutral**, because in M4 dormancy is a countdown toward archival that someone may want to interrupt. `Inactive` and `Archived` are settled states and stay Neutral.

### 11.5 Form controls (consistent, generously sized)

Small, cramped inputs are a defect. All interactive form elements share one sizing system and align with buttons.

- **Height: `40px`** for text inputs, selects/dropdowns, and date pickers (matching default button height). Small variant `36px` only inside dense table filters.
- **Padding:** `0 12px` (textarea `10px 12px`, min-height `96px`).
- **Border:** `1px solid #CBD5E1`, radius `2px`, background white.
- **Typography:** `14px`, ink `#13233F`; placeholder `#8791A0`.
- **Focus:** border `#1F3864` plus a `2px` ring `rgba(31,56,100,0.22)`. Never remove focus styling.
- **Error state:** border `#E64449`, helper text `#B42318` below the field with an icon. **Success state:** border `#26BB68` when confirmation is meaningful.
- **Disabled/readonly:** background `#F1F5F9`, text `#8791A0`.
- **Labels:** `13px`, weight `600`, ink, `6px` above the control. Helper text `12px`, `#5B6472`, `6px` below.
- **Width:** fields fill their column/grid cell. Never hand-size a field narrower than its content needs. Related fields align to a shared grid.
- **Checkbox and radio:** `18x18px` box, `2px` radius (radio circular), border `#CBD5E1`, checked fill `#1F3864` with white mark. Label `14px`, clickable, `8px` gap. Vertical spacing `12px` between options.
- **Toggle/switch:** track `44x24px`, knob `20px`, radius full (the one exception, since a switch must read as a switch). Off track `#CBD5E1`, on track `#26BB68`. Label sits to the right, `14px`.
- **Field spacing:** `20px` vertical rhythm between fields; `28px` between field groups/sections.
- **Required marker:** red asterisk `#E64449` after the label.

### 11.6 Message / notification system (semantic, natural, restrained)

Each message is a designed panel: leading icon, bold title, one plain sentence, a `3px` left accent, on a lightly tinted background with a hairline border. Colour carries meaning.

| Type | Left accent / icon | Background | Title text |
|------|--------------------|------------|------------|
| Success | Green `#26BB68` | `#E8F8EF` | `#15803D` |
| Error / danger / critical | Red `#E64449` | `#FDECEC` | `#B42318` |
| Warning / attention | Orange `#FF9F43` | `#FFF4E6` | `#B45309` |
| Info / system / brand notice | Navy `#1F3864` | `#EEF2F9` | `#1F3864` |

Rules:
- Colour follows universal meaning: success green, danger red, warning orange, info navy. Do not force success/danger/warning into brand colours, and do not introduce a second blue for info.
- The fix for the generic look is DESIGN QUALITY (hairline borders, restrained tints, real icons, proper typography), not avoiding natural colours. Saturated gold/amber fills remain banned; the orange here is a light tint with dark readable text.
- Security-critical notices use the ERROR treatment (red) when something is genuinely at risk, and the SYSTEM treatment (navy) for policy/informational security notes. This supersedes the previous navy-for-all-warnings rule.
- Icon plus colour plus text together (never colour alone) for accessibility.
- One consistent panel/toast/inline component everywhere; do not restyle per screen.
- Wording stays in the established voice. This section governs the LOOK, not the words.

### 11.7 Button and control labelling (wording)

Labels are part of the design. Sloppy casing makes a professional interface look unfinished.

**Rule 1: Title Case.** Capitalise principal words. Keep articles, conjunctions and prepositions of three letters or fewer lowercase, unless they are the first or last word.
- Correct: `Save`, `Cancel`, `Approve`, `Reject`, `Submit`, `Add New User`, `Save to Proceed`, `Back to Login`, `Send Password Reset Link`, `Export to Excel`
- Wrong: `save`, `cancel`, `SAVE`, `Save To Proceed`, `send password reset link`

**Rule 2: Imperative verb, not a noun.** A button performs an action, so it is named with the action.
- Correct: `Approve`, `Create Hub`, `Assign Role`, `Publish`, `Archive`
- Wrong: `Approval`, `Hub Creation`, `Role Assignment`, `Publishing`, `Archived`

**Rule 3: Short and specific.** One to three words wherever possible. Prefer the specific verb over a vague one: `Save Changes` beats `OK`; `Delete Hub` beats `Confirm` in a destructive dialog.

**Rule 4: No trailing punctuation.** No full stops, no exclamation marks, no ellipsis unless the action genuinely opens a further dialog.

This applies to buttons, menu items, tabs, and action-menu entries. Page headings and body copy follow sentence case as defined elsewhere in this standard; only short labels and buttons use Title Case.

### 11.8 The rule that prevents drift

Before adding any button, tag, field, or message: identify its ROLE in the tables above, apply that role's exact treatment and measurements, and check the label against the wording rules in 11.7. If it seems like a genuinely new role, stop and add it to this section deliberately. Never improvise a colour, radius, or height on a screen. Run the section-10 anti-drift checklist.

---

## 12. Page & Navigation Structure (AUTHORITATIVE)

Information architecture is part of the design, not an afterthought. These rules govern how features are organised into pages and navigation across all modules.

### 12.1 Prefer submenu pages over tabs or crowded pages
- A multi-section area becomes navigable SUBMENU PAGES, not a strip of tabs on one page and not a single page with many stacked sections.
- If a page is accumulating three or more distinct management areas (e.g. an "Instruments" page holding Standards, KPIs, Frameworks, Programmes), split each into its own submenu page, independently navigable and managed.
- Tabs are acceptable ONLY for a small number of tightly-related views of the SAME object (e.g. a single entity's Profile / Users / History). They are NOT a substitute for real navigation between distinct management areas.
- Rule of thumb: if two sections have different primary actions or different data, they are different pages.

### 12.2 Nav hierarchy is meaningful
- Top-level nav sections are top-level DOMAINS (e.g. Governance, System Settings, User Management). A domain is never nested under an unrelated domain.
- No duplicate entries (e.g. two "Dashboard" items). Each destination appears once.
- Names are concrete and distinct. Avoid vague or overlapping labels; a menu name should tell the admin exactly what they manage there.
- Do not leave demo-era or superseded entries in the nav. Remove them when the real feature lands.

### 12.3 Every page earns its structure
- Each page is designed for the specific use case it handles - not a bucket that bundles unrelated controls together.
- Before building a page, state (in a comment or the slice description) what this page is FOR, who uses it, and its primary action. The layout follows from that, not from habit.

---

## 13. List / Index Pages (AUTHORITATIVE)

*This section defines what every list page must DO. Section 24 defines how it must LOOK. Both apply.*

Any page that lists records (entities, bodies, standards, applications, audit entries, users, etc.) follows this baseline. List pages are where admins spend most of their time - they must be genuinely usable, not raw tables.

Every list page provides:
- **Pagination** - never render unbounded lists; page the results (server-side pagination, sensible page size). Show total count and current range.
- **Search** - a text search over the meaningful fields of that list.
- **Filtering** - filters appropriate to the data (status, type, region, body, date range, etc.). Filters combine with search.
- **Sorting** - sortable columns where it makes sense (name, date, status).
- **Export** - the list is exportable to PDF, CSV, and Excel (respecting the current search/filter/sort so the export matches what the admin sees).
- **Row actions** - clear action buttons per row (View, Edit, and status actions), by the section-11 button roles. Bulk actions where the use case calls for it.
- **Empty / loading / error states** - designed states, not blank screens (per section 8/standard states).
- **Accessibility** - proper table semantics, keyboard navigable, focus states, sufficient contrast, labelled controls.

Design intent still applies (section 12.3): a list page is compelling and user-friendly for ITS use case - the columns, filters, and actions are chosen for that data, not a generic dump of every field.

**Export note (security):** exports run server-side, enforce the same authorization as the list (a user can only export what they may see), are rate-limited, and are audited for sensitive data (per the Secure Coding Standard).

---

## 14. Per-Page Design Intent (the anti-bundling rule)

The recurring failure mode is bundling unrelated things onto one page because they belong to the same feature area. Resist it.

For every page, before building:
1. Name its single primary purpose and primary action.
2. Put secondary actions in their place (row actions, submenus), not competing with the primary.
3. If the page is trying to do two unrelated jobs, split it into two pages/submenus.
4. Choose the layout from the use case: a review queue looks different from a configuration form, which looks different from a registry list, which looks different from a dashboard. Do not apply one generic template to all of them.

A page should feel deliberately designed for what it does. If it reads as "a container where we put all the X stuff," redesign it.

---

## 15. Submenu vs Filter vs Queue (the menu-bloat test) (AUTHORITATIVE)

Menus bloat when filtered views of one list are promoted into many top-level items. Before adding any nav/submenu item, apply this test:

- **Distinct destination?** Does it have its own purpose and primary action, different from other pages? -> YES, it is a menu item. (e.g. Roles & Permissions, All Users.)
- **Just the same list filtered differently?** Is it the same underlying records shown with a filter applied (by type, status, region, etc.)? -> NO menu item. It is a FILTER inside the list page (per section 13).
- **An action queue / work-to-do?** Does it represent pending work the admin must act on? -> It MAY be a menu item even though it is technically a filter, because a review queue is a destination with its own action. (e.g. Pending Approval.)

Rule of thumb: do not create a menu item for each value of a filter. One list page with good type/status/region filters replaces a dozen menu items. Reserve menu items for distinct destinations and genuine action queues.

Example - User Management: fold per-TYPE items into filters, keep genuine queues as their own pages:
- All Users (with filters: user type, entity type, account status) - one list, filtered.
- Pending Approval, Suspended, Locked, Failed Login Attempts (action/attention queues) - each earns its own purpose-built page.
- Roles & Permissions (distinct destination).
The old per-type items (Innovators, Investors, Institutions, Hubs) become FILTER values on All Users, not menu items. Per-status views that are ACTION/ATTENTION QUEUES (Pending Approval, Suspended, Locked, Failed Login Attempts) may keep their own purpose-built queue pages under the queue exception - provided each is designed for its job (its own relevant columns and actions), not merely All Users pre-filtered.

Apply this test to every module's nav. If an existing menu has many sibling items that are all the same list filtered differently, collapse them.

---

## 16. Roles & Permissions Page Structure (AUTHORITATIVE)

The Roles & Permissions page is where admins compose roles by assigning permissions. Because features produce permissions (not hardcoded roles), the page must make a large permission catalogue navigable and safe to grant.

### 16.1 Module -> Feature -> Permission hierarchy
- Permissions are presented grouped by MODULE, then by FEATURE within that module, as collapsible sub-sections, then the individual toggleable permissions under each feature.
- Example: Regional Hubs (module) -> Membership & Admission (feature) -> [toggle] Submit application, [toggle] Approve admission, ...; Resources & Facilities (feature) -> [toggle] Register resource, [toggle] Approve booking, ...
- This mirrors the system's architecture (modules contain features, features produce permissions) so the page reads as a map of the system, not a flat list.

### 16.2 Scoped by entity/permission group
- The page shows only the permission groups applicable to the scope being configured (a hub role sees hub-applicable groups + shared groups like collaboration/resources; a university role sees academic groups + shared groups). Shared groups appear where applicable, defined once (not duplicated).
- An entity admin sees only their entity's ENVELOPE (the permissions granted to their entity); they cannot see or assign beyond it.

### 16.3 Toggles and bulk actions
- Each permission is an individual toggle (on/off for the role being edited).
- Provide feature-level and module-level bulk toggles (turn a whole feature or module's permissions on/off at once) as a convenience - but always with the individual permissions visible beneath, so bulk actions are transparent, never blind.
- The central admin's entity-envelope granting screen uses the same Module->Feature->permission tree, supports grant-all with visibility + deselect, and never grants blindly.

### 16.4 Safety and clarity
- Destructive or high-privilege permissions are visually distinguished (per section 11 navy/security treatment).
- A break-glass guard prevents removing the permissions the custodian needs to manage access/settings (no lock-out).
- Changes are saved explicitly (a Save action), show what changed, and are audited.

---

## 17. Visual Balance, Layout Rhythm & Loading States (AUTHORITATIVE)

Balance is what separates a professional interface from a busy or dull one. It comes from disciplined colour density, a consistent spatial rhythm, and restrained motion. This section is measurable on purpose.

### 17.1 Colour balance (the density budget)

A balanced screen is mostly calm surface with colour applied only where meaning lives.

- **Surface dominates.** Page background `#F7F9FC`, cards white, hairline borders `#E2E8F0`. The large areas of a screen are neutral.
- **Navy anchors.** Sidebar, top bar and table headers carry navy. This provides structure and weight so the content area can stay light.
- **Colour appears at decision points only.** Filled colour is reserved for: one primary action per view, a genuine Approve or Reject pair, and status tags.
- **Per viewport ceiling:** at most **one filled primary button**, plus filled green/red only when a real decision is on screen. Everything else is outline or ghost. If a screen shows three or more filled coloured buttons at once, it is unbalanced; demote the extras to outline.
- **Status tags are tinted, never filled.** This is what keeps a dense table readable: many tags can appear without shouting, because each is a light tint with dark text.
- **Do not colour entire rows or cards** to convey status. The tag carries the status; the row stays neutral. Row-level colour turns a list into noise.
- **Not dull, not loud.** The interface gets its life from vivid green, red and orange doing real semantic work against calm surfaces, not from decorative colour. If a screen feels dull, the fix is usually missing status tags, weak headings or cramped spacing, not more colour.

### 17.2 Layout rhythm and spacing (concrete)

All spacing is a multiple of `4px`. Use these values, not arbitrary ones.

**Page and containers**
- **Content gutter: `24px` desktop, `20px` tablet, `16px` mobile.** This is the horizontal space between the sidebar and the content, and between the content and the right edge of the viewport. It is deliberately tight: wide gutters waste usable width and make dense admin screens feel unbalanced rather than spacious. Breathing room comes from card padding and vertical rhythm, not from large outer gutters.
- **Enforced once, in the application shell/layout component.** Individual pages, cards and feature routes must NOT add their own outer horizontal padding, margin or max-width container. A page that needs narrower content constrains only that block (for example a form at `720px`), never the whole page.
- **Content fills the available width** between the gutters. Do not centre the content area with large symmetric margins on wide screens; tables and dashboards use the width, and forms are capped individually and left-aligned.
- This applies to every authenticated and admin page, in every module, current and future.
- Gap between major sections/cards: `24px`.
- Card padding: `24px` (compact cards `20px`, dense table cards `16px`).
- Card radius `2px`, border `1px #E2E8F0`, no heavy drop shadows. Use a single subtle shadow `0 1px 2px rgba(16,24,40,0.05)` or none.

**Headings and blocks**
- Section heading to its content: `16px`.
- Heading sizes: page title `24px/700`, section `18px/600`, sub-section `15px/600`, body `14px/400`.
- Paragraph/body line-height `1.55`.

**Forms**
- Field to field: `20px`. Field group to group: `28px`.
- Form grid: 12 columns, `20px` gutters. Fields span whole columns; never hand-size.
- **Cap form content width at `720px`** for single-column forms and `960px` for two-column. A field stretched across a 1900px monitor looks broken. Tables and dashboards may use full width.
- Label to control `6px`; control to helper text `6px`.

**Tables** (summary; full visual specification in section 24)
- Header row height `44px`, navy background, white `13px/600` text, sticky.
- Body row height `48px`, cell padding `12px 16px`, `14px` text.
- Row separator `1px #E2E8F0`, hover `#F1F5F9`. No zebra striping by default.
- Action column right-aligned, one action menu rather than a row of buttons.

**Alignment**
- **One content edge.** Every element on a page aligns to the same left edge and the same right edge, defined by the content gutter: page title, description, toolbar, search, filters, action buttons, cards, tables, pagination and footers. Nothing is inset further than anything else, and nothing bleeds past the gutter.
- **Page header:** title and description on the left, primary action on the right, both flush to the content edges and vertically centred with each other.
- Controls sitting in the same row share the same height (`40px`, or `44px` on touch) and align on one baseline. A search field, a filter dropdown and a button in the same toolbar are the same height.
- Left-align text and labels; right-align numeric and currency columns; never centre body text.
- **Nothing stretches just because space exists.** Search fields, filters and single inputs have sensible maximum widths (see section 24.1). Only tables, dashboards and full-width cards consume the whole content area.

### 17.3 Loading and progress indicators (used sparingly)

Loading feedback should reassure without becoming visual noise. Choose by scope.

| Scope | Treatment |
|---|---|
| Section or card fetching data | **Inline section progress bar:** `3px` indeterminate navy `#1F3864` bar pinned to the top edge of that section/card. |
| List or table first load | **Skeleton rows** matching the real row height (`48px`), 5 to 8 rows, subtle `#F1F5F9` shimmer. |
| Button action in flight | Inline `16px` spinner inside the button, label changes to the progressive form (`Saving...`), button disabled only for the duration. |
| Known-length operation (upload, export, import) | **Determinate progress bar** with a percentage and a cancel option where possible. |
| Whole page first paint | Skeleton layout of the page shell. Never a full-screen blocking spinner. |

Rules:
- **One at a time.** Never show more than one inline section progress bar in a viewport. If several sections load together, use one bar at the top of the enclosing area, or skeletons instead.
- **Only above 300ms.** Do not show any indicator for operations that typically complete faster; a flash of a loading bar is worse than none.
- **Never block the whole screen** for a partial update. Modal blocking overlays are reserved for operations that genuinely must not be interrupted.
- **Indeterminate bars stay thin and quiet:** `3px`, navy, no gradient, no stripes, no animation flourish.
- **Determinate means real progress.** Never fake a percentage. If progress is unknown, use the indeterminate bar.
- **Preserve layout.** Skeletons occupy the same dimensions as the real content so nothing jumps when data arrives.
- Pair long operations (over 5 seconds) with a short plain-language line, for example `Preparing your export`.

---

## 18. Typography System (AUTHORITATIVE)

Typography carries more of the "professional" impression than colour does. The authenticated product and the public site have different jobs, so they are deliberately typeset differently.

### 18.1 Two type treatments, one product

| Surface | Headings | Body / UI | Intent |
|---|---|---|---|
| **Authenticated UI** (dashboards, tables, forms, settings) | Inter, 600/700 | Inter, 400/500 | Neutral, dense, highly legible at small sizes. The interface should recede so the data reads. |
| **Public site** (landing, marketing, public content, exhibition pages) | Roboto Slab, 600/700 | Inter, 400 | Editorial character and brand personality where there is room to breathe. |

- **Authenticated UI uses Inter throughout.** No slab serif inside the product; it costs legibility at 13 to 14px and in dense tables.
- **Roboto Slab stays on the public side only**, for page and section headings. Public body text is still Inter for readability.
- Fallback stack for both: `Inter, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`. Self-host or preload the fonts and set `font-display: swap` so text never renders invisible.

### 18.2 Type scale (authenticated UI)

| Token | Size / weight | Line height | Used for |
|---|---|---|---|
| Page title | `24px` / 700 | 1.25 | One per page, top of content area |
| Section title | `18px` / 600 | 1.3 | Card and section headings |
| Sub-section | `15px` / 600 | 1.4 | Grouping inside a card |
| Body | `14px` / 400 | 1.55 | Default text, table cells, descriptions |
| Body emphasis | `14px` / 600 | 1.55 | Inline emphasis, key values |
| Label | `13px` / 600 | 1.4 | Form labels, table headers |
| Small / secondary | `13px` / 400 | 1.5 | Secondary text, meta |
| Helper / caption | `12px` / 400 | 1.45 | Helper text, hints, timestamps |
| Tag | `12px` / 600 | 1 | Status tags |
| Button | `14px` / 600 | 1 | All buttons |

Rules:
- **Do not invent sizes.** Every piece of text maps to one of the ten tokens above.
- **Letter spacing:** headings `-0.01em` (slightly tighter reads more deliberate), body `0`, buttons and labels `+0.01em`.
- **Numerals:** enable tabular figures (`font-variant-numeric: tabular-nums`) in tables, IDs, dates, counts and currency so columns align. This matters for values like `HUB-000001`.
- **Avoid ALL CAPS.** It reduces scanning speed and reads as generic. Use weight and colour for emphasis instead.
- **Maximum line length `75ch`** for any paragraph of reading content. Long lines across a wide monitor are a common cause of an unbalanced screen.
- **Colour:** primary text ink `#13233F`, secondary `#5B6472`, muted `#8791A0`. Never pure black. Body text never sits below `#5B6472` on white for contrast reasons.
- **Hierarchy comes from size and weight, not from colour.** Do not tint headings to make them stand out.

### 18.3 Type scale (public site)

- Hero title `40 to 56px` / Roboto Slab 700, line height 1.15.
- Page title `32px` / Roboto Slab 700. Section title `24px` / Roboto Slab 600.
- Body `16px` / Inter 400, line height 1.65. Public body is deliberately larger than the app's 14px because it is read, not operated.
- Public pages may use generous whitespace and larger vertical rhythm; the authenticated UI stays dense.

---

## 19. Responsive & Mobile (AUTHORITATIVE)

The product must be genuinely usable on a phone, not merely not-broken. Treat mobile as a real surface with its own layout decisions.

### 19.1 Breakpoints

| Name | Range | Layout |
|---|---|---|
| Mobile | `< 640px` | Single column, drawer navigation, stacked or scrollable tables |
| Tablet | `640 to 1023px` | Two-column forms allowed, collapsible sidebar |
| Desktop | `1024 to 1439px` | Full sidebar, standard layout |
| Wide | `>= 1440px` | Same layout; content respects max-widths rather than stretching |

Design and test down to `360px` width. Never assume desktop-only for admin screens; hub and entity staff will use phones.

### 19.2 Mobile adaptations

- **Navigation:** sidebar collapses into a drawer opened from the top bar. The current page stays visible in the header so the user always knows where they are.
- **Page padding** drops from `24px` to `16px`; card padding from `24px` to `16px`.
- **Type scaling:** page title `24px` becomes `20px`; section title `18px` becomes `17px`. Body stays `14px`, never smaller.
- **Forms** collapse to a single column. Fields go full width. Labels stay above controls, never beside them.
- **Tables** take one of two approaches, chosen per page under the per-page design intent rule (section 14):
  1. **Horizontal scroll** with a sticky first column and sticky header, for genuinely tabular comparison.
  2. **Stacked cards**, each showing the three or four fields that matter plus the action menu, for scanning and acting.
  Never shrink text below `13px` to force a wide table onto a phone.
- **Modals become full-screen sheets.** Action menus become bottom sheets. Both keep a clear Cancel.
- **Filters and search** collapse into a single Filters button opening a sheet, with active filters shown as removable chips.

### 19.3 Touch and interaction

- **Minimum touch target `44 x 44px`.** The `40px` default control height increases to `44px` at mobile and tablet breakpoints. Icon-only buttons are `44 x 44px` on touch.
- **Minimum `8px` gap between adjacent touch targets** so users do not mis-tap destructive actions.
- **Never hide a critical action behind hover.** Hover does not exist on touch. Row actions live in a visible action menu, not a hover-reveal.
- **Destructive actions on mobile** keep the same mandatory-reason confirmation as desktop; do not simplify away the guard.
- Respect `prefers-reduced-motion` and keep transitions under `200ms`.

### 19.4 Consistency rule

The same component looks and behaves the same everywhere it appears, on every breakpoint. A status tag, a primary button, a form field and a table row each have one definition. Responsive changes are limited to layout, spacing, type scaling and touch sizing. They never introduce a different visual language for mobile.

---

## 20. Data Formatting: Dates, Times, Numbers & Currency (AUTHORITATIVE)

One format per data type, everywhere. Inconsistent dates across modules are one of the fastest ways a system looks unprofessional.

### 20.1 Dates and times
| Context | Format | Example |
|---|---|---|
| Standard date (default everywhere) | `DD Mon YYYY` | `17 Jul 2026` |
| Date with time | `DD Mon YYYY, HH:mm` | `17 Jul 2026, 14:30` |
| Numeric date (dense tables, exports) | `DD/MM/YYYY` | `17/07/2026` |
| Time only | 24-hour `HH:mm` | `14:30` |
| Month and year | `Mon YYYY` | `Jul 2026` |
| Machine/API/export | ISO 8601 | `2026-07-17T14:30:00+03:00` |

- **Default to `17 Jul 2026`**, not a numeric format. It is unambiguous, which matters because DD/MM and MM/DD readers will both use this system.
- **24-hour time only.** No am/pm in the product.
- **Storage is UTC; display is East Africa Time (UTC+3).** Show the timezone label only where ambiguity is possible, for example scheduled events with external participants.
- **Relative time only under 24 hours** (`2 hours ago`, `Just now`). Beyond that use the absolute date. Always attach the absolute value as a tooltip on relative times.
- **Date ranges:** `17 Jul 2026 to 24 Jul 2026`. Use the word "to", not a dash.
- Never display a raw timestamp or epoch value to a user.

### 20.2 Numbers, currency and units
- **Thousands separator:** comma. `1,250` and `1,250,000`.
- **Decimals only where meaningful.** Counts are integers. Percentages carry at most one decimal: `12.5%`.
- **Currency:** `UGX 1,250,000` with the code before the amount and no decimal places, since UGX has no practical subunit. Other currencies use their ISO code the same way: `USD 4,500.00`.
- **Large figures in dashboards and stat cards** may abbreviate: `1.2M`, `18.4K`, with the full value in a tooltip. Tables always show the full value.
- **Percentages** always carry the `%` sign and state the base when it is not obvious.
- **File sizes:** `KB`, `MB`, one decimal above 1 MB. **Durations:** `3 days`, `2 h 15 m`.
- **Empty values:** in tables show a muted `-`. In detail views show `Not set` in muted text. Never leave a blank cell and never print `null`, `undefined` or `N/A`.
- **Alignment:** numbers, dates and currency right-align in tables with tabular numerals so digits line up.

---

## 21. Icon System (AUTHORITATIVE)

- **Library: Tabler Icons, outline style, exclusively.** Do not mix icon sets. If an icon does not exist in Tabler, choose a different concept rather than importing from elsewhere.
- **Stroke weight `1.75`** for consistency with Inter's weight.
- **Sizes:** `16px` inline and inside buttons, `20px` in navigation and section headers, `24px` for standalone/feature use, `40px` in empty states.
- **Colour inherits the text colour** of its context. Icons are never a decorative accent colour of their own.
- **Icons never replace labels** except in these defined cases: the row action menu, table sort indicators, close buttons, and pagination controls. Every icon-only control carries a tooltip and an `aria-label`.
- **Never an icon-only destructive action** in a row or toolbar. Destructive actions live in the action menu with a text label.
- **One concept, one icon, product-wide.** Maintain a single mapping (for example edit uses `ti-edit` everywhere, never a pencil in one place and a square-pen in another).
- No emoji anywhere in the product interface.

---

## 22. Empty, Error and System States (AUTHORITATIVE)

These are designed screens, not fallbacks. A newly created hub is empty on every screen, so empty states are the genuine first impression of the product.

### 22.1 Empty state anatomy
1. Icon, `40px`, muted `#8791A0`.
2. Headline, `15px/600` ink, stating the situation plainly: `No hubs registered yet`.
3. One explanatory line, `13px/400` secondary, saying what belongs here.
4. The primary action that resolves it, as a filled navy button: `Add New Hub`.
5. Centred in the container, `48px` vertical padding, never taller than the content area.

Distinguish three different empties, because they need different words:
- **Nothing created yet:** offer the creating action.
- **Nothing matches the filter or search:** offer `Clear Filters`, never the create action.
- **Nothing assigned to you:** explain why and where work will come from. Do not offer an action the user lacks permission for.

### 22.2 Permission denied (403)
Expected behaviour in this system, not an exception, because entity admins routinely reach the edge of their envelope.
- Headline: `You do not have access to this` . One line explaining the boundary in plain language, for example `This area is managed by your central administrator.`
- Offer a way forward: `Back to Dashboard`, or a request-access action where one exists.
- **Never reveal what exists behind the boundary**, including record names, counts or IDs.
- Never render a broken or half-populated page. Resolve permission before render.

### 22.3 Other system states
| State | Treatment |
|---|---|
| Not found (404) | Plain headline, one line, `Back to Dashboard`. Do not confirm whether the record exists but is hidden. |
| Server error (500) | `Something went wrong on our side.` Retry action, plus a short reference code for support. Never expose a stack trace. |
| Session expired | Non-destructive modal offering re-login that returns the user to the same page, preserving unsaved input where possible. |
| Offline / API unreachable | Persistent banner: `You are offline. Some data may be out of date.` Disable actions that require the server, keep read views visible. |
| Coming Soon (Wave 2 features) | A designed page, per the module blueprints: title, one line on what it will do, and settled navigation. Never a blank route or a dead link. |

---

## 23. Data Visualisation and Charts (AUTHORITATIVE)

Dashboards (M4 F12) and national analytics (M3) both depend on this. Charts follow the same restraint as the rest of the system.

### 23.1 Categorical palette
Semantic colours are reserved for semantic meaning, so charts use a separate, quieter sequence. Use in this order:

`#1F3864` navy, `#3B82A0` teal, `#7C5FA8` purple, `#B8637A` rose, `#C89B3C` ochre, `#6B7A8F` slate, `#6B8E6B` sage.

- **Use the semantic colours (`#26BB68`, `#E64449`, `#FF9F43`) in a chart only when the data is genuinely that semantic**, for example approved versus rejected counts, or on-time versus overdue.
- **Magnitude on a single measure** uses a navy tint ramp rather than multiple hues.
- Never use more than **seven categories** in one chart. Beyond that, group into `Other` or switch to a ranked table.

### 23.2 Chart selection
| Data question | Chart |
|---|---|
| Compare quantities across categories | Horizontal bar (vertical only for time on the x-axis) |
| Change over time | Line, or area for a single cumulative series |
| Part of a whole, few parts | Stacked bar. Pie only for 5 slices or fewer |
| Distribution across a range | Histogram |
| Single key figure | Stat card with the number, a label, and an optional change indicator |
| Progress toward a target (KPIs) | Horizontal progress bar with the target marked |

### 23.3 Chart rules
- **No 3D, no shadows, no gradients, no donut holes with text crammed inside.**
- Axis labels `12px/400` secondary; gridlines `#E2E8F0` on the value axis only, never both.
- **Label data directly** where space allows rather than forcing a legend lookup. Legends sit above or to the right, never below the chart.
- Y-axis starts at zero for bar charts. Truncated axes are permitted only on line charts and must be visibly marked.
- **Never rely on colour alone.** Pair with direct labels or patterns so the chart survives colour-blindness and greyscale printing.
- Every chart states its **time period and data source** in a caption line.
- Charts have the same empty, loading and error states as everything else. Loading uses a skeleton of the chart area, not a spinner.
- Dashboards lead with numbers. A stat card is often better than a chart; do not chart something that is a single value.

---

## 24. Data Tables: Visual Design (AUTHORITATIVE)

Section 13 defines what every list page must *do*. This section defines how it must *look*. Tables are where users spend most of their time, so they carry the product's sense of quality.

### 24.1 Structure and dimensions
- **Toolbar above the table:** search on the left, filters beside it, primary action on the right. `16px` gap below the toolbar, `12px` gap between toolbar controls.
- **All toolbar controls are `40px` high** (`44px` on touch) and align on one baseline, so search, filters, export and the primary button form a single clean row.
- **Search field: `320px` wide by default, `400px` maximum.** Never let search stretch across the toolbar; a 1000px search input is the single most common cause of an unbalanced list page. Filters sit immediately after it rather than being pushed to the far right.
- On tablet and mobile the toolbar wraps to a second row before it shrinks controls, and collapses filters behind a single `Filters` button per section 19.2.
- **Header row:** `44px` high, navy `#1F3864` background, white `13px/600` text, sentence case, **sticky on vertical scroll**.
- **Body rows:** `48px` high (compact option `40px` for dense operational queues), `14px/400` ink text, `12px 16px` cell padding.
- **Separators:** `1px #E2E8F0` between rows. **No zebra striping by default**; hairlines are enough and zebra makes dense tables noisy. Zebra is permitted only on tables wider than eight columns.
- **Hover:** row background `#F1F5F9`. The whole row is a hover target; the row is clickable to open the record where a detail view exists.
- **Footer:** total count on the left (`Showing 1 to 25 of 348`), pagination on the right, page-size selector beside it.
- **Table container:** white card, `1px #E2E8F0` border, `2px` radius, no shadow.

### 24.2 Columns
- **First column is the identifier** and carries the most weight: `14px/600` ink. It is the widest column and is **sticky on horizontal scroll**.
- **Two-line cells** where a record has a primary and secondary value. Primary `14px/600` ink, secondary `12px/400` muted, `2px` apart. Use this instead of separate columns for pairs like name and role, or email and phone. It is denser and reads better.
- **Alignment:** text left, numbers and dates right with tabular numerals, status tags left, actions right.
- **Widths are proportional to content, never equal.** Do not distribute columns evenly; a status column does not need the width of a name column.
- **Overflow:** truncate with an ellipsis on a single line and show the full value in a tooltip. Never wrap inside a data column. Only a designated description column may wrap, to a maximum of two lines.
- **Seven to nine visible columns maximum** on desktop. Beyond that, move detail into an expandable row or the record page rather than compressing.
- **Column visibility control** in the toolbar for tables that legitimately carry more fields.

### 24.3 Status, actions and selection
- **Status is always a tag** from section 11.4, never coloured text and never a coloured row. One status column, left-aligned.
- **Actions are a single right-aligned action menu** per row, not a row of buttons. The menu orders items safe first and destructive last, with a separator before the destructive group, per the established pattern.
- **Selection:** when bulk actions exist, a `44px` checkbox column leads the table. Selecting rows reveals a bulk action bar above the table showing the selection count and the available actions, with a clear way to deselect.
- **Sorting:** sortable headers show a subtle indicator; only one sort is active at a time and the active column's indicator is fully opaque while others are faint.

### 24.4 States and responsiveness
- **Loading:** skeleton rows at the real `48px` height, five to eight rows, inside the table frame with the header visible. Never collapse the table.
- **Empty:** the empty state (section 22.1) renders inside the table frame, with the header row retained so the user still sees the shape of the data.
- **Error:** an inline error panel inside the frame with a retry action.
- **Mobile:** either horizontal scroll with sticky first column and header, or stacked cards showing three or four key fields plus the action menu, chosen per page under section 14. Never shrink table text below `13px`.

### 24.5 What makes tables look cheap (avoid)
Coloured full rows, centred text, equal-width columns, more than one filled button per row, text below 13px, wrapped cells, borders on every cell forming a grid, and unlabelled icon-only actions.

---

## 25. Component Specifications: Upload, Modals, Notifications (AUTHORITATIVE)

### 25.1 File upload
- **Drop zone:** dashed `1px #CBD5E1` border, `2px` radius, `24px` padding, centred `24px` upload icon, `Drag files here or browse` with the browse word as an inline navy action. Hover and drag-over state fills `#EEF2F9` and turns the border navy.
- **State the constraints before upload**, in `12px` muted text: accepted types and maximum size. Never let a user discover the limit by failing.
- **Per-file row while uploading:** file icon, name, size, a `3px` determinate progress bar, and a cancel control. On completion the bar is replaced by a green check.
- **Rejections are per file and specific**: `PDF, DOCX and PNG only` or `Maximum 10 MB. This file is 14.2 MB.` The valid files in the same batch still upload.
- **Uploaded list:** file name, size, upload time, a download action and a remove action. Removal of an already-saved file requires confirmation.
- Images show a thumbnail; other types show a file-type icon.
- Server-side validation always repeats client-side checks, per the Secure Coding Standard.

### 25.2 Modals and dialogs
- **Widths:** small `440px` (confirmations), medium `640px` (short forms), large `840px` (detail or multi-field). Never full-width on desktop. Full-screen sheet on mobile per section 19.2.
- **Maximum height `85vh`.** The body scrolls; the header and footer stay fixed.
- **Anatomy:** header with the title in `18px/600` and a close control, body at `24px` padding, footer separated by a `1px #E2E8F0` line with actions right-aligned and Cancel to the left of the primary.
- **Overlay** `rgba(19,35,63,0.45)`. Focus is trapped inside, Escape closes, and focus returns to the triggering element on close.
- **Confirmation modals state the consequence before the action**, and destructive ones require the mandatory reason field defined in the module blueprints. After completion, confirm the result.
- **Do not stack modals.** If a modal needs another step, use a step indicator inside the same modal.
- Use a modal for a focused decision or a short form. Anything longer belongs on its own page.

### 25.3 Notification centre
- **Bell in the top bar** with an unread count badge in red `#E64449`, capped at `99+`.
- **Panel `400px` wide, maximum `70vh`**, opening below the bell. Header shows `Notifications` and a `Mark All as Read` text action.
- **Item anatomy:** a `20px` type icon, title `14px/600`, one supporting line `13px/400` secondary, and relative time `12px` muted. Unread items carry a `#EEF2F9` background and a `3px` navy left accent.
- **Grouped by day** with `Today`, `Yesterday`, then dates.
- Clicking an item marks it read and navigates to the source record. The panel has its own empty state.
- **A full notifications page** provides filtering by type and read status, using the standard list-page baseline.
- Notification type colours follow the message system in section 11.6.

---

## 26. Microcopy and Voice (AUTHORITATIVE)

The standard previously referred to an "established voice" without establishing it. This is it.

**Voice:** clear, human, professional. Address the user as `you`. Use active voice. Be specific rather than generic. Never blame the user, never use exclamation marks, never use humour in error or destructive contexts.

**Every message answers two questions:** what happened, and what to do next.

| Situation | Write this | Not this |
|---|---|---|
| Validation | `Enter a valid email address` | `Invalid input` |
| Wrong credentials | `That email and password do not match` | `Login failed! Wrong password` |
| Permission | `You do not have access to this area` | `Error 403: Forbidden` |
| Save success | `Changes saved` | `Success!!` |
| Destructive confirm | `Suspend this user? They will not be able to sign in until reactivated.` | `Are you sure?` |
| Server error | `Something went wrong on our side. Try again in a moment.` | `Unexpected exception occurred` |
| Empty | `No applications yet. New applications will appear here for review.` | `No data` |

Rules:
- **Sentence case** for all messages, help text and headings. Title Case only for buttons and short labels, per section 11.7.
- **No technical jargon or raw error codes as the primary message.** A short reference code may sit beneath a plain-language line for support purposes.
- **Do not say "please"** in interface copy; it reads as filler. Say the thing directly.
- **Confirmations name the object and the consequence**, not a generic "Are you sure".
- Keep messages to one sentence wherever possible, two at most.

---

## 27. Printable and Official Documents (AUTHORITATIVE)

M3 issues accreditation certificates bearing the chairperson and secretary names, and modules export official reports. These are quasi-legal artefacts and need a defined, consistent layout.

### 27.1 Certificates and licences
- **A4 portrait**, `25mm` margins, white background, Roboto Slab for the title, Inter for all other text.
- **Anatomy, in order:** issuing body identity and coat of arms or logo at the top, document type as the title (`Certificate of Accreditation`), the recipient entity name as the most prominent element, the substance of what is certified, the scope or category, issue date and expiry date, the unique certificate number, a signature block, and a verification footer.
- **Signature block:** chairperson name and title on the left, secretary name and title on the right, each above a signature line, as required by the M3 blueprint.
- **Verification footer:** certificate number plus a QR or short verification code and the URL where it can be checked.
- **Status watermark** for any state other than active: `EXPIRED`, `REVOKED`, `SUSPENDED`, diagonal, light grey, behind the content.
- Never use the product's interface colours decoratively on a certificate. Navy and black only, with restraint.

### 27.2 Printable reports and print stylesheet
- Provide a print stylesheet for any page users will realistically print, including reports, application details and committee minutes.
- **On print:** hide navigation, sidebars, toolbars, action buttons and pagination. Render black text on white. Expand truncated cells to their full value. Repeat table headers on each page. Add a footer with the document title, generation timestamp and page numbers.
- Status tags print as text with their label, not as coloured chips, so they survive greyscale printing.
- Page-break rules keep table headers with at least two rows and never split a signature block.
