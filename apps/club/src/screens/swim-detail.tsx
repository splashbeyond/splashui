import { ArrowLeft } from "lucide-react";
import { Avatar } from "@/components/splashui/avatar/avatar";
import { Button } from "@/components/splashui/button/button";
import { CopyButton } from "@/components/splashui/copy-button/copy-button";
import { EmptyState } from "@/components/splashui/empty-state/empty-state";
import { Progress } from "@/components/splashui/progress/progress";
import shell from "../app.module.css";
import type { Swim } from "../data";
import { Link, go, useClub } from "../store";
import { clock, dayName, depthAt } from "../tide";
import styles from "./swim-detail.module.css";
import { JoinButton } from "./today";

// One map of the club's water, 1000 by 460. Every route is drawn on the same one.
const coast = "C150 40 58 56 66 112C74 170 172 168 184 236C194 310 138 370 156 460";
const marks = {
  steps: { x: 70, y: 112, label: "Cove steps", at: "below" },
  ladder: { x: 470, y: 312, label: "Ladder", at: "below" },
  hut: { x: 318, y: 312, label: "Blue hut", at: "above" },
  cove: { x: 322, y: 118, label: "Cove buoy", at: "right" },
  near: { x: 640, y: 262, label: "Near buoy", at: "right" },
  far: { x: 872, y: 318, label: "Far buoy", at: "left" },
};
type Mark = keyof typeof marks;

/** Where a swim starts, what it turns at, and the line between. */
function routeFor(swim: Swim): { start: Mark; turn: Mark; end?: Mark; line: string } {
  if (swim.place === "Seal cove") {
    return swim.metres > 1500
      ? { start: "steps", turn: "far", end: "ladder", line: "M76 110C260 60 780 90 880 296C900 350 620 380 478 318" }
      : { start: "steps", turn: "cove", line: "M76 108C160 74 300 72 338 108C352 146 180 158 76 118" };
  }
  if (swim.metres <= 400) return { start: "ladder", turn: "hut", line: "M474 322C440 350 350 346 322 336C344 372 456 374 480 322" };
  return swim.metres <= 1000
    ? { start: "ladder", turn: "near", line: "M478 306C530 236 640 214 660 250C674 296 560 340 478 318" }
    : { start: "ladder", turn: "far", line: "M478 306C580 214 850 236 894 304C908 366 620 380 478 318" };
}

function Chart({ swim }: { swim: Swim }) {
  const route = routeFor(swim);
  const place = (mark: Mark) => ({ insetInlineStart: `${marks[mark].x / 10}%`, top: `${marks[mark].y / 4.6}%` });
  return (
    <figure className={styles.chart} role="img" aria-label={`Map of the route: from the ${marks[route.start].label.toLowerCase()} round the ${marks[route.turn].label.toLowerCase()}, ${swim.metres.toLocaleString("en")} metres in all.`}>
      <svg viewBox="0 0 1000 460" aria-hidden="true">
        {[1, 2, 3, 4, 5, 6].map((line) => (
          <path key={line} className={styles.contour} d={`M150 0${coast}`} transform={`translate(${line * 40 + line * line * 14} 0)`} />
        ))}
        {/* Depths at low water, in metres. */}
        {([[250, 90, 1], [300, 410, 2], [420, 200, 2], [560, 400, 3], [590, 80, 4], [740, 170, 5], [760, 420, 6], [930, 120, 8], [950, 400, 9]] as const).map(([x, y, metres]) => (
          <text key={x} className={styles.sounding} x={x} y={y}>
            {metres}
          </text>
        ))}
        <path className={styles.north} d="M960 28V70M950 42L960 26L970 42" />
        <path className={styles.land} d={`M150 0${coast}H0V0Z`} />
        <path className={styles.pier} d="M150 304H470V320H150ZM446 292H474V332H446Z" />
        <path className={styles.hut} d="M306 300H330V318H306Z" />
        <path className={styles.route} d={route.line} />
        {(["near", "far", "cove"] as const).map((mark) => (
          <circle key={mark} className={styles.buoy} data-turn={mark === route.turn || undefined} cx={marks[mark].x} cy={marks[mark].y} r="9" />
        ))}
        <circle className={styles.start} cx={marks[route.start].x + 6} cy={marks[route.start].y} r="9" />
      </svg>
      {[route.start, route.turn, route.end].filter((mark) => mark !== undefined).map((mark) => (
        <span key={mark} className={styles.label} data-at={marks[mark].at} style={place(mark)} aria-hidden="true">
          {marks[mark].label}
        </span>
      ))}
      <span className={styles.scale} aria-hidden="true">
        200 m
      </span>
    </figure>
  );
}

export function SwimDetail({ id }: { id: string }) {
  const { swims, depth } = useClub();
  const swim = swims.find((item) => item.id === id);
  if (!swim) {
    return (
      <div className={shell.page}>
        <EmptyState title="This swim isn't on the board" action={<Button onClick={() => go("/swims")}>See this week&apos;s swims</Button>}>
          It may have been cancelled.
        </EmptyState>
      </div>
    );
  }
  return (
    <div className={shell.page}>
      <Button asChild variant="link" startIcon={<ArrowLeft />} className={styles.back}>
        <Link href="/swims">Swims</Link>
      </Button>
      <div className={styles.head}>
        <div className={styles.name}>
          <h1 className={shell.title}>{swim.name}</h1>
          <p>
            {dayName(swim.day)} at {clock(swim.time)}, {swim.place}
          </p>
        </div>
        <JoinButton swim={swim} />
      </div>
      <Chart swim={swim} />
      <div className={styles.columns}>
        <section className={styles.plan}>
          <p className={styles.note}>{swim.note || "No note from the lead yet."}</p>
          <dl>
            <div>
              <dt>Distance</dt>
              <dd>{swim.metres.toLocaleString("en")} m</dd>
            </div>
            <div>
              <dt>{swim.place === "North pier" ? "At the ladder" : "At the steps"}</dt>
              <dd>{depth(depthAt(swim.day, swim.time)).join(" ")}</dd>
            </div>
            <div>
              <dt>Lead</dt>
              <dd>{swim.lead}</dd>
            </div>
            <div>
              <dt>Good for beginners</dt>
              <dd>{swim.beginners ? "Yes" : "Not this one"}</dd>
            </div>
          </dl>
          <CopyButton label="Copy link to this swim" value={location.href} />
        </section>
        <section className={styles.people}>
          <Progress label="Going" value={swim.going.length} max={swim.places} valueText={`${swim.going.length} of ${swim.places}`} />
          <ul>
            {swim.going.map((person) => (
              <li key={person}>
                <Avatar name={person} size="sm" decorative />
                {person}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
