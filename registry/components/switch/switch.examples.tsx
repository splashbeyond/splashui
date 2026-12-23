"use client";

import { useState } from "react";
import { Switch } from "./switch";

const row = { display: "flex", alignItems: "center", gap: "var(--splash-space-3)" };

export function WithLabel() {
  return (
    <label style={row}>
      <Switch defaultChecked />
      Email me when someone replies
    </label>
  );
}

export function Controlled() {
  const [on, setOn] = useState(false);
  return (
    <label style={row}>
      <Switch checked={on} onCheckedChange={setOn} />
      {on ? "Public link is on" : "Public link is off"}
    </label>
  );
}

export function States() {
  return (
    <>
      <label style={row}>
        <Switch loading defaultChecked />
        Saving
      </label>
      <label style={row}>
        <Switch disabled />
        Not available on this plan
      </label>
    </>
  );
}
