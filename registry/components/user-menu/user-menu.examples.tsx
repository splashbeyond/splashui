"use client";

import { useState } from "react";
import { CreditCard, Settings } from "lucide-react";
import { DropdownMenuItem } from "../dropdown-menu/dropdown-menu";
import type { Theme } from "../theme-switch/theme-switch";
import { UserMenu, type UserStatus } from "./user-menu";

const user = { name: "Ada Example", email: "ada@example.com", plan: "Free plan" };

export function Everything() {
  const [theme, setTheme] = useState<Theme>("system");
  const [status, setStatus] = useState<UserStatus>("available");
  return (
    <>
      <UserMenu
        user={user}
        theme={theme}
        onThemeChange={setTheme}
        status={status}
        onStatusChange={setStatus}
        onSignOut={() => new Promise((resolve) => setTimeout(resolve, 900))}
      >
        <DropdownMenuItem icon={<Settings />} shortcut="⌘,">
          Settings
        </DropdownMenuItem>
        <DropdownMenuItem icon={<CreditCard />}>Billing</DropdownMenuItem>
      </UserMenu>
      <UserMenu user={{ ...user, name: "Grace Sample" }} showName onSignOut={() => {}} />
    </>
  );
}
