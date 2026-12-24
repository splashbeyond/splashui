"use client";

import { demo } from "../lib/demo";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Ruler } from "lucide-react";
import { Toggle } from "../../../registry/components/toggle/toggle";
import styles from "./rules-stage.module.css";

type Mark = { x: number; y: number; width: number; height: number; size: number; across: boolean };

/** Finds the gaps set by every flex and grid container. Space left over from stretching is not a choice, so it is skipped. */
function measure(stage: HTMLElement): Mark[] {
  const origin = stage.getBoundingClientRect();
  const marks: Mark[] = [];
  for (const parent of [stage, ...stage.querySelectorAll<HTMLElement>("*")]) {
    const style = getComputedStyle(parent);
    if (!/flex|grid/.test(style.display)) continue;
    const boxes = [...parent.children]
      .filter((child) => !["absolute", "fixed"].includes(getComputedStyle(child).position))
      .map((child) => child.getBoundingClientRect())
      .filter((box) => box.width > 2 && box.height > 2);
    for (const [index, first] of boxes.entries()) {
      const second = boxes[index + 1];
      if (!second) continue;
      const [left, right] = first.left < second.left ? [first, second] : [second, first];
      const across = right.left - left.right;
      const down = second.top - first.bottom;
      const sameRow = Math.min(first.bottom, second.bottom) > Math.max(first.top, second.top);
      const size = Math.round(sameRow ? across : down);
      const chosen = Number.parseFloat(sameRow ? style.columnGap : style.rowGap);
      if (size < 3 || Math.abs(size - chosen) > 1) continue;
      const box = sameRow
        ? { x: left.right, y: Math.max(first.top, second.top), width: across, height: Math.min(first.bottom, second.bottom) - Math.max(first.top, second.top) }
        : { x: Math.min(first.left, second.left), y: first.bottom, width: Math.max(first.right, second.right) - Math.min(first.left, second.left), height: down };
      marks.push({ ...box, x: box.x - origin.left, y: box.y - origin.top, size, across: sameRow });
    }
  }
  return marks;
}

export function RulesStage({ children, label, start = false }: { children: ReactNode; label: string; start?: boolean }) {
  const stage = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(start);
  const [marks, setMarks] = useState<Mark[]>([]);

  useEffect(() => {
    const node = stage.current;
    if (!shown || !node) return;
    const update = () => setMarks(measure(node));
    update();
    const resize = new ResizeObserver(update);
    const change = new MutationObserver(update);
    resize.observe(node);
    change.observe(node, { childList: true, subtree: true, characterData: true });
    return () => {
      resize.disconnect();
      change.disconnect();
    };
  }, [shown]);

  return (
    <div className={styles.frame} {...demo}>
      <div className={styles.stage}>
        <div className={styles.measured}>
        <div ref={stage} className={styles.content}>
          {children}
        </div>
        {shown && (
          <div className={styles.overlay} aria-hidden="true">
            {marks.map((mark, index) => (
              <span
                key={index}
                className={styles.mark}
                data-across={mark.across || undefined}
                style={{ left: mark.x, top: mark.y, width: mark.width, height: mark.height }}
              >
                <span>{mark.size}</span>
              </span>
            ))}
          </div>
        )}
        </div>
      </div>
      <Toggle size="sm" className={styles.toggle} pressed={shown} onPressedChange={setShown} aria-label={`Show spacing, ${label}`}>
        <Ruler /> Show spacing
      </Toggle>
    </div>
  );
}
