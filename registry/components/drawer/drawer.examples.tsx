import { Button } from "../button/button";
import { FormField } from "../form-field/form-field";
import { Input } from "../input/input";
import { Drawer, DrawerClose, DrawerContent, DrawerTrigger } from "./drawer";

export function EditBesideThePage() {
  return (
    <Drawer>
      <DrawerTrigger>
        <Button>Edit session</Button>
      </DrawerTrigger>
      <DrawerContent
        title="Edit session"
        footer={
          <>
            <DrawerClose>
              <Button variant="quiet">Cancel</Button>
            </DrawerClose>
            <DrawerClose>
              <Button variant="primary">Save session</Button>
            </DrawerClose>
          </>
        }
      >
        <FormField label="Session name">
          <Input defaultValue="Sunday long swim" />
        </FormField>
      </DrawerContent>
    </Drawer>
  );
}
