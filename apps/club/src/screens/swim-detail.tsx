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

/** The route, drawn from above. Longer swims go further out. */
function Chart({ swim }: { swim: Swim }) {
  const far = Math.min(200 + swim.metres * 0.19, 700);
  const cove = swim.place === "Seal cove";
  return (
    <figure className={styles.chart}>
      <svg viewBox="0 0 800 420" role="img" aria-label={`The route: from the ladder to the buoy and back, ${swim.metres.toLocaleString("en")} metres in all.`}>
        {[1, 2, 3, 4].map((ring) => (
          <path key={ring} className={styles.contour} d={`M0 ${420 - ring * 26}C${130 + ring * 40} ${400 - ring * 40} ${120 + ring * 90} ${230 - ring * 20} ${190 + ring * 130} 0`} />
        ))}
        <path className={styles.land} d={cove ? "M0 0H120C90 90 40 120 60 210S140 330 90 420H0Z" : "M0 0H70C80 120 50 240 84 420H0Z"} />
        {!cove && (
          <>
            <path className={styles.pier} d="M60 196H330V224H60ZM318 184H350V236H318Z" />
            <path className={styles.hut} d="M190 200H214V220H190Z" />
            <text x="202" y="186">
              Blue hut
            </text>
          </>
        )}
        <path className={styles.route} d={`M${cove ? 110 : 352} ${cove ? 240 : 210}C${far * 0.6} 120 ${far - 60} 90 ${far} 120S${far - 20} 280 ${far - 120} 300S${cove ? 200 : 420} 290 ${cove ? 114 : 354} ${cove ? 248 : 226}`} />
        <circle className={styles.buoy} cx={far + 4} cy="136" r="9" />
        <text x={far + 24} y="142">
          Buoy
        </text>
        <circle className={styles.start} cx={cove ? 110 : 352} cy={cove ? 244 : 218} r="7" />
        <text x={cove ? 128 : 366} y={cove ? 262 : 252}>
          {cove ? "Steps" : "Ladder"}
        </text>
      </svg>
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
              <dt>At the ladder</dt>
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
