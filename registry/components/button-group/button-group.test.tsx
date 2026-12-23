import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { Button } from "../button/button";
import { ButtonGroup, ButtonGroupSeparator } from "./button-group";

it("names the group and hides the separator", () => {
  render(
    <ButtonGroup aria-label="Pages" orientation="vertical">
      <Button>One</Button>
      <ButtonGroupSeparator data-testid="separator" />
      <Button>Two</Button>
    </ButtonGroup>,
  );
  expect(screen.getByRole("group", { name: "Pages" })).toHaveAttribute("data-orientation", "vertical");
  expect(screen.getByTestId("separator")).toHaveAttribute("aria-hidden", "true");
});
