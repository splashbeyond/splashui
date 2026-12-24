import { Search } from "lucide-react";
import { Input } from "./input";

export function States() {
  return (
    <div style={{ display: "grid", gap: "var(--splash-gap-grouped)" }}>
      <Input aria-label="Session name" placeholder="Sunday long swim" />
      <Input aria-label="Search sessions" type="search" startIcon={<Search />} placeholder="Place or swimmer" />
      <Input aria-label="Distance" aria-invalid defaultValue="far" />
      <Input aria-label="Club" disabled defaultValue="North Pier Swimmers" />
    </div>
  );
}
