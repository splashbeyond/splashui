# Working on SplashUI

You are helping build SplashUI, a quiet React component library.
Read docs/rules.md before making changes.

Principles, in order:
1. One job per screen. One primary action per view.
2. Create hierarchy with space before borders, colour or bold.
3. One accent, only for act, selected or focused.
4. Motion must explain origin, change, response or progress.
5. Every click feels intentional. The more an action matters, the more the user feels it.
Accessibility overrides all of these.

Before you code:
- State the component's job in one sentence.
- Name what it is not for, and what to use instead.
- Reuse existing components and tokens.

While you code:
- Use tokens only. No raw colours or one-off spacing.
- Use weights 400 and 500 only.
- Keep core motion at or under 250ms with no bounce.
- Add a reduced motion version.
- Cover hover, focus, disabled, loading, empty and error where relevant.
- Write original code. If you adapt third-party code, add the notice.
- Never copy Arc's branding, text or Pro items.

Before you finish:
- Run types, lint, checker, tests and registry validation.
- Test by keyboard, in both themes, and at 320px wide.
- Remove anything the job doesn't need.
- Report what you couldn't test. Never claim a check you didn't run.

## Commands

- `npm run dev`: playground with every example
- `npm run registry:build`: regenerate `registry.json` and `public/r` after changing a component or contract
- `npm run club:dev`: the example site, on port 4600
- `npm run mcp`: the MCP server
- `npm run check`: types, lint, registry, unit and browser tests
- `npm run test:install`: install into fresh Next.js and Vite projects

## Where things live

- `mcp/` is the MCP server. It reads the contracts, examples and `docs/`, so changing those changes what it teaches.
- `apps/club` is the example site. `docs/loop.md` says how it improves.
- `registry/catalogue.json` lists every component we plan to have. A contract can point to one that isn't built yet.
- `project.json` holds the name, repo and domain. Change them there, never in generated files.
- `registry/components/<name>/` holds a component, its styles, contract, examples and test.
- npm and registry dependencies are read from each component's imports. Don't list them by hand.
