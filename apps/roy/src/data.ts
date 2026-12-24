export const labels = [
  { id: "urgent", name: "Urgent", colour: "var(--red)", goes: "Dana’s phone, straight away" },
  { id: "bug", name: "Bug", colour: "var(--orange)", goes: "Engineering, with the steps" },
  { id: "question", name: "Question", colour: "var(--yellow)", goes: "You, with a reply drafted" },
  { id: "thanks", name: "Thanks", colour: "var(--green)", goes: "The whole team, on Friday" },
  { id: "billing", name: "Billing", colour: "var(--blue)", goes: "Theo, with the invoice" },
  { id: "access", name: "Access", colour: "var(--indigo)", goes: "You, with a sign-in link" },
  { id: "idea", name: "Idea", colour: "var(--violet)", goes: "The product list" },
] as const;

export type LabelId = (typeof labels)[number]["id"];
export const label = (id: LabelId) => labels.find((item) => item.id === id)!;

/** Enough to show the idea in a browser. First match wins, so the order is the order of urgency. */
const clues: [LabelId, RegExp][] = [
  ["urgent", /\b(down|outage|urgent|emergency|asap|losing|nobody can|no one can|everyone is|deleted|breach|hacked)\b/i],
  ["billing", /\b(charged?|refund|invoice|bill(ed|ing)?|paid|pay(ment)?|card|receipt|price|vat|plan)\b/i],
  ["access", /\b(log ?in|logged out|sign ?in|password|locked out|account|2fa|code|invite)\b/i],
  ["bug", /\b(bug|broken|breaks?|error|crash(es|ed)?|blank|stuck|doesn.?t work|not working|won.?t|wrong|fails?|freez\w*|slow)\b/i],
  ["idea", /\b(wish|would be (great|nice|good)|could you add|feature|suggest\w*|idea|please add|dark mode)\b/i],
  ["thanks", /\b(thanks?|thank you|love|great|brilliant|amazing|helped)\b/i],
  ["question", /\?|\b(how|where|what|when|can i|is there|do you)\b/i],
];
export const sort = (text: string): LabelId | null => clues.find(([, clue]) => clue.test(text))?.[0] ?? null;

export const examples = [
  "I was charged twice this month. Can you refund one?",
  "Nobody can check out. The whole shop is down.",
  "The export comes out blank in Safari.",
  "How do I add someone to my team?",
  "Locked out, and the code never arrives.",
  "I wish I could sort the list by date.",
  "Your reply saved my afternoon. Thank you!",
];

export type Mail = { id: string; label: LabelId; from: string; subject: string; at: string; body: string; why: string; before: string; draft: string };

export const mail: Mail[] = [
  { id: "down", label: "urgent", from: "Priya Raman", subject: "Checkout is down", at: "8:52", body: "Nobody can pay since about 8:40. The button spins, then nothing. We open the doors at 10.", why: "Says nobody can pay, and gives a deadline.", before: "Priya last wrote in October, about adding a till. Answered in 12 minutes.", draft: "Hi Priya, we can see it too and Dana is on it now. I’ll write again by 9:15, sooner if it’s fixed." },
  { id: "blank", label: "bug", from: "Marcus Bell", subject: "Export is blank in Safari", at: "8:31", body: "The PDF sales report opens as an empty page in Safari 26. Chrome is fine. It worked last week.", why: "Names a browser, and something that used to work.", before: "Marcus has reported two bugs before. Both are fixed.", draft: "Hi Marcus, thanks for checking Chrome as well. I can repeat it in Safari and it’s with engineering. Until it’s fixed, Chrome will export the whole file." },
  { id: "again", label: "bug", from: "Tom Reyes", subject: "PDF has no pages", at: "7:12", body: "I exported the December sales report twice and both files are empty. I’m on a Mac, in Safari.", why: "The same fault as Marcus’s message, so they’re linked.", before: "This is Tom’s first message.", draft: "Hi Tom, you’re not the only one. PDF exports are coming out empty in Safari and engineering has it. Chrome will export the whole report until then." },
  { id: "team", label: "question", from: "Joel Hart", subject: "Adding a teammate", at: "7:58", body: "How do I add someone to my team? She only needs to read things, not change them.", why: "Asks how, and a help page answers it.", before: "Joel joined last Thursday.", draft: "Hi Joel, open Settings, then People, and choose Invite. Pick Can view and she’ll see everything without being able to change it." },
  { id: "thanks", label: "thanks", from: "Sam Okoro", subject: "Re: Missing receipts", at: "6:50", body: "Found it exactly where you said. You saved my afternoon. Thank you!", why: "Says thank you, and asks for nothing.", before: "You answered Sam on Friday, in 9 minutes.", draft: "Hi Sam, glad it turned up. Have a good Monday." },
  { id: "twice", label: "billing", from: "Ines Duarte", subject: "Charged twice in December", at: "8:14", body: "I have two payments of $24 on the 1st. I only have one shop. Can you refund one?", why: "Asks for a refund. Two $24 payments match.", before: "Ines has paid by card since March, with no refunds.", draft: "Hi Ines, you’re right, that’s our mistake. I’ve lined up a $24 refund for the second payment. It takes three to five days to reach your card." },
  { id: "code", label: "access", from: "Wen Li", subject: "Sign-in code never arrives", at: "7:40", body: "New phone, and the code still goes to my old number. I’m locked out until I can change it.", why: "Locked out, with a changed number.", before: "Wen last signed in on Friday.", draft: "Hi Wen, here’s a link that signs you in once without a code. Change your number under Security while you’re there. The link lasts an hour." },
  { id: "sort", label: "idea", from: "Aoife Byrne", subject: "Sorting by date", at: "7:22", body: "Small one. I wish I could sort the list by date, not only by name. I look for last week’s orders most mornings.", why: "Asks for something that doesn’t exist yet.", before: "Aoife has sent three ideas. You built one.", draft: "Hi Aoife, good idea, and you’re the fourth to ask. It’s on the list with your reason beside it. I’ll write if we build it." },
];

export const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
export const week: Record<LabelId, number[]> = {
  urgent: [4, 3, 9, 8, 5, 2, 1],
  bug: [21, 24, 58, 66, 40, 14, 12],
  question: [62, 58, 55, 51, 44, 22, 19],
  thanks: [12, 14, 11, 9, 16, 8, 7],
  billing: [38, 30, 26, 24, 35, 9, 8],
  access: [29, 22, 20, 19, 17, 8, 11],
  idea: [9, 11, 8, 10, 12, 5, 4],
};

export const plans = [
  { messages: 500, price: 0 },
  { messages: 2000, price: 29 },
  { messages: 5000, price: 59 },
  { messages: 10000, price: 99 },
  { messages: 25000, price: 199 },
  { messages: 50000, price: 349 },
];
