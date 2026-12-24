import type { ReactNode } from "react";
import styles from "./skeleton.module.css";

export type SkeletonProps = {
  loading: boolean;
  /** The real content, or text of a likely length. The bar takes its exact size, so nothing jumps. */
  children: ReactNode;
  className?: string;
};

/** Goes around each piece of text. Put `aria-busy` on the region that is loading. */
export function Skeleton({ loading, children, className }: SkeletonProps) {
  if (!loading) return children;
  return (
    <span className={[styles.skeleton, className].filter(Boolean).join(" ")} aria-hidden="true" inert>
      {children}
    </span>
  );
}
