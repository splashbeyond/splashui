import type { ComponentProps } from "react";
import { Bell, BellOff, Check, ChevronDown, Copy, Heart, Menu, Moon, Pause, Play, Plus, Sun, X } from "lucide-react";
import styles from "./icon-morph.module.css";

const pairs = {
  menu: [Menu, X],
  play: [Play, Pause],
  plus: [Plus, Check],
  copy: [Copy, Check],
  theme: [Sun, Moon],
  bell: [Bell, BellOff],
  heart: [Heart, Heart],
  chevron: [ChevronDown, ChevronDown],
} as const;

export type IconMorphProps = Omit<ComponentProps<"span">, "children"> & {
  name: keyof typeof pairs;
  /** Shows the second icon of the pair. */
  active?: boolean;
  size?: number;
  strokeWidth?: number;
};

/** Always decorative. The button around it carries the name and state. */
export function IconMorph({
  name,
  active = false,
  size = 20,
  strokeWidth = 2,
  className,
  style,
  ...props
}: IconMorphProps) {
  const [Rest, Active] = pairs[name];
  const icon = { strokeWidth, style: { width: size, height: size } };
  return (
    <span
      {...props}
      aria-hidden="true"
      className={[styles.morph, className].filter(Boolean).join(" ")}
      style={{ width: size, height: size, ...style }}
      data-name={name}
      data-active={active || undefined}
    >
      <Rest {...icon} className={styles.rest} />
      <Active {...icon} className={styles.active} fill={name === "heart" ? "currentColor" : "none"} />
    </span>
  );
}
