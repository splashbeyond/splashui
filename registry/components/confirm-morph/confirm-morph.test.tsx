import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { ConfirmMorph } from "./confirm-morph";

const words = {
  label: "Delete files",
  prompt: "Delete 3 files?",
  confirmLabel: "Delete",
  pendingLabel: "Deleting",
  doneLabel: "Deleted",
};
const start = () => userEvent.click(screen.getByRole("button", { name: "Delete files" }));

it("starts on Cancel, and Escape goes back to the action", async () => {
  const onConfirm = vi.fn();
  render(<ConfirmMorph {...words} onConfirm={onConfirm} />);
  await start();
  expect(screen.getByRole("button", { name: "Cancel" })).toHaveFocus();
  await userEvent.keyboard("{Escape}");
  expect(screen.getByRole("button", { name: "Delete files" })).toHaveFocus();
  expect(onConfirm).not.toHaveBeenCalled();
});

it("confirms, then offers undo", async () => {
  const onConfirm = vi.fn(() => Promise.resolve());
  const onUndo = vi.fn();
  render(<ConfirmMorph {...words} onConfirm={onConfirm} onUndo={onUndo} />);
  await start();
  await userEvent.click(screen.getByRole("button", { name: "Delete" }));
  await userEvent.click(await screen.findByRole("button", { name: "Undo" }));
  expect(onConfirm).toHaveBeenCalledOnce();
  expect(onUndo).toHaveBeenCalledOnce();
  expect(await screen.findByRole("button", { name: "Delete files" })).toBeInTheDocument();
});

it("offers another try after a failure", async () => {
  const onConfirm = vi.fn(() => Promise.reject(new Error("no")));
  render(<ConfirmMorph {...words} onConfirm={onConfirm} />);
  await start();
  await userEvent.click(screen.getByRole("button", { name: "Delete" }));
  await userEvent.click(await screen.findByRole("button", { name: "Try again" }));
  await waitFor(() => expect(onConfirm).toHaveBeenCalledTimes(2));
});

it("runs once when a countdown ends, and not at all when cancelled", async () => {
  const onConfirm = vi.fn();
  render(<ConfirmMorph {...words} mode="countdown" countdown={0.3} onConfirm={onConfirm} />);
  await start();
  await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
  await act(() => new Promise((resolve) => setTimeout(resolve, 500)));
  expect(onConfirm).not.toHaveBeenCalled();
  await start();
  expect(await screen.findByRole("group", { name: "Deleted" })).toBeInTheDocument();
  expect(onConfirm).toHaveBeenCalledOnce();
});
