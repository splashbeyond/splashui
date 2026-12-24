import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { FormField } from "../form-field/form-field";
import { Select } from "./select";

const options = [{ value: "pier", label: "North pier" }];

it("takes its name and error from the field, and shows the chosen label", () => {
  render(
    <FormField label="Place" error="Choose a place.">
      <Select options={options} defaultValue="pier" />
    </FormField>,
  );
  const select = screen.getByRole("combobox", { name: "Place" });
  expect(select).toHaveTextContent("North pier");
  expect(select).toHaveAccessibleDescription("Choose a place.");
});
