import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import { Everything } from "./dropdown-menu.examples";

it("opens by keyboard, skips disabled items, and returns focus", async () => {
  render(<Everything />);
  const trigger = screen.getByRole("button", { name: "File options" });
  trigger.focus();
  await userEvent.keyboard("{Enter}");
  await waitFor(() => expect(screen.getByRole("menuitem", { name: /Rename/ })).toHaveFocus());
  await userEvent.keyboard("{ArrowDown}{ArrowDown}");
  expect(screen.getByRole("menuitem", { name: "Move to" })).toHaveFocus();
  await userEvent.keyboard("{Escape}");
  await waitFor(() => expect(trigger).toHaveFocus());
});

it("keeps checkbox and radio choices", async () => {
  render(<Everything />);
  const open = () => userEvent.click(screen.getByRole("button", { name: "File options" }));
  await open();
  await userEvent.click(screen.getByRole("menuitemcheckbox", { name: "Show grid" }));
  await open();
  expect(screen.getByRole("menuitemcheckbox", { name: "Show grid" })).not.toBeChecked();
  await userEvent.click(screen.getByRole("menuitemradio", { name: "Date" }));
  await open();
  expect(screen.getByRole("menuitemradio", { name: "Date" })).toBeChecked();
});
