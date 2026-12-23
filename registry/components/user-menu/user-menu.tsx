"use client";

import { useState, type ReactNode } from "react";
import { ChevronDown, LogOut } from "lucide-react";
import { Avatar } from "../avatar/avatar";
import { Button } from "../button/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../dropdown-menu/dropdown-menu";
import { Spinner } from "../spinner/spinner";
import type { Theme } from "../theme-switch/theme-switch";
import styles from "./user-menu.module.css";

export type UserStatus = "available" | "busy" | "away";

export type UserMenuProps = {
  user: { name: string; email: string; avatarSrc?: string; plan?: string };
  /** Dropdown menu items for account pages. */
  children?: ReactNode;
  showName?: boolean;
  /** Pass both to add a theme choice. */
  theme?: Theme;
  onThemeChange?: (theme: Theme) => void;
  /** Pass both to add a status choice. */
  status?: UserStatus;
  onStatusChange?: (status: UserStatus) => void;
  /** Return a promise to keep the menu open until it settles. */
  onSignOut?: () => unknown;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  align?: "start" | "center" | "end";
  labels?: Partial<typeof defaultLabels>;
};

const defaultLabels = {
  menu: "Account menu",
  theme: "Theme",
  light: "Light",
  dark: "Dark",
  system: "System",
  status: "Status",
  available: "Available",
  busy: "Busy",
  away: "Away",
  signOut: "Sign out",
};

const themes = ["light", "dark", "system"] as const;
const statuses = ["available", "busy", "away"] as const;
const stay = (event: Event) => event.preventDefault();

export function UserMenu({
  user,
  children,
  showName = false,
  theme,
  onThemeChange,
  status,
  onStatusChange,
  onSignOut,
  open,
  defaultOpen = false,
  onOpenChange,
  align = "end",
  labels,
}: UserMenuProps) {
  const text = { ...defaultLabels, ...labels };
  const [ownOpen, setOwnOpen] = useState(defaultOpen);
  const [signingOut, setSigningOut] = useState(false);

  function handleOpenChange(next: boolean) {
    setOwnOpen(next);
    onOpenChange?.(next);
  }

  async function handleSignOut(event: Event) {
    event.preventDefault();
    if (signingOut) return;
    setSigningOut(true);
    try {
      await onSignOut?.();
    } finally {
      setSigningOut(false);
      handleOpenChange(false);
    }
  }

  const face = (
    <span className={styles.face}>
      <Avatar name={user.name} src={user.avatarSrc} size={showName ? "sm" : "md"} decorative />
      {status && <span className={styles.dot} data-status={status} />}
    </span>
  );
  const name = `${text.menu}, ${user.name}${status ? `, ${text[status]}` : ""}`;

  return (
    <DropdownMenu open={open ?? ownOpen} onOpenChange={handleOpenChange}>
      <DropdownMenuTrigger>
        {showName ? (
          <Button variant="quiet" aria-label={name} startIcon={face} endIcon={<ChevronDown />}>
            {user.name}
          </Button>
        ) : (
          <Button variant="quiet" shape="capsule" iconOnly aria-label={name}>
            {face}
          </Button>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align={align} className={styles.menu}>
        <div className={styles.identity}>
          <span>{user.name}</span>
          <span className={styles.detail}>{user.email}</span>
          {user.plan && <span className={styles.detail}>{user.plan}</span>}
        </div>
        <DropdownMenuSeparator />
        {children}
        {theme && onThemeChange && (
          <>
            {children && <DropdownMenuSeparator />}
            <DropdownMenuLabel>{text.theme}</DropdownMenuLabel>
            <DropdownMenuRadioGroup value={theme} onValueChange={(next) => onThemeChange(next as Theme)}>
              {themes.map((option) => (
                <DropdownMenuRadioItem key={option} value={option} onSelect={stay}>
                  {text[option]}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </>
        )}
        {status && onStatusChange && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuLabel>{text.status}</DropdownMenuLabel>
            <DropdownMenuRadioGroup value={status} onValueChange={(next) => onStatusChange(next as UserStatus)}>
              {statuses.map((option) => (
                <DropdownMenuRadioItem key={option} value={option} onSelect={stay}>
                  {text[option]}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </>
        )}
        {onSignOut && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem icon={signingOut ? <Spinner /> : <LogOut />} onSelect={handleSignOut}>
              {text.signOut}
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
