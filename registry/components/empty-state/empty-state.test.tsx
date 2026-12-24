import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { EmptyState } from "./empty-state";

it("says why, what next, and offers the way forward", () => {
  render(
    <EmptyState title="No sessions" headingLevel={3} action={<button>Plan one</button>}>
      They appear here.
    </EmptyState>,
  );
  expect(screen.getByRole("heading", { level: 3, name: "No sessions" })).toBeInTheDocument();
  expect(screen.getByText("They appear here.")).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Plan one" })).toBeInTheDocument();
});
