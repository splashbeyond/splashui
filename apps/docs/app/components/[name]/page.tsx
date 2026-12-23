import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight, FileText } from "lucide-react";
import { Button } from "../../../../../registry/components/button/button";
import { components, groups } from "../../../lib/components";
import { readExamples, readSource, readUsage } from "../../../lib/source";
import { Code, Install, Intro, Rows, Section } from "../../../ui/blocks";
import styles from "../../../ui/docs.module.css";
import { Example } from "../../../ui/example";
import { Docs } from "../../../ui/shell";

type Props = { params: Promise<{ name: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => components.map(({ name }) => ({ name }));

const find = (name: string) => components.findIndex((component) => component.name === name);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { title, job } = components[find((await params).name)]!;
  return { title, description: job };
}

export default async function Page({ params }: Props) {
  const { name } = await params;
  const index = find(name);
  const { title, job, notFor, accent, motion, keyboard } = components[index]!;
  const neighbours = [
    { item: components[index - 1], word: "Previous", Icon: ChevronLeft },
    { item: components[index + 1], word: "Next", Icon: ChevronRight },
  ];
  const { default: Preview } = await import(`../../../generated/${name}`);
  const [source, usage, [first, ...others]] = await Promise.all([readSource(name), readUsage(name), readExamples(name)]);
  const keys = Object.entries(keyboard);

  return (
    <Docs
      sections={[
        { id: "install", label: "Install" },
        { id: "usage", label: "Usage" },
        ...(others.length ? [{ id: "examples", label: "Examples" }] : []),
        { id: "something-else", label: "When to use something else" },
        { id: "meaning", label: "What it means" },
        ...(keys.length ? [{ id: "keyboard", label: "Keyboard" }] : []),
        { id: "source", label: "Source" },
      ]}
    >
      <div className={styles.page}>
        <div className={styles.section}>
          <Intro
            title={title}
            crumb={
              <div className={styles.crumbs}>
                <div>
                  <Link href="/components">Components</Link>
                  <span aria-hidden="true">/</span>
                  {groups.find(({ items }) => items.some((item) => item.name === name))!.title}
                </div>
                <div>
                  {index + 1} of {components.length}
                  {neighbours.map(({ item, word, Icon }) =>
                    item ? (
                      <Button key={word} asChild iconOnly size="sm" aria-label={`${word}: ${item.title}`}>
                        <Link href={`/components/${item.name}`}>
                          <Icon />
                        </Link>
                      </Button>
                    ) : null,
                  )}
                </div>
              </div>
            }
          >
            {job}
          </Intro>
          <Example Preview={Preview} {...first!} />
        </div>
        <Section id="install" title="Install" lead={<>New here? <Link href="/docs">Add the registry first</Link>.</>}>
          <Install name={name} />
        </Section>
        <Section id="usage" title="Usage">
          <Code file="example.tsx">{usage}</Code>
        </Section>
        {others.length > 0 && (
          <Section id="examples" title="Examples">
            <div className={styles.examples}>
              {others.map((example) => (
                <div key={example.id} className={styles.example}>
                  <h3>{example.title}</h3>
                  <Example Preview={Preview} {...example} />
                </div>
              ))}
            </div>
          </Section>
        )}
        <Section id="something-else" title="When to use something else">
          <div className={styles.pair}>
            {notFor.map(({ case: when, use }) => {
              const other = components[find(use)];
              return other ? (
                <Link key={when} className={styles.alternative} href={`/components/${use}`}>
                  <strong>
                    {other.title} <ArrowUpRight aria-hidden="true" />
                  </strong>
                  <span>{when}</span>
                </Link>
              ) : (
                <div key={when} className={styles.alternative}>
                  <strong>{use}</strong>
                  <span>{when} (not built yet)</span>
                </div>
              );
            })}
          </div>
        </Section>
        <Section id="meaning" title="What it means">
          <div className={styles.pair}>
            <div className={styles.note}>
              <h3>Colour</h3>
              <p>{accent}</p>
            </div>
            <div className={styles.note}>
              <h3>Motion</h3>
              <p>{motion ? `${motion.explains} With reduced motion: ${motion.reduced}` : "Nothing moves."}</p>
            </div>
          </div>
        </Section>
        {keys.length > 0 && (
          <Section id="keyboard" title="Keyboard">
            <Rows rows={keys.map(([key, action]) => [<kbd key={key}>{key}</kbd>, action])} />
          </Section>
        )}
        <Section id="source" title="Source" lead="This is the file you get. It is yours to change.">
          <Code tall file={`${name}.tsx`}>
            {source}
          </Code>
          <div>
            <Button asChild size="sm" startIcon={<FileText />}>
              <a href={`/components/${name}.md`}>View as Markdown</a>
            </Button>
          </div>
        </Section>
      </div>
    </Docs>
  );
}
