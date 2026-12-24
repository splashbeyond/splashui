"use client";

import type { ComponentProps } from "react";
import { useFieldProps } from "../form-field/form-field";
import inputStyles from "../input/input.module.css";
import styles from "./textarea.module.css";

export type TextareaProps = ComponentProps<"textarea">;

/** Grows with the text where the browser can, so nobody has to drag a corner. */
export function Textarea({ rows = 3, className, ...props }: TextareaProps) {
  return (
    <textarea
      {...useFieldProps(props)}
      rows={rows}
      className={[inputStyles.control, styles.textarea, className].filter(Boolean).join(" ")}
    />
  );
}
