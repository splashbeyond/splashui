import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { DropdownMenuItem } from "../dropdown-menu/dropdown-menu";
import { SplitButton } from "./split-button";

it("keeps the default action and the alternatives apart", async () => {
  const onClick = vi.fn();
  const onSelect = vi.fn();
  render(
    <SplitButton
      label="Publish"
      menuLabel="More ways to publish"
      onClick={onClick}
      menu={<DropdownMenuItem onSelect={onSelect}>Schedule</DropdownMenuItem>}
    >
      Publish now
    </SplitButton>,
  );
  await userEvent.click(screen.getByRole("button", { name: "Publish now" }));
  expect(onClick).toHaveBeenCalledOnce();
  await userEvent.click(screen.getByRole("button", { name: "More ways to publish" }));
  await userEvent.click(screen.getByRole("menuitem", { name: "Schedule" }));
  expect(onSelect).toHaveBeenCalledOnce();
  expect(onClick).toHaveBeenCalledOnce();
});
