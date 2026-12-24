#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/server";
import { StdioServerTransport } from "@modelcontextprotocol/server/stdio";
import * as z from "zod/v4";
import { checkPage } from "./check-page.mjs";
import { checkSource } from "./check-source.mjs";
import { componentFiles, components, findComponents, guides, installCommand, patterns, ruleGroups, structureRules } from "./knowledge.mjs";

const loop = `Work in this order. It is what makes the result look designed.
1. Read get_rules "craft" and write down the subject, ten true details, one idea, the colours and the real words. Do this before any code.
2. Call plan_screen for each screen.
3. Build with SplashUI components: find_component, then get_component.
4. Call check_screen on the running page. Fix every error. Fix each warning, or write down why it stays.
5. Look at the pictures it returns and answer its questions honestly. Change the weakest part, then check again.
6. Take something away. Stop when two rounds in a row change nothing that matters.`;

const server = new McpServer({ name: "splashui", version: "0.1.0" }, { instructions: `SplashUI helps you build React sites and apps that look like someone designed them.\n\n${loop}` });

const text = (value) => ({ type: "text", text: value });
const names = components.map(({ name }) => name);
const bullets = (items) => items.map((item) => `- ${item}`).join("\n");
const readOnly = { readOnlyHint: true, openWorldHint: false };

server.registerTool(
  "find_component",
  {
    title: "Find a component",
    description: "Finds SplashUI components by the job they do, in plain words. Leave the job out to list them all.",
    inputSchema: z.object({ job: z.string().optional().describe('Such as "confirm deleting a file" or "choose a place from a list"') }),
    annotations: readOnly,
  },
  async ({ job }) => {
    const found = job ? findComponents(job) : components.map(({ name, job: reason }) => ({ name, reason }));
    if (!found.length) return { content: [text(`Nothing matches "${job}". Try the action, such as "choose" or "confirm", or leave the job out to see everything.`)] };
    return { content: [text(`${bullets(found.map(({ name, reason }) => `${name}: ${reason}`))}\n\nCall get_component for how to use one.`)] };
  },
);

