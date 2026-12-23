<p align="center">
  <picture><source media="(prefers-color-scheme: dark)" srcset="./.github/assets/banner-dark.png"><img alt="SplashUI. Clear before clever. React components that each do one job, shown in a small poster editor." src="./.github/assets/banner-light.png" width="100%"></picture>
</p>

<p align="center">
  <a href="./LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-171717?style=flat-square"></a>
  <a href="#components"><img alt="25 components" src="https://img.shields.io/badge/components-25-1d4ed8?style=flat-square"></a>
  <img alt="React 19" src="https://img.shields.io/badge/React-19-171717?style=flat-square">
  <img alt="Status: preview" src="https://img.shields.io/badge/status-preview-171717?style=flat-square">
</p>

<p align="center">
  <a href="#install"><b>Install</b></a> &nbsp;·&nbsp;
  <a href="#components"><b>Components</b></a> &nbsp;·&nbsp;
  <a href="./docs/rules.md"><b>Design rules</b></a> &nbsp;·&nbsp;
  <a href="./CONTRIBUTING.md"><b>Contribute</b></a>
</p>

# SplashUI

React components that each do one job, use colour only when it means something, and move only to explain a change. The source goes into your project, so it is yours to edit.

- **Every component explains itself.** A [contract](./registry/contract.schema.json) says what it is for, when to use something else, and what its colour and motion mean.
- **The rules are checked.** A script fails the build for raw colours, off-scale spacing and slow motion.
- **Quiet by default.** Buttons are neutral until you choose the one that matters.
- **Spacing you can see.** The docs measure the gaps in every example and draw them on screen.
- **Built to be accessible.** Tested by keyboard and with axe, in light and dark, with a reduced motion version of every movement.
- **Plain CSS modules.** Works in Next.js and Vite. Tailwind is optional.

> [!NOTE]
> SplashUI is in preview. Details may change before version 1.

## Showcase

<table>
<tr>
<td width="50%" valign="top">
<a href="./registry/components/swipe-actions"><picture><source media="(prefers-color-scheme: dark)" srcset="./.github/assets/swipe-actions-dark.png"><img alt="Swipe actions" src="./.github/assets/swipe-actions-light.png" width="100%"></picture></a>
<br><b>Swipe actions</b><br>
<sub>Swipe a row to act on it, or use its menu.</sub>
</td>
<td width="50%" valign="top">
<a href="./registry/components/floating-button-group"><picture><source media="(prefers-color-scheme: dark)" srcset="./.github/assets/floating-button-group-dark.png"><img alt="Floating button group" src="./.github/assets/floating-button-group-light.png" width="100%"></picture></a>
<br><b>Floating button group</b><br>
<sub>Keeps tools close to the work.</sub>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="./registry/components/action-swap"><picture><source media="(prefers-color-scheme: dark)" srcset="./.github/assets/action-swap-dark.png"><img alt="Action swap" src="./.github/assets/action-swap-light.png" width="100%"></picture></a>
<br><b>Action swap</b><br>
<sub>One button that switches between two opposites.</sub>
</td>
<td width="50%" valign="top">
<a href="./registry/components/reactions"><picture><source media="(prefers-color-scheme: dark)" srcset="./.github/assets/reactions-dark.png"><img alt="Reactions" src="./.github/assets/reactions-light.png" width="100%"></picture></a>
<br><b>Reactions</b><br>
<sub>A quick answer to a post or comment.</sub>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="./registry/components/confirm-morph"><picture><source media="(prefers-color-scheme: dark)" srcset="./.github/assets/confirm-morph-dark.png"><img alt="Confirm morph" src="./.github/assets/confirm-morph-light.png" width="100%"></picture></a>
<br><b>Confirm morph</b><br>
<sub>Asks "are you sure?" without opening a dialog.</sub>
</td>
<td width="50%" valign="top">
<a href="./registry/components/icon-morph"><picture><source media="(prefers-color-scheme: dark)" srcset="./.github/assets/icon-morph-dark.png"><img alt="Icon morph" src="./.github/assets/icon-morph-light.png" width="100%"></picture></a>
<br><b>Icon morph</b><br>
<sub>Icons that show a change of state.</sub>
</td>
</tr>
</table>

## Install

You need React 19, TypeScript and a `components.json`. If you don't have one, run `npx shadcn@latest init`.

```bash
npx shadcn@latest add splashbeyond/splashui/button
```

Import the tokens once, at the root of your app:

```tsx
import "@/components/splashui/foundation.css";
```

Then use it:

```tsx
import { Button } from "@/components/splashui/button/button";

<Button variant="primary">Save changes</Button>
```

To match your brand, change the accent tokens in `foundation.css`. For dark mode, set `data-theme="dark"` on the `html` element.

## Components

| Group | Components |
|---|---|
| Actions | `button` `button-group` `split-button` `action-button` `action-swap` `copy-button` `floating-button-group` |
| Careful actions | `confirm-morph` `hold-to-confirm` `swipe-actions` `dialog` |
| Menus | `dropdown-menu` `context-menu` `user-menu` |
| Choices | `switch` `toggle` `toggle-group` `theme-switch` `theme-switch-rise` `theme-switch-split` |
| Feedback | `reactions` `icon-morph` `tooltip` `spinner` `avatar` |

## Use with AI

Copy [`docs/rules.md`](./docs/rules.md) into your project and point your `AGENTS.md` or `CLAUDE.md` at it. It covers hierarchy, colour, motion and how to choose a gap.

## Run the docs

```bash
git clone https://github.com/splashbeyond/splashui.git
cd splashui
npm install
npm run docs:dev
```

Open http://localhost:4500 to try every component. [CONTRIBUTING.md](./CONTRIBUTING.md) covers the tests and how to add a component.

## License

[MIT](./LICENSE). SplashUI is an independent project. It uses the shadcn CLI, and isn't affiliated with or endorsed by shadcn.
