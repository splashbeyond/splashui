"use client";

import { demo } from "../lib/demo";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import {
  Archive, ArrowUpRight, Bold, FileText, Hand, Heart, Italic, MailOpen, Minus, MousePointer2, PartyPopper, Plus, Settings, Square,
  Star, ThumbsUp, Trash2, Underline, Undo2, UserCheck, UserPlus,
} from "lucide-react";
import { ActionButton } from "../../../registry/components/action-button/action-button";
import { ActionSwap } from "../../../registry/components/action-swap/action-swap";
import { Avatar } from "../../../registry/components/avatar/avatar";
import { ButtonGroup, ButtonGroupText } from "../../../registry/components/button-group/button-group";
import { Button } from "../../../registry/components/button/button";
import { ConfirmMorph } from "../../../registry/components/confirm-morph/confirm-morph";
import * as contextMenu from "../../../registry/components/context-menu/context-menu.examples";
import { CopyButton } from "../../../registry/components/copy-button/copy-button";
import * as dialog from "../../../registry/components/dialog/dialog.examples";
import * as dropdownMenu from "../../../registry/components/dropdown-menu/dropdown-menu.examples";
import { DropdownMenuItem } from "../../../registry/components/dropdown-menu/dropdown-menu";
import {
  FloatingButton, FloatingButtonGroup, FloatingButtonSeparator,
} from "../../../registry/components/floating-button-group/floating-button-group";
import { FormField } from "../../../registry/components/form-field/form-field";
import { HoldToConfirm } from "../../../registry/components/hold-to-confirm/hold-to-confirm";
import * as iconMorph from "../../../registry/components/icon-morph/icon-morph.examples";
import { Input } from "../../../registry/components/input/input";
import { Reactions } from "../../../registry/components/reactions/reactions";
import { Spinner } from "../../../registry/components/spinner/spinner";
import { SplitButton } from "../../../registry/components/split-button/split-button";
import { SwipeActions } from "../../../registry/components/swipe-actions/swipe-actions";
import { Switch } from "../../../registry/components/switch/switch";
import * as rise from "../../../registry/components/theme-switch-rise/theme-switch-rise.examples";
import * as split from "../../../registry/components/theme-switch-split/theme-switch-split.examples";
import { ThemeSwitch } from "../../../registry/components/theme-switch/theme-switch";
import { ToggleGroup, ToggleGroupItem } from "../../../registry/components/toggle-group/toggle-group";
import { Toggle } from "../../../registry/components/toggle/toggle";
import { Tooltip } from "../../../registry/components/tooltip/tooltip";
import { UserMenu } from "../../../registry/components/user-menu/user-menu";
import * as drawer from "../../../registry/components/drawer/drawer.examples";
import * as emptyState from "../../../registry/components/empty-state/empty-state.examples";
import * as popover from "../../../registry/components/popover/popover.examples";
import * as progressExample from "../../../registry/components/progress/progress.examples";
import * as selectExample from "../../../registry/components/select/select.examples";
import * as skeleton from "../../../registry/components/skeleton/skeleton.examples";
import * as tabs from "../../../registry/components/tabs/tabs.examples";
import * as textareaExample from "../../../registry/components/textarea/textarea.examples";
import * as toast from "../../../registry/components/toast/toast.examples";
import styles from "./gallery.module.css";
import { useSiteTheme } from "./theme";

const wait = () => new Promise<void>((resolve) => setTimeout(resolve, 900));

function Person({ name, detail, children }: { name: string; detail: string; children?: ReactNode }) {
  return (
    <div className={styles.row}>
      <Avatar name={name} decorative />
      <div className={styles.pairText}>
        <strong>{name}</strong>
        <span>{detail}</span>
      </div>
      {children}
    </div>
  );
}

function File({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div className={styles.sheet}>
      <div className={styles.row}>
        <FileText size={20} aria-hidden="true" />
        <div className={styles.pairText}>
          <strong>{name}</strong>
          <span>Edited yesterday</span>
        </div>
      </div>
      {children}
    </div>
  );
}

function Pages() {
  const [page, setPage] = useState(3);
  return (
    <ButtonGroup aria-label="Quantity">
      <Button iconOnly aria-label="Remove one" disabled={page === 1} onClick={() => setPage(page - 1)}>
        <Minus />
      </Button>
      <ButtonGroupText>{page} seats</ButtonGroupText>
      <Button iconOnly aria-label="Add one" onClick={() => setPage(page + 1)}>
        <Plus />
      </Button>
    </ButtonGroup>
  );
}

