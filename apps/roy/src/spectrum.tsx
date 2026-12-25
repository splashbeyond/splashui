import { useId, useRef, useState, type CSSProperties } from "react";
import { Button } from "@/components/splashui/button/button";
import { Textarea } from "@/components/splashui/textarea/textarea";
import { examples, label, labels, sort, type LabelId } from "./data";
import styles from "./spectrum.module.css";

// Drawn in units of one row, so every line meets the underline of its own label.
const ROWS = labels.length;
const MIDDLE = ROWS / 2;

type FanProps = { className?: string; box: string; /** The chosen line is thicker. `lift` moves its end up, so it grows towards its own label and not into the next. */
  line: (row: number, lift: number) => string; result: LabelId | "unsure" | null };

function Fan({ className, box, line, result }: FanProps) {
  const svg = { viewBox: box, preserveAspectRatio: "none" };
  return (
    <div className={`${styles.fan} ${className}`} aria-hidden="true">
      <svg {...svg} className={styles.all}>
        {labels.map(({ id, colour }, row) => (
          <path key={id} style={{ stroke: colour }} d={line(row, 0)} />
        ))}
      </svg>
      {/* One drawing each, so a line can run out to its label while the last one runs back. */}
      {labels.map(({ id, colour }, row) => (
        <svg key={id} {...svg} className={styles.thick} data-chosen={result === id || undefined}>
          <path style={{ stroke: colour }} d={line(row, 1)} />
        </svg>
      ))}
    </div>
  );
}

/** Type a message: it goes in as one black line and comes out as one of seven. */
export function Spectrum() {
  const [text, setText] = useState(examples[0]!);
  const [result, setResult] = useState<LabelId | "unsure" | null>("billing");
  const [run, setRun] = useState(0);
  /** Picking a label yourself skips the trip through Roy. */
  const [picked, setPicked] = useState(false);
  const next = useRef(1);
  const field = useRef<HTMLTextAreaElement>(null);
  const id = useId();

  function read(message: string) {
    if (!message.trim()) return;
    setResult(sort(message) ?? "unsure");
    setPicked(false);
    setRun((count) => count + 1);
  }

  const answer = result === "unsure" ? "Not sure, so Roy asks you. Pick a label." : result ? `${label(result).name}. Goes to: ${label(result).goes}.` : "";

  return (
    <div className={styles.spectrum} data-result={result ?? undefined} data-opening={(run === 0 && result !== null) || undefined} data-picked={picked || undefined}>
      <form
        className={styles.message}
        onSubmit={(event) => {
          event.preventDefault();
          read(text);
        }}
      >
        <label htmlFor={id}>Try it: type a customer’s message</label>
        <Textarea
          ref={field}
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
              if (!matchMedia("(prefers-reduced-motion: reduce)").matches) field.current?.animate([{ opacity: 0, transform: "translateY(6px)" }, {}], { duration: 180, easing: "ease-out" });
            }}
          >
            Try another
          </Button>
        </div>
        <p className={result === "unsure" ? styles.note : styles.hidden} aria-live="polite">
          {answer}
        </p>
      </form>

      <span className={styles.into} aria-hidden="true">{run > 0 && <i key={run} />}</span>
      <Fan className={styles.across} box={`0 0 100 ${ROWS}`} line={(row, lift) => `M0 ${MIDDLE}C46 ${MIDDLE} 48 ${row + 1 - lift * (4 / 56)} 100 ${row + 1 - lift * (4 / 56)}`} result={result} />
      {/* On a phone the line drops out of the message, and each colour turns off in its place. */}
      <Fan className={styles.down} box={`0 -48 72 ${ROWS * 48 + 48}`} line={(row, lift) => {
          const [x, y] = [46 - row * 6, (row + 1) * 48 - lift * 2];
          return `M28 -20C28 -4 ${x} -8 ${x} 12V${y - 24}Q${x} ${y} ${x + 24} ${y}H72`;
        }} result={result} />
      <span key={run} className={styles.roy} data-reading={run > 0 || undefined} aria-hidden="true" />

      <ul className={styles.labels}>
        {labels.map(({ id, name, colour, goes }, row) => (
          <li key={id} data-chosen={result === id || undefined} style={{ "--colour": colour, "--row": row } as CSSProperties}>
            <span className={styles.name}>{name}</span>
            {result === "unsure" ? (
              <Button size="sm" aria-label={`It’s ${name}`} onClick={() => {
                setPicked(true);
                setResult(id);
              }}>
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
