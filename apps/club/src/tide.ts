// A made-up tide: high water every 12 hours and 25 minutes, one high larger than the next,
// and an ebb that takes longer than the flood, as it does on a real coast.
const cycle = 12.42;
const firstHigh = 7.83;

/** The water has to reach this mark before anyone can use the ladder. */
export const LADDER = 2;
export const NOW = 6 + 40 / 60;

/** Depth at the foot of the ladder, in metres. Day 0 is today. */
export function depthAt(day: number, hour: number) {
  const turn = (2 * Math.PI * (day * 24 + hour - firstHigh)) / cycle;
  return 2.55 + 1.55 * Math.cos(turn) + 0.16 * Math.sin(2 * turn) + 0.22 * Math.cos(turn / 2);
}
export const canSwim = (day: number, hour: number) => depthAt(day, hour) >= LADDER;

/** The times on one day when the ladder reaches the water, to the minute. */
export function openWindows(day: number) {
  const windows: [number, number][] = [];
  let from: number | null = null;
  for (let minute = 5 * 60; minute <= 23 * 60; minute += 1) {
    const open = canSwim(day, minute / 60);
    if (open && from === null) from = minute / 60;
    if (from !== null && (!open || minute === 23 * 60)) {
      windows.push([from, minute / 60]);
      from = null;
    }
  }
  return windows;
}

export const clock = (hour: number) => {
  const minutes = Math.round(hour * 60);
  return `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}`;
};

const names = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
export const dayName = (day: number) => (day === 0 ? "Today" : day === 1 ? "Tomorrow" : `${names[day % 7]} ${14 + day} June`);
export const weekday = (day: number) => names[day % 7]!;

/** The top edge of the water across part of a day, in a box 100 wide and 100 high. */
export const TOP = 5;
export const heightOf = (depth: number) => 100 - (depth / TOP) * 100;
export function surface(day: number, from: number, to: number) {
  const steps = 180;
  return Array.from({ length: steps + 1 }, (_, i) => {
    const x = (i / steps) * 100;
    return `${i ? "L" : "M"}${x.toFixed(2)} ${heightOf(depthAt(day, from + ((to - from) * i) / steps)).toFixed(2)}`;
  }).join("");
}
