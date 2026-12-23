"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export function NavLink({ href, section, children }: { href: string; /** Also current on pages below it. */ section?: boolean; children: ReactNode }) {
  const path = usePathname();
  const current = path === href ? "page" : section && path.startsWith(`${href}/`) ? "true" : undefined;
  return (
    <Link href={href} aria-current={current}>
      {children}
    </Link>
  );
}
