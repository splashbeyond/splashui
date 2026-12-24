import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { Input } from "../input/input";
import { FormField } from "./form-field";

it("ties the label, hint and error to the control", () => {
  const { rerender } = render(
    <FormField label="Distance" hint="In kilometres." error={null}>
      <Input />
    </FormField>,
  );
  const input = screen.getByLabelText("Distance");
  expect(input).toHaveAccessibleDescription("In kilometres.");
  expect(input).not.toHaveAttribute("aria-invalid");
  rerender(
    <FormField label="Distance" hint="In kilometres." error="Enter a number.">
      <Input />
    </FormField>,
  );
  expect(input).toHaveAccessibleDescription("Enter a number.");
  expect(input).toBeInvalid();
});

it("keeps a line free before there is an error", () => {
  const { container } = render(
    <FormField label="Distance" error={null}>
      <Input />
    </FormField>,
  );
  expect(container.querySelector("p")).toBeEmptyDOMElement();
});
