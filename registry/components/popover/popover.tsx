"use client";

import type { ComponentProps } from "react";
import { Popover as PopoverPrimitive } from "radix-ui";
import styles from "./popover.module.css";

export const Popover = PopoverPrimitive.Root;

/** Wraps your own button. */
export function PopoverTrigger(props: Omit<ComponentProps<typeof PopoverPrimitive.Trigger>, "asChild">) {
  return <PopoverPrimitive.Trigger {...props} asChild />;
}

/** Wraps your own button. */
export function PopoverClose(props: Omit<ComponentProps<typeof PopoverPrimitive.Close>, "asChild">) {
  return <PopoverPrimitive.Close {...props} asChild />;
}

export type PopoverContentProps = Omit<ComponentProps<typeof PopoverPrimitive.Content>, "asChild"> & {
  /** Says what the controls are for. */
  "aria-label": string;
};

export function PopoverContent({ className, ...props }: PopoverContentProps) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        sideOffset={6}
        collisionPadding={8}
        {...props}
        className={[styles.popover, className].filter(Boolean).join(" ")}
      />
    </PopoverPrimitive.Portal>
  );
}