server.registerTool(
  "get_component",
  {
    title: "Get a component",
    description: "Returns what a component is for, when to use something else, how to install it, and working examples. Ask for the source only when you need to change it.",
    inputSchema: z.object({ names: z.array(z.enum(names)).min(1).max(6), source: z.boolean().default(false) }),
    annotations: readOnly,
  },
  async ({ names: wanted, source }) => ({
    content: [
      text(`Install: \`${installCommand(wanted)}\`\nImport \`@/components/splashui/foundation.css\` once at the root of the app.`),
      ...wanted.map((name) => {
        const contract = components.find((component) => component.name === name);
        const files = componentFiles(name);
        return text(
          [
            `# ${contract.title}\n\n${contract.job}`,
            `Use something else for:\n${bullets(contract.notFor.map(({ case: when, use }) => `${when}: ${use}${names.includes(use) ? "" : " (not built yet)"}`))}`,
            `Accent: ${contract.accent}\nMotion: ${contract.motion?.explains ?? "Nothing moves."}\nStates to design: ${contract.states.join(", ")}`,
            files.types && `Options:\n\`\`\`ts\n${files.types}\n\`\`\``,
            `Examples:\n\`\`\`tsx\n${files.examples.trim()}\n\`\`\``,
            source && `Source:\n\`\`\`tsx\n${files.source.trim()}\n\`\`\`${files.styles ? `\n\`\`\`css\n${files.styles.trim()}\n\`\`\`` : ""}`,
          ]
            .filter(Boolean)
            .join("\n\n"),
        );
      }),
    ],
  }),
);

server.registerTool(
  "get_rules",
  {
    title: "Get the design rules",
    description: 'Returns design guidance. Start with "craft" (how to give a site its own look), then "core" (hierarchy, spacing, colour, motion). "structure" covers whole screens.',
    inputSchema: z.object({
      topic: z.enum(["craft", "core", "structure"]),
      group: z.enum(Object.keys(ruleGroups)).optional().describe(`For structure: ${Object.entries(ruleGroups).map(([id, name]) => `${id} ${name}`).join(", ")}`),
    }),
    annotations: readOnly,
  },
  async ({ topic, group }) => {
    if (topic !== "structure") return { content: [text(guides[topic])] };
    const rules = structureRules.filter(({ id }) => !group || id.startsWith(group));
    return {
      content: [
        text(
          rules
            .map(({ id, title, rule, slop, craft, exception }) =>
              [`## ${id} ${title}`, group && rule, slop && `Instead of: ${slop}`, craft && `Do: ${craft}`, exception && `Except: ${exception}`].filter(Boolean).join("\n"),
            )
            .join("\n\n"),
        ),
      ],
    };
  },
);

server.registerTool(
  "plan_screen",
  {
    title: "Plan a screen",
    description: "Turns one screen's job into a layout plan: what people see first, regions, spacing, states, components and what to avoid. Use it before building each screen.",
    inputSchema: z.object({
      kind: z.enum(Object.keys(patterns)).describe(Object.entries(patterns).map(([kind, { for: who }]) => `${kind}: ${who}`).join(" ")),
      job: z.string().describe("The screen's one job, in one sentence"),
      primary_action: z.string().optional().describe('The one main action, such as "Join the swim". Leave it out if there is none.'),
      groups: z.array(z.string()).max(8).optional().describe("The groups of content on the screen, most important first"),
    }),
    annotations: readOnly,
  },
  async ({ kind, job, primary_action: primary, groups = [] }) => {
    const pattern = patterns[kind];
    const available = pattern.components.filter((name) => names.includes(name));
    const warnings = [
      / and /.test(job) && 'The job says "and". If those are two jobs, make two screens.',
      groups.length > 5 && `${groups.length} groups is a lot to take in. Which could move a level down?`,
    ].filter(Boolean);
    return {
      content: [
        text(
          [
            `# ${job}`,
            warnings.length && `Check first:\n${bullets(warnings)}`,
            `**Seen first:** ${pattern.first}`,
            `**Primary action:** ${primary ? `${primary}. ` : ""}${pattern.primary}`,
            groups.length && `**Your groups, in order:**\n${groups.map((group, index) => `${index + 1}. ${group}${index === 0 ? " (the largest, with the most space around it)" : ""}`).join("\n")}`,
            `**Regions:**\n${bullets(pattern.regions)}`,
            `**Gaps:**\n${bullets(Object.entries(pattern.gaps).map(([what, gap]) => `${what}: ${gap}`))}\nattached 4px, related 8px, grouped 16px, separate 32px, section 64px, as --splash-gap-*`,
            `**States to build:**\n${bullets(pattern.states)}`,
            `**Components:** ${available.join(", ")}. Use one only if it has a job here.`,
            `**Avoid:**\n${bullets(pattern.avoid)}`,
            `**On a phone:** ${pattern.phone}`,
            "Before you build, finish these sentences:\n- People will remember this screen because...\n- It could not belong to another product because...\n- The first thing I would delete is...",
          ]
            .filter(Boolean)
            .join("\n\n"),
        ),
      ],
    };
  },
);

const questions = `Now look at the pictures. The checker can't judge these, and passing it doesn't make a page good.
1. Hide the name. Could this be any other product?
2. What do you see first? Is it what matters most?
3. Blur it. Can you count the groups?
4. Which part would you show someone?
5. What would you delete first?
Change the weakest answer, then check again.`;

server.registerTool(
  "check_screen",
  {
    title: "Check a screen",
    description: "Opens a running page on desktop and phone, in light and dark, and reports design and accessibility problems with fixes. Returns pictures to judge. Can also check source files in the current project.",
    inputSchema: z.object({
      url: z.string().optional().describe("The address of a running page, such as http://localhost:5173/"),
      paths: z.array(z.string()).optional().describe("Files or folders in this project"),
      pictures: z.boolean().default(true),
    }),
    annotations: { readOnlyHint: true, openWorldHint: true },
  },
  async ({ url, paths, pictures }) => {
    if (!url && !paths?.length) return { isError: true, content: [text("Give a url, paths, or both.")] };
    try {
      const page = url ? await checkPage(url) : { findings: [], pictures: [] };
      const source = paths?.length ? checkSource(paths) : { findings: [], count: 0 };
      const order = { error: 0, warn: 1, review: 2 };
      const findings = [...page.findings, ...source.findings].sort((a, b) => order[a.severity] - order[b.severity]);
      const count = (severity) => findings.filter((finding) => finding.severity === severity).length;
      const checked = [url && "the page at four sizes, in light and dark", paths?.length && `${source.count} files`].filter(Boolean).join(" and ");
      const report = findings.map(({ rule, severity, where, what, fix, views, evidence }) => `- **${severity}** ${rule}: ${what}\n  Where: ${where}${views ? ` (${views.join(", ")})` : ""}${evidence ? `\n  Found: \`${evidence}\`` : ""}\n  Fix: ${fix}`).join("\n");
      return {
        content: [
          text(`Checked ${checked}. ${count("error")} errors, ${count("warn")} warnings, ${count("review")} to review.\n\n${report || "No problems found."}`),
          text("Not checked: menus and dialogs once open, forms with errors, loading, empty lists, very long content, and screen readers. Open those yourself.\nTo keep something on purpose, say why: `data-splashui-ignore=\"A6: these three are truly equal\"`, or `splashui-ignore A3: reason` on the line above in code."),
          ...(url && pictures ? page.pictures.flatMap(({ view, picture }) => [text(view), { type: "image", data: picture.toString("base64"), mimeType: "image/jpeg" }]) : []),
          ...(url ? [text(questions)] : []),
        ],
      };
    } catch (error) {
      return { isError: true, content: [text(`Couldn't finish the check. ${error.message}`)] };
    }
  },
);

server.registerPrompt(
  "build_site",
  {
    title: "Build a site that looks designed",
    description: "Runs the whole process, from finding the subject to the last review.",
    argsSchema: z.object({ brief: z.string().describe("What the site is for, and who will use it") }),
  },
  ({ brief }) => ({ messages: [{ role: "user", content: text(`Build this with SplashUI:\n\n${brief}\n\n${loop}\n\nAt the end, tell me the idea, what you removed, and anything you couldn't check.`) }] }),
);

await server.connect(new StdioServerTransport());
