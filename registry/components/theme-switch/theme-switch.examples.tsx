"use client";

import { useState } from "react";
import { ThemeSwitch, type Theme } from "./theme-switch";

export function IconsAndLabels() {
  const [theme, setTheme] = useState<Theme>("system");
  return (
    <>
      <ThemeSwitch value={theme} onValueChange={setTheme} />
      <ThemeSwitch label="Theme with names" value={theme} onValueChange={setTheme} showLabels />
    </>
  );
}
