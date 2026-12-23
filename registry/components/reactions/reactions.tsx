"use client";

import { useState, type ReactNode } from "react";
import { SmilePlus } from "lucide-react";
import { Popover } from "radix-ui";
import { Button } from "../button/button";
import { Toggle } from "../toggle/toggle";
import styles from "./reactions.module.css";

export type ReactionOption = {
  id: string;
  label: string;
  icon: ReactNode;
  /** The colour it turns once chosen. Leave it out to use the accent. */
  tone?: "red" | "blue" | "amber";
};
export type Reaction = { id: string; count: number; reacted: boolean };

export type ReactionsProps = {
  options: ReactionOption[];
  value?: Reaction[];
  defaultValue?: Reaction[];
  onValueChange?: (value: Reaction[], change: { id: string; reacted: boolean }) => void;
  label?: string;
  addLabel?: string;
  className?: string;
};

function toggle(reactions: Reaction[], id: string): Reaction[] {
  if (!reactions.some((reaction) => reaction.id === id)) return [...reactions, { id, count: 1, reacted: true }];
  return reactions
    .map((reaction) =>
      reaction.id === id
        ? { id, count: reaction.count + (reaction.reacted ? -1 : 1), reacted: !reaction.reacted }
        : reaction,
    )
    .filter(({ count }) => count > 0);
}

export function Reactions({
  options,
  value,
  defaultValue = [],
  onValueChange,
  label = "Reactions",
  addLabel = "Add reaction",
  className,
}: ReactionsProps) {
  const [own, setOwn] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const reactions = value ?? own;

  function press(id: string) {
    const next = toggle(reactions, id);
    setOwn(next);
    onValueChange?.(next, { id, reacted: next.find((reaction) => reaction.id === id)?.reacted ?? false });
  }

  return (
    <div role="group" aria-label={label} className={[styles.bar, className].filter(Boolean).join(" ")}>
      {reactions.map(({ id, count, reacted }) => {
        const option = options.find((candidate) => candidate.id === id);
        if (!option) return null;
        return (
          <Toggle
            key={id}
            variant="outline"
            size="sm"
            className={`${styles.pill} ${styles.tone}`}
            data-tone={option.tone}
            pressed={reacted}
            onPressedChange={() => press(id)}
            aria-label={`${option.label}, ${count}`}
          >
            {option.icon}
            <span key={count} className={styles.count}>
              {count}
            </span>
          </Toggle>
        );
      })}
      <Popover.Root open={open} onOpenChange={setOpen}>
        <Popover.Trigger asChild>
          <Button iconOnly aria-label={addLabel} size="sm" variant="quiet" shape="capsule">
            <SmilePlus />
          </Button>
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Content className={styles.picker} aria-label={addLabel} sideOffset={6} collisionPadding={8}>
            {options.map((option) => (
              <Toggle
                key={option.id}
                className={styles.tone}
                data-tone={option.tone}
                aria-label={option.label}
                title={option.label}
                pressed={reactions.some(({ id, reacted }) => id === option.id && reacted)}
                onPressedChange={() => {
                  press(option.id);
                  setOpen(false);
                }}
              >
                {option.icon}
              </Toggle>
            ))}
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
    </div>
  );
}
