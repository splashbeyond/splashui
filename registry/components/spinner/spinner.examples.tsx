import { Spinner } from "./spinner";

export function Sizes() {
  return (
    <>
      <Spinner size="sm" label="Loading" />
      <Spinner size="md" label="Loading" />
      <Spinner size="lg" label="Loading" />
    </>
  );
}

export function BesideText() {
  return (
    <span role="status" style={{ display: "flex", alignItems: "center", gap: "var(--splash-space-2)" }}>
      <Spinner /> Checking for updates
    </span>
  );
}
