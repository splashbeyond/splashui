import { Bold, Italic, Underline } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "./toggle-group";

const items = [
  ["bold", "Bold", Bold],
  ["italic", "Italic", Italic],
  ["underline", "Underline", Underline],
] as const;

export function Several() {
  return (
    <ToggleGroup type="multiple" aria-label="Text style" defaultValue={["bold"]}>
      {items.map(([value, label, Icon]) => (
        <ToggleGroupItem key={value} value={value} aria-label={label}>
          <Icon />
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}

export function SpacedAndVertical() {
  return (
    <>
      <ToggleGroup type="single" aria-label="Priority" joined={false} variant="quiet" defaultValue="high">
        <ToggleGroupItem value="low">Low</ToggleGroupItem>
        <ToggleGroupItem value="high">High</ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup type="single" aria-label="Position" orientation="vertical" defaultValue="top">
        <ToggleGroupItem value="top">Top</ToggleGroupItem>
        <ToggleGroupItem value="bottom">Bottom</ToggleGroupItem>
      </ToggleGroup>
    </>
  );
}
