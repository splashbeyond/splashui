import { Trash2 } from "lucide-react";
import { HoldToConfirm } from "./hold-to-confirm";

export function Tones() {
  return (
    <>
      <HoldToConfirm label="Hold to delete" confirmedLabel="Deleted" icon={<Trash2 />} onConfirm={() => {}} />
      <HoldToConfirm label="Hold to finish" confirmedLabel="Finished" tone="neutral" onConfirm={() => {}} />
    </>
  );
}
