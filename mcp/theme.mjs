// Turns a few chosen colours into every colour token, in light and dark, with contrast that is worked out and not guessed.
const parse = (hex) => [1, 3, 5].map((at) => Number.parseInt(hex.slice(at, at + 2), 16));
const print = (rgb) => `#${rgb.map((part) => Math.round(part).toString(16).padStart(2, "0")).join("")}`;
const mix = (a, b, share) => print(parse(a).map((part, index) => part * share + parse(b)[index] * (1 - share)));
const luminance = (hex) => {
  const [r, g, b] = parse(hex).map((part) => (part / 255 <= 0.04045 ? part / 255 / 12.92 : ((part / 255 + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contrast = (a, b) => {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (high + 0.05) / (low + 0.05);
};

/** Moves a colour towards the text colour, a little at a time, until it can be read on every ground given. */
function readable(colour, towards, grounds, need) {
  for (let share = 0; share <= 1; share += 0.02) {
    const tried = mix(towards, colour, share);
    if (grounds.every((ground) => contrast(tried, ground) >= need)) return tried;
  }
  return towards;
}

const hueOf = (hex) => {
  const [r, g, b] = parse(hex);
  const [high, low] = [Math.max(r, g, b), Math.min(r, g, b)];
  if (high - low < 40) return null;
  const turn = high === r ? ((g - b) / (high - low) + 6) % 6 : high === g ? (b - r) / (high - low) + 2 : (r - g) / (high - low) + 4;
  return turn * 60;
};

function side(ground, ink, accent, states, plainDanger) {
  const surface = mix(ink, ground, 0.05);
  const both = [ground, surface];
  const act = accent ? readable(accent, ink, both, 4.5) : ink;
  const onAct = [ground, ink, "#ffffff", "#000000"].find((colour) => contrast(colour, act) >= 4.5);
  return {
    background: ground,
    surface,
    "surface-raised": luminance(ground) < 0.2 ? mix(ink, ground, 0.09) : ground,
    foreground: ink,
    "muted-foreground": readable(mix(ink, ground, 0.62), ink, both, 4.6),
    border: mix(ink, ground, 0.14),
    "control-border": readable(mix(ink, ground, 0.46), ink, both, 3.1),
    accent: act,
    "accent-foreground": onAct,
    "accent-soft": mix(act, ground, 0.1),
    focus: act,
    ...Object.fromEntries(Object.entries(states).map(([name, colour]) => [name, name === "danger" && plainDanger ? ink : readable(colour, ink, both, 4.5)])),
  };
}

const block = (selector, scheme, tokens, extra = []) =>
  `${selector} {\n  color-scheme: ${scheme};\n${[...Object.entries(tokens).map(([name, value]) => `  --splash-${name}: ${value};`), ...extra].join("\n")}\n}`;

export function makeTheme({ ground = "#ffffff", ink = "#000000", accent, dark_ground, dark_ink, dark_accent, meanings = [] }) {
  if (luminance(ground) <= luminance(ink)) throw new Error("ground is the light page and ink is its text. For a dark design, set dark_ground and dark_ink as well.");
  if (contrast(ground, ink) < 7) throw new Error(`The text is hard to read: ${contrast(ground, ink).toFixed(1)} to 1, and it needs 7. Make the ink darker or the ground lighter.`);
  let night = dark_ground ?? ink;
  while (!dark_ground && luminance(night) > 0.012) night = mix(night, "#000000", 0.9);
  const day = dark_ink ?? mix(ground, "#ffffff", 0.7);
  if (luminance(night) >= luminance(day)) throw new Error("dark_ground must be darker than dark_ink.");
  if (contrast(night, day) < 7) throw new Error(`The dark text is hard to read: ${contrast(night, day).toFixed(1)} to 1, and it needs 7.`);

  // Once several colours carry meaning, a red for errors would look like one of them.
  const plain = meanings.length > 0;
  const light = side(ground, ink, accent, { success: "#166534", warning: "#92400e", danger: "#b91c1c" }, plain);
  const dark = side(night, day, dark_accent ?? accent, { success: "#86efac", warning: "#fcd34d", danger: "#fca5a5" }, plain);

  const notes = [];
  if (!accent) notes.push("There is no accent, so buttons are the text colour. Size, space and words do the ranking.");
  if (accent && light.accent !== accent.toLowerCase()) notes.push(`The accent moved from ${accent} to ${light.accent} on the light page, so its text can be read.`);
  if (accent && dark.accent !== (dark_accent ?? accent).toLowerCase()) notes.push(`On the dark page the accent is ${dark.accent}, for the same reason.`);
  const hue = accent && hueOf(accent);
  if (hue && hue > 225 && hue < 300) notes.push("Blue-violet is what most AI-made sites use. Keep it only if it comes from the subject.");
  if (plain) {
    notes.push("Each named colour means one thing. Always show it beside its name, and never use it for a button, a link or an error.");
    notes.push("Errors use the text colour, so mark them with an icon and words.");
    const faint = meanings.filter(({ hex }) => contrast(hex, ground) < 3 || contrast(hex, night) < 3).map(({ name }) => name);
    if (faint.length) notes.push(`Hard to see on one of the two pages when thin: ${faint.join(", ")}. Give them a thick line or a filled shape, and never use them for text.`);
  }

  const css = [
    block(':root,\n[data-theme="light"]', "light", light, meanings.map(({ name, hex }) => `  --colour-${name}: ${hex};`)),
    block('[data-theme="dark"]', "dark", dark),
    "/* Works on any element, so one section can turn the page inside out. */\n[data-theme] {\n  background: var(--splash-background);\n  color: var(--splash-foreground);\n}",
  ].join("\n\n");
  const measured = ["foreground", "muted-foreground", "accent"].map((name) => `${name}: ${contrast(light[name], ground).toFixed(1)} light, ${contrast(dark[name], night).toFixed(1)} dark`);
  return { css, notes, measured, light, dark };
}
