"use client";

import { useState } from "react";
import { Archive } from "lucide-react";
import { ActionButton } from "../../../registry/components/action-button/action-button";
import { Avatar } from "../../../registry/components/avatar/avatar";
import { Button } from "../../../registry/components/button/button";
import { Switch } from "../../../registry/components/switch/switch";
import { RulesStage } from "./rules-stage";
import styles from "./home-stage.module.css";

const people = [
  ["Ada Example", "Can edit"],
  ["Grace Sample", "Can view"],
] as const;

export function HomeStage() {
  const [link, setLink] = useState(true);
  return (
    <RulesStage label="share settings" start>
      <div className={styles.panel}>
        <div className={styles.title}>
          <h4>Share this project</h4>
          <p>Everyone here can see new changes.</p>
        </div>
        <div className={styles.people}>
          {people.map(([name, role]) => (
            <div key={name} className={styles.person}>
              <Avatar name={name} decorative />
              <span>{name}</span>
              <span className={styles.role}>{role}</span>
            </div>
          ))}
          <label className={styles.person}>
            <span>Anyone with the link</span>
            <Switch checked={link} onCheckedChange={setLink} />
          </label>
        </div>
        <div className={styles.actions}>
          <Button variant="quiet" startIcon={<Archive />}>
            Archive
          </Button>
          <ActionButton
            label="Send invite"
            pendingLabel="Sending"
            successLabel="Sent"
            onAction={() => new Promise((resolve) => setTimeout(resolve, 900))}
          />
        </div>
      </div>
    </RulesStage>
  );
}
