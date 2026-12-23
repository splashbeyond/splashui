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
          id="rules"
          title="Add the rules"
          lead={<>Save the rules in your project, then point <code>AGENTS.md</code> or <code>CLAUDE.md</code> at them.</>}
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
