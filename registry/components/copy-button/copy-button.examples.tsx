import { CopyButton } from "./copy-button";

export function Variants() {
  return (
    <>
      <CopyButton value="npx shadcn@latest add @splashui/button" label="Copy command" />
      <CopyButton value="Example" label="Copy example" variant="quiet" iconOnly />
    </>
  );
}
