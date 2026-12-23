"use client";

import { ThemeRevealButton, type ThemeRevealButtonProps } from "../theme-switch/theme-switch";

export type ThemeSwitchRiseProps = Omit<ThemeRevealButtonProps, "reveal">;

export function ThemeSwitchRise(props: ThemeSwitchRiseProps) {
  return <ThemeRevealButton {...props} reveal="rise" />;
}