function Tools() {
  const [active, setActive] = useState("Select");
  return (
    <FloatingButtonGroup aria-label="Canvas tools">
      {([["Select", MousePointer2], ["Pan", Hand], ["Shape", Square]] as const).map(([label, Icon]) => (
        <FloatingButton key={label} label={label} icon={<Icon />} pressed={active === label} onClick={() => setActive(label)} />
      ))}
      <FloatingButtonSeparator />
      <FloatingButton label="Undo" icon={<Undo2 />} />
    </FloatingButtonGroup>
  );
}

function Theme() {
  const [theme, setTheme] = useSiteTheme();
  return <ThemeSwitch showLabels size="md" value={theme} onValueChange={setTheme} />;
}

function Inbox() {
  const [messages, setMessages] = useState(["Weekly report", "Lunch on Friday", "Your receipt"]);
  const remove = (message: string) => setMessages((all) => all.filter((other) => other !== message));
  return (
    <div className={messages.length ? styles.list : undefined}>
      {messages.map((message) => (
        <SwipeActions
          key={message}
          menuLabel={`Actions for ${message}`}
          leading={[{ label: "Read", icon: <MailOpen />, tone: "accent", onSelect: () => {} }]}
          trailing={[
            { label: "Archive", icon: <Archive />, onSelect: () => remove(message) },
            { label: "Delete", icon: <Trash2 />, tone: "danger", onSelect: () => remove(message) },
          ]}
        >
          {message}
        </SwipeActions>
      ))}
      {messages.length === 0 && <Button onClick={() => setMessages(["Weekly report", "Lunch on Friday"])}>Bring them back</Button>}
    </div>
  );
}

