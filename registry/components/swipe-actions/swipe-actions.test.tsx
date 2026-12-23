import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { SwipeActions } from "./swipe-actions";

it("offers every swipe action in the menu", async () => {
  const onArchive = vi.fn();
  render(
    <SwipeActions
      menuLabel="Actions for Report"
      leading={[{ label: "Read", icon: <svg />, onSelect: () => {} }]}
      trailing={[{ label: "Archive", icon: <svg />, onSelect: onArchive }]}
    >
      Report
    </SwipeActions>,
  );
  await userEvent.click(screen.getByRole("button", { name: "Actions for Report" }));
  expect(screen.getAllByRole("menuitem").map((item) => item.textContent)).toEqual(["Read", "Archive"]);
  await userEvent.click(screen.getByRole("menuitem", { name: "Archive" }));
  expect(onArchive).toHaveBeenCalledOnce();
});
