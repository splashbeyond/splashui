"use client";

import { useState } from "react";
import { Hand, MousePointer2, Redo2, Square, Undo2 } from "lucide-react";
import { FloatingButton, FloatingButtonGroup, FloatingButtonSeparator } from "./floating-button-group";

const tools = [
  ["Select", "V", MousePointer2],
  ["Pan", "H", Hand],
  ["Rectangle", "R", Square],
] as const;

export function Tools() {
  const [active, setActive] = useState<string>("Select");
  return (
    <>
      <FloatingButtonGroup aria-label="Drawing tools">
        {tools.map(([label, shortcut, Icon]) => (
          <FloatingButton
            key={label}
            label={label}
            shortcut={shortcut}
            icon={<Icon />}
            pressed={active === label}
            onClick={() => setActive(label)}
          />
        ))}
        <FloatingButtonSeparator />
        <FloatingButton label="Undo" shortcut="⌘Z" icon={<Undo2 />} />
        <FloatingButton label="Redo" icon={<Redo2 />} disabled />
      </FloatingButtonGroup>
      <FloatingButtonGroup aria-label="History" variant="muted" size="sm" orientation="vertical">
        <FloatingButton label="Step back" icon={<Undo2 />} />
        <FloatingButton label="Step forward" icon={<Redo2 />} />
      </FloatingButtonGroup>
    </>
  );
}
