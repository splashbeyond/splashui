"use client";

import { demo } from "../lib/demo";
import { useId, useState, type CSSProperties } from "react";
import { AlignCenter, AlignLeft, AlignRight, Hand, Heart, Image, MousePointer2, Redo2, ThumbsUp, Type, Undo2 } from "lucide-react";
import { Avatar } from "../../../registry/components/avatar/avatar";
import { ConfirmMorph } from "../../../registry/components/confirm-morph/confirm-morph";
import { DropdownMenuItem } from "../../../registry/components/dropdown-menu/dropdown-menu";
import {
  FloatingButton, FloatingButtonGroup, FloatingButtonSeparator,
} from "../../../registry/components/floating-button-group/floating-button-group";
import { Reactions } from "../../../registry/components/reactions/reactions";
import { SplitButton } from "../../../registry/components/split-button/split-button";
import { Switch } from "../../../registry/components/switch/switch";
import { ToggleGroup, ToggleGroupItem } from "../../../registry/components/toggle-group/toggle-group";
import styles from "./workspace.module.css";

const inks = [
  ["Deep", "#12355b", "#dcecff"],
  ["Lagoon", "#0b5351", "#d3f5ec"],
  ["Dusk", "#4a2545", "#fbe3f0"],
] as const;

const aligns = [
  ["start", "Left", AlignLeft],
  ["center", "Centre", AlignCenter],
  ["end", "Right", AlignRight],
] as const;

const wait = () => new Promise<void>((resolve) => setTimeout(resolve, 900));

/** A small poster editor. Every control on the right changes the poster. */
export function Workspace() {
  const [ink, setInk] = useState<string>("Deep");
  const [align, setAlign] = useState("start");
  const [ripples, setRipples] = useState(true);
  const [date, setDate] = useState(true);
  const [tool, setTool] = useState("Select");
  const name = useId();
  const [, paper, text] = inks.find(([label]) => label === ink)!;

  return (
    <div className={styles.window} {...demo}>
      <div className={styles.bar}>
        <strong>Open water</strong>
        <div className={styles.people}>
          <Avatar name="Ada Example" size="sm" />
          <Avatar name="Grace Sample" size="sm" />
        </div>
        <SplitButton
          size="sm"
          label="Publish"
          menuLabel="More ways to publish"
          menu={
            <>
              <DropdownMenuItem>Schedule for later</DropdownMenuItem>
              <DropdownMenuItem>Save as draft</DropdownMenuItem>
            </>
          }
        >
          Publish
        </SplitButton>
      </div>
      <div className={styles.canvas}>
        <div className={styles.poster} style={{ background: paper, color: text, "--align": align } as CSSProperties}>
          {ripples && (
            <svg viewBox="0 0 320 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              {Array.from({ length: 8 }, (_, i) => (
                <ellipse key={i} cx="210" cy="236" rx={14 + i * i * 2.6 + i * 9} ry={5 + i * i * 1.1 + i * 3.4} opacity={0.95 - i * 0.075} />
              ))}
            </svg>
          )}
          <span className={styles.title}>Open water</span>
          {date && <span className={styles.date}>Sunday swim, 7:00 at the north pier</span>}
        </div>
        <div className={styles.toolbar}>
          <FloatingButtonGroup aria-label="Poster tools" size="sm">
            {([["Select", MousePointer2], ["Pan", Hand], ["Text", Type], ["Image", Image]] as const).map(([label, Icon]) => (
              <FloatingButton key={label} label={label} icon={<Icon />} pressed={tool === label} onClick={() => setTool(label)} />
            ))}
            <FloatingButtonSeparator />
            <FloatingButton label="Undo" icon={<Undo2 />} disabled />
            <FloatingButton label="Redo" icon={<Redo2 />} disabled />
          </FloatingButtonGroup>
        </div>
      </div>
      <div className={styles.panel}>
        <fieldset>
          <legend>Ink</legend>
          <div className={styles.inks}>
            {inks.map(([label, colour]) => (
              <label key={label} title={label}>
                <input type="radio" name={name} aria-label={label} checked={ink === label} onChange={() => setInk(label)} />
                <span style={{ background: colour }} />
              </label>
            ))}
          </div>
        </fieldset>
        <div className={styles.field}>
          <span>Text position</span>
          <ToggleGroup type="single" size="sm" aria-label="Text position" value={align} onValueChange={(next: string) => next && setAlign(next)}>
            {aligns.map(([value, label, Icon]) => (
              <ToggleGroupItem key={value} value={value} aria-label={label}>
                <Icon />
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>
        <div className={styles.switches}>
          <label>
            Ripples <Switch checked={ripples} onCheckedChange={setRipples} />
          </label>
          <label>
            Date and place <Switch checked={date} onCheckedChange={setDate} />
          </label>
        </div>
        <div className={styles.field}>
          <span>Feedback</span>
          <Reactions
            options={[
              { id: "like", label: "Like", icon: <ThumbsUp />, tone: "blue" },
              { id: "love", label: "Love", icon: <Heart />, tone: "red" },
            ]}
            defaultValue={[
              { id: "like", count: 3, reacted: false },
              { id: "love", count: 5, reacted: true },
            ]}
          />
        </div>
        <div className={styles.end}>
          <ConfirmMorph
            label="Delete poster"
            prompt="Delete it?"
            confirmLabel="Delete"
            pendingLabel="Deleting"
            doneLabel="Deleted"
            onConfirm={wait}
            onUndo={wait}
          />
        </div>
      </div>
    </div>
  );
}
