# The improvement loop

How the example site in `apps/club` gets better, and how each lesson gets back to everyone who uses the MCP server.

## One round

1. **Pick.** Find the weakest screen and its biggest problem. Use the checker, the pictures and the last review.
2. **Build.** Fix it with only what the MCP server gives you, as a stranger would. If something is missing, that is a fault in the server.
3. **Test.** Light and dark, phone and desktop, with nothing, too much, very long and failed content.
4. **Remove.** Take away anything that isn't helping.
5. **Judge.** Someone who didn't build it compares the new version with the last one from pictures alone, without knowing which is which. If it isn't better, undo it.
6. **Teach.** Put the lesson in the component, the rule, the plan or the checker, so nobody has to learn it twice.

Stop after six rounds, or after two in a row with no real gain.

## Rules for the judge

- They see pictures and the public guides. They never see the code, the reasoning or the builder's opinion.
- Scores use the whole range. 5 is competent and forgettable.
- They name the picture, the place, the fault and a fix.

## Rules for the builder

- Fix the cause before the symptom. If the checker missed something a person can see, improve the checker first.
- Don't defend. If the judge misread the page, other people will too.
- Don't chase the score. A page that passes every check can still be forgettable.
- Save each round's pictures and what was learned in `apps/club/evolution.json`.
