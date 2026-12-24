"use client";

import { createContext, use, useId, type ReactNode } from "react";
import styles from "./form-field.module.css";

type FieldProps = { id?: string; "aria-describedby"?: string; "aria-invalid"?: boolean };
const FieldContext = createContext<FieldProps>({});

/** For controls. Fills in whatever the surrounding field knows, and lets the control's own props win. */
export function useFieldProps<Props extends object>(props: Props): Props & FieldProps {
  return { ...use(FieldContext), ...props };
}

export type FormFieldProps = {
  label: ReactNode;
  /** Only for a format, a limit or a consequence. Don't repeat the label. */
  hint?: ReactNode;
  /** Takes the place of the hint. Pass `null` when there is no error yet, to keep a line free for one. */
  error?: ReactNode;
  optional?: boolean;
  optionalLabel?: string;
  className?: string;
  /** One control, such as an Input. */
  children: ReactNode;
};

export function FormField({ label, hint, error, optional, optionalLabel = "Optional", className, children }: FormFieldProps) {
  const id = useId();
  const message = error || hint;
  const reserved = error !== undefined || Boolean(hint);
  return (
    <div className={[styles.field, className].filter(Boolean).join(" ")}>
      <label className={styles.label} htmlFor={id}>
        {label}
        {optional && <span className={styles.optional}>{optionalLabel}</span>}
      </label>
      <FieldContext value={{ id, "aria-describedby": message ? `${id}-message` : undefined, "aria-invalid": error ? true : undefined }}>
        {children}
      </FieldContext>
      {reserved && (
        <p id={`${id}-message`} className={styles.message} data-error={error ? true : undefined} aria-live="polite">
          {message}
        </p>
      )}
    </div>
  );
}
