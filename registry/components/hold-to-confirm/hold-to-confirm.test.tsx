import { act, fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { HoldToConfirm } from "./hold-to-confirm";

const wait = (ms: number) => act(() => new Promise((resolve) => setTimeout(resolve, ms)));

it.each([
  ["pointer", (node: Element) => fireEvent.pointerDown(node, { button: 0 }), (node: Element) => fireEvent.pointerUp(node)],
  ["Space", (node: Element) => fireEvent.keyDown(node, { key: " " }), (node: Element) => fireEvent.keyUp(node, { key: " " })],
])("needs the full hold by %s", async (_, press, release) => {
  const onConfirm = vi.fn();
  render(<HoldToConfirm label="Hold to delete" confirmedLabel="Deleted" duration={60} onConfirm={onConfirm} />);
  const button = screen.getByRole("button");
  press(button);
  await wait(15);
  release(button);
  await wait(80);
  expect(onConfirm).not.toHaveBeenCalled();
  press(button);
  await wait(90);
  expect(onConfirm).toHaveBeenCalledOnce();
  expect(screen.getByRole("button", { name: "Deleted" })).toBeInTheDocument();
});

it("takes two presses from assistive technology, which can't hold", () => {
  const onConfirm = vi.fn();
  render(<HoldToConfirm label="Hold to delete" onConfirm={onConfirm} />);
  fireEvent.click(screen.getByRole("button"), { detail: 0 });
  expect(onConfirm).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", { name: "Press again to confirm" }), { detail: 0 });
  expect(onConfirm).toHaveBeenCalledOnce();
});
