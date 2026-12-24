import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";

it("opens from its trigger, says what it is for and closes with Escape", async () => {
  render(
    <Popover>
      <PopoverTrigger>
        <button>Filter</button>
      </PopoverTrigger>
      <PopoverContent aria-label="Filter sessions">Controls</PopoverContent>
    </Popover>,
  );
  await userEvent.click(screen.getByRole("button", { name: "Filter" }));
  expect(screen.getByRole("dialog", { name: "Filter sessions" })).toBeInTheDocument();
  await userEvent.keyboard("{Escape}");
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Filter" })).toHaveFocus();
});
