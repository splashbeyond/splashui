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

// One map of the club's water, 1000 by 460, where one unit is 1.6 metres.
// Every route is drawn on it, and each swim's distance is measured from its route.
const coast = "M150 0C158 22 132 34 118 52C96 78 58 82 64 114C70 148 120 146 146 170C176 196 188 214 180 246C174 272 156 284 150 304V320C146 344 160 362 152 390C146 412 158 436 154 460";
const contours = [
  "M196 0C206 40 168 70 150 96C132 122 164 150 196 176C236 208 236 250 222 288C208 330 214 390 206 460",
  "M286 0C290 52 246 84 240 118C234 154 282 166 306 204C330 244 296 290 300 340C304 390 292 420 296 460",
  "M412 0C400 48 372 66 380 112C388 160 432 176 428 226C424 268 398 300 412 352C420 392 404 428 410 460",
  "M560 0C566 60 524 96 540 146C556 190 588 208 578 262C570 312 540 340 556 396C562 424 558 444 562 460",
  "M744 0C728 54 716 104 740 152C762 196 754 250 738 300C722 352 748 404 736 460",
];
const marks = {
  steps: { x: 70, y: 112, label: "Cove steps", at: "below" },
  ladder: { x: 470, y: 312, label: "Ladder", at: "below" },
  hut: { x: 402, y: 312, label: "Blue hut", at: "above" },
  cove: { x: 322, y: 118, label: "Cove buoy", at: "right" },
  near: { x: 640, y: 262, label: "Near buoy", at: "right" },
  far: { x: 872, y: 318, label: "Far buoy", at: "left" },
  moved: { x: 841, y: 312, label: "Far buoy, moved", at: "left" },
  jellyfish: { x: 915, y: 290, label: "Jellyfish", at: "above" },
};
type Mark = keyof typeof marks;

/** Where a swim starts, what it turns at, and the line between. */
function routeFor(swim: Swim): { start: Mark; turn: Mark; end?: Mark; line: string } {
  if (swim.place === "Seal cove") {
    return swim.metres > 1500
      ? { start: "steps", turn: "far", end: "ladder", line: "M76 110C260 60 780 90 880 296C900 350 620 380 478 318" }
      : { start: "steps", turn: "cove", line: "M76 108C160 74 300 72 338 108C352 146 180 158 76 118" };
  }
  if (swim.metres <= 500) return { start: "ladder", turn: "hut", line: "M472 334C456 344 420 344 402 336C414 358 456 358 478 332" };
  return swim.metres <= 1000
    ? { start: "ladder", turn: "near", line: "M478 306C530 236 640 214 660 250C674 296 560 340 478 318" }
    : { start: "ladder", turn: "moved", line: "M478 306C574 214 820 232 862 300C876 362 614 380 478 318" };
}

/** `close` shows only the end of the pier, for finding the hut. */
export function Chart({ swim, close = false }: { swim: Swim; close?: boolean }) {
  const route = routeFor(swim);
  const [left, top, width, height] = close ? [300, 250, 330, 151.8] : [0, 0, 1000, 460];
  const place = (mark: Mark) => ({ insetInlineStart: `${((marks[mark].x - left) / width) * 100}%`, top: `${((marks[mark].y - top) / height) * 100}%` });
  return (
    <figure className={styles.chart} data-close={close || undefined} role="img" aria-label={`Map of the route: from the ${marks[route.start].label.toLowerCase()} round the ${marks[route.turn].label.toLowerCase()}, ${swim.metres.toLocaleString("en")} metres in all.`}>
      <svg viewBox={`${left} ${top} ${width} ${height}`} aria-hidden="true">
        {!close && contours.map((line) => (
          <path key={line} className={styles.contour} d={line} />
        ))}
        {/* Depth at low water, in metres, set into its own line. */}
        {!close && ([[196, 176, 1], [300, 344, 2], [412, 356, 3], [540, 150, 5], [738, 304, 8]] as const).map(([x, y, metres]) => (
          <text key={x} className={styles.sounding} x={x} y={y}>
            {metres}
          </text>
        ))}
        <path className={styles.north} d="M960 28V70M950 42L960 26L970 42" />
        {/* Rocks off the point, dry at low water. */}
        <path className={styles.land} d="M112 66L126 58L138 66L132 78L116 80ZM146 84L154 80L160 88L150 94ZM196 262L208 258L214 268L204 276Z" />
        <path className={styles.land} d={`${coast}H0V0Z`} />
        <path className={styles.posts} d={close ? "M160 300H380M424 300H440M160 324H440" : "M160 300H440M160 324H440"} />
        <path className={styles.pier} d="M150 304H470V320H150ZM446 292H474V332H446Z" />
        <path className={styles.hut} d="M391 303H413V321H391Z" />
        <path className={styles.route} d={route.line} />
        {route.turn !== "hut" && <circle className={styles.buoy} cx={marks[route.turn].x} cy={marks[route.turn].y} r="9" />}
        {route.turn === "moved" && (
          <g className={styles.jellyfish}>
            {[[902, 306], [920, 298], [914, 322], [936, 314], [928, 336]].map(([x, y]) => (
              <circle key={x} cx={x} cy={y} r="5" />
            ))}
          </g>
        )}
        <circle className={styles.start} cx={marks[route.start].x + 6} cy={marks[route.start].y} r="9" />
      </svg>
      {[...new Set([route.start, route.turn, route.end ?? route.start, "hut" as const, ...(route.turn === "moved" ? (["jellyfish"] as const) : [])])].map((mark) => (
        <span key={mark} className={styles.label} data-at={marks[mark].at} style={place(mark)} aria-hidden="true">
          {marks[mark].label}
        </span>
      ))}
      <span className={styles.scale} aria-hidden="true">
        {close ? "50 m" : "200 m"}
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
        <EmptyState title="This swim isn’t on the board" action={<Button onClick={() => go("/swims")}>See this week’s swims</Button>}>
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
