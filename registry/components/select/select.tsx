"use client";

import { Check, ChevronDown } from "lucide-react";
import { Select as SelectPrimitive } from "radix-ui";
import { useFieldProps } from "../form-field/form-field";
import inputStyles from "../input/input.module.css";
import styles from "./select.module.css";

export type SelectOption = { value: string; label: string; disabled?: boolean };

export type SelectProps = {
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  name?: string;
  required?: boolean;
  disabled?: boolean;
  size?: "sm" | "md";
  className?: string;
  /** Needed when it isn't in a FormField. */
  "aria-label"?: string;
};

export function Select({ options, placeholder = "Choose one", size = "md", className, "aria-label": label, ...root }: SelectProps) {
  const field = useFieldProps(label ? { "aria-label": label } : {});
  return (
    <SelectPrimitive.Root {...root}>
      <SelectPrimitive.Trigger
        {...field}
        data-size={size}
        className={[inputStyles.control, styles.trigger, className].filter(Boolean).join(" ")}
      >
        <span className={styles.value}>
          <SelectPrimitive.Value placeholder={placeholder} />
        </span>
        <SelectPrimitive.Icon asChild>
          <ChevronDown className={styles.icon} />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>
      <SelectPrimitive.Portal>
        <SelectPrimitive.Content position="popper" sideOffset={6} collisionPadding={8} className={styles.list}>
          <SelectPrimitive.Viewport>
            {options.map((option) => (
              <SelectPrimitive.Item key={option.value} value={option.value} disabled={option.disabled} className={styles.option}>
                <SelectPrimitive.ItemText>{option.label}</SelectPrimitive.ItemText>
                <SelectPrimitive.ItemIndicator className={styles.tick}>
                  <Check className={styles.icon} />
                </SelectPrimitive.ItemIndicator>
              </SelectPrimitive.Item>
            ))}
          </SelectPrimitive.Viewport>
        </SelectPrimitive.Content>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  );
}
