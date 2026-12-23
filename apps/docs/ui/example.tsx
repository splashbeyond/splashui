import type { ComponentType } from "react";
import { Highlight } from "./highlight";
import { RulesStage } from "./rules-stage";
import { Tabs } from "./tabs";
import styles from "./docs.module.css";
import { CopyButton } from "../../../registry/components/copy-button/copy-button";

type Props = { Preview: ComponentType<{ id: string }>; id: string; title: string; code: string };

export function Example({ Preview, id, title, code }: Props) {
  return (
    <Tabs
      label={`${title}, preview or code`}
      aside={<CopyButton iconOnly size="sm" variant="quiet" value={code} label={`Copy code, ${title}`} />}
      tabs={[
        {
          id: "preview",
          label: "Preview",
          content: (
            <RulesStage label={title}>
              <Preview id={id} />
            </RulesStage>
          ),
        },
        {
          id: "code",
          label: "Code",
          content: (
            <div className={styles.panel}>
              <div className={styles.code} data-tall>
                <Highlight code={code} />
              </div>
            </div>
          ),
        },
      ]}
    />
  );
}
