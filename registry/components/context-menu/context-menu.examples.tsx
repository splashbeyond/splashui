import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuSeparator, ContextMenuTrigger } from "./context-menu";

export function OnAnItem() {
  return (
    <ContextMenu>
      <ContextMenuTrigger>
        <div style={{ padding: "var(--splash-space-6)", background: "var(--splash-surface)" }}>
          Right-click or press and hold here
        </div>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>Open</ContextMenuItem>
        <ContextMenuItem shortcut="⌘C">Copy</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem tone="danger">Remove</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}
