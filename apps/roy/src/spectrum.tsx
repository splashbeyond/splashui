import { useId, useRef, useState, type CSSProperties } from "react";
import { Button } from "@/components/splashui/button/button";
import { Textarea } from "@/components/splashui/textarea/textarea";
import { examples, label, labels, sort, type LabelId } from "./data";
import styles from "./spectrum.module.css";

// Drawn in units of one row, so every line meets the underline of its own label.
const ROWS = labels.length;
const MIDDLE = ROWS / 2;

type FanProps = { className?: string; box: string; /** The chosen line is thicker. `lift` moves its end up, so it grows towards its own label and not into the next. */
  line: (row: number, lift: number) => string; result: LabelId | "unsure" | null; run: number };

function Fan({ className, box, line, result, run }: FanProps) {
  return (
    <svg className={`${styles.fan} ${className}`} viewBox={box} preserveAspectRatio="none" aria-hidden="true">
      {labels.map(({ id, colour }, row) => (
        <path key={id} style={{ stroke: colour }} d={line(row, 0)} />
      ))}
      {/* Last, so the chosen line lies on top of the others. */}
      {labels.map(({ id, colour }, row) => result === id && <path key={`${id}-${run}`} className={styles.chosen} style={{ stroke: colour }} d={line(row, 1)} />)}
    </svg>
  );
}

/** Type a message: it goes in as one black line and comes out as one of seven. */
export function Spectrum() {
  const [text, setText] = useState(examples[0]!);
  const [result, setResult] = useState<LabelId | "unsure" | null>("billing");
  const [run, setRun] = useState(0);
  const next = useRef(1);
  const id = useId();

  function read(message: string) {
    if (!message.trim()) return;
    setResult(sort(message) ?? "unsure");
    setRun((count) => count + 1);
  }

  const answer = result === "unsure" ? "Not sure, so Roy asks you. Pick a label." : result ? `${label(result).name}. Goes to: ${label(result).goes}.` : "";

  return (
    <div className={styles.spectrum} data-result={result ?? undefined}>
      <form
        className={styles.message}
        onSubmit={(event) => {
          event.preventDefault();
          read(text);
        }}
      >
        <label htmlFor={id}>Try it: type a customer’s message</label>
        <Textarea
          id={id}
          rows={2}
          maxLength={180}
          placeholder="Type what a customer might write"
          className={styles.text}
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            setResult(null);
          }}
          onKeyDown={(event) => {
            if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
            event.preventDefault();
            read(text);
          }}
        />
        <div className={styles.actions}>
          <Button type="submit" disabled={!text.trim()}>
            Sort it
          </Button>
          <Button
            type="button"
            variant="quiet"
            onClick={() => {
              const message = examples[next.current++ % examples.length]!;
              setText(message);
              read(message);
            }}
          >
            Try another
          </Button>
        </div>
        <p className={result === "unsure" ? styles.note : styles.hidden} aria-live="polite">
          {answer}
        </p>
      </form>

      <span className={styles.into} aria-hidden="true" />
      <Fan className={styles.across} box={`0 0 100 ${ROWS}`} line={(row, lift) => `M0 ${MIDDLE}C46 ${MIDDLE} 48 ${row + 1 - lift * (4 / 56)} 100 ${row + 1 - lift * (4 / 56)}`} result={result} run={run} />
      {/* On a phone the line drops out of the message, and each colour turns off in its place. */}
      <Fan className={styles.down} box={`0 -48 72 ${ROWS * 48 + 48}`} line={(row, lift) => {
          const [x, y] = [46 - row * 6, (row + 1) * 48 - lift * 2];
          return `M28 -20C28 -4 ${x} -8 ${x} 12V${y - 24}Q${x} ${y} ${x + 24} ${y}H72`;
        }} result={result} run={run} />
      <span className={styles.roy} aria-hidden="true" />

      <ul className={styles.labels}>
        {labels.map(({ id, name, colour, goes }, row) => (
          <li key={id} data-chosen={result === id || undefined} style={{ "--colour": colour, "--row": row } as CSSProperties}>
            <span className={styles.name}>{name}</span>
            {result === "unsure" ? (
              <Button size="sm" aria-label={`It’s ${name}`} onClick={() => setResult(id)}>
                Pick
              </Button>
            ) : (
              <span className={styles.goes}>{goes}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
