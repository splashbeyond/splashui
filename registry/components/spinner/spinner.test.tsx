import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { Spinner } from "./spinner";

it("speaks only when it has a label", () => {
  const { rerender } = render(<Spinner />);
  expect(screen.queryByRole("status")).not.toBeInTheDocument();
  rerender(<Spinner label="Loading messages" />);
  expect(screen.getByRole("status")).toHaveTextContent("Loading messages");
});
