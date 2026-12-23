"use client";

import type { ReactNode } from "react";
import { Tabs as TabsPrimitive } from "radix-ui";
import styles from "./tabs.module.css";

type Tab = { id: string; label: ReactNode; content: ReactNode };

export function Tabs({ tabs, label, aside, framed = false }: { tabs: Tab[]; label: string; aside?: ReactNode; framed?: boolean }) {
  return (
    <TabsPrimitive.Root defaultValue={tabs[0]!.id} className={styles.tabs} data-framed={framed || undefined}>
      <div className={styles.bar}>
        <TabsPrimitive.List aria-label={label} className={styles.list}>
          {tabs.map(({ id, label: name }) => (
            <TabsPrimitive.Trigger key={id} value={id} className={styles.tab}>
              {name}
            </TabsPrimitive.Trigger>
          ))}
        </TabsPrimitive.List>
        {aside}
      </div>
      {tabs.map(({ id, content }) => (
        <TabsPrimitive.Content key={id} value={id} className={styles.content}>
          {content}
        </TabsPrimitive.Content>
      ))}
    </TabsPrimitive.Root>
  );
}
