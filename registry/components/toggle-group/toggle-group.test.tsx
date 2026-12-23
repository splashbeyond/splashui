import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { ToggleGroup, ToggleGroupItem } from "./toggle-group";

const items = ["a", "b"].map((value) => (
  <ToggleGroupItem key={value} value={value}>
    {value}
  </ToggleGroupItem>
));

it("allows several at once, and moves by arrow key", async () => {
  const onValueChange = vi.fn();
  render(
    <ToggleGroup type="multiple" aria-label="Style" defaultValue={["a"]} onValueChange={onValueChange}>
      {items}
    </ToggleGroup>,
  );
  await userEvent.tab();
  await userEvent.keyboard("{ArrowRight} ");
  expect(onValueChange).toHaveBeenCalledWith(["a", "b"]);
});

it("allows one at a time when single", async () => {
  const onValueChange = vi.fn();
  render(
    <ToggleGroup type="single" aria-label="Style" defaultValue="a" onValueChange={onValueChange}>
      {items}
    </ToggleGroup>,
  );
  await userEvent.click(screen.getByText("b"));
  expect(onValueChange).toHaveBeenCalledWith("b");
});
