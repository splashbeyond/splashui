"use client";

import type { ComponentProps } from "react";
import { Toggle as TogglePrimitive } from "radix-ui";
import styles from "./toggle.module.css";

export type ToggleProps = Omit<ComponentProps<typeof TogglePrimitive.Root>, "asChild"> & {
  variant?: "quiet" | "outline";
  size?: "sm" | "md" | "lg";
};

/** Keep the label the same in both states. The pressed state says the rest. */
export function Toggle({ variant = "quiet", size = "md", className, ...props }: ToggleProps) {
  return (
    <TogglePrimitive.Root
      {...props}
      className={[styles.toggle, className].filter(Boolean).join(" ")}
      data-variant={variant}
      data-size={size}
    />
  );
}
