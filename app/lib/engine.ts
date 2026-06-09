import {
  weather,
  sleep,
  soreness,
  mental,
  lifeEvent,
  schedule,
  temptation,
  liftVerdicts,
  skipVerdicts,
  roasts,
  type Weighted,
  type LifeEvent,
  type Temptation,
  type Verdict,
} from "./scenarios";

// mulberry32 — tiny, fast, deterministic PRNG. Same seed → same dilemma,
// which is what makes every verdict shareable by a single URL.
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const pick = <T>(arr: T[], r: number) => arr[Math.floor(r * arr.length)];

export type Scenario = {
  seed: number;
  weather: Weighted;
  sleep: Weighted;
  soreness: Weighted;
  mental: Weighted;
  lifeEvent: LifeEvent;
  schedule: Weighted;
  temptation: Temptation;
};

export type Decision = {
  verdict: "LIFT" | "SKIP";
  stamp: string;
  line: string;
  roast: string;
  excuseScore: number;
  excuseLabel: string;
  excusePct: number;
  legitReason: string | null;
};

// Draw order is FIXED so a seed always reproduces the exact same dilemma,
// regardless of which verdict path we end up taking.
export function buildScenario(seed: number): {
  scenario: Scenario;
  liftPick: Verdict;
  skipPick: Verdict;
  roastPick: string;
} {
  const r = mulberry32(seed);
  const scenario: Scenario = {
    seed,
    weather: pick(weather, r()),
    sleep: pick(sleep, r()),
    soreness: pick(soreness, r()),
    mental: pick(mental, r()),
    lifeEvent: pick(lifeEvent, r()),
    schedule: pick(schedule, r()),
    temptation: pick(temptation, r()),
  };
  const liftPick = pick(liftVerdicts, r());
  const skipPick = pick(skipVerdicts, r());
  const roastPick = pick(roasts, r());
  return { scenario, liftPick, skipPick, roastPick };
}

const EXCUSE_LABELS: [number, string][] = [
  [0, "Featherweight cope"],
  [3, "Mild whining"],
  [6, "Heavy cope"],
  [10, "Olympic-grade excuses"],
  [14, "Legendary cope"],
];

function labelFor(score: number): string {
  let label = EXCUSE_LABELS[0][1];
  for (const [threshold, text] of EXCUSE_LABELS) {
    if (score >= threshold) label = text;
  }
  return label;
}

// The doctrine: real lifters go anyway. SKIP is reserved for genuine
// health & safety — a legit life event, a real injury, or literal danger.
export function judge(seed: number): Decision {
  const { scenario, liftPick, skipPick, roastPick } = buildScenario(seed);
  const { weather: w, sleep: sl, soreness: so, mental: m, lifeEvent: le, schedule: sc } = scenario;

  const excuseScore = w.weight + sl.weight + so.weight + m.weight + le.weight + sc.weight;

  let legitReason: string | null = null;
  if (le.legit) legitReason = "a genuine emergency";
  else if (so.weight >= 4) legitReason = "a real injury, not soreness";
  else if (w.weight >= 5) legitReason = "actual danger outside";

  const verdict: Decision["verdict"] = legitReason ? "SKIP" : "LIFT";
  const chosen = verdict === "LIFT" ? liftPick : skipPick;

  return {
    verdict,
    stamp: chosen.stamp,
    line: chosen.line,
    roast: roastPick,
    excuseScore,
    excuseLabel: labelFor(excuseScore),
    // Cap the meter at a believable ceiling so the bar always reads well.
    excusePct: Math.min(100, Math.round((excuseScore / 16) * 100)),
    legitReason,
  };
}

export function randomSeed(): number {
  return Math.floor(Math.random() * 0xffffffff) >>> 0;
}
