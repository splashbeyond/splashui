"use client";

import { useState, type ComponentProps, type KeyboardEvent, type MouseEvent, type PointerEvent, type ReactNode } from "react";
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

/** A quick tap can be over before the eye sees it, so every press shows for at least this long. */
const SHORTEST_PRESS = 90;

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
  onPointerDown,
  onKeyDown,
  children,
  ...props
}: ButtonProps) {
  const Component = asChild ? Slot.Root : "button";
  const name = props["aria-label"];
  const [pressed, setPressed] = useState(false);

  /** Listens on the page, because a menu can open under the pointer and take the release. */
  function press(button: HTMLElement, releases: string[]) {
    const started = performance.now();
    setPressed(true);
    const listening = new AbortController();
    const release = () => {
      listening.abort();
      setTimeout(() => setPressed(false), SHORTEST_PRESS - (performance.now() - started));
    };
    for (const event of releases) document.addEventListener(event, release, { capture: true, signal: listening.signal });
    button.addEventListener("pointerleave", release, { signal: listening.signal });
    button.addEventListener("blur", release, { signal: listening.signal });
  }

  function handlePointerDown(event: PointerEvent<HTMLButtonElement>) {
    onPointerDown?.(event);
    if (event.button === 0) press(event.currentTarget, ["pointerup", "pointercancel"]);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    onKeyDown?.(event);
    if (!event.repeat && (event.key === "Enter" || event.key === " ")) press(event.currentTarget, ["keyup"]);
  }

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
      data-pressed={pressed || undefined}
      aria-label={loading && name ? `${name} ${loadingLabel}` : name}
      aria-busy={loading || props["aria-busy"]}
      aria-disabled={loading || props["aria-disabled"]}
      onClick={handleClick}
      onPointerDown={handlePointerDown}
      onKeyDown={handleKeyDown}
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
