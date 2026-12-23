import type { Metadata } from "next";
import { Code, Install, Intro, Section } from "../../ui/blocks";
import styles from "../../ui/docs.module.css";
import { Docs } from "../../ui/shell";

export const metadata: Metadata = { title: "Get started", description: "Add your first SplashUI component." };

export default function Page() {
  return (
    <Docs
      sections={[
        { id: "registry", label: "Add the registry" },
        { id: "install", label: "Install a button" },
        { id: "tokens", label: "Import the tokens" },
        { id: "use", label: "Use it" },
        { id: "brand", label: "Make it yours" },
      ]}
    >
      <div className={styles.page}>
        <Intro title="Get started">
          You need a React 19 project with TypeScript. The source goes into your project, so you can change anything.
        </Intro>
        <div className={styles.steps}>
        <Section id="registry" title="Add the registry" lead={<>Put this in <code>components.json</code>.</>}>
          <Code file="components.json" lang="json">{`"registries": {
  "@splashui": "https://splashui.dev/r/{name}.json"
}`}</Code>
        </Section>
        <Section id="install" title="Install a button" lead="This also installs the tokens and anything the button is built from.">
          <Install name="button" />
        </Section>
        <Section id="tokens" title="Import the tokens" lead="Do this once, at the root of your app.">
          <Code file="app/layout.tsx">{`import "@/components/splashui/foundation.css";`}</Code>
        </Section>
        <Section id="use" title="Use it" lead="Buttons are quiet by default, so choose primary for the one main action.">
          <Code file="save.tsx">{`import { Button } from "@/components/splashui/button/button";

<Button variant="primary">Save changes</Button>`}</Code>
        </Section>
        <Section
          id="brand"
          title="Make it yours"
          lead={<>Change these four tokens for each theme. For dark mode, set <code>data-theme="dark"</code> on the html element.</>}
        >
          <Code file="globals.css" lang="css">{`:root {
  --splash-accent: #1d4ed8;
  --splash-accent-foreground: #ffffff;
  --splash-accent-soft: #eff4ff;
  --splash-focus: #1d4ed8;
}`}</Code>
        </Section>
        </div>
      </div>
    </Docs>
  );
}
