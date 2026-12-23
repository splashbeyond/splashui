import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { Reactions } from "./reactions";

const options = [
  { id: "like", label: "Like", icon: <svg /> },
  { id: "love", label: "Love", icon: <svg /> },
];

it("counts yours in, and removes a reaction nobody has left", async () => {
  const onValueChange = vi.fn();
  render(
    <Reactions
      options={options}
      defaultValue={[{ id: "like", count: 1, reacted: true }]}
      onValueChange={onValueChange}
    />,
  );
  await userEvent.click(screen.getByRole("button", { name: "Like, 1", pressed: true }));
  expect(onValueChange).toHaveBeenLastCalledWith([], { id: "like", reacted: false });
  await userEvent.click(screen.getByRole("button", { name: "Add reaction" }));
  await userEvent.click(screen.getByRole("button", { name: "Love" }));
  expect(screen.getByRole("button", { name: "Love, 1", pressed: true })).toBeInTheDocument();
});
