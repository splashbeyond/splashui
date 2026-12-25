import { useLayoutEffect, useRef, useState } from "react";

/** "waiting" while a drawing is still below the screen, so it can draw itself when you reach it. Nothing already on screen is ever hidden. */
export function useSeen<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState<"waiting" | "seen">("seen");
  useLayoutEffect(() => {
    const node = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || node.getBoundingClientRect().top < innerHeight) return;
    setSeen("waiting");
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry!.isIntersecting) return;
        setSeen("seen");
        watch.disconnect();
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    watch.observe(node);
    return () => watch.disconnect();
  }, []);
  return [ref, seen] as const;
}
