# Reset Your Sleep: web companion

The companion to Steven Booth's free five-day sleep reset (five days, six emails)
and the paid Full Pack. One small, carefully made site that dims with the dusk.

## Principles

- **It practises what it teaches.** Four light modes (day, dusk, night, red).
  By default the mode follows the evening for a city the reader picks; it can
  always be set by hand. No pure white or blue-leaning colour after dusk.
  `?light=night` previews a mode without saving it.
- **Nothing the reader enters leaves the device.** Ticks, bedtimes, logs and
  check-ins live in `localStorage`. No accounts for reading, no analytics,
  no advertising, no third-party requests. Fonts are self-hosted.
- **Not indexed.** `noindex` in metadata and an `X-Robots-Tag` header.
- **Every claim carries an evidence mark** (`src/components/Tier.tsx`), and
  each explanatory page lists the sources checked for it.
- **Australian English, no em dashes,** and the copy rules in the project brief.

## Stack

Next.js 14 (App Router), TypeScript, Tailwind. Same conventions as
`deep-intake`: every colour is a CSS variable in `src/app/tokens.css`.

## Layout

```
src/lib/lightScript.ts        Light-mode engine, inlined in <head> before paint
src/components/LightControl   The mode picker in the header
src/components/Tier           Evidence marks and legend
src/app/page.tsx              The hub (anchors day-0 ... day-5, extra: keep them stable)
src/app/wind-down             Day 2 pilot: reading page + tonight's checklist
```

## Commands

`npm run dev`, `npm run build`, `npm test` (sunset maths), `npm run typecheck`.
