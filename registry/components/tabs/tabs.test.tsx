import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { Tab, TabPanel, Tabs, TabsList } from "./tabs";

it("shows one section at a time and moves with the arrow keys", async () => {
  const onValueChange = vi.fn();
  render(
    <Tabs defaultValue="one" onValueChange={onValueChange}>
      <TabsList aria-label="Parts">
        <Tab value="one">One</Tab>
        <Tab value="two">Two</Tab>
      </TabsList>
      <TabPanel value="one">First part</TabPanel>
      <TabPanel value="two">Second part</TabPanel>
    </Tabs>,
  );
  screen.getByRole("tab", { name: "One" }).focus();
  await userEvent.keyboard("{ArrowRight}");
  expect(onValueChange).toHaveBeenCalledWith("two");
  expect(screen.getByRole("tabpanel", { name: "Two" })).toHaveTextContent("Second part");
  expect(screen.queryByText("First part")).not.toBeInTheDocument();
});
