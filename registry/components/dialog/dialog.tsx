"use client";

import { type ComponentProps, createContext, type ReactNode, use, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Dialog as DialogPrimitive } from "radix-ui";
import { motionTokens } from "../motion-tokens";
import styles from "./dialog.module.css";

const OpenContext = createContext(false);

export type DialogProps = {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: ReactNode;
};

export function Dialog({ open, defaultOpen = false, onOpenChange, children }: DialogProps) {
  const [ownOpen, setOwnOpen] = useState(defaultOpen);
  const isOpen = open ?? ownOpen;

  function handleOpenChange(next: boolean) {
    setOwnOpen(next);
    onOpenChange?.(next);
  }

  return (
    <OpenContext value={isOpen}>
      <DialogPrimitive.Root open={isOpen} onOpenChange={handleOpenChange}>
        {children}
      </DialogPrimitive.Root>
    </OpenContext>
  );
}

/** Wraps your own button. */
export function DialogTrigger(props: Omit<ComponentProps<typeof DialogPrimitive.Trigger>, "asChild">) {
  return <DialogPrimitive.Trigger {...props} asChild />;
}

/** Wraps your own button. */
export function DialogClose(props: Omit<ComponentProps<typeof DialogPrimitive.Close>, "asChild">) {
  return <DialogPrimitive.Close {...props} asChild />;
}

export type DialogContentProps = Omit<ComponentProps<typeof motion.div>, "title" | "children"> &
  Pick<
    ComponentProps<typeof DialogPrimitive.Content>,
    "onOpenAutoFocus" | "onCloseAutoFocus" | "onEscapeKeyDown" | "onInteractOutside"
  > & {
    /** Names the one job. Required, because it is also the dialog's accessible name. */
    title: ReactNode;
    description?: ReactNode;
    /** Actions, with the primary one last. */
    footer?: ReactNode;
    closeLabel?: string;
    children?: ReactNode;
  };

export function DialogContent({
  title,
  description,
  footer,
  closeLabel = "Close",
  children,
  className,
  onOpenAutoFocus,
  onCloseAutoFocus,
  onEscapeKeyDown,
  onInteractOutside,
  ...props
}: DialogContentProps) {
  const open = use(OpenContext);
  const reduced = useReducedMotion();
  const header = useRef<HTMLDivElement>(null);
  const closing = useRef<HTMLElement | null>(null);

  // Reopened while it was still fading out: the same element is still here, so nothing else gives it focus back.
  useEffect(() => {
    const dialog = header.current?.closest<HTMLElement>('[role="dialog"]') ?? null;
    if (open && dialog && dialog === closing.current && !dialog.contains(document.activeElement)) dialog.focus();
    closing.current = open ? null : dialog;
  }, [open]);

  const { duration, ease } = motionTokens;
  const hidden = reduced ? { opacity: 0 } : { opacity: 0, scale: 0.97 };
  const enter = { duration: reduced ? duration.instant : duration.slow, ease: ease.out };
  const exit = { duration: reduced ? duration.instant : duration.fast, ease: ease.out };

  return (
    <AnimatePresence>
      {open && (
        <DialogPrimitive.Portal forceMount key="dialog">
          <DialogPrimitive.Overlay forceMount asChild>
            <motion.div
              className={styles.scrim}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: enter }}
              exit={{ opacity: 0, transition: exit }}
            />
          </DialogPrimitive.Overlay>
          <DialogPrimitive.Content
            forceMount
            asChild
            onOpenAutoFocus={(event) => {
              onOpenAutoFocus?.(event);
              const dialog = event.currentTarget as HTMLElement;
              // Focusing a footer button would scroll past text nobody has read yet.
              if (!event.defaultPrevented && dialog.scrollHeight > dialog.clientHeight) {
                event.preventDefault();
                dialog.focus();
              }
            }}
            onCloseAutoFocus={onCloseAutoFocus}
            onEscapeKeyDown={onEscapeKeyDown}
            onInteractOutside={onInteractOutside}
            // Tells Radix the missing description is intentional.
            {...(description ? {} : { "aria-describedby": undefined })}
          >
            <motion.div
              {...props}
              className={[styles.dialog, className].filter(Boolean).join(" ")}
              initial={hidden}
              animate={{ opacity: 1, scale: 1, transition: enter }}
              exit={{ ...hidden, transition: exit }}
            >
              <div ref={header} className={styles.header}>
                <DialogPrimitive.Title className={styles.title}>{title}</DialogPrimitive.Title>
                {description && (
                  <DialogPrimitive.Description className={styles.description}>
                    {description}
                  </DialogPrimitive.Description>
                )}
              </div>
              {children}
              {footer && <div className={styles.footer}>{footer}</div>}
              {/* Last in the DOM, so focus starts on the content rather than on Close. */}
              <DialogPrimitive.Close className={styles.close} aria-label={closeLabel}>
                <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
                  <path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </DialogPrimitive.Close>
            </motion.div>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      )}
    </AnimatePresence>
  );
}
