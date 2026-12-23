import { Bold } from "lucide-react";
import { Button } from "../button/button";
import { Tooltip } from "./tooltip";

export function OnAnIcon() {
  return (
    <Tooltip content="Bold" shortcut="⌘B">
      <Button iconOnly aria-label="Bold">
        <Bold />
      </Button>
    </Tooltip>
  );
}
