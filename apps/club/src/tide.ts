// A made-up tide, simple enough to follow: high water every 12 hours and 25 minutes.
const middle = 2.6;
const swing = 1.7;
const cycle = 12.42;
const firstHigh = 7.83;

/** The water has to reach this mark before anyone can use the ladder. */
export const LADDER = 2;
export const NOW = 6 + 40 / 60;

/** Depth at the foot of the ladder, in metres. Day 0 is today. */
export const depthAt = (day: number, hour: number) => middle + swing * Math.cos((2 * Math.PI * (day * 24 + hour - firstHigh)) / cycle);
export const canSwim = (day: number, hour: number) => depthAt(day, hour) >= LADDER;

/** The times on one day when the ladder reaches the water. */
export function openWindows(day: number) {
  const half = (Math.acos((LADDER - middle) / swing) * cycle) / (2 * Math.PI);
  const windows: [number, number][] = [];
  for (let high = firstHigh; high - half < (day + 1) * 24; high += cycle) {
    const from = Math.max(high - half - day * 24, 0);
    const to = Math.min(high + half - day * 24, 24);
    if (to > from && to > 5) windows.push([from, to]);
  }
  return windows;
}

export const clock = (hour: number) => {
  const minutes = Math.round(hour * 60);
  return `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}`;
};
export const parseClock = (value: string) => {
  const [hours, minutes] = value.split(":").map(Number);
  return (hours ?? 0) + (minutes ?? 0) / 60;
};

const names = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
export const dayName = (day: number) => (day === 0 ? "Today" : day === 1 ? "Tomorrow" : `${names[day % 7]} ${14 + day} June`);
export const weekday = (day: number) => names[day % 7]!;

/** The top edge of the water across part of a day, in a box 100 wide and 100 high. */
export const TOP = 5;
export const heightOf = (depth: number) => 100 - (depth / TOP) * 100;
export function surface(day: number, from: number, to: number) {
  const steps = 72;
  return Array.from({ length: steps + 1 }, (_, i) => {
    const x = (i / steps) * 100;
    return `${i ? "L" : "M"}${x.toFixed(2)} ${heightOf(depthAt(day, from + ((to - from) * i) / steps)).toFixed(2)}`;
  }).join("");
}
