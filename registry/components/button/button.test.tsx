import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { Button } from "./button";

it("is quiet and does not submit unless asked", () => {
  render(<Button>Save changes</Button>);
  const button = screen.getByRole("button", { name: "Save changes" });
  expect(button).toHaveAttribute("type", "button");
  expect(button).toHaveAttribute("data-variant", "secondary");
});

it("passes native props through", () => {
  const ref = vi.fn();
  render(
    <Button ref={ref} className="mine" aria-describedby="hint" name="action">
      Save
    </Button>,
  );
  const button = screen.getByRole("button");
  expect(button).toHaveClass("button", "mine");
  expect(button).toHaveAttribute("aria-describedby", "hint");
  expect(button).toHaveAttribute("name", "action");
  expect(ref).toHaveBeenCalledWith(button);
});

it("responds to click, Enter and Space", async () => {
  const onClick = vi.fn();
  render(<Button onClick={onClick}>Save</Button>);
  await userEvent.click(screen.getByRole("button"));
  await userEvent.keyboard("{Enter} ");
  expect(onClick).toHaveBeenCalledTimes(3);
});

it("keeps focus but blocks presses and submits while loading", async () => {
  const onClick = vi.fn();
  const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault());
  const form = (loading: boolean) => (
    <form onSubmit={onSubmit}>
      <input aria-label="Name" />
      <Button type="submit" onClick={onClick} loading={loading} loadingLabel="Saving">
        Save
      </Button>
    </form>
  );
  const { rerender } = render(form(false));
  screen.getByRole("button").focus();
  rerender(form(true));

  const button = screen.getByRole("button", { name: "Save Saving" });
  expect(button).toHaveFocus();
  expect(button).toHaveAttribute("aria-busy", "true");
  await userEvent.click(button);
  await userEvent.type(screen.getByLabelText("Name"), "a{Enter}");
  expect(onClick).not.toHaveBeenCalled();
  expect(onSubmit).not.toHaveBeenCalled();
});

it("styles a link without turning it into a button", () => {
  render(
    <Button asChild>
      <a href="/guide">Read the guide</a>
    </Button>,
  );
  const link = screen.getByRole("link", { name: "Read the guide" });
  expect(link).toHaveClass("button");
  expect(link).not.toHaveAttribute("type");
});
