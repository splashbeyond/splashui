"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent, type ReactNode } from "react";
import { Check } from "lucide-react";
import { Announcement, LabelStack } from "../action-swap/action-swap";
import { Button, type ButtonProps } from "../button/button";
import styles from "./hold-to-confirm.module.css";

export type HoldToConfirmProps = Pick<ButtonProps, "size" | "shape" | "disabled" | "className"> & {
  /** Say that it needs holding, such as "Hold to delete". */
  label: string;
  confirmedLabel?: string;
  /** Screen readers and voice control can't hold, so they press twice instead. */
  pressAgainLabel?: string;
  icon?: ReactNode;
  tone?: "danger" | "neutral";
  duration?: number;
  onConfirm: () => void;
  onHoldChange?: (holding: boolean) => void;
  confirmed?: boolean;
};

export function HoldToConfirm({
  label,
  confirmedLabel = "Done",
  pressAgainLabel = "Press again to confirm",
  icon,
  tone = "danger",
  duration = 1200,
  onConfirm,
  onHoldChange,
  confirmed,
  className,
  disabled,
  ...props
}: HoldToConfirmProps) {
  const [ownConfirmed, setOwnConfirmed] = useState(false);
  const [holding, setHolding] = useState(false);
  const [armed, setArmed] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const done = confirmed ?? ownConfirmed;

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (!armed) return;
    const reset = setTimeout(() => setArmed(false), 5000);
    return () => clearTimeout(reset);
  }, [armed]);

  function finish() {
    setArmed(false);
    setOwnConfirmed(true);
    onConfirm();
  }

  function start() {
    if (disabled || done || holding) return;
    setHolding(true);
    onHoldChange?.(true);
    timer.current = setTimeout(() => {
      stop();
      finish();
    }, duration);
  }

  function stop() {
    clearTimeout(timer.current);
    setHolding(false);
    onHoldChange?.(false);
  }

  const release = () => holding && stop();

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key !== " " && event.key !== "Enter") return;
    event.preventDefault();
    if (!event.repeat) start();
  }

  function handleClick(event: MouseEvent) {
    // Assistive technology sends a click with no pointer behind it.
    if (event.detail !== 0 || done) return;
    if (armed) finish();
    else setArmed(true);
  }

  const active = done ? "done" : armed ? "armed" : "idle";
  return (
    <>
      <Button
        {...props}
        variant={tone === "danger" ? "danger" : "secondary"}
        disabled={disabled}
        className={[styles.hold, className].filter(Boolean).join(" ")}
        style={{ "--hold": `${duration}ms` } as CSSProperties}
        data-holding={holding || undefined}
        aria-disabled={done || undefined}
        onPointerDown={(event) => event.button === 0 && start()}
        onPointerUp={release}
        onPointerLeave={release}
        onPointerCancel={release}
        onContextMenu={(event) => event.preventDefault()}
        onKeyDown={handleKeyDown}
        onKeyUp={release}
        onBlur={release}
        onClick={handleClick}
      >
        <span className={styles.fill} aria-hidden="true" />
        <span className={styles.label}>
          <LabelStack
            active={active}
            faces={[
              { id: "idle", label, icon },
              { id: "armed", label: pressAgainLabel },
              { id: "done", label: confirmedLabel, icon: <Check /> },
            ]}
          />
        </span>
      </Button>
      <Announcement>{active === "done" ? confirmedLabel : active === "armed" ? pressAgainLabel : ""}</Announcement>
    </>
  );
}
