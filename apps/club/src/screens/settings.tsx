import { useState } from "react";
import { Switch } from "@/components/splashui/switch/switch";
import { FormField } from "@/components/splashui/form-field/form-field";
import { HoldToConfirm } from "@/components/splashui/hold-to-confirm/hold-to-confirm";
import { Input } from "@/components/splashui/input/input";
import { ThemeSwitch } from "@/components/splashui/theme-switch/theme-switch";
import { useToast } from "@/components/splashui/toast/toast";
import { ToggleGroup, ToggleGroupItem } from "@/components/splashui/toggle-group/toggle-group";
import shell from "../app.module.css";
import { go, useClub, type Units } from "../store";
import styles from "./settings.module.css";

const notices = [
  ["Tide changes", "When a swim moves because the water did", true],
  ["Someone needs a marshal", "Usually the evening before", true],
  ["New swims", "As soon as they go on the board", false],
] as const;

export function Settings() {
  const { name, setName, theme, setTheme, units, setUnits } = useClub();
  const toast = useToast();
  const [draft, setDraft] = useState(name);
  const error = draft.trim() ? null : "Leads need a name to call out at the ladder.";

  return (
    <div className={`${shell.page} ${styles.page}`}>
      <div className={styles.intro}>
        <h1 className={shell.title}>Settings</h1>
        <p>Changes save as you make them.</p>
      </div>
      <div className={styles.groups}>
        <section>
          <h2>You</h2>
          <FormField label="Name" hint="Called out at the ladder, in and out." error={error} className={styles.field}>
            <Input
              value={draft}
              autoComplete="name"
              onChange={(event) => setDraft(event.target.value)}
              onBlur={() => {
                if (error || draft.trim() === name) return;
                setName(draft.trim());
                toast({ title: `Name changed to ${draft.trim()}` });
              }}
            />
          </FormField>
        </section>
        <section>
          <h2>Tell me about</h2>
          <div className={styles.rows}>
            {notices.map(([label, detail, on]) => (
              <label key={label}>
                <span>
                  {label}
                  <span className={styles.quiet}>{detail}</span>
                </span>
                <Switch defaultChecked={on} />
              </label>
            ))}
          </div>
        </section>
        <section>
          <h2>Display</h2>
          <div className={styles.rows}>
            <div>
              <span>Theme</span>
              <ThemeSwitch size="md" value={theme} onValueChange={setTheme} showLabels />
            </div>
            <div>
              <span>Depth in</span>
              <ToggleGroup type="single" aria-label="Depth in" value={units} onValueChange={(value: string) => value && setUnits(value as Units)}>
                <ToggleGroupItem value="metres">Metres</ToggleGroupItem>
                <ToggleGroupItem value="feet">Feet</ToggleGroupItem>
              </ToggleGroup>
            </div>
          </div>
        </section>
        <section>
          <h2>Leave the club</h2>
          <div className={styles.leave}>
            <p>You come off every swim you’ve joined, and your messages are deleted. You can come back, but they won’t.</p>
            <HoldToConfirm label="Hold to leave" confirmedLabel="You’ve left" onConfirm={() => setTimeout(() => go("/"), 900)} />
          </div>
        </section>
      </div>
    </div>
  );
}
