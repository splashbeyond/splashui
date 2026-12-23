import { Bold, Star } from "lucide-react";
import { Toggle } from "./toggle";

export function Variants() {
  return (
    <>
      <Toggle aria-label="Bold" defaultPressed>
        <Bold />
      </Toggle>
      <Toggle variant="outline">
        <Star /> Favourite
      </Toggle>
      <Toggle disabled>Unavailable</Toggle>
    </>
  );
}
