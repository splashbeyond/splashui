import type { ReactNode } from "react";
import styles from "./empty-state.module.css";

export type EmptyStateProps = {
  /** Says why it is empty, such as "No sessions this week". */
  title: string;
  /** Says what will appear here, or how to get it. */
  children?: ReactNode;
  /** The way forward. */
  action?: ReactNode;
  /** Match the heading level around it. */
  headingLevel?: 2 | 3 | 4;
  className?: string;
};

/** Takes the place of the list or table, including its headings. Never show it while loading. */
export function EmptyState({ title, children, action, headingLevel = 2, className }: EmptyStateProps) {
  const Heading = `h${headingLevel}` as const;
  return (
    <div className={[styles.empty, className].filter(Boolean).join(" ")}>
      <div className={styles.text}>
        <Heading className={styles.title}>{title}</Heading>
        {children && <div className={styles.detail}>{children}</div>}
      </div>
      {action}
    </div>
  );
}
