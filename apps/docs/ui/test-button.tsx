"use client";

import { useRef, useState, type CSSProperties } from "react";
import { Button } from "../../../registry/components/button/button";
import { ToggleGroup, ToggleGroupItem } from "../../../registry/components/toggle-group/toggle-group";
import styles from "./test-button.module.css";

const depths = { Light: "1px", Medium: "2px", Firm: "3px" };

/** A quick tap can be over before the eye sees it, so a press always lasts this long. */
const SHORTEST_PRESS = 90;

/** An experiment. If the feel is right, it moves into the library's Button. */
export function TestButton() {
  const [depth, setDepth] = useState<keyof typeof depths>("Light");
  const [pressed, setPressed] = useState(false);
  const [presses, setPresses] = useState(0);
  const start = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  function down() {
    clearTimeout(timer.current);
    start.current = performance.now();
    setPressed(true);
  }

  function up() {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setPressed(false), SHORTEST_PRESS - (performance.now() - start.current));
  }

  return (
    <div className={styles.bench}>
      <div className={styles.pair}>
        <figure>
          <Button
            variant="primary"
            size="lg"
            className={styles.press}
            data-pressed={pressed || undefined}
            style={{ "--depth": depths[depth] } as CSSProperties}
            onPointerDown={(event) => event.button === 0 && down()}
            onPointerUp={up}
            onPointerLeave={up}
            onPointerCancel={up}
            onKeyDown={(event) => (event.key === "Enter" || event.key === " ") && !event.repeat && down()}
            onKeyUp={up}
            onBlur={up}
            onClick={() => setPresses(presses + 1)}
          >
            The test button
          </Button>
          <figcaption>{presses === 0 ? "New press" : `New press, pressed ${presses}`}</figcaption>
        </figure>
        <figure>
          <Button variant="primary" size="lg">
            Today&apos;s button
          </Button>
          <figcaption>For comparison</figcaption>
        </figure>
      </div>
      <ToggleGroup
        type="single"
        size="sm"
        aria-label="Press depth"
        value={depth}
        onValueChange={(next: string) => next && setDepth(next as keyof typeof depths)}
      >
        {Object.keys(depths).map((name) => (
          <ToggleGroupItem key={name} value={name}>
            {name}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}
