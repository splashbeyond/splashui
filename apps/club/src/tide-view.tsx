import type { ReactNode } from "react";
import { LADDER, NOW, clock, depthAt, heightOf, surface } from "./tide";
import type { Swim } from "./data";
import { Link, useClub } from "./store";
import styles from "./tide-view.module.css";

type TideProps = {
  day?: number;
  from?: number;
  to?: number;
  swims?: Swim[];
  /** The time people are looking at. */
  time: number;
  onTimeChange: (time: number) => void;
  label?: string;
  /** Smaller, for a form. */
  compact?: boolean;
  className?: string;
  children?: ReactNode;
};

/** The day's tide. Drag anywhere in the water to move through the day. */
export function Tide({ day = 0, from = 5, to = 23, swims = [], time, onTimeChange, label = "Time of day", compact, className, children }: TideProps) {
  const { depth, units } = useClub();
  const across = (hour: number) => `${((hour - from) / (to - from)) * 100}%`;
  const line = surface(day, from, to);
  const here = depthAt(day, time);
  const [amount, unit] = depth(here);
  // Which side of a float is air: the far side of the slope it sits on.
  const side = (hour: number) => (depthAt(day, hour + 0.1) > depthAt(day, hour) ? "start" : "end");
  return (
    <div className={[styles.tide, className].filter(Boolean).join(" ")} data-compact={compact || undefined}>
      <svg className={styles.water} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d={`${line}L100 100L0 100Z`} />
      </svg>
      <div className={styles.rung} style={{ top: `${heightOf(LADDER)}%` }}>
        <span>
          Last rung<span className={styles.long}> of the ladder</span>, {depth(LADDER).join(" ")}
        </span>
      </div>
      {/* The painted board at the foot of the ladder. Each block is a tenth of a metre. */}
      <div className={styles.board} aria-hidden="true">
        {[1, 2, 3, 4].map((metre) => (
          <span key={metre} style={{ top: `${heightOf(metre)}%` }}>
            {units === "metres" ? metre : Math.round(metre * 3.281)}
          </span>
        ))}
      </div>
      <div className={styles.hours} aria-hidden="true">
        {(compact ? [6, 12, 18] : [6, 9, 12, 15, 18, 21]).filter((hour) => hour > from && hour < to).map((hour) => (
          <span key={hour} style={{ insetInlineStart: across(hour) }}>
            {clock(hour)}
          </span>
        ))}
      </div>
      <input
        className={styles.scrub}
        type="range"
        aria-label={label}
        aria-valuetext={`${clock(time)}, ${amount} ${unit} at the ladder`}
        min={from}
        max={to}
        step={compact ? 0.25 : 1 / 12}
        value={time}
        onChange={(event) => onTimeChange(Number(event.target.value))}
      />
      <div className={styles.line} data-clear={(time - from) / (to - from) < 0.3 || undefined} style={{ insetInlineStart: across(time), top: `${heightOf(here)}%` }} aria-hidden="true" />
      {swims.map((swim) => (
        <Link
          key={swim.id}
          href={`/swims/${swim.id}`}
          className={styles.float}
          data-side={side(swim.time)}
          data-past={swim.time < NOW || undefined}
          style={{ insetInlineStart: across(swim.time), top: `${heightOf(depthAt(day, swim.time))}%` }}
        >
          <span>
            <strong>{clock(swim.time)}</strong>
            <span className={styles.swimName}>{swim.name}</span>
          </span>
        </Link>
      ))}
      {children}
    </div>
  );
}

/** A small drawing of one day's tide, with a float at the time of a swim. */
export function TideMark({ day, time }: { day: number; time?: number }) {
  return (
    <span className={styles.mark} aria-hidden="true">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d={`${surface(day, 5, 23)}L100 100L0 100Z`} />
      </svg>
      {time !== undefined && <i style={{ insetInlineStart: `${((time - 5) / 18) * 100}%`, top: `${heightOf(depthAt(day, time))}%` }} />}
    </span>
  );
}
