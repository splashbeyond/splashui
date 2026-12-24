import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { Progress } from "./progress";

it("says the amount in words and stays inside its limits", () => {
  render(<Progress label="Places taken" value={15} max={12} valueText="Full" />);
  const bar = screen.getByRole("progressbar", { name: "Places taken" });
  expect(bar).toHaveAttribute("aria-valuenow", "12");
  expect(bar).toHaveAttribute("aria-valuetext", "Full");
});
