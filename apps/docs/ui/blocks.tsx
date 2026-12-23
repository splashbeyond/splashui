import type { ComponentProps, ReactNode } from "react";
import { FileCode2, Terminal } from "lucide-react";
import { CopyButton } from "../../../registry/components/copy-button/copy-button";
import styles from "./docs.module.css";
import { Highlight } from "./highlight";
import { Tabs } from "./tabs";

export function Intro({ crumb, title, children }: { crumb?: ReactNode; title: string; children: ReactNode }) {
  return (
    <div className={styles.intro}>
      {crumb}
      <h1>{title}</h1>
      <p className={styles.lead}>{children}</p>
    </div>
  );
}

export function Section({ id, title, lead, children }: { id: string; title: string; lead?: ReactNode; children?: ReactNode }) {
  return (
    <section className={styles.section} aria-labelledby={id}>
      <div className={styles.heading}>
        <h2 id={id}>{title}</h2>
        {lead && <p>{lead}</p>}
      </div>
      {children}
    </section>
  );
}

type CodeProps = { children: string; file: string; label?: string; lang?: ComponentProps<typeof Highlight>["lang"]; tall?: boolean };

export function Code({ children, file, label = `Copy ${file}`, lang, tall }: CodeProps) {
  return (
    <div className={styles.panel}>
      <div className={styles.panelBar}>
        <span>
          {lang === "bash" ? <Terminal aria-hidden="true" /> : <FileCode2 aria-hidden="true" />}
          {file}
        </span>
        <CopyButton iconOnly size="sm" variant="quiet" value={children} label={label} />
      </div>
      <div className={styles.code} data-tall={tall || undefined}>
        <Highlight code={children} lang={lang} />
      </div>
    </div>
  );
}

const runners = { npm: "npx", pnpm: "pnpm dlx", yarn: "yarn dlx", bun: "bunx --bun" };

export function Install({ name }: { name: string }) {
  return (
    <Tabs
      framed
      label="Package manager"
      tabs={Object.entries(runners).map(([id, runner]) => {
        const command = `${runner} shadcn@latest add @splashui/${name}`;
        return {
          id,
          label: id,
          content: (
            <div className={styles.command}>
              <div className={styles.code}>
                <Highlight code={command} lang="bash" />
              </div>
              <CopyButton iconOnly size="sm" variant="quiet" value={command} label="Copy install command" />
            </div>
          ),
        };
      })}
    />
  );
}

export function Rows({ rows }: { rows: [ReactNode, ReactNode][] }) {
  return (
    <dl className={styles.rows}>
      {rows.map(([term, detail], index) => (
        <div key={index}>
          <dt>{term}</dt>
          <dd>{detail}</dd>
        </div>
      ))}
    </dl>
  );
}
