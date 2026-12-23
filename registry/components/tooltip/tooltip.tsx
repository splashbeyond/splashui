"use client";

import type { ReactNode } from "react";
import { Tooltip as TooltipPrimitive } from "radix-ui";
import styles from "./tooltip.module.css";

export type TooltipProps = {
  /** Text only. Anything people can click belongs in a popover. */
  content: string;
  shortcut?: string;
  side?: "top" | "right" | "bottom" | "left";
  delay?: number;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** One focusable element. */
  children: ReactNode;
};

export function Tooltip({ content, shortcut, side = "top", delay = 400, children, ...state }: TooltipProps) {
  return (
    <TooltipPrimitive.Provider delayDuration={delay}>
      <TooltipPrimitive.Root {...state}>
        <TooltipPrimitive.Trigger asChild>{children}</TooltipPrimitive.Trigger>
        <TooltipPrimitive.Portal>
          <TooltipPrimitive.Content className={styles.tooltip} side={side} sideOffset={6} collisionPadding={8}>
            {content}
            {shortcut && <kbd className={styles.shortcut}>{shortcut}</kbd>}
          </TooltipPrimitive.Content>
        </TooltipPrimitive.Portal>
      </TooltipPrimitive.Root>
    </TooltipPrimitive.Provider>
  );
}
