import { useState } from "react";
import { Archive, ArrowLeft, Heart, MailOpen, ThumbsUp } from "lucide-react";
import { ActionButton } from "@/components/splashui/action-button/action-button";
import { Avatar } from "@/components/splashui/avatar/avatar";
import { Button } from "@/components/splashui/button/button";
import { EmptyState } from "@/components/splashui/empty-state/empty-state";
import { FormField } from "@/components/splashui/form-field/form-field";
import { Reactions } from "@/components/splashui/reactions/reactions";
import { SwipeActions } from "@/components/splashui/swipe-actions/swipe-actions";
import { Textarea } from "@/components/splashui/textarea/textarea";
import { useToast } from "@/components/splashui/toast/toast";
import shell from "../app.module.css";
import type { Message } from "../data";
import { pause, testState, useClub } from "../store";
import styles from "./inbox.module.css";

function Reply({ to }: { to: string }) {
  const toast = useToast();
  const [text, setText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const first = to.split(" ")[0];
  async function send() {
    if (!text.trim()) {
      setError("Write something first.");
      throw new Error("Empty");
    }
    await pause();
    if (testState() === "failed") {
      setError("Not sent. Your words are still here, so try again.");
      throw new Error("Offline");
    }
    setText("");
    toast({ title: `Sent to ${first}` });
  }
  return (
    <div className={styles.reply}>
      <FormField label={`Reply to ${first}`} error={error}>
        <Textarea
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            setError(null);
          }}
        />
      </FormField>
      <ActionButton variant="primary" label="Send reply" pendingLabel="Sending" successLabel="Sent" errorLabel="Not sent" onAction={send} />
    </div>
  );
}

export function Inbox() {
  const club = useClub();
  const toast = useToast();
  const messages = testState() === "empty" ? [] : club.messages;
  const [openId, setOpenId] = useState<string | null>(null);
  // Wide screens always have a message beside the list. Phones show one or the other.
  const open = messages.find((message) => message.id === openId) ?? messages[0];

  const read = (id: string) => club.setMessages((all) => all.map((message) => (message.id === id ? { ...message, unread: false } : message)));
  const archive = (message: Message) => {
    const before = club.messages;
    club.setMessages((all) => all.filter((other) => other.id !== message.id));
    setOpenId(null);
    toast({ title: "Message archived", action: { label: "Undo", onSelect: () => club.setMessages(() => before) } });
  };

  if (!open) {
    return (
      <div className={shell.page}>
        <h1 className={shell.title}>Inbox</h1>
        <EmptyState title="All read">Messages from the people leading your swims arrive here.</EmptyState>
      </div>
    );
  }

  return (
    <div className={styles.inbox} data-open={openId ? true : undefined}>
      <div className={styles.list}>
        <h1 className={shell.title}>Inbox</h1>
        <ul>
          {messages.map((message) => (
            <li key={message.id} data-current={message === open || undefined}>
              <SwipeActions
                menuLabel={`Actions for ${message.subject}`}
                leading={[{ label: "Read", icon: <MailOpen />, tone: "accent", onSelect: () => read(message.id) }]}
                trailing={[{ label: "Archive", icon: <Archive />, onSelect: () => archive(message) }]}
              >
                <button
                  type="button"
                  className={styles.message}
                  data-unread={message.unread || undefined}
                  aria-current={message === open || undefined}
                  onClick={() => {
                    setOpenId(message.id);
                    read(message.id);
                  }}
                >
                  <span className={styles.from}>
                    {message.from}
                    <span>{message.at}</span>
                  </span>
                  <strong>
                    {message.subject}
                    {message.unread && <span className={shell.hidden}>, unread</span>}
                  </strong>
                </button>
              </SwipeActions>
            </li>
          ))}
        </ul>
      </div>
      <article className={styles.open}>
        <div className={styles.bar}>
          <Button variant="quiet" startIcon={<ArrowLeft />} className={styles.back} onClick={() => setOpenId(null)}>
            Inbox
          </Button>
          <Button startIcon={<Archive />} onClick={() => archive(open)}>
            Archive
          </Button>
        </div>
        <h2>{open.subject}</h2>
        <div className={styles.sender}>
          <Avatar name={open.from} decorative />
          <span>
            {open.from}
            <span className={styles.quiet}>{open.at}</span>
          </span>
        </div>
        <div className={styles.body}>
          {open.body.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <Reactions
          key={`r-${open.id}`}
          label={`Reactions to ${open.subject}`}
          options={[
            { id: "like", label: "Like", icon: <ThumbsUp />, tone: "blue" },
            { id: "love", label: "Love", icon: <Heart />, tone: "red" },
          ]}
          defaultValue={open.likes ? [{ id: "like", count: open.likes, reacted: false }] : []}
        />
        <Reply key={open.id} to={open.from} />
      </article>
    </div>
  );
}
