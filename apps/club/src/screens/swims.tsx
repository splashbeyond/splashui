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
import { canSwim, clock, dayName, depthAt, openWindows } from "../tide";
import { Tide, TideMark } from "../tide-view";
import styles from "./swims.module.css";

const hours = (day: number) => openWindows(day).map(([from, to]) => `${clock(from)} to ${clock(to)}`).join(", and ");

type Plan = { open: boolean; day: number };

function PlanSwim({ plan, onPlanChange }: { plan: Plan; onPlanChange: (plan: Plan) => void }) {
  const { addSwim, removeSwim, depth } = useClub();
  const toast = useToast();
  const [name, setName] = useState("");
  const [time, setTime] = useState(10);
  const [place, setPlace] = useState<Place>("North pier");
  const [beginners, setBeginners] = useState(false);
  const [note, setNote] = useState("");
  const [tried, setTried] = useState(false);

  const { day } = plan;
  const dry = !canSwim(day, time);
  const nameError = tried && !name.trim() ? "Give it a name people will recognise." : null;

  async function publish() {
    setTried(true);
    if (!name.trim() || dry) throw new Error("Not ready");
    await pause();
    const id = `${name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now()}`;
    addSwim({ id, name: name.trim(), day, time, place, metres: beginners ? 250 : 700, beginners, lead: me, going: [me], places: 12, note });
    onPlanChange({ ...plan, open: false });
    setName("");
    setNote("");
    setTried(false);
    toast({ title: `${name.trim()} is on the board`, action: { label: "Undo", onSelect: () => removeSwim(id) } });
  }

  return (
    <Drawer open={plan.open} onOpenChange={(open) => onPlanChange({ ...plan, open })}>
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
            <ActionButton variant="primary" label="Plan swim" pendingLabel="Adding" successLabel="Added" errorLabel="Plan swim" onAction={publish} />
          </>
        }
      >
        <div className={styles.fields}>
          <FormField label="Name" error={nameError}>
            <Input value={name} onChange={(event) => setName(event.target.value)} placeholder="Slack water social" />
          </FormField>
          <div className={styles.pair}>
          <FormField label="Day">
            <Select options={[0, 1, 2, 3, 4, 5, 6].map((value) => ({ value: String(value), label: dayName(value) }))} value={String(day)} onValueChange={(value) => onPlanChange({ ...plan, day: Number(value) })} />
          </FormField>
          <FormField label="Meet at">
            <Select options={[{ value: "North pier", label: "North pier" }, { value: "Seal cove", label: "Seal cove" }]} value={place} onValueChange={(value) => setPlace(value as Place)} />
          </FormField>
          </div>
          <div className={styles.start}>
            <div className={styles.startTime}>
              <span>
                <span className={styles.label}>Start</span>
                <strong>{clock(time)}</strong>
              </span>
              <span className={styles.muted}>{depth(depthAt(day, time)).join(" ")} at the ladder</span>
            </div>
            <Tide compact label="Start time" day={day} time={time} onTimeChange={setTime} className={styles.pick} />
            <p className={styles.advice} data-dry={dry || undefined} aria-live="polite">
              {dry ? `Too shallow for the ladder. Open ${hours(day)}.` : `Drag to choose. Open ${hours(day)}.`}
            </p>
          </div>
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

/** One clock for every tide below it. */
export function Hours({ className }: { className?: string }) {
  return (
      <div className={[styles.axis, className].filter(Boolean).join(" ")} aria-hidden="true">
        {[6, 9, 12, 15, 18, 21].map((hour) => (
          <span key={hour} style={{ insetInlineStart: `${((hour - 5) / 18) * 100}%` }}>
            {clock(hour)}
          </span>
        ))}
      </div>
  );
}

/** An empty week still has a tide, so it shows when there is water to swim in. */
function OpenWater({ onPlan }: { onPlan: (day: number) => void }) {
  return (
    <div className={styles.openWater}>
      <EmptyState title="Nothing on the board this week">These are the hours the ladder reaches the water. Take one, and everyone in the club can join.</EmptyState>
      <Hours className={styles.weekHours} />
      <ul>
        {[0, 1, 2, 3, 4, 5, 6].map((day) => (
          <li key={day}>
            <strong>{dayName(day)}</strong>
            <span className={styles.wide}>
              <TideMark day={day} hours />
            </span>
            <span className={styles.muted}>{hours(day)}</span>
            <Button size="sm" aria-label={`Plan a swim, ${dayName(day)}`} onClick={() => onPlan(day)}>
              Plan
            </Button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Row({ swim, loading = false }: { swim: Swim; loading?: boolean }) {
  const { depth } = useClub();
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
            {swim.place}, {swim.metres.toLocaleString("en")} m <span className={styles.lead}>with {swim.lead}</span>
          </Skeleton>
        </span>
      </span>
      <span className={styles.left}>
        <Skeleton loading={loading}>{swim.going.includes(me) ? "You’re in" : left > 0 ? `${left} left` : "Full"}</Skeleton>
      </span>
      <span className={styles.depth}>
        <Skeleton loading={loading}>{depth(depthAt(swim.day, swim.time)).join(" ")} deep</Skeleton>
      </span>
    </>
  );
  return loading ? <div className={styles.row}>{parts}</div> : <Link className={styles.row} href={`/swims/${swim.id}`}>{parts}</Link>;
}

export function Swims() {
  const club = useClub();
  const state = testState();
  const [plan, setPlan] = useState<Plan>(() => (new URLSearchParams(location.search).get("plan") === "today" ? { open: true, day: 0 } : { open: false, day: 1 }));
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
        <h1 className={shell.title}>This week</h1>
        <PlanSwim plan={plan} onPlanChange={setPlan} />
      </div>
      {failed ? (
        <EmptyState title="The board didn’t load" action={<Button onClick={() => setFailed(false)}>Try again</Button>}>
          Check your signal. It’s poor past the hut.
        </EmptyState>
      ) : all.length === 0 ? (
        <OpenWater onPlan={(day) => setPlan({ open: true, day })} />
      ) : (
        <div className={styles.board} aria-busy={state === "loading"}>
          <div className={styles.controls}>
            <Input aria-label="Search swims" type="search" startIcon={<Search />} placeholder="Search swims" value={query} onChange={(event) => setQuery(event.target.value)} />
            <Toggle variant="outline" pressed={beginners} onPressedChange={setBeginners}>
              Beginners
            </Toggle>
          </div>
          {shown.length === 0 && (
            <EmptyState title="No swims match" action={<Button onClick={clear}>Clear search</Button>}>
              Try a place, or the name of whoever is leading.
            </EmptyState>
          )}
          {days.length > 0 && <Hours className={styles.boardHours} />}
          {days.map((day) => (
            <section key={day} className={styles.day}>
              <h2>{dayName(day)}</h2>
              <div className={styles.mark}>
                <TideMark rung day={day} time={state === "loading" ? undefined : shown.filter((swim) => swim.day === day).map((swim) => swim.time)} />
              </div>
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
