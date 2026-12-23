import type { ComponentProps } from "react";
import styles from "./spinner.module.css";

export type SpinnerProps = Omit<ComponentProps<"span">, "children"> & {
  size?: "sm" | "md" | "lg";
  /** Read aloud. Leave it out when text beside the spinner already says what is happening. */
  label?: string;
};

export function Spinner({ size = "sm", label, className, ...props }: SpinnerProps) {
  return (
    <span {...props} className={[styles.root, className].filter(Boolean).join(" ")} role={label ? "status" : undefined}>
      <span className={styles.ring} data-size={size} aria-hidden="true" />
      {label && <span className={styles.label}>{label}</span>}
    </span>
  );
}
