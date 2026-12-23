import Link from "next/link";
import type { ReactNode } from "react";
import { BookOpen, LayoutGrid, Ruler, Sparkles } from "lucide-react";
import { components, groups } from "../lib/components";
import { NavLink } from "./nav-link";
import { SearchButton } from "./search";
import { ThemeButton } from "./theme";
import { Toc, type Section } from "./toc";
import styles from "./shell.module.css";

export function Brand() {
  return (
    <Link href="/" className={styles.brand}>
      <span className={styles.mark} aria-hidden="true" />
      SplashUI
    </Link>
  );
}

export function Header() {
  return (
    <header className={styles.header}>
      <Brand />
      <nav className={styles.top} aria-label="Main">
        <NavLink href="/components" section>
          Components
        </NavLink>
        <NavLink href="/docs">Docs</NavLink>
        <NavLink href="/docs/spacing">Spacing</NavLink>
        <NavLink href="/docs/ai">AI</NavLink>
      </nav>
      <div className={styles.tools}>
        <SearchButton shortcut />
        <a className={styles.repo} href="https://github.com/splashbeyond/splashui">
          GitHub
        </a>
        <ThemeButton />
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div>
        <Brand />
        <p>Clear React components. MIT licensed, and yours to change.</p>
      </div>
      <nav aria-label="Guides">
        <h2>Guides</h2>
        <Link href="/docs">Get started</Link>
        <Link href="/docs/spacing">Spacing</Link>
        <Link href="/docs/ai">Use with AI</Link>
      </nav>
      <nav aria-label="Component groups">
        <h2>Components</h2>
        {groups.map(({ id, title }) => (
          <Link key={id} href={`/components#${id}`}>
            {title}
          </Link>
        ))}
      </nav>
      <nav aria-label="Project">
        <h2>Project</h2>
        <a href="https://github.com/splashbeyond/splashui">GitHub</a>
        <a href="https://github.com/splashbeyond/splashui/issues">Report a problem</a>
        <a href="https://github.com/splashbeyond/splashui/blob/main/CONTRIBUTING.md">Contribute</a>
      </nav>
      <nav aria-label="Plain text files">
        <h2>For AI tools</h2>
        <a href="/llms.txt">llms.txt</a>
        <a href="/llms-full.txt">llms-full.txt</a>
        <a href="/rules.md">rules.md</a>
      </nav>
    </footer>
  );
}

function Links() {
  return (
    <>
      <div className={styles.primary}>
        <NavLink href="/docs">
          <BookOpen aria-hidden="true" /> Get started
        </NavLink>
        <NavLink href="/docs/spacing">
          <Ruler aria-hidden="true" /> Spacing
        </NavLink>
        <NavLink href="/docs/ai">
          <Sparkles aria-hidden="true" /> Use with AI
        </NavLink>
        <NavLink href="/components">
          <LayoutGrid aria-hidden="true" /> All components <small>{components.length}</small>
        </NavLink>
      </div>
      {groups.map(({ id, title, items }) => (
        <div key={id} className={styles.group}>
          <h2>
            {title} <small>{items.length}</small>
          </h2>
          {items.map((item) => (
            <NavLink key={item.name} href={`/components/${item.name}`}>
              {item.title}
            </NavLink>
          ))}
        </div>
      ))}
    </>
  );
}

export function Docs({ children, sections }: { children: ReactNode; /** Leave out for a full-width page. */ sections?: Section[] }) {
  return (
    <div className={styles.docs} data-wide={!sections || undefined}>
      <aside className={styles.sidebar}>
        <SearchButton wide />
        <nav aria-label="Docs">
          <Links />
        </nav>
      </aside>
      <details className={styles.menu}>
        <summary>Browse the docs</summary>
        <nav aria-label="Docs menu">
          <Links />
        </nav>
      </details>
      <main className={styles.article}>{children}</main>
      {sections && <Toc sections={sections} />}
    </div>
  );
}
