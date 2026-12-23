"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Search as SearchIcon } from "lucide-react";
import { Dialog, DialogContent } from "../../../registry/components/dialog/dialog";
import { groups } from "../lib/components";
import styles from "./shell.module.css";

const entries = [
  { href: "/docs", title: "Get started", job: "Add your first component", group: "Guide" },
  { href: "/docs/spacing", title: "Spacing", job: "Choose the right gap", group: "Guide" },
  { href: "/docs/ai", title: "Use with AI", job: "Give your AI tool the rules", group: "Guide" },
  ...groups.flatMap(({ title: group, items }) =>
    items.map(({ name, title, job }) => ({ href: `/components/${name}`, title, job, group })),
  ),
];

export function SearchButton({ shortcut = false, wide = false }: { shortcut?: boolean; wide?: boolean }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const list = useRef<HTMLUListElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (!shortcut) return;
    const press = (event: globalThis.KeyboardEvent) => {
      if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey)) return;
      event.preventDefault();
      setOpen(true);
    };
    addEventListener("keydown", press);
    return () => removeEventListener("keydown", press);
  }, [shortcut]);

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const found = entries.filter(({ title, job, group }) => {
    const text = `${title} ${job} ${group}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });

  function change(next: boolean) {
    setOpen(next);
    if (next) setQuery("");
  }

  function move(event: KeyboardEvent) {
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const links = [...(list.current?.querySelectorAll("a") ?? [])];
    const next = links.indexOf(document.activeElement as HTMLAnchorElement) + step;
    links[Math.max(0, Math.min(next, links.length - 1))]?.focus();
  }

  return (
    <>
      <button type="button" className={styles.search} data-wide={wide || undefined} aria-label="Search" onClick={() => change(true)}>
        <SearchIcon aria-hidden="true" />
        <span>Search</span>
        {/* Drawn by CSS, so the shortcut is not part of the name. */}
        <kbd aria-hidden="true" />
      </button>
      <Dialog open={open} onOpenChange={change}>
        <DialogContent title="Search" onKeyDown={move}>
          <form
            className={styles.finder}
            onSubmit={(event) => {
              event.preventDefault();
              if (!found[0]) return;
              router.push(found[0].href);
              setOpen(false);
            }}
          >
            <input
              type="search"
              aria-label="Search components and guides"
              placeholder="Try delete, menu or theme"
              autoComplete="off"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <ul ref={list} className={styles.results}>
              {found.map(({ href, title, job }) => (
                <li key={href}>
                  <Link href={href} onClick={() => setOpen(false)}>
                    <strong>{title}</strong>
                    <span>{job}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p role="status">{found.length ? `${found.length} results` : "Nothing found. Try the job it does, such as copy."}</p>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
