import { useState, useSyncExternalStore, type CSSProperties } from "react";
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
  const shown = mail.filter((item) => !filter || item.label === filter);
  const open = mail.find((item) => item.id === openId)!;

  function choose(id: LabelId | null) {
    setFilter(id);
    if (id) setOpenId(mail.find((item) => item.label === id)!.id);
  }

  const thread = (
    <article className={styles.thread} style={colour(open.label)}>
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
          <>
            <p>{drafts[open.id] ?? open.draft}</p>
            <div className={styles.done}>
              <strong>Sent to {open.from.split(" ")[0]}</strong>
              <Button variant="link" onClick={() => setSent((all) => all.filter((id) => id !== open.id))}>
                Undo
              </Button>
            </div>
          </>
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
    </article>
  );

  return (
    <div className={styles.window}>
      <div className={styles.filters} role="group" aria-label="Show">
        <button type="button" aria-pressed={!filter} onClick={() => choose(null)}>
          All <span>{mail.length}</span>
        </button>
        {labels.map(({ id, name }) => (
          <button key={id} type="button" aria-pressed={filter === id} style={colour(id)} onClick={() => choose(filter === id ? null : id)}>
            <i /> {name}
          </button>
        ))}
      </div>

      <div className={styles.list}>
        <p>Sorted by label</p>
        <ul>
        {shown.map((item) => (
          <li key={item.id}>
            <button type="button" aria-current={item.id === openId || undefined} style={colour(item.label)} onClick={() => setOpenId(item.id)}>
              <span className={styles.from}>{item.from}</span>
              <span className={styles.at}>{sent.includes(item.id) ? "Answered" : item.at}</span>
              <span className={styles.subject}>{item.subject}</span>
            </button>
            {narrow && item.id === openId && thread}
          </li>
        ))}
        </ul>
      </div>

      {!narrow && thread}
    </div>
  );
}
