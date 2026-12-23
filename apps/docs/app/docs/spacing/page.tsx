import type { Metadata } from "next";
import { Code, Intro, Rows, Section } from "../../../ui/blocks";
import styles from "../../../ui/docs.module.css";
import { Docs } from "../../../ui/shell";
import { SpacingDemo } from "../../../ui/spacing-demo";

export const metadata: Metadata = {
  title: "Spacing",
  description: "How to choose the right space: ask how two things are related.",
};

const scale = [
  ["Attached", 4, "A label and its hint"],
  ["Related", 8, "An icon and its label"],
  ["Grouped", 16, "Rows in one list"],
  ["Separate", 32, "One group and the next"],
  ["Section", 64, "One topic and the next"],
] as const;

export default function Page() {
  return (
    <Docs
      sections={[
        { id: "difference", label: "See the difference" },
        { id: "scale", label: "Five relationships" },
        { id: "rules", label: "Rules that hold it together" },
        { id: "code", label: "In code" },
        { id: "evidence", label: "Why it works" },
      ]}
    >
      <div className={styles.page}>
        <Intro title="Spacing">
          Good spacing isn't a number. It shows how things are related, so ask that first and the number follows.
        </Intro>
        <Section
          id="difference"
          title="See the difference"
          lead="Blur both versions. In the second one you can still count the groups."
        >
          <SpacingDemo />
        </Section>
        <Section
          id="scale"
          title="Five relationships"
          lead="Each step doubles. A difference people have to look for isn't doing its job."
        >
          <div className={styles.scale}>
            {scale.map(([name, size, example]) => (
              <div key={name}>
                <span>{name}</span>
                <span className={styles.bar} style={{ width: size }} />
                <span className={styles.muted}>
                  {size}px. {example}
                </span>
              </div>
            ))}
          </div>
        </Section>
        <Section id="rules" title="Rules that hold it together">
          <ul>
            <li>The parent sets the gap. Components never push their neighbours away.</li>
            <li>Space around a group is at least as large as the space inside it.</li>
            <li>Leave about 12px between buttons people tap.</li>
            <li>Space inside components stays fixed. Only the edge of the page grows with the screen.</li>
            <li>One page container and one left edge. A second container doubles the margin.</li>
            <li>Break the scale only to fix what your eye sees, and leave a comment saying why.</li>
          </ul>
        </Section>
        <Section id="code" title="In code" lead="Nest one container for each relationship.">
          <Code file="settings.css" lang="css">{`.page  { display: grid; gap: var(--splash-gap-section); }
.form  { display: grid; gap: var(--splash-gap-separate); }
.group { display: grid; gap: var(--splash-gap-grouped); }
.title { display: grid; gap: var(--splash-gap-attached); }`}</Code>
        </Section>
        <Section id="evidence" title="Why it works">
          <Rows
            rows={[
              [
                <a key="kubovy" href="https://www.bohrium.com/en/paper-details/on-the-lawfulness-of-grouping-by-proximity/812454929091264514-11891">
                  Kubovy and others, 1998
                </a>,
                "Grouping weakens quickly as relative distance grows. So the ratio between gaps matters more than any single size.",
              ],
              [
                <a key="chaparro" href="https://portfolio.erau.edu/en/publications/reading-online-text-a-comparison-of-four-white-space-layouts/">
                  Chaparro and others, 2004
                </a>,
                "Margins around text affected reading speed and understanding.",
              ],
              [
                <a key="hig" href="https://developer.apple.com/design/human-interface-guidelines/accessibility">
                  Apple Human Interface Guidelines
                </a>,
                "Group with empty space, shapes or lines. Leave about 12 points around controls with a visible edge, and 24 around those without.",
              ],
            ]}
          />
          <p className={styles.muted}>
            The research supports using clear ratios. Doubling, and the exact sizes, are our choice.
          </p>
        </Section>
      </div>
    </Docs>
  );
}
