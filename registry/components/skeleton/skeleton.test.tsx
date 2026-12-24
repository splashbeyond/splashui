import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { Skeleton } from "./skeleton";

it("hides placeholder text from everyone until it is real", () => {
  const { rerender } = render(<Skeleton loading>Sunday swim</Skeleton>);
  expect(screen.getByText("Sunday swim")).toHaveAttribute("aria-hidden", "true");
  rerender(<Skeleton loading={false}>Sunday swim</Skeleton>);
  expect(document.querySelector("[aria-hidden]")).toBeNull();
  expect(document.body).toHaveTextContent("Sunday swim");
});
