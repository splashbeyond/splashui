export const motionTokens = {
  duration: { instant: 0.08, fast: 0.12, standard: 0.18, slow: 0.24 },
  ease: {
    out: [0.2, 0.8, 0.2, 1],
    inOut: [0.6, 0, 0.4, 1],
  },
  spring: {
    control: { type: "spring", visualDuration: 0.16, bounce: 0 },
    layout: { type: "spring", visualDuration: 0.24, bounce: 0 },
  },
} as const;
