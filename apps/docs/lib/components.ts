import contracts from "../generated/contracts.json";

export type Contract = {
  name: string;
  title: string;
  job: string;
  notFor: { case: string; use: string }[];
  accent: string;
  motion: { explains: string; reduced: string } | null;
  keyboard: Record<string, string>;
};

// Each contract has different keys under `keyboard`, which JSON types as a union.
const all = contracts as unknown as Contract[];

const order = [
  ["actions", "Actions", ["button", "button-group", "split-button", "action-button", "action-swap", "copy-button", "floating-button-group"]],
  ["careful", "Careful actions", ["confirm-morph", "hold-to-confirm", "swipe-actions"]],
  ["forms", "Forms", ["form-field", "input", "textarea", "select"]],
  ["layers", "Layers", ["dialog", "drawer", "popover", "toast"]],
  ["menus", "Menus", ["dropdown-menu", "context-menu", "user-menu"]],
  ["choices", "Choices", ["switch", "tabs", "toggle", "toggle-group", "theme-switch", "theme-switch-rise", "theme-switch-split"]],
  ["feedback", "Feedback", ["reactions", "icon-morph", "tooltip", "spinner", "progress", "skeleton", "empty-state", "avatar"]],
] as const;

export const groups = order.map(([id, title, names]) => ({
  id: id as string,
  title: title as string,
  items: names.map((name) => {
    const found = all.find((component) => component.name === name);
    if (!found) throw new Error(`No contract for ${name}`);
    return found;
  }),
}));

export const components = groups.flatMap((group) => group.items);

const missing = all.filter((component) => !components.includes(component));
if (missing.length) throw new Error(`Add to a group in lib/components.ts: ${missing.map(({ name }) => name).join(", ")}`);
