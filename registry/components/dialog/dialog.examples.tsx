"use client";

import { Button } from "../button/button";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "./dialog";

export function Confirm() {
  return (
    <Dialog>
      <DialogTrigger>
        <Button>Archive project</Button>
      </DialogTrigger>
      <DialogContent
        title="Archive this project?"
        description="It moves out of your list. You can restore it at any time."
        footer={
          <>
            <DialogClose>
              <Button variant="quiet">Cancel</Button>
            </DialogClose>
            <DialogClose>
              <Button variant="primary">Archive project</Button>
            </DialogClose>
          </>
        }
      />
    </Dialog>
  );
}

export function LongContent() {
  return (
    <Dialog>
      <DialogTrigger>
        <Button>Read the terms</Button>
      </DialogTrigger>
      <DialogContent
        title="Terms for the example workspace"
        footer={
          <DialogClose>
            <Button variant="primary">Accept terms</Button>
          </DialogClose>
        }
      >
        <div style={{ display: "grid", gap: "var(--splash-space-4)" }}>
          {Array.from({ length: 16 }, (_, i) => (
            <span key={i}>
              Section {i + 1}. This is placeholder text, long enough to make the dialog scroll on every screen.
            </span>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
