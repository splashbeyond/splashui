import { useState } from "react";
import { Plus, Search } from "lucide-react";
import { ActionButton } from "@/components/splashui/action-button/action-button";
import { Button } from "@/components/splashui/button/button";
import { Drawer, DrawerClose, DrawerContent, DrawerTrigger } from "@/components/splashui/drawer/drawer";
import { EmptyState } from "@/components/splashui/empty-state/empty-state";
import { FormField } from "@/components/splashui/form-field/form-field";
import { Input } from "@/components/splashui/input/input";
import { Select } from "@/components/splashui/select/select";
import { Skeleton } from "@/components/splashui/skeleton/skeleton";
import { Switch } from "@/components/splashui/switch/switch";
import { Textarea } from "@/components/splashui/textarea/textarea";
import { useToast } from "@/components/splashui/toast/toast";
import { Toggle } from "@/components/splashui/toggle/toggle";
import shell from "../app.module.css";
import { me, type Place, type Swim } from "../data";
import { Link, pause, testState, useClub } from "../store";
import { canSwim, clock, dayName, openWindows, parseClock } from "../tide";
import { TideMark } from "../tide-view";
import styles from "./swims.module.css";

const between = (day: number) => openWindows(day).map(([from, to]) => `${clock(Math.max(from, 5))} and ${to >= 24 ? "midnight" : clock(to)}`).join(", or ");

function PlanSwim() {
  const { addSwim, removeSwim } = useClub();
  const toast = useToast();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [day, setDay] = useState("1");
  const [time, setTime] = useState("08:30");
  const [place, setPlace] = useState<Place>("North pier");
  const [beginners, setBeginners] = useState(false);
  const [note, setNote] = useState("");
  const [tried, setTried] = useState(false);

  const dry = !canSwim(Number(day), parseClock(time));
  const nameError = tried && !name.trim() ? "Give it a name people will recognise." : null;

  async function publish() {
    setTried(true);
    if (!name.trim() || dry) throw new Error("Not ready");
    await pause();
    const id = `${name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now()}`;
    addSwim({ id, name: name.trim(), day: Number(day), time: parseClock(time), place, metres: 1000, beginners, lead: me, going: [me], places: 12, note });
    setOpen(false);
    setName("");
    setNote("");
    setTried(false);
    toast({ title: `${name.trim()} is on the board`, action: { label: "Undo", onSelect: () => removeSwim(id) } });
  }

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger>
        <Button variant="primary" startIcon={<Plus />}>
          Plan a swim
        </Button>
      </DrawerTrigger>
      <DrawerContent
        title="Plan a swim"
        footer={
          <>
            <DrawerClose>
              <Button variant="quiet">Cancel</Button>
            </DrawerClose>
            <ActionButton variant="primary" label="Put it on the board" pendingLabel="Adding" successLabel="Added" errorLabel="Check the fields" onAction={publish} />
          </>
        }
      >
        <div className={styles.fields}>
          <FormField label="Name" error={nameError}>
            <Input value={name} onChange={(event) => setName(event.target.value)} placeholder="Slack water social" />
          </FormField>
          <div className={styles.when}>
            <FormField label="Day">
              <Select options={[0, 1, 2, 3, 4, 5, 6].map((value) => ({ value: String(value), label: dayName(value) }))} value={day} onValueChange={setDay} />
            </FormField>
            <FormField label="Start">
              <Input type="time" value={time} onChange={(event) => setTime(event.target.value)} aria-invalid={dry || undefined} aria-describedby="tide-advice" />
            </FormField>
          </div>
          <div className={styles.advice} id="tide-advice" data-dry={dry || undefined} aria-live="polite">
            <TideMark day={Number(day)} time={Math.min(Math.max(parseClock(time), 5), 23)} />
            <p>{dry ? `The ladder won't reach the water. Choose a time between ${between(Number(day))}.` : "Deep enough to use the ladder."}</p>
          </div>
          <FormField label="Meet at">
            <Select options={[{ value: "North pier", label: "North pier" }, { value: "Seal cove", label: "Seal cove" }]} value={place} onValueChange={(value) => setPlace(value as Place)} />
          </FormField>
          <FormField label="Note to swimmers" optional>
            <Textarea value={note} onChange={(event) => setNote(event.target.value)} />
          </FormField>
          <label className={styles.setting}>
            Good for beginners
            <Switch checked={beginners} onCheckedChange={setBeginners} />
          </label>
        </div>
      </DrawerContent>
    </Drawer>
  );
}

