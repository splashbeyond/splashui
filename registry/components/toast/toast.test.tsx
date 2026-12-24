import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { ToastProvider, useToast } from "./toast";

function Send({ onUndo }: { onUndo: () => void }) {
  const toast = useToast();
  return <button onClick={() => toast({ title: "Sent", action: { label: "Undo", onSelect: onUndo } })}>Send</button>;
}

it("shows the newest message, offers its action and closes", async () => {
  const onUndo = vi.fn();
  render(
    <ToastProvider>
      <Send onUndo={onUndo} />
    </ToastProvider>,
  );
  await userEvent.click(screen.getByRole("button", { name: "Send" }));
  await userEvent.click(screen.getByRole("button", { name: "Send" }));
  expect(screen.getAllByRole("button", { name: "Undo" })).toHaveLength(1);
  await userEvent.click(screen.getByRole("button", { name: "Undo" }));
  expect(onUndo).toHaveBeenCalledOnce();
  expect(screen.queryByRole("button", { name: "Undo" })).not.toBeInTheDocument();
});
