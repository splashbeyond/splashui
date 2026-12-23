"use client";

import type { ComponentProps } from "react";
import { Avatar as AvatarPrimitive } from "radix-ui";
import styles from "./avatar.module.css";

export type AvatarProps = Omit<ComponentProps<typeof AvatarPrimitive.Root>, "asChild" | "children"> & {
  /** Used for the initials and as the image's text. */
  name: string;
  src?: string;
  size?: "sm" | "md" | "lg";
  /** Hide it from screen readers when the name is written beside it. */
  decorative?: boolean;
};

function initials(name: string) {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const picked = words.length > 1 ? [words[0], words.at(-1)] : words;
  return picked.map((word) => Array.from(word ?? "")[0]?.toLocaleUpperCase()).join("");
}

export function Avatar({ name, src, size = "md", decorative = false, className, ...props }: AvatarProps) {
  return (
    <AvatarPrimitive.Root
      {...props}
      className={[styles.avatar, className].filter(Boolean).join(" ")}
      data-size={size}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : name}
      aria-hidden={decorative || undefined}
    >
      {src && <AvatarPrimitive.Image className={styles.image} src={src} alt="" />}
      {/* Drawn by CSS, so the initials never count as the label of a button around them. */}
      <AvatarPrimitive.Fallback
        className={styles.initials}
        delayMs={src ? 300 : undefined}
        data-initials={initials(name)}
      />
    </AvatarPrimitive.Root>
  );
}
