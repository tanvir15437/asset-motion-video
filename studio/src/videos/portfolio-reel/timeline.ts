// Portfolio reel timeline (30 fps). Durations include the 15-frame transition overlap.
export const T = 15;

// Music: 117.5 BPM (beat = 15.32 frames). Durations are tuned so every cut's midpoint
// lands on a beat; Mobile starts on the drop at ~41.4 s.
export const scenes = {
  hook: 148,
  intro: 168,
  design: 137,
  adsfixter: 306, // 306-15 = 291 frames = 19 beats, so later cuts stay on the beat
  sitebari: 352,
  syncbari: 291,
  mailbari: 229,
  mobile: 184,
  mosaic: 321, // desktop wall + mobile row (+153 frames = 10 beats)
  contact: 363, // CTA + contact in one "incoming call" scene (= old cta 168 + follow 210 − 15)
} as const;

type Key = keyof typeof scenes;
const order = Object.keys(scenes) as Key[];

/** Global start frame of each scene (accounting for transition overlaps). */
export const start = order.reduce(
  (acc, k, i) => {
    acc[k] = i === 0 ? 0 : acc[order[i - 1]] + scenes[order[i - 1]] - T;
    return acc;
  },
  {} as Record<Key, number>,
);

export const total = start.contact + scenes.contact;
