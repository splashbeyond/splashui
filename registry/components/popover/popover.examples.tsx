import { SlidersHorizontal } from "lucide-react";
import { Button } from "../button/button";
import { Switch } from "../switch/switch";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";

const row = { display: "flex", justifyContent: "space-between", gap: "var(--splash-gap-grouped)" };

export function Filters() {
  return (
    <Popover>
      <PopoverTrigger>
        <Button startIcon={<SlidersHorizontal />}>Filter</Button>
      </PopoverTrigger>
      <PopoverContent aria-label="Filter sessions">
        <label style={row}>
          With space left <Switch defaultChecked />
        </label>
        <label style={row}>
          Good for beginners <Switch />
        </label>
      </PopoverContent>
    </Popover>
  );
}
