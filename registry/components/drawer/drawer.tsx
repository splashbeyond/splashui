"use client";

import type { ComponentProps, ReactNode } from "react";
import { X } from "lucide-react";
import { Dialog as DialogPrimitive } from "radix-ui";
import { Button } from "../button/button";
import styles from "./drawer.module.css";

export type DrawerProps = Omit<ComponentProps<typeof DialogPrimitive.Root>, "modal">;

/** Leaves the page usable, so people can look things up while they work. */
export function Drawer(props: DrawerProps) {
  return <DialogPrimitive.Root {...props} modal={false} />;
}

/** Wraps your own button. */
export function DrawerTrigger(props: Omit<ComponentProps<typeof DialogPrimitive.Trigger>, "asChild">) {
  return <DialogPrimitive.Trigger {...props} asChild />;
}

/** Wraps your own button. */
export function DrawerClose(props: Omit<ComponentProps<typeof DialogPrimitive.Close>, "asChild">) {
  return <DialogPrimitive.Close {...props} asChild />;
}

export type DrawerContentProps = Omit<ComponentProps<typeof DialogPrimitive.Content>, "title" | "asChild"> & {
  /** Names the job, and the panel for screen readers. */
  title: ReactNode;
  description?: ReactNode;
  /** Stays in view while the content scrolls. The primary action goes last. */
  footer?: ReactNode;
  closeLabel?: string;
};

export function DrawerContent({ title, description, footer, closeLabel = "Close", children, className, ...props }: DrawerContentProps) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Content
        onInteractOutside={(event) => event.preventDefault()}
        {...(description ? {} : { "aria-describedby": undefined })}
        {...props}
        className={[styles.drawer, className].filter(Boolean).join(" ")}
      >
        <div className={styles.header}>
          <div className={styles.text}>
            <DialogPrimitive.Title className={styles.title}>{title}</DialogPrimitive.Title>
            {description && <DialogPrimitive.Description className={styles.description}>{description}</DialogPrimitive.Description>}
          </div>
          <DialogPrimitive.Close asChild>
            <Button iconOnly variant="quiet" aria-label={closeLabel}>
              <X />
            </Button>
          </DialogPrimitive.Close>
        </div>
        <div className={styles.body}>{children}</div>
        {footer && <div className={styles.footer}>{footer}</div>}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}
