"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Check } from "lucide-react";
import { Announcement, LabelStack } from "../action-swap/action-swap";
import { Button, type ButtonProps } from "../button/button";
import { Spinner } from "../spinner/spinner";

export type ActionButtonProps = Pick<ButtonProps, "variant" | "size" | "shape" | "disabled" | "className"> & {
  label: string;
  icon?: ReactNode;
  pendingLabel: string;
  successLabel: string;
  errorLabel?: string;
  /** The button stays busy until the promise settles. */
  onAction: () => unknown;
  onActionError?: (error: unknown) => void;
  /** How long the success label stays. Use 0 to keep it. */
  resetAfterMs?: number;
};

export function ActionButton({
  label,
  icon,
  pendingLabel,
  successLabel,
  errorLabel = "Try again",
  onAction,
  onActionError,
  resetAfterMs = 2400,
  ...props
}: ActionButtonProps) {
  const [phase, setPhase] = useState<"idle" | "pending" | "success" | "error">("idle");

  useEffect(() => {
    if (phase !== "success" || !resetAfterMs) return;
    const timer = setTimeout(() => setPhase("idle"), resetAfterMs);
    return () => clearTimeout(timer);
  }, [phase, resetAfterMs]);

  async function handleClick() {
    if (phase === "pending") return;
    setPhase("pending");
    try {
      await onAction();
      setPhase("success");
    } catch (error) {
      setPhase("error");
      onActionError?.(error);
    }
  }

  const faces = [
    { id: "idle", label, icon },
    { id: "pending", label: pendingLabel, icon: <Spinner /> },
    { id: "success", label: successLabel, icon: <Check /> },
    { id: "error", label: errorLabel },
  ];

  return (
    <>
      <Button {...props} aria-busy={phase === "pending"} aria-disabled={phase === "pending"} onClick={handleClick}>
        <LabelStack faces={faces} active={phase} />
      </Button>
      <Announcement>{phase === "idle" ? "" : faces.find(({ id }) => id === phase)?.label}</Announcement>
    </>
  );
}
