<div align="center">

![Lift or Skip](docs/og.png)

# Lift or Skip

**The gym excuse generator with no chill.**

Pull the lever. It rolls a brutal, randomized gym scenario — the weather, how you slept,
how sore you are, the life curveball, the temptation pulling you back to the couch — and the
iron rules on whether real lifters go anyway.

Spoiler: they usually do.

[**▶ Live demo**](https://lift-or-skip.vercel.app) &nbsp;·&nbsp; [Report a bad excuse](https://github.com/platret/lift-or-skip/issues)

![Next.js](https://img.shields.io/badge/Next.js-16-000?logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8?logo=tailwindcss&logoColor=white)
![Deployed on Vercel](https://img.shields.io/badge/Vercel-deployed-000?logo=vercel)
![License: MIT](https://img.shields.io/badge/License-MIT-c6f135)

</div>

---

## What it does

Hit **Roll the situation** and the machine deals you a fresh seven-part dilemma:

| Factor | Example |
| --- | --- |
| 🌧️ **Weather** | _"it's pouring rain and the gym is a 7-minute walk"_ |
| 😴 **Sleep** | _"you got 5 hours and your eyelids weigh 45s"_ |
| 🩹 **Body** | _"legs sore from Tuesday squats, walking like a newborn deer"_ |
| 🧠 **Mindset** | _"you are just not feeling it today, period"_ |
| 💥 **Life** | _"you have a first date in 3 hours and need to look fresh"_ |
| ⏱️ **Clock** | _"only a 20-minute window — express session or nothing"_ |
| 🛋️ **Temptation** | _"the couch is doing that warm, hug-shaped thing"_ |

Then it slams down a verdict: **LIFT** or **SKIP** — with a stamp, a one-liner, a roast, and
an Excuse-o-meter reading your cope for the day.

<div align="center">
<table>
<tr>
<td width="50%"><img src="docs/lift.png" alt="A LIFT verdict" /></td>
<td width="50%"><img src="docs/skip.png" alt="A SKIP verdict" /></td>
</tr>
<tr>
<td align="center"><b>Most days → LIFT</b></td>
<td align="center"><b>Genuine reasons only → SKIP</b></td>
</tr>
</table>
</div>

## The doctrine — how the verdict is decided

The engine isn't random about the ruling, only about the scenario. It runs on three rules:

1. **The Law.** Rain, bad sleep, soreness, "not feeling it" — none of it is a reason. Real
   lifters go anyway. The default verdict is, and always will be, **LIFT**.
2. **Real Rest.** **SKIP** is sacred and rare. It only fires for a genuine emergency, a *real*
   injury (not soreness), or literal danger outside. Cope doesn't qualify. Fevers do.
3. **The Meter.** Every factor carries an **excuse weight** (`0` = pathetic cope, `5` = a
   genuine obstacle). They sum into the Excuse-o-meter — your daily cope score. High or low,
   the iron still expects you to show up.

In code, that's deliberately simple and auditable — see [`app/lib/engine.ts`](app/lib/engine.ts):

```ts
const legitReason =
  lifeEvent.legit          ? "a genuine emergency" :   // fever, sick kid, emergency
  soreness.weight >= 4     ? "a real injury, not soreness" :
  weather.weight >= 5      ? "actual danger outside" :  // tornado, not drizzle
  null;

const verdict = legitReason ? "SKIP" : "LIFT";
```

## Features

- 🎰 **Slot-machine roll** — a flicker of churning scenarios that slams into a verdict.
- 🔗 **Shareable dilemmas** — every roll is seeded, so the URL (`?s=…`) reproduces the exact
  same scenario and verdict. Send a friend their excuse.
- 📊 **Excuse-o-meter** with per-factor weight pips.
- 🖼️ **Dynamic Open Graph image** so shared links look like a fight poster.
- ♿ **Reduced-motion aware**, keyboard-friendly, fully responsive.
- ⚡ **Static, zero-backend** — pure client logic, deploys anywhere instantly.

## Tech stack

- [**Next.js 16**](https://nextjs.org) (App Router, Turbopack) + **React 19**
- **TypeScript** with a tiny seeded PRNG (mulberry32) for reproducible rolls
- **Tailwind CSS v4** with a hand-built industrial theme (Anton + Geist)
- `next/og` for the dynamic poster image
- Deployed on [**Vercel**](https://vercel.com)

## Run it locally

```bash
git clone https://github.com/platret/lift-or-skip.git
cd lift-or-skip
npm install
npm run dev          # http://localhost:3000
```

```bash
npm run build        # production build
npm run start        # serve the production build
```

## Project structure

```
app/
├─ layout.tsx              # fonts, metadata, grain + atmosphere
├─ page.tsx               # hero, generator, doctrine, footer
├─ globals.css            # theme tokens, grain, slam/roll animations
├─ opengraph-image.tsx    # dynamic 1200×630 share poster
├─ icon.svg               # favicon
├─ components/
│  └─ Generator.tsx       # the machine: roll, churn, verdict, share
└─ lib/
   ├─ scenarios.ts        # the corpus (fragments + verdict copy + roasts)
   └─ engine.ts           # seeded roll + the verdict doctrine
```

## On the corpus

The scenarios, verdicts, and roasts were drafted by a small panel of (very loud) AI gym
coaches, then merged and tuned by hand. Want to add your own excuse — or a better roast?
Edit [`app/lib/scenarios.ts`](app/lib/scenarios.ts) and open a PR. Weak excuses get a low
weight. There is no excuse for a low-effort roast.

## Disclaimer

Not medical advice. Obviously. If it's a real injury or a fever, the verdict is **SKIP** and
you should actually listen to it. The bar will still be there tomorrow.

## License

[MIT](LICENSE) — go nuts.
