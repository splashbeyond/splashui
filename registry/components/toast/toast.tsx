"use client";

import { createContext, use, useCallback, useState, type ReactNode } from "react";
import { X } from "lucide-react";
import { Toast as ToastPrimitive } from "radix-ui";
import { Button } from "../button/button";
import styles from "./toast.module.css";

export type ToastMessage = {
  title: string;
  description?: string;
  /** One way to reverse or follow up, such as Undo. */
  action?: { label: string; onSelect: () => void };
};

const ToastContext = createContext<((message: ToastMessage) => void) | null>(null);

/** Returns a function that shows a message. */
export function useToast() {
  const show = use(ToastContext);
  if (!show) throw new Error("Put a ToastProvider around your app before using useToast.");
  return show;
}

export type ToastProviderProps = { children: ReactNode; closeLabel?: string; label?: string };

/** Goes around the app once. A new message takes the place of the last one. */
export function ToastProvider({ children, closeLabel = "Close", label = "Messages" }: ToastProviderProps) {
  const [current, setCurrent] = useState<(ToastMessage & { id: number }) | null>(null);
  const [open, setOpen] = useState(false);

  const show = useCallback((message: ToastMessage) => {
    setCurrent((last) => ({ ...message, id: (last?.id ?? 0) + 1 }));
    setOpen(true);
  }, []);

  return (
    <ToastContext value={show}>
      <ToastPrimitive.Provider label={label}>
        {children}
        {current && (
          <ToastPrimitive.Root
            key={current.id}
            open={open}
            onOpenChange={setOpen}
            // Longer when there is something to press.
            duration={current.action ? 10_000 : 5_000}
            className={styles.toast}
          >
            <div className={styles.text}>
              <ToastPrimitive.Title className={styles.title}>{current.title}</ToastPrimitive.Title>
              {current.description && (
                <ToastPrimitive.Description className={styles.description}>{current.description}</ToastPrimitive.Description>
              )}
            </div>
            {current.action && (
              <ToastPrimitive.Action asChild altText={current.action.label}>
                <Button size="sm" onClick={current.action.onSelect}>
                  {current.action.label}
                </Button>
              </ToastPrimitive.Action>
            )}
            <ToastPrimitive.Close asChild>
              <Button iconOnly size="sm" variant="quiet" aria-label={closeLabel}>
                <X />
              </Button>
            </ToastPrimitive.Close>
          </ToastPrimitive.Root>
        )}
        <ToastPrimitive.Viewport className={styles.viewport} />
      </ToastPrimitive.Provider>
    </ToastContext>
  );
}
