import { FormField } from "../form-field/form-field";
import { Select } from "./select";

const places = [
  { value: "pier", label: "North pier" },
  { value: "cove", label: "Seal cove" },
  { value: "lake", label: "Upper lake" },
  { value: "point", label: "Lighthouse point", disabled: true },
];

export function InAField() {
  return (
    <FormField label="Meeting place">
      <Select options={places} defaultValue="pier" />
    </FormField>
  );
}
