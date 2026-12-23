import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { ActionButton } from "./action-button";

const words = { label: "Save", pendingLabel: "Saving", successLabel: "Saved" };

it("runs once, reports progress, and resets", async () => {
  let finish = () => {};
  const onAction = vi.fn(() => new Promise<void>((resolve) => (finish = resolve)));
  render(<ActionButton {...words} onAction={onAction} resetAfterMs={30} />);
  await userEvent.click(screen.getByRole("button", { name: "Save" }));
  await userEvent.click(screen.getByRole("button", { name: "Saving" }));
  expect(onAction).toHaveBeenCalledOnce();
  expect(screen.getByRole("status")).toHaveTextContent("Saving");
  finish();
  expect(await screen.findByRole("button", { name: "Saved" })).toBeInTheDocument();
  expect(await screen.findByRole("button", { name: "Save" })).toBeInTheDocument();
});

it("offers another try after a failure", async () => {
  const onActionError = vi.fn();
  render(<ActionButton {...words} onAction={() => Promise.reject(new Error("no"))} onActionError={onActionError} />);
  await userEvent.click(screen.getByRole("button"));
  expect(await screen.findByRole("button", { name: "Try again" })).toBeInTheDocument();
  expect(onActionError).toHaveBeenCalledOnce();
});
