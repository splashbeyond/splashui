import { useState, useSyncExternalStore, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { ActionButton } from "@/components/splashui/action-button/action-button";
import { Button } from "@/components/splashui/button/button";
import { Textarea } from "@/components/splashui/textarea/textarea";
import { label, labels, mail, type LabelId } from "./data";
import styles from "./inbox.module.css";

const colour = (id: LabelId) => ({ "--colour": label(id).colour }) as CSSProperties;

const NARROW = "(max-width: 720px)";
function useNarrow() {
  return useSyncExternalStore(
    (changed) => {
      const query = matchMedia(NARROW);
      query.addEventListener("change", changed);
      return () => query.removeEventListener("change", changed);
    },
    () => matchMedia(NARROW).matches,
  );
}

/** The product itself, small enough to try. */
export function Inbox() {
  // On a phone a message opens where you tapped it.
  const narrow = useNarrow();
  const [filter, setFilter] = useState<LabelId | null>(null);
  const [openId, setOpenId] = useState(mail[0]!.id);
  const [sent, setSent] = useState<string[]>([]);
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  /** Which way you moved through the list: the message comes from there. 0 until you do. */
  const [way, setWay] = useState(0);
  const shown = mail.filter((item) => !filter || item.label === filter);
  const open = mail.find((item) => item.id === openId)!;

  function show(id: string) {
    const place = (of: string) => mail.findIndex((item) => item.id === of);
    if (id !== openId) setWay(place(id) > place(openId) ? 1 : -1);
    setOpenId(id);
  }

  /** On a phone the message above closes as this one opens. The row you tapped stays under your thumb. */
  function tap(row: HTMLElement, id: string) {
    const before = row.getBoundingClientRect().top;
    flushSync(() => show(id));
    if (narrow) scrollBy({ top: row.getBoundingClientRect().top - before, behavior: "instant" });
  }

  function choose(id: LabelId | null) {
    setFilter(id);
    if (id) show(mail.find((item) => item.label === id)!.id);
  }

  const thread = (
    <motion.article key={open.id} className={styles.thread} style={colour(open.label)} initial={way && !narrow ? { opacity: 0, y: way * 16 } : false} animate={{ opacity: 1, y: 0 }}>
      <header>
        <h3>{open.subject}</h3>
        <p>
          {open.from}, {open.at}
        </p>
      </header>
      <p className={styles.body}>{open.body}</p>
      <p className={styles.why}>
        <strong>
          <i /> {label(open.label).name}
        </strong>
        <span>{open.why}</span>
      </p>
      <div className={styles.reply}>
        {sent.includes(open.id) ? (
          <motion.div className={styles.reply} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
            <p>{drafts[open.id] ?? open.draft}</p>
            <div className={styles.done}>
              <strong>Sent to {open.from.split(" ")[0]}</strong>
              <Button variant="link" onClick={() => setSent((all) => all.filter((id) => id !== open.id))}>
                Undo
              </Button>
            </div>
          </motion.div>
        ) : (
          <>
            <Textarea
              key={open.id}
              aria-label={`Reply to ${open.from}, drafted by Roy`}
              rows={4}
              value={drafts[open.id] ?? open.draft}
              onChange={(event) => setDrafts((all) => ({ ...all, [open.id]: event.target.value }))}
            />
            <ActionButton
              key={`send-${open.id}`}
              label="Send reply"
              pendingLabel="Sending"
              successLabel="Sent"
              onAction={async () => {
                await new Promise((resolve) => setTimeout(resolve, 500));
                setSent((all) => [...all, open.id]);
              }}
            />
          </>
        )}
      </div>
      <p className={styles.before}>{open.before}</p>
    </motion.article>
  );

  return (
    <div className={styles.window}>
      <div className={styles.filters} role="group" aria-label="Show">
        <button type="button" aria-pressed={!filter} onClick={() => choose(null)}>
          {!filter && <motion.b layoutId="filter" className={styles.highlight} />}
          All <span>{mail.length}</span>
        </button>
        {labels.map(({ id, name }) => (
          <button key={id} type="button" aria-pressed={filter === id} style={colour(id)} onClick={() => choose(filter === id ? null : id)}>
            {filter === id && <motion.b layoutId="filter" className={styles.highlight} />}
            <i /> {name}
          </button>
        ))}
      </div>

      <div className={styles.list}>
        <p>Sorted by label</p>
        <ul>
        <AnimatePresence initial={false} mode="popLayout">
        {shown.map((item) => (
          <motion.li key={item.id} layout={narrow ? false : "position"} layoutDependency={filter} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button type="button" aria-current={item.id === openId || undefined} style={colour(item.label)} onClick={(event) => tap(event.currentTarget, item.id)}>
              {item.id === openId && <motion.b layoutId={narrow ? undefined : "message"} className={styles.highlight} />}
              <span className={styles.from}>{item.from}</span>
              <span className={styles.at} data-answered={sent.includes(item.id) || undefined}>{sent.includes(item.id) ? "Answered" : item.at}</span>
              <span className={styles.subject}>{item.subject}</span>
            </button>
            {narrow && item.id === openId && (
              <motion.div className={styles.opens} initial={way ? { height: 0 } : false} animate={{ height: "auto" }}>
                {thread}
              </motion.div>
            )}
          </motion.li>
        ))}
        </AnimatePresence>
        </ul>
      </div>

      {!narrow && thread}
    </div>
  );
}
