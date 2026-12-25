# SplashUI MCP: Structure & Organization Ruleset ("Unslop" rules)

**Status:** In repository (`docs/unslop/mcp-structure-rules.md`). Draft ruleset for future SplashUI MCP; individual `docs/unslop/<short-name>.md` notes still need GROKBOT evidence.
**Date:** December 24, 2026 (PT)
**Scope:** structure, organization, flows, states and chrome subtraction for whole screens. Component-level details (colour, motion, press feel) stay in `docs/rules.md` and the component contracts. This ruleset builds on them and doesn't replace them.

## 0. How to read this

### Grounding in the repo

- `docs/rules.md` sets the order: accessibility first, then **one job per screen / one primary button**, **hierarchy from space** (space before borders, colour or bold; never a card in a card), **one accent**, **motion that explains** (250ms or less, no bounce), **every click feels intentional**.
- `docs/rules.md` spacing: gaps follow relationship and double at each step: attached 4, related 8, grouped 16, separate 32, section 64. The parent sets the gap. Space around a group is at least the space inside it. Line everything up on one left edge inside one page container. Keep reading text near 65 characters. Blur test: if you can't count the groups, change the space.
- `AGENTS.md` adds: cover hover, focus, disabled, loading, empty and error; remove anything the job doesn't need; test by keyboard, in both themes and at 320px.
- The Dialog contract already routes work elsewhere: "Work that needs the page to stay visible" → drawer, "A small set of controls for one item" → popover, "Confirming something that already happened" → toast.
- The existing checker (`scripts/check-registry.mjs`) fails on raw colours and raw spacing and allows a reasoned exception with a `splashui-ignore <rule>: <reason>` comment on the line above. The MCP checks below reuse that pattern.

### Evidence labels (per GROKBOT.md)

- **Repo rule**: already in SplashUI.
- **Designer guidance**: a named designer or team said it in a source opened in this run. It is not a measured result.
- **Research-backed**: from NN/g, web.dev or a design system that cites usability reasoning.
- **Our proposal**: SplashUI's own synthesis or threshold. Not confirmed by any outside source.

