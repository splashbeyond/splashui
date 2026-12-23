import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import { Button } from "../button/button";
import { Tooltip } from "./tooltip";

it("describes its control on focus and hides on Escape", async () => {
  render(
    <Tooltip content="Bold text">
      <Button>B</Button>
    </Tooltip>,
  );
  await userEvent.tab();
  expect(await screen.findByRole("tooltip")).toHaveTextContent("Bold text");
  expect(screen.getByRole("button")).toHaveAccessibleDescription("Bold text");
  await userEvent.keyboard("{Escape}");
  await waitFor(() => expect(screen.queryByRole("tooltip")).not.toBeInTheDocument());
});
