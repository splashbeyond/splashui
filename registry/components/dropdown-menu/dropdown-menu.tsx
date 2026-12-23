"use client";

import type { ComponentProps, ReactNode } from "react";
import { Check, ChevronRight, Dot } from "lucide-react";
import { DropdownMenu as Primitive } from "radix-ui";
import styles from "./dropdown-menu.module.css";

const join = (...names: (string | undefined)[]) => names.filter(Boolean).join(" ");

export const DropdownMenu = Primitive.Root;
export const DropdownMenuGroup = Primitive.Group;
export const DropdownMenuRadioGroup = Primitive.RadioGroup;
export const DropdownMenuSub = Primitive.Sub;

/** Wraps your own button. */
export function DropdownMenuTrigger(props: Omit<ComponentProps<typeof Primitive.Trigger>, "asChild">) {
  return <Primitive.Trigger {...props} asChild />;
}

export function DropdownMenuContent({
  className,
  sideOffset = 6,
  align = "start",
  ...props
}: ComponentProps<typeof Primitive.Content>) {
  return (
    <Primitive.Portal>
      <Primitive.Content
        collisionPadding={8}
        {...props}
        sideOffset={sideOffset}
        align={align}
        className={join(styles.menu, className)}
      />
    </Primitive.Portal>
  );
}

export type MenuItemExtras = {
  icon?: ReactNode;
  /** Shown for reference. Your app still has to listen for it. */
  shortcut?: string;
  tone?: "neutral" | "danger";
};

export function MenuItemBody({ icon, shortcut, children }: Omit<MenuItemExtras, "tone"> & { children: ReactNode }) {
  return (
    <>
      {icon && <span className={styles.icon}>{icon}</span>}
      <span className={styles.text}>{children}</span>
      {shortcut && <kbd className={styles.shortcut}>{shortcut}</kbd>}
    </>
  );
}

export function DropdownMenuItem({
  icon,
  shortcut,
  tone = "neutral",
  className,
  children,
  ...props
}: Omit<ComponentProps<typeof Primitive.Item>, "asChild"> & MenuItemExtras) {
  return (
    <Primitive.Item {...props} className={join(styles.item, className)} data-tone={tone}>
      <MenuItemBody icon={icon} shortcut={shortcut}>
        {children}
      </MenuItemBody>
    </Primitive.Item>
  );
}

export function DropdownMenuCheckboxItem({
  className,
  children,
  shortcut,
  ...props
}: Omit<ComponentProps<typeof Primitive.CheckboxItem>, "asChild"> & Pick<MenuItemExtras, "shortcut">) {
  return (
    <Primitive.CheckboxItem {...props} className={join(styles.item, className)}>
      <MenuItemBody
        shortcut={shortcut}
        icon={
          <Primitive.ItemIndicator>
            <Check />
          </Primitive.ItemIndicator>
        }
      >
        {children}
      </MenuItemBody>
    </Primitive.CheckboxItem>
  );
}

export function DropdownMenuRadioItem({
  className,
  children,
  ...props
}: Omit<ComponentProps<typeof Primitive.RadioItem>, "asChild">) {
  return (
    <Primitive.RadioItem {...props} className={join(styles.item, className)}>
      <MenuItemBody
        icon={
          <Primitive.ItemIndicator>
            <Dot strokeWidth={8} />
          </Primitive.ItemIndicator>
        }
      >
        {children}
      </MenuItemBody>
    </Primitive.RadioItem>
  );
}

export function DropdownMenuLabel({ className, ...props }: ComponentProps<typeof Primitive.Label>) {
  return <Primitive.Label {...props} className={join(styles.label, className)} />;
}

export function DropdownMenuSeparator({ className, ...props }: ComponentProps<typeof Primitive.Separator>) {
  return <Primitive.Separator {...props} className={join(styles.separator, className)} />;
}

export function DropdownMenuSubTrigger({
  icon,
  className,
  children,
  ...props
}: Omit<ComponentProps<typeof Primitive.SubTrigger>, "asChild"> & Pick<MenuItemExtras, "icon">) {
  return (
    <Primitive.SubTrigger {...props} className={join(styles.item, className)}>
      <MenuItemBody icon={icon}>{children}</MenuItemBody>
      <ChevronRight className={styles.chevron} />
    </Primitive.SubTrigger>
  );
}

export function DropdownMenuSubContent({ className, ...props }: ComponentProps<typeof Primitive.SubContent>) {
  return (
    <Primitive.Portal>
      <Primitive.SubContent collisionPadding={8} {...props} className={join(styles.menu, className)} />
    </Primitive.Portal>
  );
}
