import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { CopyButton } from "./copy-button";

it("copies the value and says so", async () => {
  const user = userEvent.setup();
  render(<CopyButton value="hello" />);
  await user.click(screen.getByRole("button", { name: "Copy" }));
  expect(await screen.findByRole("status")).toHaveTextContent("Copied");
  expect(await navigator.clipboard.readText()).toBe("hello");
});

it("admits it when copying fails", async () => {
  const user = userEvent.setup();
  vi.spyOn(navigator.clipboard, "writeText").mockRejectedValue(new Error("blocked"));
  render(<CopyButton value="hello" iconOnly label="Copy link" />);
  await user.click(screen.getByRole("button", { name: "Copy link" }));
  await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("Couldn't copy"));
});
