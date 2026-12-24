"use client";

import { createContext, use, useId, useState, type ComponentProps } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Tabs as TabsPrimitive } from "radix-ui";
import { motionTokens } from "../motion-tokens";
import styles from "./tabs.module.css";

const TabsContext = createContext({ value: "", line: "" });

export type TabsProps = Omit<ComponentProps<typeof TabsPrimitive.Root>, "value" | "defaultValue" | "onValueChange" | "asChild"> & {
  value?: string;
  /** The first tab people see. */
  defaultValue: string;
  onValueChange?: (value: string) => void;
};

export function Tabs({ value, defaultValue, onValueChange, className, ...props }: TabsProps) {
  const [own, setOwn] = useState(defaultValue);
  const current = value ?? own;
  const line = useId();
  return (
    <TabsContext value={{ value: current, line }}>
      <TabsPrimitive.Root
        {...props}
        className={[styles.tabs, className].filter(Boolean).join(" ")}
        value={current}
        onValueChange={(next) => {
          setOwn(next);
          onValueChange?.(next);
        }}
      />
    </TabsContext>
  );
}

export function TabsList({ className, ...props }: Omit<ComponentProps<typeof TabsPrimitive.List>, "asChild"> & { "aria-label": string }) {
  return <TabsPrimitive.List {...props} className={[styles.list, className].filter(Boolean).join(" ")} />;
}

export function Tab({ className, children, value, ...props }: Omit<ComponentProps<typeof TabsPrimitive.Trigger>, "asChild">) {
  const tabs = use(TabsContext);
  const reduced = useReducedMotion();
  return (
    <TabsPrimitive.Trigger {...props} value={value} className={[styles.tab, className].filter(Boolean).join(" ")}>
      {children}
      {tabs.value === value && (
        <motion.span
          className={styles.line}
          layoutId={tabs.line}
          transition={reduced ? { duration: 0 } : { duration: motionTokens.duration.standard, ease: motionTokens.ease.out }}
        />
      )}
    </TabsPrimitive.Trigger>
  );
}

export function TabPanel({ className, ...props }: Omit<ComponentProps<typeof TabsPrimitive.Content>, "asChild">) {
  return <TabsPrimitive.Content {...props} className={[styles.panel, className].filter(Boolean).join(" ")} />;
}
