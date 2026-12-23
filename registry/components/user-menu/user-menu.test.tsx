import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { UserMenu } from "./user-menu";

const user = { name: "Ada Example", email: "ada@example.com" };

it("changes theme without closing", async () => {
  const onThemeChange = vi.fn();
  render(<UserMenu user={user} theme="light" onThemeChange={onThemeChange} />);
  await userEvent.click(screen.getByRole("button", { name: "Account menu, Ada Example" }));
  await userEvent.click(screen.getByRole("menuitemradio", { name: "Dark" }));
  expect(onThemeChange).toHaveBeenCalledWith("dark");
  expect(screen.getByRole("menu")).toBeInTheDocument();
});

it("stays open until sign out finishes", async () => {
  let finish = () => {};
  const onSignOut = vi.fn(() => new Promise<void>((resolve) => (finish = resolve)));
  render(<UserMenu user={user} onSignOut={onSignOut} />);
  await userEvent.click(screen.getByRole("button"));
  await userEvent.click(screen.getByRole("menuitem", { name: "Sign out" }));
  await userEvent.click(screen.getByRole("menuitem", { name: "Sign out" }));
  expect(onSignOut).toHaveBeenCalledOnce();
  expect(screen.getByRole("menu")).toBeInTheDocument();
  finish();
  await waitFor(() => expect(screen.queryByRole("menu")).not.toBeInTheDocument());
});
