import { Input } from "../input/input";
import { FormField } from "./form-field";

export function HintAndError() {
  return (
    <div style={{ display: "grid", gap: "var(--splash-gap-grouped)" }}>
      <FormField label="Session name" hint="Shown to everyone in the club.">
        <Input defaultValue="Sunday long swim" />
      </FormField>
      <FormField label="Distance" error="Enter a distance, such as 2 km.">
        <Input defaultValue="far" />
      </FormField>
      <FormField label="Notes" optional>
        <Input />
      </FormField>
    </div>
  );
}
