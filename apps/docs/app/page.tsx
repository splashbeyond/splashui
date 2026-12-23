import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { Button } from "../../../registry/components/button/button";
import { components, groups } from "../lib/components";
import { Code, Install } from "../ui/blocks";
import { AccentPicker, Gallery } from "../ui/home-parts";
import { HomeStage } from "../ui/home-stage";
import styles from "../ui/home.module.css";
import { TestButton } from "../ui/test-button";
import { Workspace } from "../ui/workspace";

const pick = ({ name, title, job }: (typeof components)[number]) => ({ name, title, job });
const featured = ["swipe-actions", "action-swap", "floating-button-group", "reactions", "confirm-morph", "switch", "user-menu", "icon-morph", "split-button"];

const tabs = [
  {
    id: "featured",
    title: "Featured",
    count: featured.length,
    items: featured.map((name) => pick(components.find((component) => component.name === name)!)),
  },
  ...groups.map(({ id, title, items }) => ({ id, title, count: items.length, items: items.map(pick) })),
];

const questions = [
  ["Do I own the code?", "Yes. The command copies the source into your project. There is no package to stay in step with, so change whatever you like."],
  ["Will it match my brand?", "Change four accent tokens for each theme and every component follows. Sizes, corners and spacing are tokens too."],
  ["Does it work with my other shadcn components?", "They can live side by side. Ours install in their own folder, and every token starts with --splash, so names don't clash."],
  ["What happens when someone prefers less motion?", "Movement is removed and the result appears straight away. Each component page says exactly what changes."],
  ["Is it finished?", "Not yet. Everything here is a preview, and details may change before version 1."],
] as const;

function Ripples() {
  return (
    <svg viewBox="0 0 1800 640" aria-hidden="true">
      {Array.from({ length: 13 }, (_, i) => (
        <ellipse key={i} cx="900" cy="420" rx={90 + i * 42 + i * i * 5} ry={24 + i * 14 + i * i * 2.4} opacity={0.42 - i * 0.03} />
      ))}
    </svg>
  );
}

export default function Page() {
  return (
    <main className={styles.home}>
      <section className={`${styles.water} ${styles.hero}`}>
        <Ripples />
        <div className={styles.words}>
          <div className={styles.pitch}>
            <h1>Clear before clever.</h1>
            <p>React components that each do one job, and show you the rules they follow. The code is yours to keep.</p>
          </div>
          <div className={styles.links}>
            <Button asChild variant="primary" size="lg">
              <Link href="/components">Browse components</Link>
            </Button>
            <Button asChild size="lg">
              <Link href="/docs">Get started</Link>
            </Button>
          </div>
        </div>
        <div className={styles.work}>
          <Workspace />
        </div>
      </section>

      {/* Temporary, until the press feels right and moves into the library. */}
      <section className={`${styles.wrap} ${styles.block}`}>
        <div className={styles.head}>
          <h2>The test button</h2>
        </div>
        <TestButton />
      </section>

      <section className={`${styles.wrap} ${styles.block}`}>
        <div className={styles.head}>
          <h2>Try them right here</h2>
          <Button asChild endIcon={<ArrowRight />}>
            <Link href="/components">All {components.length} components</Link>
          </Button>
        </div>
        <Gallery groups={tabs} />
      </section>

      <section className={`${styles.wrap} ${styles.block}`}>
        <div className={styles.head}>
          <h2>The rules are part of the product</h2>
          <Button asChild endIcon={<ArrowRight />}>
            <Link href="/docs/spacing">Read about spacing</Link>
          </Button>
        </div>
        <div className={styles.bento}>
          <article className={styles.tile} data-wide>
            <div className={styles.bare}>
              <HomeStage />
            </div>
            <div className={styles.tileText}>
              <h3>See the space between things</h3>
              <p>Turn on Show spacing for any example. The numbers are measured from the page, not drawn by hand.</p>
            </div>
          </article>
          <article className={styles.tile}>
            <div>
              <AccentPicker />
            </div>
            <div className={styles.tileText}>
              <h3>One accent, everywhere</h3>
              <p>Pick a colour and watch this whole site follow.</p>
            </div>
          </article>
          <article className={styles.tile}>
            <div className={styles.corner}>
              <i />
              <i />
              <div className={styles.key}>
                <span>Plain corner</span>
                <span>Ours</span>
              </div>
            </div>
            <div className={styles.tileText}>
              <h3>Corners that ease in</h3>
              <p>A continuous curve, close to a Mac window. Older browsers get a plain one.</p>
            </div>
          </article>
          <article className={styles.tile} data-wide>
            <div className={styles.files}>
              <Code file="Prompt" lang="text" label="Copy prompt">{`Read splashui.dev/rules.md and splashui.dev/llms.txt.
Build a notification settings page with SplashUI.
Name the page's one job and its groups first.
Then choose each gap by relationship.`}</Code>
            </div>
            <div className={styles.tileText}>
              <h3>Your AI tool can read the rules too</h3>
              <p>
                Every component, example and rule is also plain text. <Link href="/docs/ai">Set it up</Link>
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className={`${styles.wrap} ${styles.split}`}>
        <div className={styles.aside}>
          <div>
            <h2>In your project in one command</h2>
            <p>It works with the shadcn CLI. You get the source, the tokens and anything the component is built from.</p>
          </div>
          <Button asChild>
            <Link href="/docs">Follow the setup</Link>
          </Button>
        </div>
        <div className={styles.block} style={{ gap: "var(--splash-space-3)" }}>
          <Install name="button" />
          <Code file="save.tsx">{`import { Button } from "@/components/splashui/button/button";

export function Save() {
  return <Button variant="primary">Save changes</Button>;
}`}</Code>
        </div>
      </section>

      <section className={`${styles.wrap} ${styles.split}`}>
        <div className={styles.aside}>
          <div>
            <h2>Before you start</h2>
            <p>Ownership, branding, motion and what's still to come.</p>
          </div>
        </div>
        <div className={styles.faq}>
          {questions.map(([question, answer], index) => (
            <details key={question} name="questions" open={index === 0}>
              <summary>
                {question} <Plus aria-hidden="true" />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <div className={styles.wrap}>
        <section className={`${styles.water} ${styles.close}`}>
          <Ripples />
          <h2>Start with one button</h2>
          <Button asChild size="lg">
            <Link href="/docs">Get started</Link>
          </Button>
        </section>
      </div>
    </main>
  );
}
