"use client";

import type { ComponentProps, ReactNode } from "react";
import { useFieldProps } from "../form-field/form-field";
import styles from "./input.module.css";

export type InputProps = Omit<ComponentProps<"input">, "size"> & {
  size?: "sm" | "md";
  startIcon?: ReactNode;
};

/** Needs a name: put it in a FormField, or give it an aria-label. */
export function Input({ size = "md", startIcon, className, ...props }: InputProps) {
  const input = (
    <input {...useFieldProps(props)} className={[styles.control, className].filter(Boolean).join(" ")} data-size={size} />
  );
  if (!startIcon) return input;
  return (
    <span className={styles.withIcon}>
      <span className={styles.icon} aria-hidden="true">
        {startIcon}
      </span>
      {input}
    </span>
  );
}
