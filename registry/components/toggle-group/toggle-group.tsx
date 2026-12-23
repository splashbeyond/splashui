"use client";

import { createContext, use, type ComponentProps } from "react";
import { ToggleGroup as ToggleGroupPrimitive } from "radix-ui";
import type { ToggleProps } from "../toggle/toggle";
import toggleStyles from "../toggle/toggle.module.css";
import styles from "./toggle-group.module.css";

type Look = Pick<ToggleProps, "variant" | "size">;
const LookContext = createContext<Look>({});

export type ToggleGroupProps = ComponentProps<typeof ToggleGroupPrimitive.Root> &
  Look & {
    "aria-label": string;
    /** Joins the options into one shape. Turn it off to space them apart. */
    joined?: boolean;
  };

export function ToggleGroup({
  variant = "outline",
  size = "md",
  joined = true,
  orientation = "horizontal",
  className,
  ...props
}: ToggleGroupProps) {
  return (
    <LookContext value={{ variant, size }}>
      <ToggleGroupPrimitive.Root
        {...(props as ComponentProps<typeof ToggleGroupPrimitive.Root>)}
        orientation={orientation}
        className={[styles.group, className].filter(Boolean).join(" ")}
        data-orientation={orientation}
        data-joined={joined || undefined}
      />
    </LookContext>
  );
}

export function ToggleGroupItem({
  className,
  ...props
}: Omit<ComponentProps<typeof ToggleGroupPrimitive.Item>, "asChild">) {
  const { variant, size } = use(LookContext);
  return (
    <ToggleGroupPrimitive.Item
      {...props}
      className={[toggleStyles.toggle, className].filter(Boolean).join(" ")}
      data-variant={variant}
      data-size={size}
    />
  );
}
