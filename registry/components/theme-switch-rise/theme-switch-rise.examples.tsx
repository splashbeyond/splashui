"use client";

import { useEffect, useState } from "react";
import { applyTheme } from "../theme-switch/theme-switch";
import { ThemeSwitchRise } from "./theme-switch-rise";

export function Page() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  useEffect(() => setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light"), []);
  return (
    <ThemeSwitchRise
      theme={theme}
      onThemeChange={(next) => {
        setTheme(next);
        applyTheme(next);
      }}
    />
  );
}
