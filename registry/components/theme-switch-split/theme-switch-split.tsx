"use client";

import { ThemeRevealButton, type ThemeRevealButtonProps } from "../theme-switch/theme-switch";

export type ThemeSwitchSplitProps = Omit<ThemeRevealButtonProps, "reveal">;

export function ThemeSwitchSplit(props: ThemeSwitchSplitProps) {
  return <ThemeRevealButton {...props} reveal="split" />;
}
