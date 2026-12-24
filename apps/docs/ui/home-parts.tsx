"use client";

import { demo } from "../lib/demo";
import { useState } from "react";
import { Button } from "../../../registry/components/button/button";
import { Switch } from "../../../registry/components/switch/switch";
import { PreviewGrid, type CardItem } from "./preview-card";
import styles from "./home.module.css";
import { Tabs } from "./tabs";

export function Gallery({ groups }: { groups: { id: string; title: string; count: number; items: CardItem[] }[] }) {
  return (
    <Tabs
      label="Component groups"
      tabs={groups.map(({ id, title, count, items }) => ({
        id,
        label: (
          <>
            {title} <span className={styles.count}>{count}</span>
          </>
        ),
        content: <PreviewGrid items={items} />,
      }))}
    />
  );
}

const accents = [
  ["Blue", "#1d4ed8", "#7aa2ff"],
  ["Teal", "#0f766e", "#5eead4"],
  ["Plum", "#7e22ce", "#d8b4fe"],
  ["Clay", "#b4330f", "#fdba74"],
] as const;

/** Recolours the whole site, because that is all it takes. */
export function AccentPicker() {
  const [active, setActive] = useState<string>("Blue");

  function choose(name: string, light: string, dark: string) {
    setActive(name);
    const { style } = document.documentElement;
    const colour = `light-dark(${light}, ${dark})`;
    style.setProperty("--splash-accent", colour);
    style.setProperty("--splash-focus", colour);
    style.setProperty("--splash-accent-soft", `color-mix(in srgb, ${colour} 10%, var(--splash-background))`);
  }

  return (
    <div className={styles.accent} {...demo}>
      <div className={styles.swatches}>
        {accents.map(([name, light, dark]) => (
          <button
            key={name}
            type="button"
            aria-label={`${name} accent`}
            aria-pressed={active === name}
            style={{ background: `light-dark(${light}, ${dark})` }}
            onClick={() => choose(name, light, dark)}
          />
        ))}
      </div>
      <div className={styles.accentSample}>
        <Button variant="primary">Save changes</Button>
        <Switch defaultChecked aria-label="Example switch" />
      </div>
    </div>
  );
}
