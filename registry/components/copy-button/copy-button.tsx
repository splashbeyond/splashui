"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { Announcement, LabelStack } from "../action-swap/action-swap";
import { Button, type ButtonProps } from "../button/button";

export type CopyButtonProps = Pick<ButtonProps, "variant" | "size" | "shape" | "disabled" | "className"> & {
  value: string;
  label?: string;
  copiedLabel?: string;
  errorLabel?: string;
  iconOnly?: boolean;
  onCopied?: () => void;
};

export function CopyButton({
  value,
  label = "Copy",
  copiedLabel = "Copied",
  errorLabel = "Couldn't copy",
  iconOnly = false,
  onCopied,
  ...props
}: CopyButtonProps) {
  const [phase, setPhase] = useState<"idle" | "copied" | "error">("idle");

  useEffect(() => {
    if (phase === "idle") return;
    const timer = setTimeout(() => setPhase("idle"), 2000);
    return () => clearTimeout(timer);
  }, [phase]);

  async function handleClick() {
    try {
      await navigator.clipboard.writeText(value);
      setPhase("copied");
      onCopied?.();
    } catch {
      setPhase("error");
    }
  }

  const faces = [
    { id: "idle", label, icon: <Copy /> },
    { id: "copied", label: copiedLabel, icon: <Check /> },
    { id: "error", label: errorLabel, icon: <Copy /> },
  ];

  const look = iconOnly ? ({ iconOnly: true, "aria-label": label } as const) : ({ iconOnly: false } as const);

  return (
    <>
      <Button {...props} {...look} onClick={handleClick}>
        <LabelStack faces={faces} active={phase} iconOnly={iconOnly} />
      </Button>
      <Announcement>{phase === "idle" ? "" : phase === "copied" ? copiedLabel : errorLabel}</Announcement>
    </>
  );
}
