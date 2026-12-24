import { useState } from "react";
import { ActionButton } from "@/components/splashui/action-button/action-button";
import { Button } from "@/components/splashui/button/button";
import { useToast } from "@/components/splashui/toast/toast";
import shell from "../app.module.css";
import { me, type Swim } from "../data";
import { Link, pause, testState, useClub } from "../store";
import { NOW, canSwim, clock, dayName, depthAt, openWindows } from "../tide";
import { Tide } from "../tide-view";
import styles from "./today.module.css";

export function JoinButton({ swim }: { swim: Swim }) {
  const { setGoing } = useClub();
  const toast = useToast();
  const going = swim.going.includes(me);
  const full = swim.going.length >= swim.places && !going;
  if (full) return <Button disabled>This swim is full</Button>;
  if (going) {
    return (
      <div className={styles.joined}>
        <p>
          <strong>You’re in</strong>
          <span className={styles.quiet}>
            Meet at the {swim.place === "North pier" ? "blue hut" : "cove steps"}, {clock(swim.time - 1 / 3)}
          </span>
        </p>
        <Button
          variant="quiet"
          onClick={() => {
            setGoing(swim.id, false);
            toast({ title: `You’ve left ${swim.name}`, action: { label: "Undo", onSelect: () => setGoing(swim.id, true) } });
          }}
        >
          Leave
        </Button>
      </div>
    );
  }
  return (
    <ActionButton
      variant="primary"
      size="lg"
      label={`Join the ${clock(swim.time)} swim`}
      pendingLabel="Joining"
      successLabel="Joined"
      onAction={async () => {
        await pause();
        setGoing(swim.id, true);
      }}
    />
  );
}

export function Today() {
  const { swims, depth, messages } = useClub();
  const [time, setTime] = useState(NOW);
  const today = testState() === "empty" ? [] : swims.filter((swim) => swim.day === 0).sort((a, b) => a.time - b.time);
  const next = today.find((swim) => swim.time > NOW);
  const later = swims.filter((swim) => swim.day > 0).sort((a, b) => a.day - b.day || a.time - b.time).slice(0, 3);
  const until = openWindows(0).find(([from, to]) => from <= NOW && to > NOW)?.[1];
  const [amount, unit] = depth(depthAt(0, time));
  const ask = messages.find((message) => message.id === "kayak" && message.unread && today.some((swim) => swim.id === "evening-loop"));

  return (
    <>
      <div className={styles.answer}>
        <div className={styles.words}>
          <h1>{until ? `Good to swim until ${clock(until)}` : "The tide is out"}</h1>
          <p>Water 12.4°, air 9°, a light wind from the north west. Measured at 6:30.</p>
        </div>
        {next ? <JoinButton swim={next} /> : <Button asChild variant="primary" size="lg"><Link href="/swims?plan=today">{until ? `Plan a swim before ${clock(until)}` : "Plan a swim"}</Link></Button>}
      </div>
      <Tide className={styles.tide} swims={today} time={time} onTimeChange={setTime}>
        <p className={styles.reading} aria-live="polite">
          <strong>
            {amount} {unit}
          </strong>
          <span>
            at {Math.abs(time - NOW) < 0.05 ? "the ladder now" : clock(time)}
            {!canSwim(0, time) && ", too shallow"}
          </span>
        </p>
      </Tide>
      <div className={`${shell.page} ${styles.below}`}>
        <section className={styles.group}>
          <h2>{today.length ? "Later today" : "Nobody has planned a swim today. Next on the board:"}</h2>
          <ul>
            {(today.length ? today.filter((swim) => swim !== next) : later).map((swim) => (
              <li key={swim.id}>
                <Link href={`/swims/${swim.id}`}>
                  <time>{clock(swim.time)}</time>
                  <span>
                    <strong>{swim.name}</strong>
                    <span className={styles.quiet}>{swim.day ? `${dayName(swim.day)}, with` : "with"} {swim.lead}</span>
                  </span>
                  <span className={styles.quiet}>{swim.places > swim.going.length ? `${swim.places - swim.going.length} places left` : "Full"}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        {ask && (
          <section className={styles.group}>
            <h2>Needs an answer</h2>
            <div className={styles.ask}>
              <blockquote>
                {ask.body.map((line) => (
                  <p key={line}>{line}</p>
                ))}
                <footer className={styles.quiet}>
                  {ask.from}, {ask.at}
                </footer>
              </blockquote>
              <Button asChild>
                <Link href="/inbox">Reply to Maren</Link>
              </Button>
            </div>
          </section>
        )}
      </div>
    </>
  );
}
