# Contributing

Bug reports, fixes and new components are all welcome. For anything bigger than a fix, open an issue first so we can agree on the job it does.

## Set up

You need Node 22 or newer.

```bash
npm install
npx playwright install chromium webkit
npm run docs:dev
```

The docs run on port 4500. `npm run dev` opens a plain page with every example, on port 4400.

## Change a component

Each one lives in `registry/components/<name>/`:

| File | What it holds |
|---|---|
| `<name>.tsx` | The component |
| `<name>.module.css` | Its styles, using `--splash-*` tokens only |
| `<name>.contract.json` | Its job, its limits, and what its colour and motion mean |
| `<name>.examples.tsx` | Examples, which also appear in the docs |
| `<name>.test.tsx` | Tests |

After a change, run `npm run registry:build` and commit the generated files with it.

## Add a component

1. Say its job in one sentence. If you need "and", it may be two components.
2. Check that nothing here already does it.
3. Read the [design rules](./docs/rules.md).
4. Add its name to `registry/catalogue.json` if it isn't there, and to a group in `apps/docs/lib/components.ts`.

## Before you open a pull request

```bash
npm run check
npm run test:install
```

Then try it yourself: with the keyboard only, in light and dark, with reduced motion on, and at 320px wide. Say in the pull request what you couldn't test.

## Original work only

Send code you wrote. If you adapt something with a compatible license, keep its notice and add it to [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md) in the same pull request. Don't copy paid components or another library's branding or text.

By contributing, you agree that your work is released under the [MIT license](./LICENSE), and to follow the [code of conduct](./CODE_OF_CONDUCT.md).
