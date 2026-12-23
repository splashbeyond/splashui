import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { Toggle } from "./toggle";

it("reports and shows its pressed state", async () => {
  const onPressedChange = vi.fn();
  render(<Toggle onPressedChange={onPressedChange}>Bold</Toggle>);
  await userEvent.click(screen.getByRole("button", { name: "Bold", pressed: false }));
  expect(onPressedChange).toHaveBeenCalledWith(true);
  expect(screen.getByRole("button", { name: "Bold", pressed: true })).toBeInTheDocument();
});
