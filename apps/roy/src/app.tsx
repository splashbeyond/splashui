import { useState } from "react";
import { CircleAlert } from "lucide-react";
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from "motion/react";
import { Button } from "@/components/splashui/button/button";
import { Dialog, DialogClose, DialogContent } from "@/components/splashui/dialog/dialog";
import { FormField } from "@/components/splashui/form-field/form-field";
import { Input } from "@/components/splashui/input/input";
import { ThemeRevealButton, useTheme } from "@/components/splashui/theme-switch/theme-switch";
import { motionTokens } from "@/components/splashui/motion-tokens";
import { labels, plans, week } from "./data";
import { Inbox } from "./inbox";
import { Spectrum } from "./spectrum";
import { useSeen } from "./use-seen";
import styles from "./app.module.css";
import { Week, totals } from "./week";

/** There is no red for this, because red means Urgent. */
function Problem({ children }: { children: string }) {
  return (
    <span className={styles.problem}>
      <CircleAlert aria-hidden="true" /> {children}
    </span>
  );
}

function Start({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        title={done ? "That’s the whole sign-up" : "Start with 500 messages, free"}
        description={done ? "Roy is an example product, so nothing was sent or saved." : "No card needed. This one is a demo, so nothing gets sent."}
        footer={
          done ? (
            <DialogClose>
              <Button>Close</Button>
            </DialogClose>
          ) : (
            <Button type="submit" form="start" variant="primary">
              Send my link
            </Button>
          )
        }
      >
        {!done && (
          <form
            id="start"
            noValidate
            onSubmit={(event) => {
              event.preventDefault();
              if (/^\S+@\S+\.\S+$/.test(email.trim())) setDone(true);
              else setError("That doesn’t look like an email address yet.");
            }}
          >
            <FormField label="Work email" error={error && <Problem>{error}</Problem>}>
              <Input
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setError(null);
                }}
              />
            </FormField>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}

/** A dearer price rolls in from below, a cheaper one from above. */
const roll = {
  enter: (up: number) => ({ opacity: 0, y: `${up * 40}%` }),
  rest: { opacity: 1, y: "0%" },
  leave: (up: number) => ({ opacity: 0, y: `${up * -40}%`, transition: { duration: motionTokens.duration.instant } }),
};

function Pricing() {
  const [step, setStep] = useState(2);
  const [up, setUp] = useState(1);
  const { messages, price } = plans[step]!;
  const amount = messages.toLocaleString("en");
  return (
    <section id="pricing" className={styles.pricing}>
      <h2>Pay for messages, not seats</h2>
      <div className={styles.choice}>
        <p className={styles.price} aria-live="polite">
          <strong>
            <AnimatePresence initial={false} custom={up} mode="popLayout">
              <motion.span key={price} custom={up} variants={roll} initial="enter" animate="rest" exit="leave">
                {price ? `$${price}` : "Free"}
              </motion.span>
            </AnimatePresence>
          </strong>
          <span>
            {price ? "a month, for up to " : "for up to "}
            {amount} messages{price ? "" : " a month"}
          </span>
        </p>
        <input
          type="range"
          aria-label="Messages a month"
          aria-valuetext={`${amount} messages`}
          min={0}
          max={plans.length - 1}
          value={step}
          style={{ "--filled": `${(step / (plans.length - 1)) * 100}%` } as React.CSSProperties}
          onChange={(event) => {
            const next = Number(event.target.value);
            setUp(next > step ? 1 : -1);
            setStep(next);
          }}
        />
        <div className={styles.ends} aria-hidden="true">
          <span>500</span>
          <span>50,000</span>
        </div>
      </div>
      <dl>
        <div>
          <dt>Your team</dt>
          <dd>Everyone, at no extra cost</dd>
        </div>
        <div>
          <dt>Works with</dt>
          <dd>Gmail and Outlook</dd>
        </div>
        <div>
          <dt>Sending</dt>
          <dd>Nothing goes out until a person presses send</dd>
        </div>
        <div>
          <dt>Leaving</dt>
          <dd>Export everything, then delete it, in one click</dd>
        </div>
      </dl>
    </section>
  );
}

export function App() {
  const [theme, setTheme] = useTheme("roy-theme");
  const dark = theme === "dark" || (theme === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
  const [starting, setStarting] = useState(false);
  /** A fresh form each time it opens. It keeps its key while it closes, so it can close smoothly. */
  const [visit, setVisit] = useState(0);
  const start = () => {
    setVisit((count) => count + 1);
    setStarting(true);
  };
  const [close, seen] = useSeen<HTMLElement>();
  const still = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user" transition={still ? { duration: 0 } : { duration: motionTokens.duration.slow, ease: motionTokens.ease.out }}>
      <header className={styles.header}>
        <a href="#top" className={styles.brand}>
          <i /> Roy
        </a>
        <nav>
          <a href="#inbox">Inbox</a>
          <a href="#week">Reports</a>
          <a href="#pricing">Pricing</a>
        </nav>
        <ThemeRevealButton theme={dark ? "dark" : "light"} onThemeChange={setTheme} reveal="split" />
      </header>

      <main id="top">
        <section className={styles.hero}>
          <h1>Every message, sorted</h1>
          <div className={styles.pitch}>
            <p>Roy reads your support inbox and gives each message one of seven labels, so it reaches whoever should answer it.</p>
            <Button variant="primary" size="lg" onClick={start}>
              Start free
            </Button>
          </div>
        </section>
        <Spectrum />

        <section id="inbox" className={styles.inbox} data-theme={dark ? "light" : "dark"}>
          <div className={styles.head}>
            <h2>Monday, 9:00, already sorted</h2>
            <p>Read Roy’s reason, change a word if you like, then send.</p>
          </div>
          <Inbox />
        </section>

        <section id="week" className={styles.report}>
          <div className={styles.head}>
            <h2>See the problem the day it starts</h2>
          </div>
          <Week />
        </section>

        <Pricing />

        <section ref={close} data-seen={seen} className={styles.close}>
          <div className={styles.ask}>
            <h2>Give Roy your next Monday</h2>
            <p>Last Monday brought {totals[0]} messages. Nobody sorted them by hand.</p>
            <Button variant="primary" size="lg" onClick={start} data-splashui-ignore="A1: the same action as the first one, a whole page apart">
              Start free
            </Button>
          </div>
          <svg viewBox="0 0 100 7" preserveAspectRatio="none" aria-hidden="true">
            {labels.map(({ id, colour }, row) => (
              <path key={id} style={{ stroke: colour }} d={`M0 3.5C46 3.5 48 ${row + 1} 100 ${row + 1}`} />
            ))}
          </svg>
          <i aria-hidden="true" />
          <ul>
            {labels.map(({ id, name, colour }, row) => (
              <li key={id} style={{ borderColor: colour, "--row": row } as React.CSSProperties}>
                <strong>{week[id][0]}</strong> {name}
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className={styles.footer}>
        <p>Roy is an example product, made with SplashUI. The sorting above matches words in your browser and sends nothing.</p>
        <a href="https://github.com/splashbeyond/splashui">SplashUI on GitHub</a>
      </footer>
      <Start key={visit} open={starting} onOpenChange={setStarting} />
    </MotionConfig>
  );
}
