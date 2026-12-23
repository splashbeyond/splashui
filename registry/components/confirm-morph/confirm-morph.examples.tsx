import { Trash2 } from "lucide-react";
import { ConfirmMorph } from "./confirm-morph";

const wait = () => new Promise((resolve) => setTimeout(resolve, 900));
const words = { pendingLabel: "Deleting", doneLabel: "Deleted", onConfirm: wait };

export function Modes() {
  return (
    <>
      <ConfirmMorph
        {...words}
        label="Delete files"
        icon={<Trash2 />}
        prompt="Delete 3 files?"
        confirmLabel="Delete"
        onUndo={wait}
      />
      <ConfirmMorph {...words} label="Delete with hold" prompt="Delete 3 files?" confirmLabel="Hold to delete" mode="hold" />
      <ConfirmMorph {...words} label="Delete soon" prompt="Deleting soon" confirmLabel="Delete now" mode="countdown" />
    </>
  );
}
