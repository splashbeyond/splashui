# Unslop research (`docs/unslop/`)

Notes and rulesets that turn “what makes AI UIs look generic” into instructions SplashUI can ship. The research brief lives in [GROKBOT.md](../../GROKBOT.md). Day-to-day component work follows [AGENTS.md](../../AGENTS.md) and [docs/rules.md](../rules.md).

## In this folder today

| File | What it is |
|---|---|
| [mcp-structure-rules.md](./mcp-structure-rules.md) | **Draft** structure and organization ruleset for a future SplashUI MCP: **46 rules** in categories **A–E** (page structure, grouping, flows/overlays, state/layout stability, chrome subtraction), plus **2 process rules** in **J**, and sections **F–I** (MCP enforcement schema, mapping to GROKBOT topics, source disagreements, bibliography). |

Individual `docs/unslop/<short-name>.md` notes (GROKBOT template with real before/after links) are **not** written yet. The ruleset marks most items as candidates until those notes exist.

### Part 2 integration (December 25, 2026)

Rules refined or added from [@gkurttech](https://x.com/gkurttech/status/2136422260567314558) (“How to unslop your UI, part 2”) and paraphrased ideas from [gwevans/skills](https://github.com/gwevans/skills) (`deslop-ui`, no license — credited in rule sources, not copied verbatim):

- **Chrome and colour:** stronger E2 (no emoji or sparkle filler icons), E3 (no decorative gradients, glows, or fake live dots).
- **Copy:** E6 (action-named buttons, no “X, not Y”, no leaked jargon), E10 (ordinary punctuation), E11 (no separator-joined strings), richer E4 (one label, tooltips for secondary detail).
- **Type and stability:** E7 and D1 (fewer sizes; no weight bump on selection), **D8** (slim overlay scrollbars).
- **Lists and data:** B3 (“Show more”), B5 (row affordance before hover), **B9** (brand logos), **B10** (honest charts).
- **Flows:** C6 (tabs and filters in the URL).
- **Process:** E9 (zombie cleanup), **J1** (sketch ~3 options before a big redesign), **J2** (rules as judgement aids, not blind checklists).

## Proposed note backlog (rank by impact per effort)

Ranking follows section G of [mcp-structure-rules.md](./mcp-structure-rules.md). Each row is a future `<short-name>.md` filename suggestion.

| Rank | Proposed note | Rule IDs | GROKBOT topic |
|---:|---|---|---|
| 1 | `choose-gap-by-relationship` | A7, B8 | Spacing and layout; hierarchy |
| 2 | `group-with-space-not-cards` | A3, A4, E3 | Hierarchy; spacing |
| 3 | `one-job-one-primary` | A1, A6 | Hierarchy |
| 4 | `nothing-moves-unless-user` | D1, D5, D6 | Unhappy paths; feel |
| 5 | `one-skeleton-matched` | D2, D3 | Unhappy paths |
| 6 | `overlays-by-job` | C1, C2, C3 | Spacing/layout (structure) |
| 7 | `empty-and-error-on-purpose` | D4, D5 | Unhappy paths |
| 8 | `subtract-chrome-and-copy` | E1, E2, E3, E4, E5, E10, E11 | Words; colour |
| 9 | `badges-for-exceptions` | B4 | Colour |
| 10 | `plain-copy-real-content` | E6, E8 | Words; real content |
| 11 | `whole-row-clickable` | B5, B6 | Feel |
| 12 | `one-left-edge` | A2, A8, B1 | Spacing and layout |
| 13 | `scrollbars-and-shareable-filters` | D8, C6 | Spacing/layout; feel |
| 14 | `show-more-and-logos` | B3, B9 | Real content; words |
| 15 | `charts-with-visible-points` | B10 | Real content |
| 16 | `sketch-before-redesign` | J1, J2 | Hierarchy (process) |

Topics covered by this backlog: hierarchy, spacing, colour, feel, words, real content, unhappy paths. **Type** (topic 3) is stronger after part 2 (E7, D1) but still needs dedicated before/after research beyond the token scale.

## How this relates to `docs/rules.md` and the MCP proposal

- **Builds on, does not replace** the five ordered principles and spacing table in [docs/rules.md](../rules.md). Screen-level checks in the ruleset point at tokens, contracts, and `scripts/check-registry.mjs` patterns already in the repo.
- Where external guidance disagrees with SplashUI (spacing steps, 250ms motion cap, weights 400/500 only, no bounce), [mcp-structure-rules.md § H](./mcp-structure-rules.md#h-where-sources-disagree-with-splashui-for-the-maintainers) records the disagreement and **keeps SplashUI’s rule**.
- Section **F** of the ruleset proposes MCP resources, tools, prompts, finding JSON, and a pre-flight sequence for coding agents. Implementation is future work.
- Section **J** states how to use the rules: explore alternatives before large redesigns, and treat checks as defaults for unchecked AI output ([gkurttech’s caveat](https://x.com/gkurttech/status/2136450147450065205)).

## Evidence bar (from GROKBOT.md)

A rule in `mcp-structure-rules.md` is **research input**. A note in `docs/unslop/<short-name>.md` counts toward the “ten strong notes” goal only when it includes a confirmed **before** and **after** link and meets the template in GROKBOT.md.