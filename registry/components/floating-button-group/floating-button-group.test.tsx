import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { FloatingButton, FloatingButtonGroup } from "./floating-button-group";

it("is one tab stop, with arrow keys inside", async () => {
  const onClick = vi.fn();
  render(
    <>
      <FloatingButtonGroup aria-label="Tools">
        <FloatingButton label="Select" icon={<svg />} pressed />
        <FloatingButton label="Pan" icon={<svg />} onClick={onClick} />
      </FloatingButtonGroup>
      <button>After</button>
    </>,
  );
  await userEvent.tab();
  expect(screen.getByRole("button", { name: "Select", pressed: true })).toHaveFocus();
  await userEvent.keyboard("{ArrowRight}{Enter}");
  expect(onClick).toHaveBeenCalledOnce();
  await userEvent.tab();
  expect(screen.getByText("After")).toHaveFocus();
});
