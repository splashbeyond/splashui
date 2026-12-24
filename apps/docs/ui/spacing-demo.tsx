"use client";

import { demo } from "../lib/demo";
import { useState, type CSSProperties } from "react";
import { Button } from "../../../registry/components/button/button";
import { Switch } from "../../../registry/components/switch/switch";
import styles from "./docs.module.css";

const groups = [
  { title: "Email", detail: "Sent to your work address", rows: ["Replies", "Mentions"] },
  { title: "Phone", detail: "Shown on your lock screen", rows: ["Direct messages", "Reminders"] },
];

function Settings({ even }: { even?: boolean }) {
  const gap = (relationship: string): CSSProperties => ({
    display: "grid",
    gap: even ? "var(--splash-space-4)" : `var(--splash-gap-${relationship})`,
  });
  return (
    <div style={gap("separate")}>
      {groups.map(({ title, detail, rows }) => (
        <div key={title} style={gap("grouped")}>
          <div style={gap("attached")}>
            <strong style={{ fontWeight: "var(--splash-weight-medium)" }}>{title}</strong>
            <span className={styles.muted}>{detail}</span>
          </div>
          {rows.map((row) => (
            <label key={row} style={{ display: "flex", justifyContent: "space-between" }}>
              {row}
              <Switch defaultChecked={row === "Replies"} />
            </label>
          ))}
        </div>
      ))}
      <div>
        <Button>Send a test</Button>
      </div>
    </div>
  );
}

export function SpacingDemo() {
  const [blurred, setBlurred] = useState(false);
  return (
    <>
      <label className={styles.toggleRow}>
        <Switch checked={blurred} onCheckedChange={setBlurred} />
        Blur both
      </label>
      <div className={styles.compare} {...demo}>
        <figure>
          <div className={styles.sample} data-blurred={blurred || undefined}>
            <Settings even />
          </div>
          <figcaption>Before: 16px everywhere. It is tidy, but nothing says what belongs together.</figcaption>
        </figure>
        <figure>
          <div className={styles.sample} data-blurred={blurred || undefined}>
            <Settings />
          </div>
          <figcaption>After: 4, 16 and 32px. Same content, and the groups are clear without a single line.</figcaption>
        </figure>
      </div>
    </>
  );
}
