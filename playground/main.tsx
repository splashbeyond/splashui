import { StrictMode, type ComponentType } from "react";
import { createRoot } from "react-dom/client";
import type buttonContract from "../registry/components/button/button.contract.json";
import "../registry/components/foundation.css";
import "./playground.css";
import { Switch } from "../registry/components/switch/switch";

type Contract = Pick<typeof buttonContract, "name" | "title" | "job" | "notFor" | "accent"> & {
  motion: { explains: string } | null;
};

const contracts = import.meta.glob<Contract>("../registry/components/*/*.contract.json", {
  eager: true,
  import: "default",
});
const examples = import.meta.glob<Record<string, ComponentType>>("../registry/components/*/*.examples.tsx", {
  eager: true,
});

const params = new URLSearchParams(location.search);
document.documentElement.dataset.theme = params.get("theme") === "dark" ? "dark" : "light";
document.documentElement.dir = params.get("dir") === "rtl" ? "rtl" : "ltr";

const spaced = (name: string) => name.replace(/(?!^)([A-Z])/g, (letter) => ` ${letter.toLowerCase()}`);

function Playground() {
  return (
    <main>
      <header>
        <h1>SplashUI playground</h1>
        <label>
          <Switch
            defaultChecked={document.documentElement.dataset.theme === "dark"}
            onCheckedChange={(dark) => {
              document.documentElement.dataset.theme = dark ? "dark" : "light";
            }}
          />
          Dark theme
        </label>
      </header>
      {Object.entries(contracts).map(([file, contract]) => (
        <section key={contract.name} aria-labelledby={contract.name}>
          <div className="intro">
            <h2 id={contract.name}>{contract.title}</h2>
            <p>{contract.job}</p>
          </div>
          {Object.entries(examples[file.replace(".contract.json", ".examples.tsx")] ?? {}).map(([name, Example]) => (
            <div className="example" key={name} data-example={`${contract.name}/${name}`}>
              <h3>{spaced(name)}</h3>
              <div className="stage">
                <Example />
              </div>
            </div>
          ))}
          <dl>
            <dt>Accent</dt>
            <dd>{contract.accent}</dd>
            {contract.motion && (
              <>
                <dt>Motion</dt>
                <dd>{contract.motion.explains}</dd>
              </>
            )}
            {contract.notFor.map(({ case: when, use }) => (
              <div key={use}>
                <dt>{when}</dt>
                <dd>
                  Use <code>{use}</code>
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Playground />
  </StrictMode>,
);
