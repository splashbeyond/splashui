"use client";

import type { ComponentProps } from "react";
import { Check, ChevronRight, Dot } from "lucide-react";
import { ContextMenu as Primitive } from "radix-ui";
import { MenuItemBody, type MenuItemExtras } from "../dropdown-menu/dropdown-menu";
import styles from "../dropdown-menu/dropdown-menu.module.css";

const join = (...names: (string | undefined)[]) => names.filter(Boolean).join(" ");

export const ContextMenu = Primitive.Root;
export const ContextMenuGroup = Primitive.Group;
export const ContextMenuRadioGroup = Primitive.RadioGroup;
export const ContextMenuSub = Primitive.Sub;

/** Wraps the item the actions belong to. Offer the same actions somewhere visible too. */
export function ContextMenuTrigger(props: Omit<ComponentProps<typeof Primitive.Trigger>, "asChild">) {
  return <Primitive.Trigger {...props} asChild />;
}

export function ContextMenuContent({
  className,
  ...props
}: ComponentProps<typeof Primitive.Content>) {
  return (
    <Primitive.Portal>
      <Primitive.Content
        collisionPadding={8}
        {...props}
        className={join(styles.menu, className)}
      />
    </Primitive.Portal>
  );
}

export function ContextMenuItem({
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

export function ContextMenuCheckboxItem({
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

export function ContextMenuRadioItem({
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

export function ContextMenuLabel({ className, ...props }: ComponentProps<typeof Primitive.Label>) {
  return <Primitive.Label {...props} className={join(styles.label, className)} />;
}

export function ContextMenuSeparator({ className, ...props }: ComponentProps<typeof Primitive.Separator>) {
  return <Primitive.Separator {...props} className={join(styles.separator, className)} />;
}

export function ContextMenuSubTrigger({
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

export function ContextMenuSubContent({ className, ...props }: ComponentProps<typeof Primitive.SubContent>) {
  return (
    <Primitive.Portal>
      <Primitive.SubContent collisionPadding={8} {...props} className={join(styles.menu, className)} />
    </Primitive.Portal>
  );
}