function Row({ swim, loading = false }: { swim: Swim; loading?: boolean }) {
  const left = swim.places - swim.going.length;
  const parts = (
    <>
      <time>
        <Skeleton loading={loading}>{clock(swim.time)}</Skeleton>
      </time>
      <span className={styles.name}>
        <strong>
          <Skeleton loading={loading}>{swim.name}</Skeleton>
        </strong>
        <span>
          <Skeleton loading={loading}>
            {swim.place}, {swim.metres.toLocaleString("en")} m with {swim.lead}
          </Skeleton>
        </span>
      </span>
      <span className={styles.mark}>{!loading && <TideMark day={swim.day} time={swim.time} />}</span>
      <span className={styles.left}>
        <Skeleton loading={loading}>{swim.going.includes(me) ? "You're in" : left > 0 ? `${left} left` : "Full"}</Skeleton>
      </span>
    </>
  );
  return loading ? <div className={styles.row}>{parts}</div> : <Link className={styles.row} href={`/swims/${swim.id}`}>{parts}</Link>;
}

export function Swims() {
  const club = useClub();
  const state = testState();
  const [query, setQuery] = useState("");
  const [beginners, setBeginners] = useState(false);
  const [failed, setFailed] = useState(state === "failed");

  const all = state === "empty" ? [] : state === "long" ? club.swims.map((swim) => ({ ...swim, name: "The annual midsummer swim from the lighthouse steps to Seal cove and back", lead: "Maximiliana Featherstonehaugh-Cholmondeley" })) : club.swims;
  const shown = all
    .filter((swim) => (!beginners || swim.beginners) && `${swim.name} ${swim.place} ${swim.lead}`.toLowerCase().includes(query.trim().toLowerCase()))
    .sort((a, b) => a.day - b.day || a.time - b.time);
  const days = [...new Set(shown.map((swim) => swim.day))];
  const clear = () => {
    setQuery("");
    setBeginners(false);
  };

  return (
    <div className={shell.page}>
      <div className={shell.head}>
        <h1 className={shell.title}>Swims this week</h1>
        <PlanSwim />
      </div>
      {failed ? (
        <EmptyState title="The board didn't load" action={<Button onClick={() => setFailed(false)}>Try again</Button>}>
          Check your signal. It's poor past the hut.
        </EmptyState>
      ) : all.length === 0 ? (
        <EmptyState title="Nothing on the board this week">Plan a swim and everyone in the club can join it.</EmptyState>
      ) : (
        <div className={styles.board} aria-busy={state === "loading"}>
          <div className={styles.controls}>
            <Input aria-label="Search swims" type="search" startIcon={<Search />} placeholder="Name, place or lead" value={query} onChange={(event) => setQuery(event.target.value)} />
            <Toggle variant="outline" pressed={beginners} onPressedChange={setBeginners}>
              Good for beginners
            </Toggle>
          </div>
          {shown.length === 0 && (
            <EmptyState title="No swims match" action={<Button onClick={clear}>Clear search</Button>}>
              Try a place, or the name of whoever is leading.
            </EmptyState>
          )}
          {days.map((day) => (
            <section key={day} className={styles.day}>
              <h2>{dayName(day)}</h2>
              <ul>
                {shown.filter((swim) => swim.day === day).map((swim) => (
                  <li key={swim.id}>
                    <Row swim={swim} loading={state === "loading"} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
