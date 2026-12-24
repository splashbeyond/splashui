import { FormField } from "../form-field/form-field";
import { Textarea } from "./textarea";

export function InAField() {
  return (
    <FormField label="Message to the group" hint="Everyone signed up will see this.">
      <Textarea defaultValue="Tide turns at 7:20, so we start on time." />
    </FormField>
  );
}
