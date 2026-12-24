import { Tab, TabPanel, Tabs, TabsList } from "./tabs";

export function Sections() {
  return (
    <Tabs defaultValue="plan">
      <TabsList aria-label="Session">
        <Tab value="plan">Plan</Tab>
        <Tab value="swimmers">Swimmers</Tab>
        <Tab value="safety">Safety</Tab>
      </TabsList>
      <TabPanel value="plan">Out to the second buoy and back, 2 km in total.</TabPanel>
      <TabPanel value="swimmers">Twelve people are coming.</TabPanel>
      <TabPanel value="safety">One kayak, two marshals and a warm van.</TabPanel>
    </Tabs>
  );
}
