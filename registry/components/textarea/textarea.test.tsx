import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import { FormField } from "../form-field/form-field";
import { Textarea } from "./textarea";

it("keeps line breaks and takes its label from the field", async () => {
  render(
    <FormField label="Notes">
      <Textarea />
    </FormField>,
  );
  await userEvent.type(screen.getByLabelText("Notes"), "One{Enter}Two");
  expect(screen.getByLabelText("Notes")).toHaveValue("One\nTwo");
});
