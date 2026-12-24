export type Swim = {
  id: string;
  name: string;
  day: number;
  time: number;
  place: Place;
  metres: number;
  beginners: boolean;
  lead: string;
  going: string[];
  places: number;
  note: string;
};
export type Place = "North pier" | "Seal cove";
export type Message = { id: string; from: string; subject: string; at: string; body: string[]; unread: boolean; likes: number; answer?: "yes" | "no"; about?: { swim: string; show: "request" | "map" } };

export const me = "Robin Ash";

const crew = ["Maren Holt", "Idris Vale", "Priya Nand", "Tomasz Lind", "Bea Oakley", "Callum Reyes", "Ines Marsh", "Jo Fenn", "Sacha Quill", "Hana Brook", "Otis Lane", "Wren Abbot"];

export const firstSwims: Swim[] = [
  { id: "breakfast", name: "Breakfast swim", day: 0, time: 7, place: "North pier", metres: 700, beginners: false, lead: "Maren Holt", going: crew.slice(0, 9).filter((person) => person !== "Callum Reyes"), places: 12, note: "Once round the near buoy, then in for tea. The sun is low on the way out, so follow the floats." },
  { id: "first-swim", name: "Beginners’ swim", day: 0, time: 10, place: "North pier", metres: 250, beginners: true, lead: "Idris Vale", going: crew.slice(0, 5).slice(1), places: 8, note: "In at the ladder, along to the blue hut and back. We stay where you can touch the rail." },
  { id: "evening-loop", name: "Evening loop", day: 0, time: 19, place: "North pier", metres: 1300, beginners: false, lead: "Priya Nand", going: ["Priya Nand", "Tomasz Lind", "Bea Oakley", "Ines Marsh"], places: 12, note: "Out to the far buoy and back along the pier. The buoy is closer in than usual, to keep us clear of jellyfish." },
  { id: "before-work", name: "Before work", day: 2, time: 6.5, place: "Seal cove", metres: 900, beginners: false, lead: "Tomasz Lind", going: crew.slice(3, 11), places: 8, note: "Out to the cove buoy and back. Changed and gone by quarter past seven." },
  { id: "lunch-dip", name: "Lunch dip", day: 4, time: 12.25, place: "North pier", metres: 500, beginners: true, lead: "Bea Oakley", going: crew.slice(4, 8), places: 10, note: "To the blue hut and back, twice, then lunch on the steps." },
  { id: "long-one", name: "The long one", day: 6, time: 10, place: "Seal cove", metres: 2100, beginners: false, lead: "Maren Holt", going: crew.slice(0, 7), places: 10, note: "From the cove steps, round the far buoy and in at the pier ladder. The kayak stays with the last swimmer." },
];

export const firstMessages: Message[] = [
  { id: "kayak", from: "Maren Holt", subject: "Can you marshal at 19:00?", at: "6:12", unread: true, likes: 0, about: { swim: "evening-loop", show: "request" }, body: ["Callum has a cold, so we’re one marshal short for the evening loop.", "You’d be in the kayak, not the water. Bring a hat. If you can’t, tell me before noon and I’ll ask Jo."] },
  { id: "jellyfish", from: "Idris Vale", subject: "Jellyfish by the far buoy", at: "Yesterday", unread: true, likes: 6, about: { swim: "evening-loop", show: "map" }, body: ["Four or five moon jellyfish on the seaward side. They don’t sting enough to matter, but they are a surprise at seven in the morning.", "The turn is fifty metres closer in for Sunday’s loop."] },
  { id: "hut", from: "Bea Oakley", subject: "The hut has a new lock", at: "Friday", unread: false, likes: 11, body: ["The old one rusted shut. Ask any lead for the code before you come down."] },
  { id: "tea", from: "Tomasz Lind", subject: "Whose flask is this?", at: "Thursday", unread: false, likes: 4, body: ["Green, dented, still half full on Tuesday. It is on the shelf above the towels."] },
];

/** Average water temperature by month, in degrees. */
export const months = [
  ["January", 7], ["February", 6], ["March", 7], ["April", 8], ["May", 10], ["June", 12],
  ["July", 14], ["August", 15], ["September", 16], ["October", 13], ["November", 11], ["December", 9],
] as const;
