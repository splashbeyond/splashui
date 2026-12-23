"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button, type ButtonProps } from "../button/button";
import { Spinner } from "../spinner/spinner";
import styles from "./action-swap.module.css";

export type LabelFace = { id: string; label: string; icon?: ReactNode };

/** Stacks every label in one place, so the button keeps the width of the longest one. */
export function LabelStack({ faces, active, iconOnly }: { faces: LabelFace[]; active: string; iconOnly?: boolean }) {
  return (
    <span className={styles.stack}>
      {faces.map(({ id, label, icon }) => (
        <span key={id} className={styles.face} data-active={id === active || undefined} aria-hidden={id !== active}>
          {icon}
          {!iconOnly && label}
        </span>
      ))}
    </span>
  );
}

/** Reads a change aloud without moving focus. */
export function Announcement({ children }: { children: ReactNode }) {
  return (
    <span role="status" className={styles.announcement}>
      {children}
    </span>
  );
}

export type ActionSwapState = {
  id: string;
  label: string;
  icon?: ReactNode;
  /** Shown while `onAction` runs on the way into this state. */
  pendingLabel?: string;
  /** Moves on by itself after this many milliseconds. For brief confirmations. */
  holdFor?: number;
};

export type ActionSwapProps = Pick<ButtonProps, "variant" | "size" | "shape" | "disabled" | "className"> & {
  /** In order. Each press moves to the next and wraps around. */
  states: [ActionSwapState, ActionSwapState, ...ActionSwapState[]];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Return a promise to show progress. If it rejects, the state stays as it was. */
  onAction?: (next: ActionSwapState, current: ActionSwapState) => unknown;
  failureLabel?: string;
};

export function ActionSwap({
  states,
  value,
  defaultValue,
  onValueChange,
  onAction,
  failureLabel = "Try again",
  ...props
}: ActionSwapProps) {
  const [own, setOwn] = useState(defaultValue ?? states[0].id);
  const [phase, setPhase] = useState<"rest" | "pending" | "failed">("rest");
  const index = Math.max(0, states.findIndex(({ id }) => id === (value ?? own)));
  const current = states[index]!;
  const next = states[(index + 1) % states.length]!;

  function commit(id: string) {
    setPhase("rest");
    setOwn(id);
    onValueChange?.(id);
  }

  const advance = useRef(commit);
  useEffect(() => {
    advance.current = commit;
  });
  useEffect(() => {
    if (!current.holdFor) return;
    const timer = setTimeout(() => advance.current(next.id), current.holdFor);
    return () => clearTimeout(timer);
  }, [current.holdFor, current.id, next.id]);

  async function handleClick() {
    if (phase === "pending") return;
    try {
      const result = onAction?.(next, current);
      if (result instanceof Promise) {
        setPhase("pending");
        await result;
      }
      commit(next.id);
    } catch {
      setPhase("failed");
    }
  }

  const faces = [
    ...states.map(({ id, label, icon }) => ({ id, label, icon })),
    ...states.map((state) => ({
      id: `pending ${state.id}`,
      label: state.pendingLabel ?? state.label,
      icon: <Spinner />,
    })),
    { id: "failed", label: failureLabel },
  ];
  const active = phase === "rest" ? current.id : phase === "pending" ? `pending ${next.id}` : "failed";

  return (
    <>
      <Button {...props} aria-busy={phase === "pending"} aria-disabled={phase === "pending"} onClick={handleClick}>
        <LabelStack faces={faces} active={active} />
      </Button>
      <Announcement>{phase === "rest" ? "" : faces.find(({ id }) => id === active)?.label}</Announcement>
    </>
  );
}
