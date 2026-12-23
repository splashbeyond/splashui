"use client";

import { useEffect, useState } from "react";
import styles from "./shell.module.css";

export type Section = { id: string; label: string };

export function Toc({ sections }: { sections: Section[] }) {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    const update = () => {
      const passed = sections.filter(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < 160);
      const ended = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
      setActive((ended ? sections.at(-1) : (passed.at(-1) ?? sections[0]))?.id);
    };
    update();
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, [sections]);

  return (
    <nav className={styles.toc} aria-label="On this page">
      <h2>On this page</h2>
      {sections.map(({ id, label }) => (
        <a key={id} href={`#${id}`} aria-current={active === id || undefined}>
          {label}
        </a>
      ))}
    </nav>
  );
}
