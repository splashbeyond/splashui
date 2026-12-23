"use client";

import type { MouseEventHandler, ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { Button, type ButtonProps } from "../button/button";
import { ButtonGroup, ButtonGroupSeparator } from "../button-group/button-group";
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "../dropdown-menu/dropdown-menu";

export type SplitButtonProps = Pick<ButtonProps, "size" | "startIcon" | "loading" | "loadingLabel" | "disabled"> & {
  variant?: "primary" | "secondary" | "soft" | "danger";
  /** The default action. */
  children: ReactNode;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  /** Names the pair, such as "Publish". */
  label: string;
  /** Names the arrow, such as "More ways to publish". */
  menuLabel: string;
  /** Dropdown menu items. */
  menu: ReactNode;
  className?: string;
};

export function SplitButton({
  variant = "secondary",
  size = "md",
  children,
  label,
  menuLabel,
  menu,
  disabled,
  loading,
  className,
  ...props
}: SplitButtonProps) {
  return (
    <ButtonGroup aria-label={label} className={className}>
      <Button {...props} variant={variant} size={size} disabled={disabled} loading={loading}>
        {children}
      </Button>
      {(variant === "primary" || variant === "soft") && <ButtonGroupSeparator />}
      <DropdownMenu>
        <DropdownMenuTrigger>
          <Button iconOnly aria-label={menuLabel} variant={variant} size={size} disabled={disabled || loading}>
            <ChevronDown />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">{menu}</DropdownMenuContent>
      </DropdownMenu>
    </ButtonGroup>
  );
}
