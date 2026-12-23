import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { Button } from "../button/button";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "./dialog";

const content = (
  <DialogContent
    title="Archive this project?"
    description="You can restore it."
    footer={
      <DialogClose>
        <Button>Cancel</Button>
      </DialogClose>
    }
  />
);

it.each(["{Escape}", "{Enter}"])("opens from its trigger, takes focus, and gives it back on %s", async (key) => {
  render(
    <Dialog>
      <DialogTrigger>
        <Button>Archive</Button>
      </DialogTrigger>
      {content}
    </Dialog>,
  );
  const trigger = screen.getByRole("button", { name: "Archive" });
  await userEvent.click(trigger);
  expect(screen.getByRole("dialog", { name: "Archive this project?" })).toHaveAccessibleDescription(
    "You can restore it.",
  );
  await waitFor(() => expect(screen.getByRole("button", { name: "Cancel" })).toHaveFocus());

  await userEvent.keyboard(key);
  await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  await waitFor(() => expect(trigger).toHaveFocus());
});

it("follows its owner when controlled", async () => {
  const onOpenChange = vi.fn();
  const { rerender } = render(
    <Dialog open onOpenChange={onOpenChange}>
      {content}
    </Dialog>,
  );
  await userEvent.click(screen.getByRole("button", { name: "Close" }));
  expect(onOpenChange).toHaveBeenCalledWith(false);
  expect(screen.getByRole("dialog")).toBeInTheDocument();
  rerender(
    <Dialog open={false} onOpenChange={onOpenChange}>
      {content}
    </Dialog>,
  );
  await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
});
