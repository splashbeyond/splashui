"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Check } from "lucide-react";
import { Announcement } from "../action-swap/action-swap";
import { Button, type ButtonProps } from "../button/button";
import { HoldToConfirm } from "../hold-to-confirm/hold-to-confirm";
import { Spinner } from "../spinner/spinner";
import styles from "./confirm-morph.module.css";

export type ConfirmPhase = "idle" | "confirming" | "pending" | "done" | "error";

export type ConfirmMorphProps = Pick<ButtonProps, "size" | "disabled" | "className"> & {
  label: string;
  icon?: ReactNode;
  /** The question, such as "Delete 3 files?". */
  prompt: string;
  confirmLabel: string;
  cancelLabel?: string;
  pendingLabel: string;
  doneLabel: string;
  errorLabel?: string;
  retryLabel?: string;
  undoLabel?: string;
  tone?: "danger" | "neutral";
  /** `countdown` runs by itself unless it is cancelled. Give people enough time to react. */
  mode?: "press" | "hold" | "countdown";
  /** Seconds, for `countdown`. */
  countdown?: number;
  onConfirm: () => unknown;
  /** Adds an undo button to the result. */
  onUndo?: () => unknown;
  onCancel?: () => void;
  /** How long the result stays. Use 0 to keep it. */
  resetAfterMs?: number;
  phase?: ConfirmPhase;
  defaultPhase?: ConfirmPhase;
  onPhaseChange?: (phase: ConfirmPhase) => void;
};

export function ConfirmMorph({
  label,
  icon,
  prompt,
  confirmLabel,
  cancelLabel = "Cancel",
  pendingLabel,
  doneLabel,
  errorLabel = "Couldn't finish",
  retryLabel = "Try again",
  undoLabel = "Undo",
  tone = "danger",
  mode = "press",
  countdown = 5,
  onConfirm,
  onUndo,
  onCancel,
  resetAfterMs = 5000,
  phase: controlled,
  defaultPhase = "idle",
  onPhaseChange,
  size = "md",
  disabled,
  className,
}: ConfirmMorphProps) {
  const [own, setOwn] = useState(defaultPhase);
  const [seconds, setSeconds] = useState(countdown);
  const root = useRef<HTMLSpanElement>(null);
  const phase = controlled ?? own;
  const previous = useRef(phase);

  function go(next: ConfirmPhase) {
    setOwn(next);
    onPhaseChange?.(next);
  }

  async function run(action: () => unknown, after: ConfirmPhase) {
    go("pending");
    try {
      await action();
      go(after);
    } catch {
      go("error");
    }
  }

  const confirm = () => run(onConfirm, "done");
  const cancel = () => {
    go("idle");
    onCancel?.();
  };

  const latest = useRef({ confirm, go });
  useEffect(() => {
    latest.current = { confirm, go };
  });

  // The pressed button has just been replaced, so hand focus to what took its place.
  useEffect(() => {
    if (previous.current === phase) return;
    previous.current = phase;
    const active = document.activeElement;
    const elsewhere = active && active !== document.body && !root.current?.contains(active);
    if (!elsewhere) (root.current?.querySelector("button") ?? root.current)?.focus();
  }, [phase]);

  useEffect(() => {
    if (phase !== "done" || !resetAfterMs) return;
    const timer = setTimeout(() => latest.current.go("idle"), resetAfterMs);
    return () => clearTimeout(timer);
  }, [phase, resetAfterMs]);

  useEffect(() => {
    if (phase !== "confirming" || mode !== "countdown") return;
    const ends = Date.now() + countdown * 1000;
    setSeconds(countdown);
    const timer = setInterval(() => {
      const left = Math.ceil((ends - Date.now()) / 1000);
      setSeconds(Math.max(0, left));
      if (left <= 0) {
        clearInterval(timer);
        void latest.current.confirm();
      }
    }, 200);
    return () => clearInterval(timer);
  }, [phase, mode, countdown]);

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key !== "Escape" || phase !== "confirming") return;
    event.stopPropagation();
    cancel();
  }

  const strong = tone === "danger" ? "danger" : "primary";
  const spoken = { idle: "", confirming: prompt, pending: pendingLabel, done: doneLabel, error: errorLabel }[phase];

  return (
    <span ref={root} className={[styles.root, className].filter(Boolean).join(" ")} tabIndex={-1} onKeyDown={handleKeyDown}>
      {phase === "idle" ? (
        <Button
          key="idle"
          size={size}
          startIcon={icon}
          disabled={disabled}
          variant={tone === "danger" ? "danger" : "secondary"}
          onClick={() => go("confirming")}
        >
          {label}
        </Button>
      ) : (
        <span key={phase} role="group" aria-label={spoken} className={styles.face}>
          <span className={styles.message}>
            {phase === "pending" && <Spinner />}
            {phase === "done" && <Check />}
            {spoken}
          </span>
          {phase === "confirming" && (
            <>
              <Button size={size} variant="quiet" onClick={cancel}>
                {cancelLabel}
              </Button>
              {mode === "hold" ? (
                <HoldToConfirm size={size} tone={tone} label={confirmLabel} confirmed={false} onConfirm={confirm} />
              ) : (
                <Button size={size} variant={strong} onClick={confirm}>
                  {confirmLabel}
                  {mode === "countdown" && <span className={styles.seconds}>{seconds}</span>}
                </Button>
              )}
            </>
          )}
          {phase === "done" && onUndo && (
            <Button size={size} onClick={() => run(onUndo, "idle")}>
              {undoLabel}
            </Button>
          )}
          {phase === "error" && (
            <>
              <Button size={size} variant="quiet" onClick={cancel}>
                {cancelLabel}
              </Button>
              <Button size={size} onClick={confirm}>
                {retryLabel}
              </Button>
            </>
          )}
        </span>
      )}
      <Announcement>{spoken}</Announcement>
    </span>
  );
}
