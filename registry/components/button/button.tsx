"use client";

import type { ComponentProps, MouseEvent, ReactNode } from "react";
import { Slot } from "radix-ui";
import { Spinner } from "../spinner/spinner";
import styles from "./button.module.css";

type BaseProps = ComponentProps<"button"> & {
  /** Use `primary` once per view. The default is deliberately quiet. */
  variant?: "primary" | "secondary" | "soft" | "quiet" | "danger" | "link";
  size?: "xs" | "sm" | "md" | "lg";
  shape?: "rounded" | "capsule";
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  /** Blocks presses but keeps focus, so keyboard users don't lose their place. */
  loading?: boolean;
  loadingLabel?: string;
  /** Style the child element instead, such as a link. */
  asChild?: boolean;
};

/** An icon-only button has to say its name. */
export type ButtonProps = BaseProps & ({ iconOnly?: false } | { iconOnly: true; "aria-label": string });

export function Button({
  variant = "secondary",
  size = "md",
  shape = "rounded",
  startIcon,
  endIcon,
  iconOnly = false,
  loading = false,
  loadingLabel = "Loading",
  asChild = false,
  type,
  className,
  onClick,
  children,
  ...props
}: ButtonProps) {
  const Component = asChild ? Slot.Root : "button";
  const name = props["aria-label"];

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (loading) {
      // Also stops a submit button from sending its form twice.
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    onClick?.(event);
  }

  return (
    <Component
      {...props}
      type={asChild ? type : (type ?? "button")}
      className={[styles.button, className].filter(Boolean).join(" ")}
      data-variant={variant}
      data-size={size}
      data-shape={shape}
      data-icon-only={iconOnly || undefined}
      data-loading={loading || undefined}
      aria-label={loading && name ? `${name} ${loadingLabel}` : name}
      aria-busy={loading || props["aria-busy"]}
      aria-disabled={loading || props["aria-disabled"]}
      onClick={handleClick}
    >
      {startIcon && <span className={styles.icon}>{startIcon}</span>}
      <Slot.Slottable>{children}</Slot.Slottable>
      {endIcon && <span className={styles.icon}>{endIcon}</span>}
      {/* Keeps the label and the status apart in the accessible name. */}
      {loading && " "}
      {loading && (
        <span className={styles.status}>
          <Spinner />
          <span className={styles.srOnly}>{loadingLabel}</span>
        </span>
      )}
    </Component>
  );
}
