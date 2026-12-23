"use client";

import { useState } from "react";
import { Button } from "../button/button";
import { IconMorph, type IconMorphProps } from "./icon-morph";

const names: IconMorphProps["name"][] = ["menu", "play", "plus", "copy", "theme", "bell", "heart", "chevron"];

export function EveryPair() {
  const [active, setActive] = useState<Record<string, boolean>>({});
  return names.map((name) => (
    <Button
      key={name}
      iconOnly
      aria-label={`Change the ${name} icon`}
      aria-pressed={active[name] ?? false}
      onClick={() => setActive({ ...active, [name]: !active[name] })}
    >
      <IconMorph name={name} active={active[name]} />
    </Button>
  ));
}
