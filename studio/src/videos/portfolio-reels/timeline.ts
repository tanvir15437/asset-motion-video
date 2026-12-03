// Reels cut (1080×1920, 30 fps). Durations include the 15-frame transition overlap and
// are snapped so every cut's midpoint lands on a beat of the 117.5 BPM track.
export const T = 15;

export const scenes = {
  hook: 148,
  intro: 168,
  design: 137,
  adsfixter: 260,
  sitebari: 337,
  syncbari: 275,
  phones: 322, // desktop wall → phone wall (+138 = 9 beats vs the mobile-only cut)
  contact: 330,
} as const;

type Key = keyof typeof scenes;
const order = Object.keys(scenes) as Key[];

export const start = order.reduce(
  (acc, k, i) => {
    acc[k] = i === 0 ? 0 : acc[order[i - 1]] + scenes[order[i - 1]] - T;
    return acc;
  },
  {} as Record<Key, number>,
);

export const total = start.contact + scenes.contact; // 1872 frames ≈ 62.4 s
