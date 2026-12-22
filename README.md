# Reset Your Sleep: web companion

The companion to Steven Booth's free five-day sleep reset (five days, six emails)
and the paid Full Pack. One small, carefully made site that dims with the dusk.

## Principles

- **It practises what it teaches.** Four light modes (day, dusk, night, red).
  Every visit starts in the mode that matches the device's clock. A Day, Dusk,
  Night switch changes it by hand for that visit, eight hours at most. No pure white or blue-leaning colour after dusk.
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

## The Full Pack (paid area)

Everything under `/pack` is for people who bought the Full Pack. `src/middleware.ts` guards those pages and the two downloads in `public/pack/`.

| State | When | What a visitor gets |
| --- | --- | --- |
| open | no `PACK_SESSION_SECRET`, not production | The pack, with no sign-in. Previews stay easy to review. |
| gated | `PACK_SESSION_SECRET` is set | The sign-in page, until they hold a valid session. |
| closed | production with no secret | The sign-in page saying the pack is not open yet. |

Sign-in: the buyer types their email at `/pack/sign-in`. `/api/pack/request` asks Kit whether that address carries the buyer tag and, if so, sends a link through Resend. The link (30 minutes) sets a cookie that lasts 90 days and holds an expiry date and a signature, nothing about the person. The site stores no addresses. The fallback is one unlisted link, `/pack?key=…`, for Kit Commerce's "Go to URL" after purchase.

Environment variables (Vercel, Production and Preview):

| Name | Needed | What it is |
| --- | --- | --- |
| `PACK_SESSION_SECRET` | yes | A long random string. Signs links and sessions. Changing it signs everyone out. |
| `KIT_API_KEY` | for email sign-in | A Kit v4 API key. |
| `RESEND_API_KEY` | for email sign-in | A Resend key allowed to send from the clinic domain. |
| `PACK_ACCESS_KEY` | optional | The unlisted fallback key. |
| `KIT_BUYER_TAG` | optional | Defaults to `rys-buyer`. |
| `PACK_FROM` | optional | The From line of the sign-in email. |
| `PACK_ORIGIN` | optional | The site's address in the emailed link, if it should differ from the request's. |

Content lives in `src/content/` (`pack.ts` for the order, `answered.tsx`, `menu.ts`, `patterns.ts`, `sources.ts`). The planner, tracker and "which sounds like yours" keep what the reader enters in `localStorage` under `rys:pack:*` and send nothing. The recordings page plays a file as soon as it is in `public/audio/` under the name listed in `src/app/pack/listen/page.tsx`. `node scripts/make-wallpaper.mjs` redraws the phone wallpaper.
