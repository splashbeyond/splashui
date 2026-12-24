import { useRef, useState, useSyncExternalStore } from "react";
import { Printer, Redo2, Undo2 } from "lucide-react";
import fontUrl from "@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2?url";
import { DropdownMenuItem } from "@/components/splashui/dropdown-menu/dropdown-menu";
import { FloatingButton, FloatingButtonGroup } from "@/components/splashui/floating-button-group/floating-button-group";
import { FormField } from "@/components/splashui/form-field/form-field";
import { Input } from "@/components/splashui/input/input";
import { Select } from "@/components/splashui/select/select";
import { SplitButton } from "@/components/splashui/split-button/split-button";
import { Switch } from "@/components/splashui/switch/switch";
import { useToast } from "@/components/splashui/toast/toast";
import { ToggleGroup, ToggleGroupItem } from "@/components/splashui/toggle-group/toggle-group";
import shell from "../app.module.css";
import type { Swim } from "../data";
import { useClub } from "../store";
import { clock, depthAt, heightOf, surface, weekday } from "../tide";
import styles from "./poster.module.css";

const phone = matchMedia("(max-width: 860px)");
const listen = (change: () => void) => {
  phone.addEventListener("change", change);
  return () => phone.removeEventListener("change", change);
};
const useNarrow = () => useSyncExternalStore(listen, () => phone.matches);

type Design = { swim: string; headline: string; paint: keyof typeof paints; marks: boolean };

// Print colours. They belong to the paper, so they stay the same in dark mode.
const paints = {
  chalk: { label: "Chalk", paper: "#eef3f1", ink: "#10211e", sea: "#104a44", foam: "#eef7f4", float: "#ff6a26" },
  float: { label: "Float", paper: "#ff7a3d", ink: "#1d0c04", sea: "#10211e", foam: "#ffe9df", float: "#eef3f1" },
  dawn: { label: "Dawn", paper: "#0b1413", ink: "#e6efec", sea: "#1d6a61", foam: "#eef7f4", float: "#ff7a3d" },
};

/** Breaks a headline into lines that fill the sheet, and picks the size that fits the longest. */
function setHeadline(text: string) {
  const lines: string[] = [];
  for (const word of (text.trim() || "Come in").split(/\s+/)) {
    const last = lines.at(-1);
    if (last !== undefined && `${last} ${word}`.length <= 11) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
  }
  const longest = Math.max(...lines.map((line) => line.length));
  return { lines, size: Math.min(1230 / longest, 350 / lines.length, 168) };
}

function Sheet({ design, swim, ref }: { design: Design; swim: Swim; ref: React.Ref<SVGSVGElement> }) {
  const paint = paints[design.paint];
  const { lines, size } = setHeadline(design.headline);
  const y = heightOf(depthAt(swim.day, swim.time));
  const x = ((swim.time - 5) / 18) * 600;
  const place = (percent: number) => 372 + percent * 3.1;
  return (
    <svg ref={ref} className={styles.sheet} viewBox="0 0 600 840" data-poster role="img" aria-label={`Poster: ${design.headline}. ${weekday(swim.day)} at ${clock(swim.time)}, ${swim.place}.`} fontFamily="Archivo Variable, sans-serif" fontWeight="500">
      <rect width="600" height="840" fill={paint.paper} />
      <g fill={paint.ink} fontSize={size} style={{ fontStretch: "68%" }}>
        {lines.map((line, index) => (
          <text key={line + index} x="34" y={40 + size * 0.8 + index * size * 0.88}>
            {line}
          </text>
        ))}
      </g>
      <svg x="0" y="372" width="600" height="310" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d={`${surface(swim.day, 5, 23)}L100 100L0 100Z`} fill={paint.sea} />
      </svg>
      {/* The sea carries on below the lowest tide, so the time always sits in deep water. */}
      <rect y="680" width="600" height="160" fill={paint.sea} />
      {design.marks && (
        <g fill={paint.foam} fontSize="13">
          {[1, 2, 3].map((metre) => (
            <g key={metre}>
              <rect x="574" y={place(heightOf(metre)) - 1} width="26" height="2" />
              <text x="566" y={place(heightOf(metre)) + 5} textAnchor="end">
                {metre} m
              </text>
            </g>
          ))}
        </g>
      )}
      <circle cx={x} cy={place(y)} r="17" fill={paint.float} />
      <g fill={paint.foam}>
        <text x="32" y="800" fontSize="150" style={{ fontStretch: "68%" }}>
          {clock(swim.time)}
        </text>
        <g fontSize="22" textAnchor="end">
          <text x="566" y="744">
            {weekday(swim.day)}
          </text>
          <text x="566" y="772">
            {swim.place}
          </text>
          <text x="566" y="800">
            North Pier Swimmers
          </text>
        </g>
      </g>
    </svg>
  );
}

