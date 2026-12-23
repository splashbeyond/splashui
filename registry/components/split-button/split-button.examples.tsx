import { DropdownMenuItem } from "../dropdown-menu/dropdown-menu";
import { SplitButton } from "./split-button";

const menu = (
  <>
    <DropdownMenuItem>Schedule for later</DropdownMenuItem>
    <DropdownMenuItem>Save as draft</DropdownMenuItem>
  </>
);

export function Variants() {
  return (
    <>
      <SplitButton variant="primary" label="Publish" menuLabel="More ways to publish" menu={menu}>
        Publish
      </SplitButton>
      <SplitButton label="Send" menuLabel="More ways to send" menu={menu}>
        Send
      </SplitButton>
      <SplitButton size="sm" variant="soft" label="Post" menuLabel="More ways to post" menu={menu}>
        Post
      </SplitButton>
    </>
  );
}
