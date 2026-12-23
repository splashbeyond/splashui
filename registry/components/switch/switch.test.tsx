import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { Switch } from "./switch";

it("toggles by itself from its label, Space and Enter", async () => {
  const onCheckedChange = vi.fn();
  render(
    <label>
      <Switch onCheckedChange={onCheckedChange} />
      Email me
    </label>,
  );
  const control = screen.getByRole("switch", { name: "Email me" });
  expect(control).not.toBeChecked();
  await userEvent.click(screen.getByText("Email me"));
  expect(control).toBeChecked();
  control.focus();
  await userEvent.keyboard(" {Enter}");
  expect(onCheckedChange.mock.calls).toEqual([[true], [false], [true]]);
});

it("follows its owner when controlled", async () => {
  const onCheckedChange = vi.fn();
  const { rerender } = render(<Switch aria-label="Sync" checked={false} onCheckedChange={onCheckedChange} />);
  await userEvent.click(screen.getByRole("switch"));
  expect(onCheckedChange).toHaveBeenCalledWith(true);
  expect(screen.getByRole("switch")).not.toBeChecked();
  rerender(<Switch aria-label="Sync" checked onCheckedChange={onCheckedChange} />);
  expect(screen.getByRole("switch")).toBeChecked();
});

it.each([{ loading: true }, { disabled: true }])("does not change with %o", async (props) => {
  const onCheckedChange = vi.fn();
  render(<Switch aria-label="Sync" onCheckedChange={onCheckedChange} {...props} />);
  await userEvent.click(screen.getByRole("switch"));
  expect(onCheckedChange).not.toHaveBeenCalled();
  expect(screen.getByRole("switch")).not.toBeChecked();
});