const scenes: Record<string, () => ReactNode> = {
  button: () => (
    <div className={styles.stack}>
      <Button variant="primary">Send invite</Button>
      <div className={styles.row}>
        <Button>Copy link</Button>
        <Button variant="soft">Preview</Button>
      </div>
    </div>
  ),
  "button-group": () => <Pages />,
  "split-button": () => (
    <SplitButton
      variant="primary"
      label="Publish"
      menuLabel="More ways to publish"
      menu={
        <>
          <DropdownMenuItem>Schedule for later</DropdownMenuItem>
          <DropdownMenuItem>Save as draft</DropdownMenuItem>
        </>
      }
    >
      Publish
    </SplitButton>
  ),
  "action-button": () => (
    <File name="Launch plan">
      <ActionButton label="Save changes" pendingLabel="Saving" successLabel="Saved" onAction={wait} />
    </File>
  ),
  "action-swap": () => (
    <div className={styles.sheet}>
      <Person name="Grace Sample" detail="Product designer" />
      <ActionSwap
        states={[
          { id: "follow", label: "Follow", icon: <UserPlus />, pendingLabel: "Unfollowing" },
          { id: "following", label: "Following", icon: <UserCheck />, pendingLabel: "Adding" },
        ]}
        onAction={wait}
      />
    </div>
  ),
  "copy-button": () => (
    <div className={styles.sheet}>
      <div className={styles.pairText}>
        <strong>Invite link</strong>
        <span>example.com/join/tide</span>
      </div>
      <CopyButton value="https://example.com/join/tide" label="Copy link" />
    </div>
  ),
  "floating-button-group": () => <Tools />,
  "confirm-morph": () => (
    <ConfirmMorph
      label="Delete files"
      icon={<Trash2 />}
      prompt="Delete 3 files?"
      confirmLabel="Delete"
      pendingLabel="Deleting"
      doneLabel="Deleted"
      onConfirm={wait}
      onUndo={wait}
    />
  ),
  "hold-to-confirm": () => <HoldToConfirm label="Hold to delete" confirmedLabel="Deleted" icon={<Trash2 />} onConfirm={() => {}} />,
  "swipe-actions": () => <Inbox />,
  dialog: () => <dialog.Confirm />,
  "dropdown-menu": () => <dropdownMenu.Everything />,
  "context-menu": () => (
    <div className={styles.sheet}>
      <contextMenu.OnAnItem />
    </div>
  ),
  "user-menu": () => (
    <UserMenu user={{ name: "Ada Example", email: "ada@example.com", plan: "Free plan" }} showName onSignOut={wait}>
      <DropdownMenuItem icon={<Settings />}>Settings</DropdownMenuItem>
    </UserMenu>
  ),
  switch: () => (
    <div className={styles.sheet}>
      {["Replies", "Mentions", "Reminders"].map((name, index) => (
        <label key={name} className={styles.option}>
          {name}
          <Switch defaultChecked={index < 2} />
        </label>
      ))}
    </div>
  ),
  toggle: () => (
    <Toggle variant="outline" defaultPressed>
      <Star /> Favourite
    </Toggle>
  ),
  "toggle-group": () => (
    <ToggleGroup type="multiple" aria-label="Text style" defaultValue={["bold"]}>
      {([["Bold", Bold], ["Italic", Italic], ["Underline", Underline]] as const).map(([label, Icon]) => (
        <ToggleGroupItem key={label} value={label} aria-label={label}>
          <Icon />
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  ),
  "theme-switch": () => <Theme />,
  "theme-switch-rise": () => <rise.Page />,
  "theme-switch-split": () => <split.Page />,
  reactions: () => (
    <div className={styles.sheet}>
      <Person name="Ada Example" detail="The new site is live." />
      <Reactions
        options={[
          { id: "like", label: "Like", icon: <ThumbsUp />, tone: "blue" },
          { id: "love", label: "Love", icon: <Heart />, tone: "red" },
          { id: "celebrate", label: "Celebrate", icon: <PartyPopper />, tone: "amber" },
        ]}
        defaultValue={[
          { id: "like", count: 4, reacted: true },
          { id: "love", count: 3, reacted: true },
        ]}
      />
    </div>
  ),
  "icon-morph": () => (
    <div className={styles.wrap}>
      <iconMorph.EveryPair />
    </div>
  ),
  tooltip: () => (
    <div className={styles.stack}>
      <Tooltip content="Bold" shortcut="⌘B">
        <Button iconOnly aria-label="Bold">
          <Bold />
        </Button>
      </Tooltip>
      <span className={styles.quiet}>Point at it, or press Tab</span>
    </div>
  ),
  "form-field": () => (
    <div className={styles.sheet}>
      <FormField label="Distance" error="Enter a distance, such as 2 km.">
        <Input defaultValue="far" />
      </FormField>
    </div>
  ),
  input: () => (
    <div className={styles.sheet}>
      <Input aria-label="Find a session" type="search" placeholder="Place or swimmer" />
    </div>
  ),
  textarea: () => (
    <div className={styles.sheet}>
      <textareaExample.InAField />
    </div>
  ),
  select: () => (
    <div className={styles.sheet}>
      <selectExample.InAField />
    </div>
  ),
  tabs: () => (
    <div className={styles.sheet}>
      <tabs.Sections />
    </div>
  ),
  drawer: () => <drawer.EditBesideThePage />,
  popover: () => <popover.Filters />,
  toast: () => <toast.WithUndo />,
  progress: () => (
    <div className={styles.sheet}>
      <progressExample.PlacesTaken />
    </div>
  ),
  skeleton: () => (
    <div className={styles.sheet}>
      <skeleton.SameSizeAsTheContent />
    </div>
  ),
  "empty-state": () => (
    <div className={styles.sheet}>
      <emptyState.FirstUse />
    </div>
  ),
  spinner: () => (
    <span role="status" className={styles.row}>
      <Spinner size="lg" /> Checking for updates
    </span>
  ),
  avatar: () => (
    <div className={styles.sheet}>
      <Person name="Ada Example" detail="Can edit" />
      <Person name="Grace Sample" detail="Can view" />
      <Person name="Sam Placeholder" detail="Invited" />
    </div>
  ),
};

export type CardItem = { name: string; title: string; job: string };

export function PreviewGrid({ items }: { items: CardItem[] }) {
  return (
    <div className={styles.grid} {...demo}>
      {items.map(({ name, title, job }) => {
        const Scene = scenes[name]!;
        return (
          <article key={name} className={styles.card}>
            <div className={styles.scene}>
              <Scene />
            </div>
            <Link href={`/components/${name}`}>
              <strong>{title}</strong>
              <span>{job}</span>
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </article>
        );
      })}
    </div>
  );
}
