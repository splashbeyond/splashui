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
export type Message = { id: string; from: string; subject: string; at: string; body: string[]; unread: boolean; likes: number };

export const me = "Robin Ash";

const crew = ["Maren Holt", "Idris Vale", "Priya Nand", "Tomasz Lind", "Bea Oakley", "Callum Reyes", "Ines Marsh", "Jo Fenn", "Sacha Quill", "Hana Brook", "Otis Lane", "Wren Abbot"];

export const firstSwims: Swim[] = [
  { id: "first-light", name: "First light", day: 0, time: 7, place: "North pier", metres: 1000, beginners: false, lead: "Maren Holt", going: crew.slice(0, 9), places: 12, note: "Two laps of the near buoy, then in for tea. The sun clears the lighthouse at about ten past." },
  { id: "first-swim", name: "First swim", day: 0, time: 10, place: "North pier", metres: 200, beginners: true, lead: "Idris Vale", going: crew.slice(1, 6), places: 8, note: "Ladder in, along the pier and back. We stay where you can touch the rail." },
  { id: "evening-loop", name: "Evening loop", day: 0, time: 19, place: "North pier", metres: 1500, beginners: false, lead: "Priya Nand", going: crew.slice(2, 7), places: 12, note: "Out to the far buoy with the tide behind us, back along the pier." },
  { id: "before-work", name: "Before work", day: 2, time: 6.5, place: "Seal cove", metres: 800, beginners: false, lead: "Tomasz Lind", going: crew.slice(3, 11), places: 8, note: "Quick and quiet. Changed and gone by quarter past seven." },
  { id: "lunch-dip", name: "Lunch dip", day: 4, time: 12.25, place: "North pier", metres: 400, beginners: true, lead: "Bea Oakley", going: crew.slice(4, 8), places: 10, note: "Bring a sandwich. Nobody minds if you only get in to your knees." },
  { id: "long-one", name: "The long one", day: 6, time: 10, place: "Seal cove", metres: 3000, beginners: false, lead: "Maren Holt", going: crew.slice(0, 7), places: 10, note: "Cove to pier with the tide. There is no early exit, so come rested." },
];

export const firstMessages: Message[] = [
  { id: "kayak", from: "Maren Holt", subject: "Can you marshal at 19:00?", at: "6:12", unread: true, likes: 0, body: ["Callum has a cold, so we're one marshal short for the evening loop.", "You'd be in the kayak, not the water. Bring a hat. If you can't, tell me before noon and I'll ask Jo."] },
  { id: "jellyfish", from: "Idris Vale", subject: "Jellyfish by the far buoy", at: "Yesterday", unread: true, likes: 6, body: ["Four or five moon jellyfish on the seaward side. They don't sting enough to matter, but they are a surprise at seven in the morning.", "I moved the turn ten metres closer in."] },
  { id: "hut", from: "Bea Oakley", subject: "The hut has a new lock", at: "Friday", unread: false, likes: 11, body: ["The old one finally rusted shut. The code is on the chalkboard inside, which I now realise is no help. Ask any lead."] },
  { id: "tea", from: "Tomasz Lind", subject: "Whose flask is this?", at: "Thursday", unread: false, likes: 4, body: ["Green, dented, still half full on Tuesday. It is on the shelf above the towels."] },
];

/** Average water temperature by month, in degrees. */
export const months = [
  ["January", 7], ["February", 6], ["March", 7], ["April", 8], ["May", 10], ["June", 12],
  ["July", 14], ["August", 15], ["September", 15], ["October", 13], ["November", 11], ["December", 9],
] as const;
