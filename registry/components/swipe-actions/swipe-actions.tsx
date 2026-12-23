"use client";

import { useRef, useState, type ReactNode } from "react";
import { Ellipsis } from "lucide-react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { Button } from "../button/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../dropdown-menu/dropdown-menu";
import { motionTokens } from "../motion-tokens";
import styles from "./swipe-actions.module.css";

export type SwipeAction = {
  label: string;
  icon: ReactNode;
  tone?: "neutral" | "accent" | "danger";
  onSelect: () => void;
};

export type SwipeActionsProps = {
  /** Names the menu button, such as "Actions for Weekly report". */
  menuLabel: string;
  /** At the start edge. The first one runs on a long swipe. */
  leading?: SwipeAction[];
  /** At the end edge. The last one runs on a long swipe. */
  trailing?: SwipeAction[];
  fullSwipe?: boolean;
  className?: string;
  children: ReactNode;
};

const ACTION_WIDTH = 76;

/** One row. Every swipe action is also in the row's menu, for people who can't or don't swipe. */
export function SwipeActions({
  menuLabel,
  leading = [],
  trailing = [],
  fullSwipe = true,
  className,
  children,
}: SwipeActionsProps) {
  const row = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  // Hidden at rest. Otherwise its colours show through as hairlines at fractional pixel sizes.
  const visibility = useTransform(x, (at) => (at === 0 ? "hidden" : "visible"));
  const reduced = useReducedMotion();
  const [side, setSide] = useState({ rtl: false, width: 0 });
  const sign = side.rtl ? -1 : 1;

  const settle = (to: number) => animate(x, to, reduced ? { duration: 0 } : motionTokens.spring.layout);

  function run(action: SwipeAction | undefined) {
    action?.onSelect();
    settle(0);
  }

  function handleDragEnd() {
    const travelled = x.get() * sign;
    const actions = travelled > 0 ? leading : trailing;
    const width = actions.length * ACTION_WIDTH;
    if (fullSwipe && Math.abs(travelled) > side.width * 0.6) run(travelled > 0 ? leading[0] : trailing.at(-1));
    else settle(Math.abs(travelled) > width / 2 ? Math.sign(travelled) * width * sign : 0);
  }

  const reach = (actions: SwipeAction[]) =>
    actions.length === 0 ? 0 : fullSwipe ? side.width : actions.length * ACTION_WIDTH;
  const [left, right] = side.rtl ? [leading, trailing] : [trailing, leading];

  const tray = (actions: SwipeAction[], edge: "leading" | "trailing") =>
    actions.length > 0 && (
      <motion.div className={styles.tray} style={{ visibility }} data-edge={edge} aria-hidden="true">
        {actions.map((action) => (
          <button
            key={action.label}
            type="button"
            tabIndex={-1}
            className={styles.action}
            style={{ width: ACTION_WIDTH }}
            data-tone={action.tone ?? "neutral"}
            onClick={() => run(action)}
          >
            {action.icon}
            {action.label}
          </button>
        ))}
      </motion.div>
    );

  return (
    <div ref={row} className={[styles.row, className].filter(Boolean).join(" ")}>
      {tray(leading, "leading")}
      {tray(trailing, "trailing")}
      <motion.div
        className={styles.content}
        style={{ x }}
        drag="x"
        dragDirectionLock
        dragMomentum={false}
        dragElastic={0.05}
        dragConstraints={{ left: -reach(left), right: reach(right) }}
        onPointerDownCapture={() => {
          if (!row.current) return;
          setSide({ rtl: getComputedStyle(row.current).direction === "rtl", width: row.current.offsetWidth });
        }}
        onDragEnd={handleDragEnd}
      >
        <div className={styles.body}>{children}</div>
        <DropdownMenu>
          <DropdownMenuTrigger>
            <Button iconOnly aria-label={menuLabel} variant="quiet">
              <Ellipsis />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {[...leading, ...trailing].map((action) => (
              <DropdownMenuItem
                key={action.label}
                icon={action.icon}
                tone={action.tone === "danger" ? "danger" : "neutral"}
                onSelect={() => run(action)}
              >
                {action.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </motion.div>
    </div>
  );
}
