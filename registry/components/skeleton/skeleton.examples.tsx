"use client";

import { useState } from "react";
import { Switch } from "../switch/switch";
import { Skeleton } from "./skeleton";

export function SameSizeAsTheContent() {
  const [loading, setLoading] = useState(true);
  return (
    <div style={{ display: "grid", gap: "var(--splash-gap-grouped)" }}>
      <div aria-busy={loading} style={{ display: "grid", gap: "var(--splash-gap-attached)" }}>
        <div>
          <Skeleton loading={loading}>Sunday long swim</Skeleton>
        </div>
        <div>
          <Skeleton loading={loading}>North pier, 7:00, with twelve swimmers</Skeleton>
        </div>
      </div>
      <label style={{ display: "flex", gap: "var(--splash-gap-related)" }}>
        <Switch checked={loading} onCheckedChange={setLoading} /> Loading
      </label>
    </div>
  );
}