export function Poster() {
  const { swims } = useClub();
  const toast = useToast();
  const sheet = useRef<SVGSVGElement>(null);
  const [past, setPast] = useState<Design[]>([]);
  const [future, setFuture] = useState<Design[]>([]);
  const [design, setDesign] = useState<Design>({ swim: "evening-loop", headline: "The water is lovely (it isn't)", paint: "chalk", marks: true });
  const swim = swims.find((item) => item.id === design.swim) ?? swims[0]!;

  const narrow = useNarrow();

  const change = (next: Partial<Design>) => {
    // Typing one word is one step back, not one step for each letter.
    const typing = "headline" in next && past.at(-1) && past.at(-1)!.headline !== design.headline && past.at(-1)!.paint === design.paint && past.at(-1)!.swim === design.swim && past.at(-1)!.marks === design.marks;
    if (!typing) setPast([...past, design]);
    setFuture([]);
    setDesign({ ...design, ...next });
  };
  const undo = () => {
    setFuture([design, ...future]);
    setDesign(past.at(-1)!);
    setPast(past.slice(0, -1));
  };
  const redo = () => {
    setPast([...past, design]);
    setDesign(future[0]!);
    setFuture(future.slice(1));
  };

  async function download() {
    // The typeface goes inside the file, so the poster looks the same on any computer.
    const font = new Uint8Array(await (await fetch(fontUrl)).arrayBuffer());
    let binary = "";
    for (const byte of font) binary += String.fromCharCode(byte);
    const copy = sheet.current!.cloneNode(true) as SVGSVGElement;
    copy.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    const style = document.createElementNS("http://www.w3.org/2000/svg", "style");
    style.textContent = `@font-face{font-family:"Archivo Variable";font-weight:100 900;font-stretch:62% 125%;src:url(data:font/woff2;base64,${btoa(binary)})}`;
    copy.prepend(style);
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([copy.outerHTML], { type: "image/svg+xml" }));
    link.download = `${swim.id}-poster.svg`;
    link.click();
    URL.revokeObjectURL(link.href);
    toast({ title: "Poster downloaded", description: "It's an SVG, so it stays sharp at any size." });
  }

  return (
    <div className={styles.editor}>
      <div className={styles.canvas}>
        <Sheet ref={sheet} design={design} swim={swim} />
        <FloatingButtonGroup aria-label="History" variant="floating" orientation={narrow ? "vertical" : "horizontal"} className={styles.history}>
          <FloatingButton label="Undo" icon={<Undo2 />} disabled={!past.length} onClick={undo} />
          <FloatingButton label="Redo" icon={<Redo2 />} disabled={!future.length} onClick={redo} />
        </FloatingButtonGroup>
      </div>
      <div className={styles.controls}>
        <h1 className={shell.title}>Poster for the hut door</h1>
        <div className={styles.fields}>
          <FormField label="Swim">
            <Select options={swims.map(({ id, name, day, time }) => ({ value: id, label: `${name}, ${weekday(day)} ${clock(time)}` }))} value={swim.id} onValueChange={(value) => change({ swim: value })} />
          </FormField>
          <FormField label="Headline" hint={`${36 - design.headline.length} characters left`}>
            <Input value={design.headline} maxLength={36} onChange={(event) => change({ headline: event.target.value })} />
          </FormField>
          <div className={styles.setting}>
            <span id="paint">Paint</span>
            <ToggleGroup type="single" aria-label="Paint" value={design.paint} onValueChange={(value: string) => value && change({ paint: value as Design["paint"] })}>
              {Object.entries(paints).map(([id, { label }]) => (
                <ToggleGroupItem key={id} value={id}>
                  {label}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>
          <label className={styles.setting}>
            Depth marks
            <Switch checked={design.marks} onCheckedChange={(marks) => change({ marks })} />
          </label>
        </div>
        <SplitButton
          variant="primary"
          label="Get the poster"
          menuLabel="More ways to get the poster"
          onClick={download}
          menu={
            <DropdownMenuItem icon={<Printer />} onSelect={() => setTimeout(print, 200)}>
              Print it
            </DropdownMenuItem>
          }
        >
          Download poster
        </SplitButton>
      </div>
    </div>
  );
}
