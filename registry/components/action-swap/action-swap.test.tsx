import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { ActionSwap, type ActionSwapState } from "./action-swap";

const states: [ActionSwapState, ActionSwapState] = [
  { id: "follow", label: "Follow" },
  { id: "following", label: "Following", pendingLabel: "Adding" },
];

it("moves on once the action succeeds", async () => {
  let finish = () => {};
  const onValueChange = vi.fn();
  render(
    <ActionSwap
      states={states}
      onValueChange={onValueChange}
      onAction={() => new Promise<void>((resolve) => (finish = resolve))}
    />,
  );
  await userEvent.click(screen.getByRole("button", { name: "Follow" }));
  expect(screen.getByRole("button", { name: "Adding" })).toHaveAttribute("aria-busy", "true");
  finish();
  expect(await screen.findByRole("button", { name: "Following" })).toBeInTheDocument();
  expect(onValueChange).toHaveBeenCalledWith("following");
});

it("stays where it was when the action fails", async () => {
  const onValueChange = vi.fn();
  render(<ActionSwap states={states} onValueChange={onValueChange} onAction={() => Promise.reject(new Error("no"))} />);
  await userEvent.click(screen.getByRole("button"));
  expect(await screen.findByRole("button", { name: "Try again" })).toBeInTheDocument();
  expect(onValueChange).not.toHaveBeenCalled();
});
