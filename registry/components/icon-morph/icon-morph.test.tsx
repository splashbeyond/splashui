import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { IconMorph } from "./icon-morph";

it("changes state and stays out of the accessible name", () => {
  const { rerender } = render(
    <button aria-label="Menu">
      <IconMorph name="menu" />
    </button>,
  );
  const icon = screen.getByRole("button", { name: "Menu" }).firstElementChild;
  expect(icon).not.toHaveAttribute("data-active");
  rerender(
    <button aria-label="Menu">
      <IconMorph name="menu" active />
    </button>,
  );
  expect(icon).toHaveAttribute("data-active");
  expect(icon).toHaveAttribute("aria-hidden", "true");
});
