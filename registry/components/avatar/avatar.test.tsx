import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { Avatar } from "./avatar";

it.each([
  ["Ada Example", "AE"],
  ["ada", "A"],
  ["  Ada  Middle Example ", "AE"],
  ["", ""],
])("shortens %j to %j", (name, initials) => {
  const { container } = render(<Avatar name={name} />);
  expect(container.querySelector("[data-initials]")).toHaveAttribute("data-initials", initials);
});

it("is named after the person, unless it is decorative", () => {
  const { rerender } = render(<Avatar name="Ada Example" />);
  expect(screen.getByRole("img", { name: "Ada Example" })).toBeInTheDocument();
  rerender(<Avatar name="Ada Example" decorative />);
  expect(screen.queryByRole("img")).not.toBeInTheDocument();
});
