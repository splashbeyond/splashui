import type { ComponentProps } from "react";
import styles from "./button-group.module.css";

const join = (...names: (string | undefined)[]) => names.filter(Boolean).join(" ");

export type ButtonGroupProps = ComponentProps<"div"> & {
  /** Says what the actions have in common. */
  "aria-label": string;
  orientation?: "horizontal" | "vertical";
};

/** Give every button inside the same size. */
export function ButtonGroup({ orientation = "horizontal", className, ...props }: ButtonGroupProps) {
  return <div role="group" {...props} className={join(styles.group, className)} data-orientation={orientation} />;
}

/** A plain label joined to the buttons, such as a unit or a count. */
export function ButtonGroupText({ className, ...props }: ComponentProps<"span">) {
  return <span {...props} className={join(styles.text, className)} />;
}

/** Divides filled buttons, which have no border of their own. */
export function ButtonGroupSeparator({ className, ...props }: ComponentProps<"span">) {
  return <span {...props} aria-hidden="true" className={join(styles.separator, className)} />;
}
