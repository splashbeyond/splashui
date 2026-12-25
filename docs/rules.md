# SplashUI design rules

Follow these in order. Accessibility overrides all of them.

1. **One job per screen.** One primary button in each view. The heading names the job.
2. **Hierarchy from space.** Use space before borders, colour or bold. Never put a card in a card.
3. **One accent.** Colour means act, selected or focused. Status colours are only for status. Reactions are the exception: a chosen heart is red and a chosen thumb is blue, because people already know them.
4. **Motion that explains.** It shows origin, change, response or progress, in 250ms or less, with no bounce. A drawing that appears once, such as a chart, may take up to 750ms if nothing waits for it.
5. **Every click feels intentional.** Each press gets an answer the moment it happens. The more an action matters, the more you feel it.

## Spacing

Ask how two things are related, then use that gap. Each step doubles.

| Relationship | Token | Size | Example |
|---|---|---:|---|
| Attached | `--splash-gap-attached` | 4px | A label and its hint |
| Related | `--splash-gap-related` | 8px | An icon and its label, a heading and its text |
| Grouped | `--splash-gap-grouped` | 16px | Rows in one list, fields in one group |
| Separate | `--splash-gap-separate` | 32px | One group and the next |
| Section | `--splash-gap-section` | 64px | One topic on a page and the next |

- The parent sets the gap. A component never sets its own outer margin.
- Space around a group is at least as large as the space inside it.
- Leave about 12px between buttons people tap.
- Space inside components stays fixed. Only the page gutter grows with the screen.
- Line everything up on one left edge, inside one page container.
- Keep reading text near 65 characters a line.
- To check a screen, blur it. If you can't count the groups, change the space.

## Building

- Use the `--splash-*` tokens only. No raw colours or one-off spacing.
- Use weights 400 and 500.
- Pair every corner radius except full with `corner-shape: var(--splash-corner)`.
- Give every icon-only button a name.
- Support reduced motion, both themes, and screens 320px wide.
