import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { ThemeSwitchSplit } from "./theme-switch-split";

it("asks for the other theme, even without view transitions", async () => {
  const onThemeChange = vi.fn();
  render(<ThemeSwitchSplit theme="dark" onThemeChange={onThemeChange} />);
  const button = screen.getByRole("button", { name: "Dark theme" });
  expect(button).toHaveAttribute("aria-pressed", "true");
  await userEvent.click(button);
  expect(onThemeChange).toHaveBeenCalledWith("light");
});
