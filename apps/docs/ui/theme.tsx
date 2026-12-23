"use client";

import { createContext, use, type ReactNode } from "react";
import { Moon, Sun } from "lucide-react";
import { Button } from "../../../registry/components/button/button";
import { useTheme } from "../../../registry/components/theme-switch/theme-switch";
import styles from "./shell.module.css";

const ThemeContext = createContext<ReturnType<typeof useTheme>>(["system", () => {}]);
export const useSiteTheme = () => use(ThemeContext);

export function SiteTheme({ children }: { children: ReactNode }) {
  return <ThemeContext value={useTheme()}>{children}</ThemeContext>;
}

export function ThemeButton() {
  const [, setTheme] = useSiteTheme();
  return (
    <Button
      iconOnly
      size="sm"
      variant="quiet"
      aria-label="Switch between light and dark"
      onClick={() => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark")}
    >
      <Sun className={styles.sun} />
      <Moon className={styles.moon} />
    </Button>
  );
}
