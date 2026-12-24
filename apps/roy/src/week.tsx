import { useState, type CSSProperties } from "react";
import { days, labels, week, type LabelId } from "./data";
import styles from "./week.module.css";

/** What each day brought, all labels together. */
export const totals = days.map((_, day) => labels.reduce((sum, { id }) => sum + week[id][day]!, 0));
const TOP = Math.max(...totals) * 1.04;
const x = (day: number) => (day / days.length) * 100;
/** How long one day takes to become the next, as a share of the chart. Always after midnight, never before. */
const TURN = 3.2;

/** The top or bottom of a band. Each day is level, because each number is a whole day. */
function edge(values: number[], back = false) {
  const y = values.map((value) => 100 - (value / TOP) * 100);
  if (!back) {
    return y.map((at, day) => (day === 0 ? `M0 ${at}` : `H${x(day)}C${x(day) + TURN / 2} ${y[day - 1]} ${x(day) + TURN / 2} ${at} ${x(day) + TURN} ${at}`)).join("") + "H100";
  }
  return `L100 ${y.at(-1)}${y
    .map((at, day) => (day === 0 ? "H0" : `H${x(day) + TURN}C${x(day) + TURN / 2} ${at} ${x(day) + TURN / 2} ${y[day - 1]} ${x(day)} ${y[day - 1]}`))
    .reverse()
    .join("")}`;
}

/** Every message of one week, stacked in the order Roy sorts them. */
export function Week() {
  const [only, setOnly] = useState<LabelId | null>(null);
  return (
    <div className={styles.week} data-only={only ?? undefined}>
      <div className={styles.chart} role="img" aria-label="Messages by day and label. Bugs rise from 24 on Tuesday to 58 on Wednesday, after version 4.2.">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {labels.map(({ id, colour }, index) => {
            const under = days.map((_, day) => labels.slice(index + 1).reduce((sum, other) => sum + week[other.id][day]!, 0));
            const over = under.map((value, day) => value + week[id][day]!);
            return <path key={id} data-faded={(only && only !== id) || undefined} style={{ fill: colour }} d={`${edge(over)}${edge(under, true)}Z`} />;
          })}
        </svg>
        <p className={styles.release} style={{ insetInlineStart: `${x(2)}%` }}>
          <span>
            <strong>Version 4.2 ships</strong>
            <br />
            Bugs go from 24 to 58 in a day
          </span>
        </p>
      </div>
      <ol className={styles.days} aria-hidden="true">
        {days.map((day, index) => (
          <li key={day} style={{ insetInlineStart: `${x(index)}%` }}>
            {day.slice(0, 3)}
            <span>{day.slice(3)}</span>
          </li>
        ))}
      </ol>
      <ul className={styles.totals}>
        <li className={styles.all}>
          <strong>{totals.reduce((sum, value) => sum + value, 0).toLocaleString("en")}</strong>
          This week
        </li>
        {labels.map(({ id, name, colour }) => (
          <li key={id}>
            <button type="button" aria-pressed={only === id} style={{ "--colour": colour } as CSSProperties} onClick={() => setOnly(only === id ? null : id)}>
              <strong>{week[id].reduce((sum, value) => sum + value, 0)}</strong>
              {name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
