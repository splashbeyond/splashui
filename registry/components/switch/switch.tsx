"use client";

import type { ComponentProps, MouseEvent } from "react";
import { Switch as SwitchPrimitive } from "radix-ui";
import styles from "./switch.module.css";

export type SwitchProps = Omit<ComponentProps<typeof SwitchPrimitive.Root>, "asChild" | "children"> & {
  /** The change is being saved. Blocks presses but keeps focus. */
  loading?: boolean;
};

/** Needs a name: wrap it in a `label`, point a `label` at its `id`, or set `aria-label`. */
export function Switch({ loading = false, className, onClick, ...props }: SwitchProps) {
  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (loading) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  }

  return (
    <SwitchPrimitive.Root
      {...props}
      className={[styles.switch, className].filter(Boolean).join(" ")}
      data-loading={loading || undefined}
      aria-busy={loading || props["aria-busy"]}
      aria-disabled={loading || props["aria-disabled"]}
      onClick={handleClick}
    >
      <SwitchPrimitive.Thumb className={styles.thumb} />
    </SwitchPrimitive.Root>
  );
}
