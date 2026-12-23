"use client";

import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { Monitor, Moon, Sun } from "lucide-react";
import { Button, type ButtonProps } from "../button/button";
import { ToggleGroup, ToggleGroupItem } from "../toggle-group/toggle-group";
import { Tooltip } from "../tooltip/tooltip";

export type Theme = "light" | "dark" | "system";

const DARK = "(prefers-color-scheme: dark)";

/** Sets `data-theme` on the page. */
export function applyTheme(theme: Theme) {
  const dark = theme === "dark" || (theme === "system" && matchMedia(DARK).matches);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
}

/** Remembers the choice and follows the system when asked to. */
export function useTheme(storageKey = "theme") {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    setTheme(saved === "light" || saved === "dark" ? saved : "system");
  }, [storageKey]);

  useEffect(() => {
    // Not read yet. Applying now would flash the wrong theme.
    if (!theme) return;
    applyTheme(theme);
    if (theme !== "system") return;
    const query = matchMedia(DARK);
    const follow = () => applyTheme("system");
    query.addEventListener("change", follow);
    return () => query.removeEventListener("change", follow);
  }, [theme]);

  function choose(next: Theme) {
    localStorage.setItem(storageKey, next);
    setTheme(next);
  }

  return [theme ?? "system", choose] as const;
}

const options = [
  { value: "light", Icon: Sun },
  { value: "dark", Icon: Moon },
  { value: "system", Icon: Monitor },
] as const;

export type ThemeSwitchProps = {
  value: Theme;
  onValueChange: (theme: Theme) => void;
  size?: "sm" | "md" | "lg";
  label?: string;
  labels?: Record<Theme, string>;
  /** Shows the names beside the icons. */
  showLabels?: boolean;
  className?: string;
};

export function ThemeSwitch({
  value,
  onValueChange,
  size = "sm",
  label = "Theme",
  labels = { light: "Light", dark: "Dark", system: "System" },
  showLabels = false,
  className,
}: ThemeSwitchProps) {
  return (
    <ToggleGroup
      type="single"
      aria-label={label}
      size={size}
      className={className}
      value={value}
      // Pressing the current theme would clear it, and there is always a theme.
      onValueChange={(next: string) => next && onValueChange(next as Theme)}
    >
      {options.map(({ value: option, Icon }) =>
        showLabels ? (
          <ToggleGroupItem key={option} value={option}>
            <Icon />
            {labels[option]}
          </ToggleGroupItem>
        ) : (
          <ToggleGroupItem key={option} value={option} aria-label={labels[option]} title={labels[option]}>
            <Icon />
          </ToggleGroupItem>
        ),
      )}
    </ToggleGroup>
  );
}

const reveals = {
  rise: ["inset(100% 0 0 0)", "inset(0)"],
  split: ["inset(0 50%)", "inset(0)"],
};

/** Runs a theme change behind a page-wide reveal. Without support, or with reduced motion, it just changes. */
export async function revealTheme(kind: keyof typeof reveals, change: () => void) {
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    change();
    return;
  }
  const transition = document.startViewTransition(() => flushSync(change));
  await transition.ready;
  const timing = { duration: 500, easing: "cubic-bezier(0.6, 0, 0.4, 1)" };
  const root = document.documentElement;
  root.animate({ opacity: [1, 1] }, { ...timing, pseudoElement: "::view-transition-old(root)" });
  root.animate(
    { opacity: [1, 1], mixBlendMode: ["normal", "normal"], clipPath: reveals[kind] },
    { ...timing, pseudoElement: "::view-transition-new(root)" },
  );
}

export type ThemeRevealButtonProps = Pick<ButtonProps, "size" | "shape" | "className"> & {
  theme: "light" | "dark";
  /** Must set the new theme before it returns. */
  onThemeChange: (theme: "light" | "dark") => void;
  reveal: keyof typeof reveals;
  label?: string;
};

export function ThemeRevealButton({ theme, onThemeChange, reveal, label = "Dark theme", ...props }: ThemeRevealButtonProps) {
  return (
    <Tooltip content={label}>
      <Button
        {...props}
        iconOnly
        aria-label={label}
        aria-pressed={theme === "dark"}
        onClick={() => void revealTheme(reveal, () => onThemeChange(theme === "dark" ? "light" : "dark"))}
      >
        {theme === "dark" ? <Moon /> : <Sun />}
      </Button>
    </Tooltip>
  );
}
