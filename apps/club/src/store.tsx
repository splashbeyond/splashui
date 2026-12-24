import { createContext, use, useEffect, useMemo, useState, useSyncExternalStore, type AnchorHTMLAttributes, type MouseEvent, type ReactNode } from "react";
import type { Theme } from "@/components/splashui/theme-switch/theme-switch";
import { firstMessages, firstSwims, me, type Message, type Swim } from "./data";

export type Units = "metres" | "feet";

function useClubState() {
  const [swims, setSwims] = useState(firstSwims);
  const [messages, setMessages] = useState(firstMessages);
  const [units, setUnits] = useState<Units>("metres");
  const [name, setName] = useState(me);
  const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem("club-theme") as Theme | null) ?? "system");

  useEffect(() => {
    localStorage.setItem("club-theme", theme);
    const dark = matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      document.documentElement.dataset.theme = theme === "system" ? (dark.matches ? "dark" : "light") : theme;
    };
    apply();
    dark.addEventListener("change", apply);
    return () => dark.removeEventListener("change", apply);
  }, [theme]);

  return useMemo(
    () => ({
      swims,
      messages,
      units,
      name,
      theme,
      setUnits,
      setName,
      setTheme,
      addSwim: (swim: Swim) => setSwims((all) => [...all, swim]),
      removeSwim: (id: string) => setSwims((all) => all.filter((swim) => swim.id !== id)),
      setGoing: (id: string, going: boolean) =>
        setSwims((all) => all.map((swim) => (swim.id === id ? { ...swim, going: going ? [...swim.going, me] : swim.going.filter((person) => person !== me) } : swim))),
      setMessages: (change: (all: Message[]) => Message[]) => setMessages(change),
      depth: (metres: number) => (units === "metres" ? [metres.toFixed(1), "m"] : [(metres * 3.281).toFixed(1), "ft"]) as [string, string],
    }),
    [swims, messages, units, name, theme],
  );
}

const Club = createContext<ReturnType<typeof useClubState> | null>(null);
export const ClubProvider = ({ children }: { children: ReactNode }) => <Club value={useClubState()}>{children}</Club>;
export const useClub = () => use(Club)!;

const listen = (change: () => void) => {
  addEventListener("popstate", change);
  return () => removeEventListener("popstate", change);
};
export const usePath = () => useSyncExternalStore(listen, () => location.pathname);

const places = new Map<string, number>();
export function go(to: string) {
  places.set(location.pathname, scrollY);
  history.pushState(null, "", to);
  dispatchEvent(new PopStateEvent("popstate"));
  // Going back to a list should feel like going back, not starting again.
  requestAnimationFrame(() => scrollTo(0, to === "/swims" ? (places.get(to) ?? 0) : 0));
}

/** A real link, so it can be opened in a new tab, that doesn't reload the page. */
export function Link({ href, onClick, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    go(href);
  };
  return <a {...props} href={href} onClick={handleClick} />;
}

/** `?state=loading`, `empty`, `failed` or `long` shows a screen on a bad day. */
export const testState = () => new URLSearchParams(location.search).get("state");
export const pause = (ms = 600) => new Promise<void>((resolve) => setTimeout(resolve, ms));
