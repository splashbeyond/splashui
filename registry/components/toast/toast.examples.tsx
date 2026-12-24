"use client";

import { Button } from "../button/button";
import { ToastProvider, useToast } from "./toast";

function Archive() {
  const toast = useToast();
  return (
    <Button onClick={() => toast({ title: "Session archived", action: { label: "Undo", onSelect: () => {} } })}>
      Archive session
    </Button>
  );
}

export function WithUndo() {
  return (
    <ToastProvider>
      <Archive />
    </ToastProvider>
  );
}
