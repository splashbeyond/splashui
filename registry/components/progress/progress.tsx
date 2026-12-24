"use client";

import type { ReactNode } from "react";
import { Progress as ProgressPrimitive } from "radix-ui";
import styles from "./progress.module.css";

export type ProgressProps = {
  label: ReactNode;
  value: number;
  max?: number;
  /** How the amount is written, such as "9 of 12 places". */
  valueText?: string;
  className?: string;
};

export function Progress({ label, value, max = 100, valueText, className }: ProgressProps) {
  const shown = Math.min(Math.max(value, 0), max);
  const text = valueText ?? `${Math.round((shown / max) * 100)}%`;
  return (
    <div className={[styles.progress, className].filter(Boolean).join(" ")}>
      <div className={styles.text}>
        <span>{label}</span>
        <span className={styles.value}>{text}</span>
      </div>
      <ProgressPrimitive.Root
        className={styles.track}
        value={shown}
        max={max}
        getValueLabel={() => text}
        aria-label={typeof label === "string" ? label : text}
      >
        <ProgressPrimitive.Indicator className={styles.bar} style={{ scale: `${shown / max} 1` }} />
      </ProgressPrimitive.Root>
    </div>
  );
}
