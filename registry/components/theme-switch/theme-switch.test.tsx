import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { beforeEach } from "vitest";
import { ThemeSwitch, useTheme } from "./theme-switch";

let systemIsDark = false;
beforeEach(() => {
  localStorage.clear();
  vi.stubGlobal("matchMedia", () => ({
    matches: systemIsDark,
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
});

function App() {
  const [theme, setTheme] = useTheme();
  return <ThemeSwitch value={theme} onValueChange={setTheme} />;
}

it("follows the system until a theme is chosen, then remembers it", async () => {
  systemIsDark = true;
  const { unmount } = render(<App />);
  expect(document.documentElement).toHaveAttribute("data-theme", "dark");
  await userEvent.click(screen.getByRole("radio", { name: "Light" }));
  expect(document.documentElement).toHaveAttribute("data-theme", "light");
  unmount();
  render(<App />);
  expect(screen.getByRole("radio", { name: "Light" })).toBeChecked();
});

it("always keeps one theme chosen", async () => {
  const onValueChange = vi.fn();
  render(<ThemeSwitch value="dark" onValueChange={onValueChange} />);
  await userEvent.click(screen.getByRole("radio", { name: "Dark" }));
  expect(onValueChange).not.toHaveBeenCalled();
});
