import { ArrowRight, Plus, Search } from "lucide-react";
import { Button } from "./button";

export function Hierarchy() {
  return (
    <>
      <Button variant="primary">Send invite</Button>
      <Button>Copy link</Button>
      <Button variant="soft">Preview page</Button>
      <Button variant="quiet">Cancel</Button>
      <Button variant="link">Learn more</Button>
    </>
  );
}

export function Destructive() {
  return <Button variant="danger">Delete project</Button>;
}

export function Sizes() {
  return (
    <>
      <Button size="xs">Extra small</Button>
      <Button size="sm">Small</Button>
      <Button>Medium</Button>
      <Button size="lg">Large</Button>
    </>
  );
}

export function States() {
  return (
    <>
      <Button loading loadingLabel="Saving">
        Save changes
      </Button>
      <Button disabled>Save changes</Button>
    </>
  );
}

export function AsLink() {
  return (
    <Button asChild>
      <a href="#guide">Read the guide</a>
    </Button>
  );
}

export function LongLabel() {
  return <Button>Send the invitation to everyone on the project and copy me on the message</Button>;
}

export function WithIcons() {
  return (
    <>
      <Button startIcon={<Plus />}>Add member</Button>
      <Button endIcon={<ArrowRight />}>Next step</Button>
    </>
  );
}

export function IconOnly() {
  return (
    <>
      {(["xs", "sm", "md", "lg"] as const).map((size) => (
        <Button key={size} size={size} iconOnly aria-label={`Search, ${size}`}>
          <Search />
        </Button>
      ))}
    </>
  );
}

export function Capsule() {
  return (
    <>
      <Button shape="capsule">Get started</Button>
      <Button shape="capsule" iconOnly aria-label="Add">
        <Plus />
      </Button>
    </>
  );
}
