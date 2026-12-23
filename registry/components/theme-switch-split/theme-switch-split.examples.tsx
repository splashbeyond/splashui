"use client";

import { useEffect, useState } from "react";
import { applyTheme } from "../theme-switch/theme-switch";
import { ThemeSwitchSplit } from "./theme-switch-split";

export function Page() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  useEffect(() => setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light"), []);
  return (
    <ThemeSwitchSplit
      theme={theme}
      onThemeChange={(next) => {
        setTheme(next);
        applyTheme(next);
      }}
    />
  );
}
