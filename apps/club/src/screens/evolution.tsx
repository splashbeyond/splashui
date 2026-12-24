import { Tab, TabPanel, Tabs, TabsList } from "@/components/splashui/tabs/tabs";
import rounds from "../../evolution.json";
import { Wordmark } from "../app";
import styles from "./evolution.module.css";

const views = [
  ["landing", "Front page", 1440, 900],
  ["phone", "On a phone", 390, 844],
  ["route", "A swim", 1440, 900],
  ["planning", "Planning a swim", 1440, 900],
] as const;

/** Every version of this site, what changed, and what each round taught the library. */
export function Evolution() {
  return (
    <main className={styles.page}>
      <Wordmark href="/" />
      <div className={styles.intro}>
        <h1>How this site got better</h1>
        <p>Each round, someone who hadn&apos;t seen the code judged it from pictures. Then we fixed the worst of it, and taught the lesson to the MCP server.</p>
      </div>
      {rounds.toReversed().map((round) => (
        <section key={round.version} className={styles.round} aria-labelledby={`v${round.version}`}>
          <div className={styles.notes}>
            <h2 id={`v${round.version}`}>{round.title}</h2>
            <p>{round.changed}</p>
            {round.learned && (
              <div>
                <h3>What the server learned</h3>
                <p>{round.learned}</p>
              </div>
            )}
            {round.verdict && (
              <blockquote>
                <p>{round.verdict}</p>
              </blockquote>
            )}
          </div>
          <Tabs defaultValue="landing" className={styles.views}>
            <TabsList aria-label={`Pictures of ${round.title}`}>
              {views.map(([id, label]) => (
                <Tab key={id} value={id}>
                  {label}
                </Tab>
              ))}
            </TabsList>
            {views.map(([id, label, width, height]) => (
              <TabPanel key={id} value={id}>
                <img className={styles.picture} data-phone={id === "phone" || undefined} src={`/evolution/${round.version}-${id}.jpg`} width={width} height={height} alt={`${label}, ${round.title.toLowerCase()}`} loading="lazy" />
              </TabPanel>
            ))}
          </Tabs>
        </section>
      ))}
    </main>
  );
}
