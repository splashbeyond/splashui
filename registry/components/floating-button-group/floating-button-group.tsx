"use client";

import { createContext, use, type ComponentProps, type ReactNode } from "react";
import { Toolbar } from "radix-ui";
import { Tooltip } from "../tooltip/tooltip";
import styles from "./floating-button-group.module.css";

const join = (...names: (string | undefined)[]) => names.filter(Boolean).join(" ");
const VerticalContext = createContext(false);

export type FloatingButtonGroupProps = Omit<ComponentProps<typeof Toolbar.Root>, "asChild"> & {
  "aria-label": string;
  /** `floating` adds a shadow. Use it only when the group sits on top of content. */
  variant?: "muted" | "floating";
  size?: "sm" | "md";
};

export function FloatingButtonGroup({
  variant = "floating",
  size = "md",
  orientation = "horizontal",
  className,
  ...props
}: FloatingButtonGroupProps) {
  return (
    <VerticalContext value={orientation === "vertical"}>
      <Toolbar.Root
        {...props}
        orientation={orientation}
        className={join(styles.group, className)}
        data-variant={variant}
        data-size={size}
      />
    </VerticalContext>
  );
}

export type FloatingButtonProps = Omit<ComponentProps<typeof Toolbar.Button>, "asChild" | "children"> & {
  label: string;
  icon?: ReactNode;
  /** Shows the label beside the icon instead of in a tooltip. */
  showLabel?: boolean;
  shortcut?: string;
  /** Leave it out for actions. Set it for tools that stay on. */
  pressed?: boolean;
};

export function FloatingButton({
  label,
  icon,
  showLabel = !icon,
  shortcut,
  pressed,
  className,
  ...props
}: FloatingButtonProps) {
  const vertical = use(VerticalContext);
  const button = (
    <Toolbar.Button
      {...props}
      type="button"
      className={join(styles.button, className)}
      aria-label={showLabel ? undefined : label}
      aria-pressed={pressed}
    >
      {icon}
      {showLabel && label}
    </Toolbar.Button>
  );
  if (showLabel) return button;
  return (
    <Tooltip content={label} shortcut={shortcut} side={vertical ? "right" : "top"}>
      {button}
    </Tooltip>
  );
}

export function FloatingButtonSeparator() {
  return <Toolbar.Separator className={styles.separator} />;
}
