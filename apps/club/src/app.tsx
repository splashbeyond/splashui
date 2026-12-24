import { useEffect } from "react";
import { CalendarDays, Image, Inbox as InboxIcon, LogOut, Settings as SettingsIcon, Waves } from "lucide-react";
import { DropdownMenuItem } from "@/components/splashui/dropdown-menu/dropdown-menu";
import { UserMenu } from "@/components/splashui/user-menu/user-menu";
import { Button } from "@/components/splashui/button/button";
import { EmptyState } from "@/components/splashui/empty-state/empty-state";
import styles from "./app.module.css";
import { Inbox } from "./screens/inbox";
import { Landing } from "./screens/landing";
import { Poster } from "./screens/poster";
import { Settings } from "./screens/settings";
import { SwimDetail } from "./screens/swim-detail";
import { Swims } from "./screens/swims";
import { Today } from "./screens/today";
import { NOW, depthAt } from "./tide";
import { Link, go, usePath, useClub } from "./store";

const pages = [
  ["/today", "Today", Waves],
  ["/swims", "Swims", CalendarDays],
  ["/inbox", "Inbox", InboxIcon],
  ["/poster", "Poster", Image],
] as const;

export function Wordmark({ href }: { href: string }) {
  return (
    <Link href={href} className={styles.wordmark}>
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <circle cx="16" cy="16" r="15" className={styles.markAir} />
        <path className={styles.markSea} d="M1 17c5 0 6-5 11-5s6 6 11 6 5-2 8-2a15 15 0 0 1-30 1z" />
        <circle cx="21" cy="12.5" r="3.5" className={styles.markFloat} />
      </svg>
      North Pier Swimmers
    </Link>
  );
}

function Account() {
  const { name, theme, setTheme } = useClub();
  return (
    <UserMenu user={{ name, email: "robin@example.com" }} theme={theme} onThemeChange={setTheme} onSignOut={() => go("/")} align="start">
      <DropdownMenuItem icon={<SettingsIcon />} onSelect={() => go("/settings")}>
        Settings
      </DropdownMenuItem>
      <DropdownMenuItem icon={<LogOut />} onSelect={() => go("/")}>
        Club front page
      </DropdownMenuItem>
    </UserMenu>
  );
}

export function App() {
  const path = usePath();
  const { messages, depth } = useClub();
  const now = depthAt(0, NOW);
  const unread = messages.filter((message) => message.unread).length;
  const title = path === "/" ? "" : (pages.find(([href]) => path.startsWith(href))?.[1] ?? "Settings");

  useEffect(() => {
    document.title = title ? `${title} · North Pier Swimmers` : "North Pier Swimmers";
  }, [title]);

  if (path === "/") return <Landing />;

  const [, page, id] = path.split("/");
  const screens: Record<string, React.ReactNode> = {
    today: <Today />,
    swims: id ? <SwimDetail key={id} id={id} /> : <Swims />,
    inbox: <Inbox />,
    poster: <Poster />,
    settings: <Settings />,
  };

  return (
    <div className={styles.shell}>
      <header className={styles.side}>
        <Wordmark href="/today" />
        <nav className={styles.nav} aria-label="Main">
          {pages.map(([href, label, Icon]) => (
            <Link key={href} href={href} aria-current={path.startsWith(href) ? "page" : undefined}>
              <Icon aria-hidden="true" />
              {label}
              {href === "/inbox" && unread > 0 && (
                <span className={styles.count}>
                  {unread}
                  <span className={styles.hidden}> unread</span>
                </span>
              )}
            </Link>
          ))}
        </nav>
        <p className={styles.now}>
          {depth(now).join(" ")} at the ladder, {depthAt(0, NOW + 0.1) > now ? "rising" : "falling"}
        </p>
        <div className={styles.account}>
          <Account />
        </div>
      </header>
      <main className={styles.main}>
        {screens[page!] ?? (
          <div className={styles.page}>
            <EmptyState headingLevel={2} title="This page has drifted off" action={<Button onClick={() => go("/today")}>Back to today</Button>} />
          </div>
        )}
      </main>
    </div>
  );
}
