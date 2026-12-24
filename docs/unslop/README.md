# Unslop research (`docs/unslop/`)

Notes and rulesets that turn “what makes AI UIs look generic” into instructions SplashUI can ship. The research brief lives in [GROKBOT.md](../../GROKBOT.md). Day-to-day component work follows [AGENTS.md](../../AGENTS.md) and [docs/rules.md](../rules.md).

## In this folder today

| File | What it is |
|---|---|
| [mcp-structure-rules.md](./mcp-structure-rules.md) | **Draft** structure and organization ruleset for a future SplashUI MCP: **41 rules** in categories **A–E** (page structure, grouping, flows/overlays, state/layout stability, chrome subtraction), plus sections **F–I** (MCP enforcement schema, mapping to GROKBOT topics, source disagreements, bibliography). |

Individual `docs/unslop/<short-name>.md` notes (GROKBOT template with real before/after links) are **not** written yet. The ruleset marks most items as candidates until those notes exist.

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
| 8 | `subtract-chrome-and-copy` | E1, E2, E4, E5 | Words; colour |
| 9 | `badges-for-exceptions` | B4 | Colour |
| 10 | `plain-copy-real-content` | E6, E8 | Words; real content |
| 11 | `whole-row-clickable` | B5, B6 | Feel |
| 12 | `one-left-edge` | A2, A8, B1 | Spacing and layout |

Topics covered by this backlog: hierarchy, spacing, colour, feel, words, real content, unhappy paths. **Type** (topic 3) is only touched by rule E7 (type scale); it still needs dedicated research.

## How this relates to `docs/rules.md` and the MCP proposal

- **Builds on, does not replace** the five ordered principles and spacing table in [docs/rules.md](../rules.md). Screen-level checks in the ruleset point at tokens, contracts, and `scripts/check-registry.mjs` patterns already in the repo.
- Where external guidance disagrees with SplashUI (spacing steps, 250ms motion cap, weights 400/500 only, no bounce), [mcp-structure-rules.md § H](./mcp-structure-rules.md#h-where-sources-disagree-with-splashui-for-the-maintainers) records the disagreement and **keeps SplashUI’s rule**.
- Section **F** of the ruleset proposes MCP resources, tools, prompts, finding JSON, and a pre-flight sequence for coding agents. Implementation is future work.

## Evidence bar (from GROKBOT.md)

A rule in `mcp-structure-rules.md` is **research input**. A note in `docs/unslop/<short-name>.md` counts toward the “ten strong notes” goal only when it includes a confirmed **before** and **after** link and meets the template in GROKBOT.md.