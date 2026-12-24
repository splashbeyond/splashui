import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import { Drawer, DrawerContent, DrawerTrigger } from "./drawer";

it("leaves the page usable and gives focus back when it closes", async () => {
  render(
    <>
      <Drawer>
        <DrawerTrigger>
          <button>Edit</button>
        </DrawerTrigger>
        <DrawerContent title="Edit session">Fields</DrawerContent>
      </Drawer>
      <button>Outside</button>
    </>,
  );
  await userEvent.click(screen.getByRole("button", { name: "Edit" }));
  expect(screen.getByRole("dialog", { name: "Edit session" })).toBeInTheDocument();
  await userEvent.click(screen.getByRole("button", { name: "Outside" }));
  expect(screen.getByRole("dialog")).toBeInTheDocument();
  screen.getByRole("button", { name: "Close" }).focus();
  await userEvent.keyboard("{Escape}");
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Edit" })).toHaveFocus();
});