**Honesty note.** GROKBOT.md asks for *real before-and-after changes* with before and after links. The sources below are guidance, skills and essays, **not** before-and-after redesign write-ups (the one exception is Strict Themes' own made-up demo page, which they say is "nobody's real site"). So every rule here is a candidate for a `docs/unslop/` note. It still needs a real before-and-after example before it counts under the brief's evidence rules.

**gokhan's posts (parts 1 and 2).** Part 1 points come from the quoted post and thread replies. Part 2 (https://x.com/gkurttech/status/2136422260567314558) was cross-checked against a public slides deck and paraphrased community skill text at https://github.com/gwevans/skills (`deslop-ui`); neither was copied verbatim into this file. Two clarifications from gokhan's replies still apply: borders on rows are fine, and the slop is the left border on cards or rounded elements (https://x.com/gkurttech/status/2136107670340083953). He also says something counts as slop when it is overused (https://x.com/gkurttech/status/2136028494228574225), which matches GROKBOT.md's "a default nobody chose". In a later reply he warns that these rules are judgment aids for unchecked AI output, not absolutes (https://x.com/gkurttech/status/2136450147450065205); rule J3 reflects that.

### Rule format

Each rule gives: **ID**, **Imperative rule**, **Slop (before)**, **Craft (after)**, **MCP verification check** (method + severity), and **Verified sources** (opened in this run).
Check methods: `source` (static code/AST), `rendered` (headless browser computed styles and boxes), `flow` (scripted interaction), `agent` (a structured question the coding agent must answer and justify), `human` (needs a person).
Severity: `error` blocks, `warn` reports, `review` asks for an agent or human judgement.

---

## A. Page & Screen Structure

### A1. Give each screen one job and one primary action
- **Imperative:** Every view has one job, the heading names it, and exactly one control is styled as the primary action.
- **Slop:** A settings page with four filled bright buttons (Save, Upgrade, Invite, Export) and a greeting headline ("Welcome back, Damir! 👋").
- **Craft:** The heading names the job ("Billing"). One primary button. Other actions are quiet (secondary, ghost, menu).
- **MCP check:** `rendered`+ `agent`: count visible buttons with the primary/filled variant inside the main landmark. More than 1 → `error`. Heading text is a greeting or doesn't name the job → `review`.
- **Sources:** Repo rule 1, https://github.com/splashbeyond/splashui/blob/main/docs/rules.md · Refactoring UI tactic "One primary action per screen", as summarised at https://www.tremoloo.com/blog/visual-hierarchy-refactoring-ui-tactics · Damir Sokolovsky's unslop skill: no greeting headlines, the title names the context; one primary and at most one secondary action, https://github.com/heydamir/unslop/blob/main/skills/unslop/SKILL.md · Memorisely checklist "Is there one clear primary action?", https://memorisely.com/blog/how-to-stop-ai-slop-in-your-ui

### A2. Use one set of page landmarks and one left edge
- **Imperative:** Each screen has clear landmarks (navigation, page header, main content, optional side panel), all content sits in one page container, and text and controls line up on one left edge.
- **Slop:** Sections centred one way, a card shifted by an odd margin, a sidebar whose labels start at a different x than its section label.
- **Craft:** One container. One left edge shared by the heading, body and list. Icons in one column, labels on one line, numbers right-aligned in one column.
- **MCP check:** `rendered`: collect the left x of block-level text and controls in main. More than 2 distinct left edges (allowing for list indentation and control padding) → `warn`. Any stray `translate` or odd margin nudging an element off the line → `warn`.
- **Sources:** Repo spacing rules ("Line everything up on one left edge, inside one page container"), https://github.com/splashbeyond/splashui/blob/main/docs/rules.md · Anthony Hobday: alignment makes elements feel related; a grid gives horizontal alignment, https://anthonyhobday.com/sideprojects/quickstart/visualdesign.html · Damir: "Icons sit in one column, labels start on one line, numbers align right", https://github.com/heydamir/unslop/blob/main/skills/unslop/SKILL.md · Strict Themes: "Find the left edge. If nothing lines up down the page, everything is centered.", https://strictthemes.com/guides/ai-slop-ui-tells/

### A3. Build hierarchy with space, size and quiet secondaries before borders, boxes or bold
- **Imperative:** Show what matters first using space and size, and turn secondary content down instead of making primary content louder.
- **Slop:** Every heading bold, every label the same size, boxes around everything to force grouping.
- **Craft:** Size first, then weight, colour last. Secondary text muted. Metadata smaller. Weights 400 and 500 only (repo).
- **MCP check:** `rendered`: count distinct emphasis techniques per screen (bold headings, coloured headings, boxed groups). If more than half the text blocks are weight 500+ → `warn`. Any weight above 500 → `error` (existing token rules).
- **Sources:** Repo rule 2 and "Use weights 400 and 500", https://github.com/splashbeyond/splashui/blob/main/docs/rules.md · Refactoring UI tactics: hierarchy by size, weight and colour contrast instead of borders and boxes; "De-emphasize before you emphasize", https://www.tremoloo.com/blog/visual-hierarchy-refactoring-ui-tactics · Hobday: de-emphasise lower levels, use as few hierarchy levels as possible, https://anthonyhobday.com/sideprojects/quickstart/visualdesign.html · Memorisely: "Hierarchy is where taste shows", https://memorisely.com/blog/how-to-stop-ai-slop-in-your-ui

### A4. Never nest cards, and don't put everything in a card
- **Imperative:** A bordered or shadowed container never holds another one. Group with space, or with one hairline, instead.
- **Slop:** A shadowed card holding a bordered inner box holding a tinted panel.
- **Craft:** One surface at most. Inner groups separated by the relationship gap, or by a single line above a label.
- **MCP check:** `rendered`: a "card" is a box ≥160×80px with a full border or shadow and rounded corners. A card inside a card → `error`. Share of main content wrapped in cards above a threshold (our proposal: 70%) → `review`.
- **Sources:** Repo rule 2, https://github.com/splashbeyond/splashui/blob/main/docs/rules.md · Strict Themes nested-card detection rule and fix "Separate the inner content with a border or space instead", https://strictthemes.com/guides/ai-slop-ui-tells/ · yuwen-lu unslop-ui "Cards nested in cards nested in cards", https://github.com/yuwen-lu/unslop-ui · GROKBOT.md suspect "Everything in a card, and cards inside cards", https://github.com/splashbeyond/splashui/blob/main/GROKBOT.md

### A5. Don't import landing-page patterns into app screens
- **Imperative:** App screens don't open with a hero, a strip of big-number KPI cards, a bento grid or three equal feature boxes unless the screen's job is exactly that.
- **Slop:** A dashboard whose first screen is a gradient hero, four KPI cards with sparklines and icons, then a bento of equal tiles.
- **Craft:** The app shell and the real working content (list, table, detail) start at the top. If a number matters, show it as quiet text or one stat with its comparison.
- **MCP check:** `source`+`agent`: flag hero/bento/KPI-grid components on routes that aren't marketing. Stat cards containing sparklines, mini bars or decorative icons → `warn`.
- **Sources:** Mowgli's list of tells: "Centered hero, two buttons, three cards", "Big-number stats strip", "Identical rounded cards", https://mowgli.ai/blog/why-ai-built-apps-look-the-same · Damir: stat cards are a label, a figure and a change with its comparison; no sparklines or icons added to fill them, https://github.com/heydamir/unslop/blob/main/skills/unslop/SKILL.md · GROKBOT.md suspect "Three equal feature boxes, each with an icon in a tinted square", https://github.com/splashbeyond/splashui/blob/main/GROKBOT.md

### A6. Vary size by importance, not by template
- **Imperative:** Equal-width boxes with the same kind of content side by side are a template default. Give a grid rhythm that matches importance.
- **Slop:** Six identical cards in a 3×2 grid, each with an icon, a title and two lines.
- **Craft:** The main thing is clearly the biggest. Supporting things are smaller and a different kind (a list, a short table).
- **MCP check:** `rendered`+`agent`: N ≥ 3 sibling boxes of equal width and equal content structure → `review`.
- **Sources:** Damir: "Cards of equal width side by side, each with the same kind of content, read as a template", and one main chart clearly biggest, https://github.com/heydamir/unslop/blob/main/skills/unslop/SKILL.md · Mowgli tell 6 "Identical rounded cards, same shadow … One primary block; rules, not boxes", https://mowgli.ai/blog/why-ai-built-apps-look-the-same

### A7. Choose every gap by relationship, never one uniform gap
- **Imperative:** Use the relationship tokens: attached 4, related 8, grouped 16, separate 32, section 64. Space around a group is at least the space inside it. Nested groups sit closer than their parents.
- **Slop:** 16px between everything, so nothing looks related.
- **Craft:** 4px between a title and its hint, 16px between rows, 32px between groups.
- **MCP check:** `rendered`: for each pair of adjacent siblings, compare the gap with the declared relationship (from layout structure or a `data-relation` attribute). Uniform gap across 3+ nesting levels → `error`. Gap between groups smaller than gap inside them → `error`. Blur test can be approximated by a blurred screenshot reviewed by an agent → `review`.
- **Sources:** Repo spacing table and GROKBOT.md example, https://github.com/splashbeyond/splashui/blob/main/docs/rules.md · Hobday: "Nested groups should be closer together than their parent groups", https://anthonyhobday.com/sideprojects/quickstart/visualdesign.html · Damir: "Space inside a group is smaller than space between groups", https://github.com/heydamir/unslop/blob/main/skills/unslop/SKILL.md

### A8. Left-align working text; centre only short, deliberate moments
- **Imperative:** Body text, forms, lists and long headings are left-aligned. Centring is allowed only for one or two short lines in a deliberate empty or confirmation state.
- **Slop:** Every heading, paragraph and card centred down the page.
- **Craft:** One left edge. Centred text only where the content is short and standalone.
- **MCP check:** `rendered`: count text blocks with `text-align: center` that span more than 2 lines or sit in forms/lists → `warn`. Page where most headings are centred → `review`.
- **Sources:** Hobday: "Always left-align text", https://anthonyhobday.com/sideprojects/quickstart/visualdesign.html · Damir: "Long headlines align left. Centered text works for one or two short lines.", https://github.com/heydamir/unslop/blob/main/skills/unslop/SKILL.md · Strict Themes tell 8 "Centered everything" (needs a person to judge), https://strictthemes.com/guides/ai-slop-ui-tells/ · GROKBOT.md suspect "Centred text all the way down the page"

### A9. Keep real app proportions
- **Imperative:** App shells fill the viewport: sidebar plus fluid content. Don't shrink an app into a narrow centred column, and don't stretch reading text past about 65 characters.
- **Slop:** A dashboard squeezed into a 640px centred column on a desktop screen; or a settings form whose inputs run the full 1600px width.
- **Craft:** Shell fills the viewport. Forms and reading text are capped near a readable measure, left-aligned in the container.
- **MCP check:** `rendered` at 1440px: app shell narrower than 80% of the viewport without being a deliberate window → `review`. Text line length over ~80 characters → `warn`.
- **Sources:** Damir: "Never shrink an app into a narrow centered column", https://github.com/heydamir/unslop/blob/main/skills/unslop/SKILL.md · Repo "Keep reading text near 65 characters a line", https://github.com/splashbeyond/splashui/blob/main/docs/rules.md · Emil Kowalski typography rule: cap body text at about 65ch, https://emilkowal.ski/ui/agents-with-taste · Hobday: lines 60–80 characters, https://anthonyhobday.com/sideprojects/quickstart/visualdesign.html

---

## B. Information Organization & Grouping

### B1. Align related things; put icons, labels and numbers in columns
- **Imperative:** Anything that should feel related lines up. Icons sit in one column with a fixed gap to their labels. Numbers align right and use tabular figures.
- **Slop:** Icons of different widths pushing labels to different x positions; price columns with proportional digits.
- **Craft:** Fixed-width icon column, 8px icon-to-label gap (`--splash-gap-related`), `tabular-nums` on numeric columns, one number format across the screen.
- **MCP check:** `rendered`: left edges of labels in a list differ → `warn`. Numeric table cells without `tabular-nums` → `warn`.
- **Sources:** Hobday alignment section, https://anthonyhobday.com/sideprojects/quickstart/visualdesign.html · Damir icons and numbers rules, https://github.com/heydamir/unslop/blob/main/skills/unslop/SKILL.md · Emil: "Apply tabular-nums to price columns so digits align", https://emilkowal.ski/ui/agents-with-taste

### B2. Group related controls, separate unrelated ones
- **Imperative:** Controls that act on the same thing sit together in one group. Filters, search and bulk actions sit with the list they change. Unrelated controls are separated by a larger gap.
- **Slop:** A toolbar where search, theme toggle, export and profile are evenly spaced in one row, and the filter for a table sits in the page header far away.
- **Craft:** Use `button-group` / `toggle-group` for related choices. Place list controls directly above or beside the list, with the grouped gap inside and the separate gap outside.
- **MCP check:** `agent`: for each control, name the object it acts on. Controls acting on the same object that are separated by unrelated controls → `warn`.
- **Sources:** Hobday grouping: grouped elements appear related and must be further from unrelated ones, https://anthonyhobday.com/sideprojects/quickstart/visualdesign.html · Repo spacing relationships, https://github.com/splashbeyond/splashui/blob/main/docs/rules.md · NN/g progressive disclosure suggests chunking advanced features "into groups that make sense", https://www.nngroup.com/articles/progressive-disclosure/

### B3. Show the common things first; disclose advanced ones one level down
- **Imperative:** Put what people use often on the main surface. Move rare or advanced options behind one clearly labelled control. Don't go beyond two disclosure levels. For long lists, show a short summary first and cap the rest behind an explicit "Show more" (or equivalent), not an endless scroll of defaults.
- **Slop:** A form showing 20 fields, 14 of them rarely used. Or nested "Advanced › More › Expert" accordions. A feed that renders 50 identical rows on first paint.
- **Craft:** Core fields visible. One "Advanced" disclosure. Rare actions in a menu on the item. The first screenful answers the question; more loads only when asked.
- **MCP check:** `agent`: disclosure depth > 2 → `warn`. Disclosure trigger without a label that says what it reveals → `warn`. List with no truncation or "Show more" when item count exceeds a reasonable first screen (our proposal: 12–20 rows depending on row height) → `review`.
- **Sources:** NN/g: progressive disclosure defers advanced or rarely used features; designs beyond 2 levels "typically have low usability"; label the control so it sets expectations, https://www.nngroup.com/articles/progressive-disclosure/ · gokhan part 2 point 17 and companion deslop-ui guidance on summaries and capped lists (paraphrased), https://x.com/gkurttech/status/2136422260567314558 · https://github.com/gwevans/skills

### B4. Badges are for exceptions only
- **Imperative:** A badge marks something unusual that needs attention. Normal states are plain text or nothing. Counts and meta are quiet text, not pills.
- **Slop:** Every row carries a green "Active" badge; "PRO", "New ✨" and "Beta 🚀" pills everywhere.
- **Craft:** Only the exceptions (Failed, Overdue, Expired) get a badge, with a status colour used only for status.
- **MCP check:** `rendered`+`agent`: if the same badge text appears on more than half the rows of a list → `warn` (our threshold). Decorative badges (New, Pro, Beta) not tied to product state → `review`.
- **Sources:** gokhan's point 6 "Badges are for exceptions", https://x.com/gkurttech/status/2136014514784989589 · Damir: badges like PRO / New / Beta go away unless needed, then are quiet text; counts and meta become quiet text, https://github.com/heydamir/unslop/blob/main/skills/unslop/SKILL.md · Repo rule 3 "Status colours are only for status", https://github.com/splashbeyond/splashui/blob/main/docs/rules.md

### B5. Make the whole row the click target
- **Imperative:** If a list or table row opens something, the whole row is clickable and shows hover, focus and pressed feedback. Give a cue before hover (cursor, chevron, or quiet affordance) so people know the row acts as one control. Don't rely on a small link or icon at the end alone.
- **Slop:** Rows where only the title text or a tiny chevron is clickable. Rows that look like static text until you happen to hover.
- **Craft:** One link stretched over the row (or a row-level handler), with inner buttons stopping propagation. Keep text selectable. Affordance visible in the default state, not only on hover.
- **MCP check:** `flow`: click the row at a point away from its title and inner controls; if navigation or selection doesn't happen → `error`. Row has no hover/focus style → `warn`. No default-state affordance on a row that navigates → `review`.
- **Sources:** gokhan's point 8 "Make the full row clickable", https://x.com/gkurttech/status/2136014514784989589 · gokhan's reply on ignoring clicks after a drag or text selection, https://x.com/gkurttech/status/2136106790941266215 · Repo rule 5 "Every click feels intentional", https://github.com/splashbeyond/splashui/blob/main/docs/rules.md · Companion deslop-ui guidance on row affordance before hover (paraphrased), https://github.com/gwevans/skills

### B6. Give lists and tables a consistent anatomy
- **Imperative:** Every row in a list has the same height, gap and column order. Header, hovered, selected, in-use and keyboard-focused rows each look different. Numbers right-align.
- **Slop:** Rows of uneven height, selection that looks like hover, columns that shift between rows.
- **Craft:** One row template. Quiet header. Selected state distinct from hover. Visible focus ring.
- **MCP check:** `rendered`: row heights in one list differ by more than 1px (unless content wraps by design) → `warn`. Selected and hover computed styles identical → `warn`. No `:focus-visible` style → `error` (accessibility).
- **Sources:** Damir: "All rows in a list share one height and one gap"; checklist "Table row states read apart: header, value in use, selection and keyboard focus", https://github.com/heydamir/unslop/blob/main/skills/unslop/SKILL.md · Repo spacing "Rows in one list" = grouped 16, https://github.com/splashbeyond/splashui/blob/main/docs/rules.md

### B7. Use one control for the same action everywhere
- **Imperative:** The same action looks and behaves the same across screens (same component, label and placement).
- **Slop:** Delete is a red button on one screen, a text link on another and an icon in a menu on a third.
- **Craft:** One pattern per action, taken from the SplashUI components.
- **MCP check:** `source`+`agent`: group controls by action verb; more than one component or variant for the same verb across routes → `review`.
- **Sources:** Reply to gokhan: "I'll get different controls for the same action which is annoying", https://x.com/shehzadakbar/status/2136144808754200946 (a user's complaint, not designer guidance) · Memorisely mini rules "Reuse existing components", https://memorisely.com/blog/how-to-stop-ai-slop-in-your-ui · AGENTS.md "Reuse existing components and tokens", https://github.com/splashbeyond/splashui/blob/main/AGENTS.md

### B8. Keep labels attached to what they label
- **Imperative:** A label sits closest to its field or value (attached 4px or related 8px), and further from the next field (grouped 16px). Labels sit above or left of their field, never floating ambiguously between two.
- **Slop:** Equal gaps above and below each label, so you can't tell which field it belongs to.
- **Craft:** Label + hint 4px apart; 16px to the next field.
- **MCP check:** `rendered`: distance from label to its control ≥ distance from label to the previous control → `error`.
- **Sources:** Repo spacing table, https://github.com/splashbeyond/splashui/blob/main/docs/rules.md · Hobday: nested groups closer than parent groups, https://anthonyhobday.com/sideprojects/quickstart/visualdesign.html

### B9. Show logos for brands and integrations, not plain text alone
- **Imperative:** When the UI names another product, payment method, or integration people recognize, show its logo (with accessible alt text) beside or instead of a bare wordmark. Reserve plain text for names without a stable mark or when space truly forbids it.
- **Slop:** A row of integrations listed as "Stripe · PayPal · Shopify" in body text only.
- **Craft:** Recognizable marks at one consistent height, aligned in a column or row, with a text label only when the mark alone would be ambiguous.
- **MCP check:** `agent`+`rendered`: integration or partner list with three or more named brands and zero `<img>` or SVG marks → `review`. Logo without accessible name → `error` (accessibility).
- **Sources:** Companion deslop-ui consistency guidance on logos for brands and dependencies (paraphrased), https://github.com/gwevans/skills · Repo rule 3: colour only for meaning; logos carry identity without inventing accent chrome

### B10. Draw time-series charts with straight segments and visible lone points
- **Imperative:** Line charts use straight segments between points and square or plain marks, not decorative curves or sparkline filler. Always render isolated points so a single reading isn't invisible.
- **Slop:** Smooth "dashboard" curves with no point markers; a one-day spike that disappears into the stroke.
- **Craft:** Straight joins, modest square marks, axis and labels that match the app's type scale. Colour only encodes the series or threshold, per repo accent rules.
- **MCP check:** `rendered`+`agent`: line chart path uses only curves without point marks on sparse data → `review`. Chart with one data point and no visible mark → `warn`.
- **Sources:** Companion deslop-ui chart guidance (paraphrased), https://github.com/gwevans/skills · Repo tokens and weights 400/500 only, https://github.com/splashbeyond/splashui/blob/main/docs/rules.md

---

## C. Flows, Navigation & Overlays

### C1. Never nest modals
- **Imperative:** A dialog never opens another dialog. If a step inside a dialog needs more, replace the dialog's content, move to a drawer or go to a new route.
- **Slop:** "Edit" dialog → "Confirm delete" dialog on top → "Are you sure?" on top of that.
- **Craft:** Confirmation replaces the dialog body, or uses an inline confirm pattern (SplashUI has `confirm-morph` and `hold-to-confirm`).
- **MCP check:** `flow`: open every dialog, trigger every action inside it, and count open `[role=dialog], [role=alertdialog]` elements. More than 1 → `error`. `source`: a Dialog rendered inside another Dialog's children → `error`.
- **Sources:** gokhan's point 3 "Never nest modals", https://x.com/gkurttech/status/2136014514784989589 · NN/g on multi-step modals prolonging time away from the task, https://www.nngroup.com/articles/modal-nonmodal-dialog/

### C2. Prefer inline over modal
- **Imperative:** Edit, filter, expand and confirm in place when the task is small and the surrounding context helps. Use a modal only to interrupt for a reason.
- **Slop:** Clicking a row opens a modal just to show details; every filter opens a dialog.
- **Craft:** Expand the row, use a side panel, or use a popover for a small set of controls.
- **MCP check:** `agent`: for each modal, state why the task can't happen inline, in a drawer or on a route. No justification → `review`.
- **Sources:** NN/g: modals interrupt and demand action; form errors are better shown on the page next to where they happened, https://www.nngroup.com/articles/modal-nonmodal-dialog/ · gokhan's video theme of real-app craft (point 9 "Study real apps"), https://x.com/gkurttech/status/2136014514784989589

### C3. Pick the overlay by the job
- **Imperative:**
  - **Dialog:** finish one short task before continuing, or warn before a destructive or irreversible action.
  - **Drawer / side panel:** work that needs the page to stay visible, such as inspecting or editing an item while keeping the list.
  - **Popover / menu:** a small set of controls or options for one item.
  - **Toast:** confirming something that already happened.
  - **New route / page:** multi-step or complex work, or decisions that need information from elsewhere on the page.
- **Slop:** A dialog holding a 6-step wizard; a toast asking "Are you sure?"; a modal for choosing a board.
- **Craft:** Each overlay's contract job matches its use.
- **MCP check:** `agent`+`source`: compare each overlay against the `job` and `notFor` fields in its SplashUI contract. Mismatch → `warn`. Dialog with steps or more than ~2 screens of content → `review`.
- **Sources:** SplashUI Dialog contract `notFor` list (drawer, popover, toast), https://github.com/splashbeyond/splashui/blob/main/registry/components/dialog/dialog.contract.json · NN/g guidelines: modals for critical warnings and for information required to continue; a multi-step modal "probably justifies dedicating a full page"; avoid modals for complex decisions needing information the modal blocks, https://www.nngroup.com/articles/modal-nonmodal-dialog/

### C4. Don't interrupt with unrelated modals
- **Imperative:** Never open a modal for newsletters, upsells, announcements or anything unrelated to the user's current task.
- **Slop:** A signup modal 3 seconds after landing.
- **Craft:** Inline or non-blocking placement, if shown at all.
- **MCP check:** `flow`: any dialog that opens without a user action → `error`.
- **Sources:** NN/g guideline 5: don't use modals for nonessential information unrelated to the current flow, https://www.nngroup.com/articles/modal-nonmodal-dialog/

### C5. Keep overlays anchored and stable
- **Imperative:** Popovers and menus scale from their trigger. Dialogs stay centred. Opening an overlay must not shift the page behind it.
- **Slop:** A menu that pops from its centre; the whole page jumping right when a dialog locks scroll.
- **Craft:** Origin-aware popovers. `scrollbar-gutter: stable` on `html`, or scrollbar-width compensation.
- **MCP check:** `flow`: record layout shift while opening and closing each dialog and menu; any shift of page content → `error`.
- **Sources:** Emil Kowalski: popovers scale from their trigger, modals stay centred, https://raw.githubusercontent.com/emilkowalski/skills/main/skills/emil-design-eng/SKILL.md · Emil's layout-shift catalog, overlays and scrollbars, https://raw.githubusercontent.com/emilkowalski/skills/main/skills/fix-layout-shift/CATALOG.md · Dialog contract motion "from the centre", https://github.com/splashbeyond/splashui/blob/main/registry/components/dialog/dialog.contract.json

### C6. Preserve scroll position and context
- **Imperative:** Going back to a list returns to the same scroll position and filters. Encode tabs, filters and sort in the URL (or equivalent shareable state) so a view survives refresh and can be sent to someone else. Don't insert new items above what someone is reading. Closing an overlay returns focus to its trigger.
- **Slop:** Back from a detail page lands at the top of the list; new items push the reading position down. Filter chips that reset on reload because nothing was persisted.
- **Craft:** Keep list state in the URL or cache. Show a "new items" pill and insert on click. Restore focus on close. Query params or route segments reflect the active tab and filters.
- **MCP check:** `flow`: scroll a list, open an item, go back; scroll offset differs by more than a few px → `warn`. Focus not returned to the trigger after closing a dialog → `error` (accessibility). Change tab or filter, reload; state lost with no intentional default → `warn`.
- **Sources:** Emil's layout-shift catalog, scroll position section, https://raw.githubusercontent.com/emilkowalski/skills/main/skills/fix-layout-shift/CATALOG.md · Rauno Freiberg on scroll landmarks for keeping reading position, https://rauno.me/craft/interaction-design · Dialog contract keyboard: "Escape: Close and return to the trigger", https://github.com/splashbeyond/splashui/blob/main/registry/components/dialog/dialog.contract.json · Companion deslop-ui guidance on URL-backed tabs and filters (paraphrased), https://github.com/gwevans/skills

### C7. Follow conventions people already know from real apps
- **Imperative:** Use standard placements and behaviours: navigation on the left or top, search where lists are, Escape closes overlays, destructive actions confirmed, settings under the account menu. Study real products before inventing a pattern.
- **Slop:** Novel navigation hidden behind unexpected icons; a save button that moves between screens.
- **Craft:** Conventional placement, consistent across the app.
- **MCP check:** `human`/`agent`: compare navigation and primary flows with 2–3 named reference products and note deviations with reasons.
- **Sources:** gokhan's point 9 "Study real apps", https://x.com/gkurttech/status/2136014514784989589 · Strict Themes: train your eye by studying designed work, https://strictthemes.com/guides/ai-slop-ui-tells/ · Emil: study why the best interfaces feel the way they do, https://raw.githubusercontent.com/emilkowalski/skills/main/skills/emil-design-eng/SKILL.md

### C8. Keep navigation quiet and dense
- **Imperative:** Navigation is the densest part of an app: compact rows, icons in one column, labels aligned. A section label sits closer to its own items than to the section above. Top-level nav has one button at most.
- **Slop:** Sidebar with large padded items, uppercase section labels, two bright buttons in the header.
- **Craft:** Quiet nav. Section label near its group. Log in or secondary entry as a quiet text link.
- **MCP check:** `rendered`: in nav, gap above a section label ≤ gap below it → `warn`. More than one filled button in the header → `warn`.
- **Sources:** Damir layout and spacing: navigation density, "A section label sits closer to its own items", "Log in is a quiet text link", https://github.com/heydamir/unslop/blob/main/skills/unslop/SKILL.md

---

## D. State Architecture & Layout Stability

### D1. Nothing moves unless the user moved it
- **Imperative:** Reserve space so content doesn't jump when fonts, images or data arrive, or after interactions. Fix the cause (reserved space, set dimensions, matched fallback fonts, tabular numbers), never hide it with a fade or delay. Selected and hovered rows use colour or background, not a weight bump, so labels don't reflow.
- **Slop:** A banner loads above a button and pushes it down; "Copied!" resizes its button; an error message pushes Submit down. A list row that goes from 400 to 500 weight when selected and shifts its neighbours.
- **Craft:** Reserved slots, fixed-size buttons, space reserved for error lines. Selection states that fit inside the same metrics as the default state (repo weights 400 and 500 only).
- **MCP check:** `flow`: load every route on Slow 4G with cache disabled at 390px and 1440px, then run main flows; record layout-shift entries. Any shift not caused by a user action → `error` if it moves an interactive element, else `warn`.
- **Sources:** gokhan's point 7 "No layout shift", https://x.com/gkurttech/status/2136014514784989589 · Emil Kowalski's layout-shift prompt and skill, https://x.com/emilkowalski/status/2127799873571336547 and https://raw.githubusercontent.com/emilkowalski/skills/main/skills/fix-layout-shift/SKILL.md · web.dev: reserve space for dynamic content, set image dimensions, https://web.dev/articles/optimize-cls · Rauno Freiberg: "I will not cause layout shift.", https://x.com/raunofreiberg/status/2125641835003654572 · Companion deslop-ui: don't change font weight on selection (paraphrased), https://github.com/gwevans/skills

### D2. Use one skeleton, matched to the content's geometry
- **Imperative:** One skeleton pattern across the app, built from the real component in a loading state, the same size as the content it stands in for: same row count, padding, gaps and line-height.
- **Slop:** A spinner in one place, pulsing cards in another, a 3-row skeleton replaced by 10 rows.
- **Craft:** `<Row loading />` renders the same box as `<Row />`. Skeleton bars sit in a box of the full line-height.
- **MCP check:** `flow`: compare bounding boxes of skeleton and loaded content; difference over 2px in any dimension or position → `error`. More than one distinct loading pattern (spinner vs skeleton vs pulsing cards) for the same kind of content → `warn`.
- **Sources:** gokhan's point 10 "Use one skeleton", https://x.com/gkurttech/status/2136014514784989589 · Emil's catalog: "A skeleton that's the wrong size is a layout shift with extra steps", https://raw.githubusercontent.com/emilkowalski/skills/main/skills/fix-layout-shift/CATALOG.md

### D3. Keep current content on screen while refreshing
- **Imperative:** Filtering, sorting, paging or refetching keeps the previous content visible with a quiet pending indicator, instead of collapsing to a spinner.
- **Slop:** The list disappears into a spinner on every filter change, then pops back.
- **Craft:** Keep previous data, mark it pending.
- **MCP check:** `flow`: change a filter; if the list area's height drops to a spinner and back → `error`.
- **Sources:** Emil's catalog, async data: keep previous data while the next loads, https://raw.githubusercontent.com/emilkowalski/skills/main/skills/fix-layout-shift/CATALOG.md

### D4. Design empty states as first-class layout states
- **Imperative:** An empty state says why it's empty, what will appear and how to start, with a direct action. It replaces the element that would normally show (for a table, hide headers and footer). Never show "no results" while still loading.
- **Slop:** A blank panel, or "No data found". Or "No records" shown while data is still loading.
- **Craft:** "No invoices yet. Create one to start billing." with a Create button, in the same space the list will occupy.
- **MCP check:** `flow`+`agent`: render each list/table with zero items and with a no-results filter. Empty container with no message → `error`. Empty message shown during loading → `error`. Table headers visible over an empty state → `warn`. No action offered on a first-use empty state → `review`.
- **Sources:** NN/g empty states: communicate system status, learning cues, direct pathways; don't show an empty message while still loading, https://www.nngroup.com/articles/empty-state-interface-design/ · Carbon: empty state replaces the element that would ordinarily show, including table headers, https://carbondesignsystem.com/patterns/empty-states-pattern · AGENTS.md "Cover … loading, empty and error", https://github.com/splashbeyond/splashui/blob/main/AGENTS.md

### D5. Put errors where they happen, and reserve their space
- **Imperative:** Form errors appear next to the field that caused them, in a reserved line, so nothing below moves. Page-level errors replace the content area with a message and a retry.
- **Slop:** A modal saying "Invalid input"; an error line that pushes the submit button down.
- **Craft:** Inline error under the field, reserved height; submit stays put.
- **MCP check:** `flow`: submit an invalid form; record the submit button's position before and after → moved → `error`.
- **Sources:** NN/g: form errors should be reported on the page next to where they occurred, https://www.nngroup.com/articles/modal-nonmodal-dialog/ · Emil's catalog: reserve one line for the message under each input, https://raw.githubusercontent.com/emilkowalski/skills/main/skills/fix-layout-shift/CATALOG.md

### D6. Keep buttons and numbers the same size when their text changes
- **Imperative:** A button whose label changes (Save → Saving…, Copy → Copied!) keeps its width. Counters and prices use tabular figures and reserved width.
- **Slop:** Buttons that grow and shrink as labels change; totals that jitter.
- **Craft:** Stack labels in one grid cell, hide inactive ones; spinner laid over hidden text.
- **MCP check:** `flow`: trigger each label-changing button; width change → `error`.
- **Sources:** Emil's catalog, text and numbers, https://raw.githubusercontent.com/emilkowalski/skills/main/skills/fix-layout-shift/CATALOG.md

### D7. Design for worst-case, empty and huge data
- **Imperative:** Every list, card and header survives long names, missing optional fields, a count of one, zero items and very large lists at 320px, in both themes.
- **Slop:** Layouts that only work with tidy demo data; long emails pushing the row menu off screen.
- **Craft:** Truncation with ellipsis, `min-width: 0` on text columns, non-shrinking icons and menus, correct plurals.
- **MCP check:** `flow`: render with a plausible worst-case fixture, empty, one item and 1,000 rows at 320px and desktop; horizontal overflow or unreachable controls → `error`.
- **Sources:** Emil Kowalski's break-ui skill, https://raw.githubusercontent.com/emilkowalski/skills/main/skills/break-ui/SKILL.md · Emil: truncate with `text-overflow: ellipsis`, https://emilkowal.ski/ui/agents-with-taste · Memorisely: check states and long content, where slop hides, https://memorisely.com/blog/how-to-stop-ai-slop-in-your-ui · Repo: support screens 320px wide, https://github.com/splashbeyond/splashui/blob/main/docs/rules.md

### D8. Use slim, overlaying scrollbars
- **Imperative:** Scrollbars should be thin, sit above content where the platform allows, and not steal horizontal width from the layout. Compensate page scroll lock when a modal opens so the bar appearing doesn't shove the whole page sideways (see C5).
- **Slop:** A wide system scrollbar that reserves a gutter and makes centred dialogs look off; content jumping when overflow toggles.
- **Craft:** `scrollbar-gutter: stable` or equivalent on `html`, thin thumb styling on scroll containers, overlay behavior on supporting platforms. No coloured gradient thumbs.
- **MCP check:** `flow`: toggle overflow on main content; record horizontal shift of a centred landmark → `warn` if > 1px. `rendered`: scrollbar track wider than our proposal (10px) on custom-styled regions → `review`.
- **Sources:** gokhan part 2 point 15 on slim floating scrollbars, https://x.com/gkurttech/status/2136422260567314558 · Emil's layout-shift catalog, overlays and scrollbars, https://raw.githubusercontent.com/emilkowalski/skills/main/skills/fix-layout-shift/CATALOG.md · C5 in this ruleset

---

## E. Surface & Chrome Subtraction

### E1. No coloured left borders on cards or rounded containers
- **Imperative:** Don't add a coloured vertical stripe to the left edge of cards, callouts or rounded items. If the colour means something, say it in text or a status label.
- **Slop:** Blue, green and orange left borders on cards "to make it look designed".
- **Craft:** Plain surface. Status in words.
- **Exception:** Borders on rows are fine, per gokhan's reply.
- **MCP check:** `rendered`: element with border-left colour different from its other borders and chroma above neutral, on a rounded or card container → `error`.
- **Sources:** gokhan's point 1 and replies, https://x.com/gkurttech/status/2136014514784989589 and https://x.com/gkurttech/status/2136107670340083953

### E2. No tinted icon boxes, and no icons that add nothing
- **Imperative:** Don't put icons in tinted rounded squares as filler. Don't use emoji as UI icons; they render differently on every platform and never match your set. Never use sparkle or "magic" icons as generic decoration. Use icons only where they label an action or aid understanding, from one set, one size and stroke, in the text's colour.
- **Slop:** Three feature cards, each with an icon in a pastel square. A toolbar of emoji "icons". An "AI insights" row with a sparkle glyph and no specific meaning.
- **Craft:** Text does the work. If an icon helps, it's a plain line icon from the project set.
- **MCP check:** `rendered`+`source`: icon whose parent is a small rounded box with a tinted background → `warn`. Emoji used as an icon → `error`. Sparkle or wand icon with no action tied to generation → `review`.
- **Sources:** GROKBOT.md suspect "Three equal feature boxes, each with an icon in a tinted square", https://github.com/splashbeyond/splashui/blob/main/GROKBOT.md · yuwen-lu unslop-ui "Icon-in-rounded-square filler", https://github.com/yuwen-lu/unslop-ui · Mowgli tell 7, https://mowgli.ai/blog/why-ai-built-apps-look-the-same · Damir icon rules, https://github.com/heydamir/unslop/blob/main/skills/unslop/SKILL.md · Hobday: don't use only icons unless there's no space, https://anthonyhobday.com/sideprojects/quickstart/visualdesign.html · gokhan part 2 point 12 on emoji as icons, https://x.com/gkurttech/status/2136422260567314558 · Companion deslop-ui sparkle-icon guidance (paraphrased), https://github.com/gwevans/skills

### E3. Remove decorative dividers, shadows, glows and containers
- **Imperative:** A line, shadow or box stays only if it separates or explains something that space can't. Containers around groups are subtle; the content is the focus. No purple or multi-stop **gradients** as atmosphere. No **glow** shadows or pulsing **live** dots unless something is actually updating in real time right now.
- **Slop:** Dividers between every row plus card borders plus shadows; glowing coloured shadows under buttons. A hero with a purple gradient and a card whose shadow blooms in brand colour. A green pulsing dot on every row in a call log.
- **Craft:** Space does the grouping. Hairline borders only where needed. Neutral, small shadows, or none. Flat surfaces and plain fills. Live indicators only on rows that are truly active.
- **MCP check:** `rendered`: shadow with coloured chroma → `warn`. Divider between every pair of siblings inside a group that already uses gaps → `review`. `background-image` linear-gradient on large surfaces without data-visualization role → `review`. Pulsing dot with no live data binding → `warn`.
- **Sources:** Repo rule 2, https://github.com/splashbeyond/splashui/blob/main/docs/rules.md · Hobday: containers around groups should be subtle, https://anthonyhobday.com/sideprojects/quickstart/visualdesign.html · Strict Themes glow detection, https://strictthemes.com/guides/ai-slop-ui-tells/ · Refactoring UI: group with space, not boxes, https://www.tremoloo.com/blog/visual-hierarchy-refactoring-ui-tactics · gokhan part 2 points 11 and 13, https://x.com/gkurttech/status/2136422260567314558 · GROKBOT.md suspect gradient heroes, https://github.com/splashbeyond/splashui/blob/main/GROKBOT.md

### E4. Delete helper text that repeats the label
- **Imperative:** Remove subtitles, hints and descriptions that restate the heading or label. Each field gets one visible label; extra explanation belongs in a tooltip or accessible description, not a permanent sublabel. Show each fact once per screen. Keep permanent helper text only when it adds a constraint, a consequence, or an error (errors stay inline per D5).
- **Slop:** "Settings" with "Manage your settings below"; a label "Email" with hint "Enter your email". The same policy repeated in a subtitle, a callout and a footer note.
- **Craft:** Label only on the surface. Hint only for format, limits or consequences. Secondary detail behind a tooltip trigger when it helps power users.
- **MCP check:** `agent`: for each hint or subtitle, answer "what does this tell the user that the label doesn't?" Nothing → `warn`. Duplicate fact in two visible text blocks on the same view → `review`.
- **Sources:** gokhan's point 2 "Delete extra text", https://x.com/gkurttech/status/2136014514784989589 · Karri Saarinen on an AI redesign: "it also added this subcopy (which is useless)", https://x.com/karrisaarinen/status/2125455832586633480 · Reply to gokhan listing "eyebrows, unnecessary details", https://x.com/shehzadakbar/status/2136144808754200946 · Companion deslop-ui guidance on one label per input and tooltips (paraphrased), https://github.com/gwevans/skills

### E5. Delete eyebrows and template chrome
- **Imperative:** Remove small uppercase labels above headings, "01 / 02 / 03" numbering on things that aren't sequences, and decorative arrows on buttons.
- **Slop:** "FEATURES" in tracked caps above every heading.
- **Craft:** A specific heading on its own.
- **MCP check:** `source`+`rendered`: short uppercase text element directly above a heading → `warn`.
- **Sources:** Mowgli tells 9 and 10, https://mowgli.ai/blog/why-ai-built-apps-look-the-same · Reply to gokhan: "You forgot the 'don't invent font sizes' and 'delete the eyebrows'", https://x.com/zelimir__/status/2136140188816384012 · Damir: sentence case, no uppercase tracked labels, https://github.com/heydamir/unslop/blob/main/skills/unslop/SKILL.md

### E6. Write plain, specific, functional copy
- **Imperative:** Labels and buttons say exactly what happens, in words your user already uses for the job. No hype, no exclamation marks, no generic "Get started today". No "quality, not quantity" contrast lines. Don't leak implementation jargon (API, webhook, middleware) unless the product is for developers and that term is the job.
- **Slop:** "Supercharge your workflow", "Unlock your potential", "Search anything...". Buttons labelled Submit, OK or Confirm. Headlines like "Speed, not shortcuts".
- **Craft:** "Send invoice", "Import 3 clients", "Search". "Create project", "Delete draft", "Save billing".
- **MCP check:** `source`: word list (supercharge, seamless, unlock, magic, revolutionize, AI-powered) and "!" in UI strings → `warn`. Primary button text in {Submit, OK, Confirm, Continue} without an object → `warn`. `agent` template check: would the copy still fit another product? → `review`. Contrast framing "X, not Y" in headings → `review`.
- **Sources:** gokhan's point 4 "Write plain copy" and part 2 point 16 on button labels, https://x.com/gkurttech/status/2136014514784989589 and https://x.com/gkurttech/status/2136422260567314558 · Damir copy rules, https://github.com/heydamir/unslop/blob/main/skills/unslop/SKILL.md · Memorisely "Write real copy", https://memorisely.com/blog/how-to-stop-ai-slop-in-your-ui · Mowgli tell 14, https://mowgli.ai/blog/why-ai-built-apps-look-the-same · Companion deslop-ui jargon and phrasing guidance (paraphrased), https://github.com/gwevans/skills

### E7. Use only the type sizes on the scale
- **Imperative:** Every font size comes from the SplashUI type tokens (`--splash-text-sm/base/lg/xl`). Don't invent sizes. Use as few distinct sizes as the hierarchy allows on one screen (gokhan's part 2 asks for three where seven appeared). Hierarchy comes from size and spacing before weight; never add a new weight on selection (see D1).
- **Slop:** 13, 14, 15, 16 and 17px on one screen. A settings card with six stepped sizes for labels that could share two.
- **Craft:** A few sizes with clear steps. Weight 400 for body, 500 for headings and emphasis only, per repo.
- **MCP check:** `rendered`: computed font-size not in the token set → `error`. More than four distinct font sizes in one main landmark → `review` (threshold is our proposal).
- **Sources:** Reply to gokhan "don't invent font sizes", https://x.com/zelimir__/status/2136140188816384012 · gokhan part 2 point 17, https://x.com/gkurttech/status/2136422260567314558 · Strict Themes tell 7 "Text sizes that nearly match", https://strictthemes.com/guides/ai-slop-ui-tells/ · SplashUI foundation tokens, https://github.com/splashbeyond/splashui/blob/main/registry/components/foundation.css

### E8. Use real content, never invented proof
- **Imperative:** Use real or plausible product data in app screens. Never invent customer counts, testimonials, logos or metrics.
- **Slop:** "Loved by 10,000+ teams", placeholder "[X]" or "Lorem ipsum".
- **Craft:** Real details, or a visibly marked slot for the owner to fill.
- **MCP check:** `source`+`agent`: lorem ipsum, bracket placeholders, unverifiable claims → `warn`.
- **Sources:** GROKBOT.md suspect "Invented numbers, logos and testimonials", https://github.com/splashbeyond/splashui/blob/main/GROKBOT.md · Damir: never fill proof with made-up numbers, https://github.com/heydamir/unslop/blob/main/skills/unslop/SKILL.md

### E9. Run a critique-and-delete pass before finishing
- **Imperative:** After building, review the screen, remove what the job doesn't need, then review again and remove more. Remove before adding; fix hierarchy next. When you delete UI, delete the wiring too: unused state, handlers, routes and fixtures that only served the removed piece.
- **Slop:** Shipping the first generated draft with every default left in. A panel removed from JSX but its fetch and reducer still running.
- **Craft:** A deliberate subtraction pass, reported as a before/after list, plus a short cleanup note for code removed with the UI.
- **MCP check:** `agent`: the agent must return a deletion log (what it removed and why) with its final screen. Missing log → `review`. `source`: obvious zombie imports or dead routes after a large UI deletion → `review`.
- **Sources:** gokhan's point 5 "Critique it, then delete more", https://x.com/gkurttech/status/2136014514784989589 · AGENTS.md "Remove anything the job doesn't need", https://github.com/splashbeyond/splashui/blob/main/AGENTS.md · Memorisely "Remove before you add", https://memorisely.com/blog/how-to-stop-ai-slop-in-your-ui · Karri Saarinen: "The simplest way to increase quality is to reduce scope", https://www.figma.com/blog/karri-saarinens-10-rules-for-crafting-products-that-stand-out/ · Companion deslop-ui cleanup guidance (paraphrased), https://github.com/gwevans/skills

### E10. Write UI copy with ordinary punctuation
- **Imperative:** Use the punctuation people type every day. Don't decorate headings with pilcrows, section signs, or long ornamental dashes to sound editorial.
- **Slop:** "¶ Overview", "§ Billing", taglines stitched with em dashes for drama.
- **Craft:** Straight quotes and apostrophes where your font supports them. Hyphens for ranges. Save em dashes for rare clarifications inside a sentence, not as layout glue.
- **MCP check:** `source`: UI strings matching pilcrow, section sign, or triple-dash ornament patterns → `review`.
- **Sources:** gokhan part 2 point 18, https://x.com/gkurttech/status/2136422260567314558 · Companion deslop-ui copy guidance (paraphrased), https://github.com/gwevans/skills

### E11. Don't chain labels with separator characters
- **Imperative:** If two pieces of metadata belong together, put them in a layout (stack, row, table column) instead of a single string with middle dots, pipes or slashes between words.
- **Slop:** `Billing · Paid · Dec 12` as one line of body text because it was easy to concatenate.
- **Craft:** Two quiet text nodes with a relationship gap, or two columns, so wrapping and screen readers stay predictable.
- **MCP check:** `source`: UI string matching `\s[·|/]\s` between words in user-visible copy → `review` (allow inside URLs, code and literal machine IDs).
- **Sources:** Companion deslop-ui separator guidance (paraphrased), https://github.com/gwevans/skills · Repo spacing: groups use gaps, not punctuation, https://github.com/splashbeyond/splashui/blob/main/docs/rules.md

---

## F. MCP Enforcement Schema (proposal)

This is **our proposal**, modelled on SplashUI's contracts and checker, Emil Kowalski's approach of packaging taste as strict rules with a "why", and Strict Themes' rendered checks.

### F1. Resources (read-only, for agents to load)
| URI | Content |
|---|---|
| `splashui://rules/structure` | This ruleset as JSON: `id, group, rule, slop, craft, check, severity, evidence, sources, exceptions` |
| `splashui://rules/core` | `docs/rules.md` and the spacing relationship table |
| `splashui://components/{name}/contract` | Each component's contract (`job`, `notFor`, `accent`, `motion`, `states`, `keyboard`) |
| `splashui://tokens` | `--splash-*` spacing, type, radius and duration tokens from `foundation.css` |
| `splashui://patterns/{screen}` | Reference layouts for list, detail, settings, form and empty screens (to be designed) |

### F2. Tools
| Tool | Input | Output |
|---|---|---|
| `get_structure_rules(group?, severity?)` | optional filters | Rules with slop/craft pairs and checks |
| `choose_overlay(task)` | task description: needs page visible? destructive? steps? small controls? confirmation after the fact? | `dialog` / `drawer` / `popover` / `toast` / `route`, with the contract's reason (implements C2–C4) |
| `choose_gap(relationship)` | `attached` / `related` / `grouped` / `separate` / `section` | Token and px (implements A7, B8) |
| `plan_screen(job, content)` | the screen's one job and its content | Landmarks, primary action, groups with relationships, states to cover |
| `audit_source(paths)` | files | Static findings: nested Dialogs, raw spacing, off-scale sizes, hype copy, emoji icons, sparkle filler, separator-joined strings, generic Submit/OK labels |
| `audit_rendered(url, widths=[320,390,1440], themes=[light,dark])` | running app | Rendered findings: left edges, nested cards, gap relationships, primary-button count, centred text, coloured left borders, tinted icon boxes, decorative gradients, fake live dots, scrollbar gutter shift |
| `audit_flows(url, flows)` | scripted flows | Nested modals, layout shift on load and after interaction, skeleton mismatch, filter collapse, error pushing submit, focus return, back-scroll restore |
| `audit_data_extremes(url)` | fixtures | Worst-case, empty, one, huge data results (D7) |
| `critique_and_delete(url)` | screen | Candidate deletions: helper text, eyebrows, badges on normal states, decorative chrome (E4, E5, E9) |

### F3. Prompts
- `build_screen`: load core rules + structure rules + relevant contracts, plan landmarks and gaps, build, then run audits.
- `unslop_review`: run all audits, return findings as a table with **Before | After | Why** columns (the review format Emil's skill uses), ordered by severity.

### F4. Finding format
```json
{
  "rule": "C1",
  "severity": "error",
  "where": "app/billing/page.tsx:88",
  "selector": "[role=dialog] [role=alertdialog]",
  "slop": "Confirm dialog opened on top of the Edit dialog",
  "fix": "Replace the dialog body with the confirmation, or use confirm-morph",
  "evidence": "flow: 2 open dialogs after clicking Delete",
  "exception": null
}
```

### F5. Pre-flight sequence for a coding agent
1. **Plan:** state the screen's one job and primary action (A1). Pick landmarks (A2).
2. **Structure:** assign a relationship to every gap (A7, B8); group controls (B2).
3. **Overlays:** run `choose_overlay` for every overlay (C1–C4).
4. **States:** list loading, empty, error, worst-case and refreshing states before building (D2–D7).
5. **Build** with SplashUI components and tokens only.
6. **Audit:** `audit_source` → `audit_rendered` → `audit_flows` → `audit_data_extremes`.
7. **Subtract:** `critique_and_delete`, then re-audit (E9).
8. **Report:** findings table, deletion log, and anything not tested. Never claim a check that wasn't run (AGENTS.md).

### F6. Severity and exceptions
- `error`: accessibility failures, nested modals, nested cards, layout shift on interactive elements, off-token sizes.
- `warn`: likely slop that can be intentional.
- `review`: judgement calls (centred text, equal card grids, copy specificity).
- Exceptions use the existing pattern: `splashui-ignore <rule-id>: <reason>` on the line above. An exception without a reason doesn't count. This matches GROKBOT.md: slop is "a default nobody chose".

### F7. Limits of automated checks
- Strict Themes report that their checker can't judge centring or copy, and that passing makes a page consistent, not good. SplashUI should say the same: automated checks remove defaults; `agent` and `human` review decide taste.
- Rendered checks need a running app. Without one, the MCP should label findings as inferred from source.

---

## G. Mapping to GROKBOT.md's `docs/unslop/` deliverable

GROKBOT.md asks for ten strong notes covering at least five of eight topics, ranked in `docs/unslop/README.md` by impact per effort. Candidate mapping (ranking is our proposal, not measured):

| Rank (proposed) | Note | Rules | GROKBOT topic |
|---:|---|---|---|
| 1 | Choose every gap by relationship | A7, B8 | 2 Spacing and layout; 1 Hierarchy |
| 2 | Group with space, never a card in a card | A3, A4, E3 | 1 Hierarchy; 2 Spacing and layout |
| 3 | One job, one primary action | A1, A6 | 1 Hierarchy |
| 4 | Nothing moves unless the user moved it | D1, D5, D6 | 8 Unhappy paths; 5 Feel |
| 5 | One skeleton matched to the content | D2, D3 | 8 Unhappy paths |
| 6 | Never nest modals; pick the overlay by the job | C1, C2, C3 | 2 Spacing and layout (structure) |
| 7 | Design empty and error states on purpose | D4, D5 | 8 Unhappy paths |
| 8 | Delete helper text, eyebrows and decorative chrome | E1, E2, E3, E4, E5, E10, E11 | 6 Words; 4 Colour |
| 9 | Badges are for exceptions | B4 | 4 Colour |
| 10 | Plain, specific copy and real content | E6, E8 | 6 Words; 7 Real content |
| 11 | Whole row clickable; consistent list anatomy | B5, B6 | 5 Feel |
| 12 | Align on one left edge; left-align text | A2, A8, B1 | 2 Spacing and layout |
| 13 | Slim scrollbars; URL-backed filters | D8, C6 | 2 Spacing and layout; 5 Feel |
| 14 | Show more and integration logos | B3, B9 | 7 Real content; 6 Words |
| 15 | Charts that read honestly | B10 | 7 Real content |
| 16 | Sketch before big redesigns | J1, J2 | 1 Hierarchy (process) |

Topics covered: 1, 2, 4, 5, 6, 7, 8. **Type (topic 3)** is stronger after part 2 via E7 (fewer sizes, no weight bump on selection) and D1, but still needs dedicated before/after research beyond token scale.

Each note still needs a real before-and-after example that meets GROKBOT.md's evidence rules.

---

## H. Where sources disagree with SplashUI (for the maintainers)

- **Spacing scale:** Hobday suggests basing the default gap on body line-height. 4-point scales such as 4, 8, 12, 16, 24, 32 (common advice; not tied to a verified source here) include 12 and 24. SplashUI's relationship gaps double (4/8/16/32/64). Keep SplashUI's; 12px exists in `--splash-space-3` for gaps between tap targets.
- **Motion duration:** Emil's skill allows modals and drawers up to 500ms in one place. SplashUI caps motion at 250ms (Dialog contract max 240ms). Keep SplashUI's.
- **Weight:** Damir allows 600 for rare emphasis. SplashUI allows 400 and 500 only. Keep SplashUI's.
- **Springs:** Emil allows subtle bounce for drag and playful interactions. SplashUI says no bounce. Keep SplashUI's.
- **Left borders:** gokhan says row borders are fine; only card and rounded-element left stripes are the target. E1 follows that.

## I. Sources opened in this run

All returned HTTP 200 on December 24, 2026, except where noted. X posts were read through the X API.

**Repo:** https://github.com/splashbeyond/splashui/blob/main/GROKBOT.md · https://github.com/splashbeyond/splashui/blob/main/docs/rules.md · https://github.com/splashbeyond/splashui/blob/main/AGENTS.md · https://github.com/splashbeyond/splashui/blob/main/registry/components/dialog/dialog.contract.json · https://github.com/splashbeyond/splashui/blob/main/registry/components/foundation.css · https://github.com/splashbeyond/splashui/blob/main/scripts/check-registry.mjs

**X:** https://x.com/gkurttech/status/2136014514784989589 · https://x.com/gkurttech/status/2136422260567314558 · https://x.com/gkurttech/status/2136450147450065205 · https://x.com/gkurttech/status/2136107670340083953 · https://x.com/gkurttech/status/2136028494228574225 · https://x.com/gkurttech/status/2136106790941266215 · https://x.com/emilkowalski/status/2127799873571336547 · https://x.com/raunofreiberg/status/2125641835003654572 · https://x.com/karrisaarinen/status/2125455832586633480 · https://x.com/zelimir__/status/2136140188816384012 · https://x.com/shehzadakbar/status/2136144808754200946

**Community skills (paraphrased in SplashUI voice, not copied):** https://github.com/gwevans/skills (`deslop-ui` SKILL.md, no license; ideas credited in rules added December 25, 2026)

**Designers and engineers:** https://raw.githubusercontent.com/emilkowalski/skills/main/skills/emil-design-eng/SKILL.md · https://raw.githubusercontent.com/emilkowalski/skills/main/skills/fix-layout-shift/SKILL.md · https://raw.githubusercontent.com/emilkowalski/skills/main/skills/fix-layout-shift/CATALOG.md · https://raw.githubusercontent.com/emilkowalski/skills/main/skills/break-ui/SKILL.md · https://emilkowal.ski/ui/agents-with-taste · https://anthonyhobday.com/sideprojects/quickstart/visualdesign.html · https://rauno.me/craft/interaction-design · https://www.figma.com/blog/karri-saarinens-10-rules-for-crafting-products-that-stand-out/ · https://github.com/heydamir/unslop/blob/main/skills/unslop/SKILL.md

**Research and guidance:** https://www.nngroup.com/articles/modal-nonmodal-dialog/ · https://www.nngroup.com/articles/progressive-disclosure/ · https://www.nngroup.com/articles/empty-state-interface-design/ · https://carbondesignsystem.com/patterns/empty-states-pattern · https://web.dev/articles/optimize-cls · https://strictthemes.com/guides/ai-slop-ui-tells/ · https://mowgli.ai/blog/why-ai-built-apps-look-the-same · https://memorisely.com/blog/how-to-stop-ai-slop-in-your-ui · https://github.com/yuwen-lu/unslop-ui · https://www.tremoloo.com/blog/visual-hierarchy-refactoring-ui-tactics (secondary summary of Refactoring UI; the book itself wasn't read)

**Not verified:** https://uxdesign.cc/how-to-de-slopify-your-designs-4c40c57c1dc9 returned 403, so it isn't used. No primary source by Derek Briggs or Paco Coursey with structure rules was found and read, so neither is cited for any rule.

---

## J. Process and judgement

These rules support deliberate taste. They don't replace it.

### J1. Explore a few real layouts before a large redesign
- **Imperative:** Before rebuilding a whole screen or flow, sketch about three structurally different options (paper, Figma, or similar) and wait for a choice before writing production UI.
- **Slop:** Rebuilding the same centred three-card template with different adjectives.
- **Craft:** Options that differ in hierarchy (list-first vs detail-first), not only in colour.
- **MCP check:** `human`/`agent`: for multi-route redesigns, confirm alternatives were considered. No evidence → `review`.
- **Sources:** Companion deslop-ui process guidance (paraphrased), https://github.com/gwevans/skills

### J2. Treat rules as defaults, not blind law
- **Imperative:** Apply these checks when AI output shipped without a human pass. When the product intention needs a gradient hero, a promotional badge, or a pulsing live indicator, document why with `splashui-ignore` or an equivalent note. The UI should carry the developer's intention, not the model's habits.
- **Slop:** Stripping a justified live indicator because a linter said "no pulsing dots" without reading the feature.
- **Craft:** Exceptions are rare, named, and tied to a user-visible reason. Promotional and upsell surfaces may use more colour when that is the job (companion skill's explicit exception, paraphrased here).
- **MCP check:** `agent`: any `splashui-ignore` without a one-sentence user-visible reason → `warn`. Severity stays `review` for judgement rules unless accessibility is at stake (F6).
- **Sources:** gokhan on not following rules blindly, https://x.com/gkurttech/status/2136450147450065205 · GROKBOT.md "When to break this rule" in the note template · F6 exceptions in this ruleset
