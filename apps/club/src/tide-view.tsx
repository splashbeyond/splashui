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
  className?: string;
  children?: ReactNode;
};

/** The day's tide. Drag anywhere in the water to move through the day. */
export function Tide({ day = 0, from = 5, to = 23, swims = [], time, onTimeChange, className, children }: TideProps) {
  const { depth } = useClub();
  const across = (hour: number) => `${((hour - from) / (to - from)) * 100}%`;
  const line = surface(day, from, to);
  const here = depthAt(day, time);
  const [amount, unit] = depth(here);
  return (
    <div className={[styles.tide, className].filter(Boolean).join(" ")}>
      <svg className={styles.water} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d={`${line}L100 100L0 100Z`} />
      </svg>
      <div className={styles.rung} style={{ top: `${heightOf(LADDER)}%` }}>
        <span>Last rung of the ladder, {depth(LADDER).join(" ")}</span>
      </div>
      <div className={styles.hours} aria-hidden="true">
        {[6, 9, 12, 15, 18, 21].filter((hour) => hour > from && hour < to).map((hour) => (
          <span key={hour} style={{ insetInlineStart: across(hour) }}>
            {clock(hour)}
          </span>
        ))}
      </div>
      <input
        className={styles.scrub}
        type="range"
        aria-label="Time of day"
        aria-valuetext={`${clock(time)}, ${amount} ${unit} at the ladder`}
        min={from}
        max={to}
        step={1 / 12}
        value={time}
        onChange={(event) => onTimeChange(Number(event.target.value))}
      />
      <div className={styles.line} style={{ insetInlineStart: across(time), top: `${heightOf(here)}%` }} aria-hidden="true" />
      {swims.map((swim) => (
        <Link
          key={swim.id}
          href={`/swims/${swim.id}`}
          className={styles.float}
          data-past={swim.time < NOW || undefined}
          style={{ insetInlineStart: across(swim.time), top: `${heightOf(depthAt(day, swim.time))}%` }}
        >
          <span>
            <strong>{clock(swim.time)}</strong>
            {swim.name}
          </span>
        </Link>
      ))}
      {children}
    </div>
  );
}

/** A thumbnail of the tide around one swim, for lists. */
export function TideMark({ day, time }: { day: number; time: number }) {
  const y = heightOf(depthAt(day, time));
  return (
    <span className={styles.mark} aria-hidden="true">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d={`${surface(day, 5, 23)}L100 100L0 100Z`} />
      </svg>
      <i style={{ insetInlineStart: `${((time - 5) / 18) * 100}%`, top: `${y}%` }} />
    </span>
  );
}
