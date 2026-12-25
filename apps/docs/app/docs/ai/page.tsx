import type { Metadata } from "next";
import { Code, Intro, Rows, Section } from "../../../ui/blocks";
import styles from "../../../ui/docs.module.css";
import { Docs } from "../../../ui/shell";

export const metadata: Metadata = {
  title: "Use with AI",
  description: "Give your AI tool the components and the rules for using them.",
};

export default function Page() {
  return (
    <Docs
      sections={[
        { id: "server", label: "Add the server" },
        { id: "rules", label: "Add the rules" },
        { id: "library", label: "Share the library" },
        { id: "prompt", label: "Try a prompt" },
        { id: "review", label: "Check the result" },
      ]}
    >
      <div className={styles.page}>
        <Intro title="Use with AI">
          AI tools tend to add more: more cards, more colours, more motion. These files push the other way.
        </Intro>
        <Section
          id="server"
          title="Add the server"
          lead="The MCP server sets up a project, makes a theme, plans screens and checks the finished page in a real browser."
        >
          <Code file="Terminal" lang="bash">claude mcp add splashui -- npx -y github:splashbeyond/splashui</Code>
          <Rows
            rows={[
              ["start_project", "The exact steps from an empty folder to a working page"],
              ["make_theme", "Turns a few colours into full light and dark themes"],
              ["find_component", "Finds a component by the job it does"],
              ["get_component", "Options, examples and when to use something else"],
              ["get_rules", "How to give a site its own look, the rules it should keep, and motion recipes"],
              ["plan_screen", "What people see first, the gaps, the states and what to avoid"],
              ["check_screen", "Opens your page at four sizes and says what to fix"],
              ["film_click", "Films a click, so you can judge the movement"],
            ]}
          />
        </Section>
        <Section
          id="rules"
          title="Or add the rules"
          lead={<>Without the server, save the rules in your project, then point <code>AGENTS.md</code> or <code>CLAUDE.md</code> at them.</>}
        >
          <Code file="Terminal" lang="bash">curl -o splashui-rules.md https://splashui.dev/rules.md</Code>
        </Section>
        <Section id="library" title="Share the library" lead="These are plain text, so any tool can read them.">
          <Rows
            rows={[
              [<a key="index" href="/llms.txt">llms.txt</a>, "Every component and the job it does"],
              [<a key="full" href="/llms-full.txt">llms-full.txt</a>, "The rules, examples and source in one file"],
              [<a key="rules" href="/rules.md">rules.md</a>, "The design and spacing rules"],
              [<a key="page" href="/components/button.md">components/button.md</a>, "One page for each component"],
            ]}
          />
        </Section>
        <Section id="prompt" title="Try a prompt">
          <Code file="Prompt" lang="text" label="Copy prompt">{`Read splashui-rules.md and https://splashui.dev/llms.txt.
Build a notification settings page with SplashUI.
First, name the one job of the page, its primary action and its groups.
Use the spacing tokens by relationship.`}</Code>
        </Section>
        <Section
          id="review"
          title="Check the result"
          lead="Look at the page yourself. These four questions catch most problems."
        >
          <ul>
            <li>Can you say what the screen is for in one second?</li>
            <li>If you blur it, can you still count the groups?</li>
            <li>If you remove the accent colour, do you lose information?</li>
            <li>If you turn off the motion, is anything harder to follow?</li>
          </ul>
        </Section>
      </div>
    </Docs>
  );
}
