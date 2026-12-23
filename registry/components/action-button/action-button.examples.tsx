import { ActionButton } from "./action-button";

const wait = () => new Promise((resolve) => setTimeout(resolve, 900));

export function Results() {
  return (
    <>
      <ActionButton label="Save draft" pendingLabel="Saving" successLabel="Saved" onAction={wait} />
      <ActionButton
        label="Sync now"
        pendingLabel="Syncing"
        successLabel="Synced"
        errorLabel="Sync failed, try again"
        onAction={() => wait().then(() => Promise.reject(new Error("Example failure")))}
      />
    </>
  );
}
