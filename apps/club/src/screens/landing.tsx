import { useState } from "react";
import { Button } from "@/components/splashui/button/button";
import { Wordmark } from "../app";
import { months } from "../data";
import { Link, useClub } from "../store";
import { canSwim, clock, depthAt } from "../tide";
import { Tide } from "../tide-view";
import { Chart } from "./swim-detail";
import styles from "./landing.module.css";

const visit = [
  ["9:40", "Find the blue hut", "Near the end of the pier. Idris leads the swim and has a spare float for you."],
  ["10:00", "Watch the ladder", "We show you how to get in, how to breathe through the first minute, and how to say you’ve had enough."],
  ["10:10", "Get in", "To the hut and back, never out of reach of the rail. Most people last eight minutes."],
  ["10:20", "Get warm", "Dry, dressed, then tea. You keep cooling for ten minutes after you get out."],
] as const;

const wear = (degrees: number) => {
  if (degrees < 9) return ["Wetsuit, gloves, boots", "Five minutes is a proper swim. Your hands go first."];
  if (degrees < 13) return ["Wetsuit if you have one", "Ten minutes is plenty. Bring a hat for afterwards."];
  return ["A costume will do", "Twenty minutes is comfortable for most people."];
};

export function Landing() {
  const { swims, depth } = useClub();
  const [time, setTime] = useState(7);
  const [month, setMonth] = useState(5);
  const [amount, unit] = depth(depthAt(0, time));
  const [, degrees] = months[month]!;
  const [kit, advice] = wear(degrees);
  const today = swims.filter((swim) => swim.day === 0);

  return (
    <>
      <main className={styles.landing}>
        <div className={styles.hero}>
          <header className={styles.top}>
            <Wordmark href="/" />
            <Button asChild variant="quiet" className={styles.members}>
              <Link href="/today">Members</Link>
            </Button>
          </header>
          <h1>We swim when the tide lets us</h1>
          <div className={styles.shore}>
            <div className={styles.pitch}>
              <p>A sea swimming club on the north pier. High water moves every day, so our start times do too.</p>
              <Button asChild variant="primary" size="lg">
                <Link href="/swims/first-swim">Come for a first swim</Link>
              </Button>
            </div>
            <Tide className={styles.sea} swims={today} time={time} onTimeChange={setTime}>
            <p className={styles.reading} aria-live="polite">
              <strong>
                {amount}
                <small>{unit}</small>
              </strong>
              <span>
                at {clock(time)} today, Sunday 14 June
                <br />
                {canSwim(0, time) ? "Deep enough to get in" : "Too shallow for the ladder"}
              </span>
            </p>
            </Tide>
          </div>
        </div>

        <section className={styles.visit}>
          <h2>The beginners’ swim takes an hour</h2>
          <ol>
            {visit.map(([at, what, detail]) => (
              <li key={at}>
                <time>{at}</time>
                <div>
                  <h3>{what}</h3>
                  <p>{detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.cold}>
          <div className={styles.coldText}>
            <h2>Yes, it’s cold</h2>
            <p>The water is warmest in September, two months behind the weather. Choose a month to see what to bring.</p>
          </div>
          <div className={styles.answer} aria-live="polite">
            <p className={styles.degrees}>{degrees}°</p>
            <div>
              <h3>{kit}</h3>
              <p>{advice}</p>
            </div>
          </div>
          <fieldset className={styles.months}>
            <legend>Month</legend>
            {months.map(([label, value], index) => (
              <label key={label} style={{ ["--level" as string]: value / 17 }}>
                <input type="radio" name="month" checked={index === month} onChange={() => setMonth(index)} />
                <span className={styles.bar}>{value}°</span>
                <span className={styles.month}>
                  {label.slice(0, 3)}
                  <span className={styles.rest}>{label.slice(3)}</span>
                </span>
              </label>
            ))}
          </fieldset>
        </section>
      </main>

      <footer className={styles.facts}>
        <div className={styles.factsInner}>
          <div className={styles.find}>
            <h2>The blue hut, north pier</h2>
            <Chart swim={swims.find((swim) => swim.id === "first-swim")!} close />
            <p>Walk out along the pier from the town end. The hut is near the far end, just before the ladder. The beginners’ swim is 250 metres, from the ladder to the hut and back.</p>
          </div>
          <div className={styles.practical}>
          <dl>
            <div>
              <dt>First swim</dt>
              <dd>Free</dd>
            </div>
            <div>
              <dt>After that</dt>
              <dd>£4 a month, for the kayak and the tea</dd>
            </div>
            <div>
              <dt>Marshals</dt>
              <dd>One for every six swimmers, and a kayak on the water</dd>
            </div>
            <div>
              <dt>You need</dt>
              <dd>To be over 16 and able to swim ten lengths of a pool</dd>
            </div>
          </dl>
          <Button asChild size="lg">
            <Link href="/swims/first-swim">See Sunday’s beginners’ swim</Link>
          </Button>
          </div>
          <p className={styles.small}>An example site made with SplashUI. The club, its people and its tides are invented. <Link href="/evolution">See how it got here</Link></p>
        </div>
      </footer>
    </>
  );
}
