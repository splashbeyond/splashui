import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { Input } from "./input";

it("takes text and passes on what a form needs", async () => {
  const onChange = vi.fn();
  render(<Input aria-label="Name" name="name" startIcon={<svg />} onChange={onChange} />);
  const input = screen.getByRole("textbox", { name: "Name" });
  await userEvent.type(input, "Ada");
  expect(input).toHaveValue("Ada");
  expect(input).toHaveAttribute("name", "name");
  expect(onChange).toHaveBeenCalledTimes(3);
});
