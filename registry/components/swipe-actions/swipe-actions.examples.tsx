"use client";

import { useState } from "react";
import { Archive, MailOpen, Trash2 } from "lucide-react";
import { SwipeActions } from "./swipe-actions";

export function Inbox() {
  const [messages, setMessages] = useState(["Weekly report", "Lunch on Friday"]);
  const remove = (message: string) => setMessages((all) => all.filter((other) => other !== message));
  return (
    <div style={{ width: "100%" }}>
      {messages.map((message) => (
        <SwipeActions
          key={message}
          menuLabel={`Actions for ${message}`}
          leading={[{ label: "Read", icon: <MailOpen />, tone: "accent", onSelect: () => {} }]}
          trailing={[
            { label: "Archive", icon: <Archive />, onSelect: () => remove(message) },
            { label: "Delete", icon: <Trash2 />, tone: "danger", onSelect: () => remove(message) },
          ]}
        >
          {message}
        </SwipeActions>
      ))}
    </div>
  );
}
