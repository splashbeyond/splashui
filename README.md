<p align="center">
  <picture><source media="(prefers-color-scheme: dark)" srcset="./.github/assets/banner-dark.png"><img alt="SplashUI. Clear before clever. React components that each do one job, shown in a small poster editor." src="./.github/assets/banner-light.png" width="100%"></picture>
</p>

<p align="center">
  <a href="./LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-171717?style=flat-square"></a>
  <a href="#components"><img alt="36 components" src="https://img.shields.io/badge/components-36-1d4ed8?style=flat-square"></a>
  <img alt="React 19" src="https://img.shields.io/badge/React-19-171717?style=flat-square">
  <img alt="MCP server: version 1" src="https://img.shields.io/badge/MCP_server-v1-171717?style=flat-square">
</p>

<p align="center">
  <a href="#use-with-ai"><b>Use with AI</b></a> &nbsp;·&nbsp;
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
> The MCP server is version 1. The components are still in preview, so their details may change.

## Use with AI

Connect the SplashUI server to your AI tool, then ask for a landing page or a product screen. It gives the AI components, themes, plans and design rules. It also opens the finished page in a real browser and says what to fix.

For Claude Code:

```bash
claude mcp add splashui -- npx -y github:splashbeyond/splashui
```

For Cursor, Claude Desktop and most other tools, add this to the MCP settings:

```json
{
  "mcpServers": {
    "splashui": { "command": "npx", "args": ["-y", "github:splashbeyond/splashui"] }
  }
}
```

Then ask:

> Use splashui to build a landing page for my product. It does **what it does**, for **who it's for**.

| Tool | What it does |
|---|---|
| `start_project` | The exact steps from an empty folder to a working page |
| `make_theme` | Turns a few colours into full light and dark themes that people can read |
| `plan_screen` | What people see first, the regions, the gaps, the states and what to avoid |
| `find_component` | Finds a component by the job it does |
| `get_component` | Options, examples, when to use something else, and how to install |
| `get_rules` | How to give a site its own look, plus spacing, structure and motion recipes |
| `check_screen` | Opens your page on desktop and phone, in light and dark, and says what to fix |
| `film_click` | Films a click and returns the frames, so jumps and flashes can't hide |

You need Node 22 or later. The two checking tools also need Chrome, Edge or Playwright's Chromium. They run on your computer and only open the address you give them. They find careless design. They can't tell you whether a page is good, so they hand back pictures and questions too.

[`apps/roy`](./apps/roy) is a landing page in white, black and seven colours that each mean something. Run `npm run roy:dev` and open http://localhost:4700.

[`apps/club`](./apps/club) is a whole site. Run `npm run club:dev` and open http://localhost:4600. Its [evolution page](http://localhost:4600/evolution) shows every round and what we learned.

Without the server, copy [`docs/rules.md`](./docs/rules.md) into your project and point your `AGENTS.md` or `CLAUDE.md` at it.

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
| Careful actions | `confirm-morph` `hold-to-confirm` `swipe-actions` |
| Forms | `form-field` `input` `textarea` `select` |
| Layers | `dialog` `drawer` `popover` `toast` |
| Menus | `dropdown-menu` `context-menu` `user-menu` |
| Choices | `switch` `tabs` `toggle` `toggle-group` `theme-switch` `theme-switch-rise` `theme-switch-split` |
| Feedback | `reactions` `icon-morph` `tooltip` `spinner` `progress` `skeleton` `empty-state` `avatar` |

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
