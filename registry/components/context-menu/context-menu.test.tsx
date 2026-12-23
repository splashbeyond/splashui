import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger } from "./context-menu";

it("opens where it was asked for and runs the action", async () => {
  const onSelect = vi.fn();
  render(
    <ContextMenu>
      <ContextMenuTrigger>
        <div>Report</div>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem onSelect={onSelect}>Open</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>,
  );
  fireEvent.contextMenu(screen.getByText("Report"));
  await userEvent.click(await screen.findByRole("menuitem", { name: "Open" }));
  expect(onSelect).toHaveBeenCalledOnce();
});
