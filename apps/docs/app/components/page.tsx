import type { Metadata } from "next";
import { components, groups } from "../../lib/components";
import { Intro } from "../../ui/blocks";
import styles from "../../ui/docs.module.css";
import { PreviewGrid } from "../../ui/preview-card";
import { Docs } from "../../ui/shell";

export const metadata: Metadata = { title: "Components", description: "Find a component by the job it does." };

export default function Page() {
  return (
    <Docs>
      <div className={styles.page}>
        <Intro title="Components">Find a component by the job it does. All {components.length} are live, so try them here.</Intro>
        {groups.map(({ id, title, items }) => (
          <section key={id} className={styles.section} aria-labelledby={id}>
            <h2 id={id}>{title}</h2>
            <PreviewGrid items={items.map(({ name, title: label, job }) => ({ name, title: label, job }))} />
          </section>
        ))}
      </div>
    </Docs>
  );
}
