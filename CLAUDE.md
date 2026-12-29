# Village markets: handoff

Read this first when you continue this project in a new session or from another account. `README.md` has the business rules and full run instructions. Last updated 28 December 2026.

## Standing rule: keep this file and GitHub up to date

The owner asked for this on 16 December 2026. After every change to the project:

1. Add a line to the change log at the end of this file, and correct any section the change makes out of date.
2. Commit on `main`, then push to `main` of https://github.com/parth-smarthinking/shivar-platform (remote `origin`). The owner wants one branch only, so do not push other branches.
3. The old repository (remote `old-backend`, shivar-market-backend) is no longer updated. Leave it as it is.
4. Never commit `.env`, keys or database files. The repository is public.

## What this is

A bilingual (Marathi first, English) village market portal for Maharashtra, built for a government demo against BRD A-09b. All ten BRD screens work on a real backend. It is a demo, not a production system.

- `apps/web`: Next.js 16, port 3000. One page. React only hosts the frame; the screens are drawn by plain JavaScript.
  - `src/market/portal.js`: every screen, all copy, all actions, and the "server data" section
  - `src/market/api.js`: API client and error messages. `shell.ts`: page frame
  - `src/app/globals.css`: the design's stylesheet (flat sage design, light and dark values in `light-dark()`)
- `apps/api`: NestJS 12, Prisma 7, SQLite, port 4000. Swagger at `/api/docs`
  - `src/modules/portal.controller.ts`: the two reads the web app uses (`/portal/prices`, `/portal/state`), scoped by role
  - `src/common/catalogue.ts`: villages, markets, crops, base rates, farming notes, buyers
  - `src/common/seed.ts`: generates lots, requests, quotes, sales and audit events. Same result on every reset

## Run it

```sh
npm run setup   # first time only: installs, creates apps/api/.env from .env.example, migrates, seeds
npm run dev     # web http://localhost:3000, API http://127.0.0.1:4000
npm run test:api # permissions, bad input, ownership and race checks. Also RESETS the demo data
npm run smoke   # BRD checks against the running API. It RESETS the demo data and signs everyone out
```

Needs Node 22.12 or newer. `npm run db:reset`, or **Reset demo** in the app, restores the demo data.

Logins, all with code 123456: F01 farmer, B01 and B02 buyers, O01 and O02 Gram Panchayat operators, A01 admin.

## Android app (`apps/mobile`)

A standalone Capacitor 9 app, id `in.smarthinking.villagemarkets`. The owner wants an APK file he can share that works with no computer, Wi-Fi or server, so it carries the same screens plus the demo data.

- `apps/web/src/market/local.js` answers the same routes as the API with the same rules, and keeps the data on the phone. **When a rule changes in `apps/api`, change it there too.** It is used only when the web app is built with `NEXT_PUBLIC_STANDALONE=1`.
- `apps/mobile/scripts/snapshot.mjs` seeds a temporary database and exports it as the app's starting data, so web and app always start the same.
- Each phone has its own copy. Phones do not share lots or quotes; that needs the hosted backend.

Build: `cd apps/mobile && npm install && npm run apk`. Needs JDK 21 and the Android SDK (platform 37). Output: `android/app/build/outputs/apk/debug/app-debug.apk`. Never commit APKs or keystores. `npm run web` builds only the screens, into `www/`.

## Design rules set by the owner

1. The approved UI is the calm sage design in `portal.js` and `globals.css`, as shown in the EOI demo video of 17 December 2026. `docs/design/original-design.html` is the earlier glass and 3D look, kept for reference only. Do not redesign, restyle or rewrite screens unless asked. An earlier rebuild that changed the look was rejected.
2. Flat surfaces with thin rules and solid buttons. No glass, 3D charts, glossy gradients or dark outlines.
3. Card buttons: one row of equal-width buttons at the bottom of the card, above a thin divider. Never stacked.
4. No spinning or tilting cards.
5. Long lists show the first few records with a "Show all" button. Buyer requests, lots and quotes are newest first, so a new record is never hidden.
6. Forms: same label style, same 50px control height, aligned rows, themed file and time fields.
7. Dropdowns keep their arrow on hover and focus.
8. Dialogs must not let the page show through.
9. Check every change in dark and light, Marathi and English, and at phone width.

## Things that will catch you out

- In CSS write `-webkit-backdrop-filter` before `backdrop-filter`. The build keeps only the last of the pair, and the wrong order silently removes the blur behind the top bar and dialogs.
- Visitors must never receive private records. The public balance card hides average asking and sale prices when there are too few records.
- Buyers never receive the farmer behind a lot, or another buyer's quotes.
- Farmers see open buyer requests (`wanted` in `/portal/state`) without the buyer, the target price or the request code. The code is left out on purpose: a farmer with a quote could match it to the buyer. Keep it that way in `local.js` too.
- The demo clock is fixed at 15 Dec 2026, 10:00 IST, in both `portal.js` (`NOW`, `TODAY`) and `apps/api/.env` (`DEMO_NOW`).
- BRD figures must hold after a reset: Pimpali red onion is 18 q supply and 42 q demand today. `npm run smoke` checks this.
- Running the API against a copy of the database on another port avoids resetting data someone is using.
- The API keeps idle connections open for 75 s (`apps/api/src/main.ts`). Node's 5 s default caused occasional failed requests through the web proxy.

## Still simulated

- Login codes (always 123456, no SMS)
- APMC prices (sample rates, some set near reported December 2026 levels, the rest estimated)
- Photos (preview only, never uploaded)
- Alerts to farmers and buyers (none are sent)
- Offline mode (a switch, not real offline support)
- People, buyers, quantities and registration counts are fictional

## Next tasks

Nothing here has been started.

- Have someone local confirm these villages and their crops, which were not verified online: Baripada, Narayangaon, Narsobawadi, Shirpur Jain, Dhapewada, Dabhadi, Adyal, Mendha (Lekha), Khandale
- BRD flows with no screen yet: farmer sign-up, buyer application form, farmer request to correct a sale, report filters and file download, revoking a role, editing the crop and market mapping, links that keep the chosen filters
- Real services: SMS provider, APMC feed, photo storage and scanning, notifications
- Idea waiting for the project owner: a farmer accepts a quote before recording the sale
- Launch: hosting, PostgreSQL, backups, stronger staff login, security, load and accessibility testing

## Change log

Newest first.

- 29 Dec 2026: farmers see "Buyers are looking for" on List produce: open buyer requests from all villages, own village first, with village and crop filters. **List this produce** fills in crop and day, and appears only for the farmer's own village. New `wanted` list in `/portal/state` for farmers only, same in `local.js`. Six new checks in `scripts/api-test.mjs`.
- 29 Dec 2026: videos and subtitle files (`*.mp4`, `*.mov`, `*.webm`, `*.srt`, `*.vtt`) are git-ignored. The Marathi walkthrough video is kept only on the owner's computer, in `docs/`.
- 29 Dec 2026: easier workflow, same look and same server rules. Offers is in the phone menu with a count; farmers see a "quotes are waiting" bar and Listed, Quote received, Sold on each lot; a sale opens with the full quoted quantity; Send quote works on every lot and adds the buyer's request when there is none (`sendQuote` posts `/requests`, then `/offers`); open lots can be filtered by village and crop, and the rate starts at the asking or market price; GP desk has "To do today" and asks before rejecting a buyer or hiding a lot; a "How it works" card per role; plainer wording. Added `docs/walkthrough.md`.
- 28 Dec 2026: the APK now builds, on Windows too: `npm run apk` failed there on file paths and shell-only commands, so the steps moved to `apps/mobile/scripts/build.mjs`. Every role was tested on the screens packed in the APK, in a phone-size browser. Not yet installed on a real phone. The app no longer freezes at start on incomplete saved data.
- 28 Dec 2026: frontend break test in a real browser (all roles, screens, both languages, phone width). Fixed: Reset demo took 15 to 30 s and now takes about 4 s with a message (the seed inserts in small batches, same data); full lots such as 1.1 q were refused when quoting or selling (compare with `kgOf()`, never `q*100`); the sale form opened with 5 q even on smaller quotes; signing in stayed stuck after another tab changed user; bad saved settings froze the page on "Loading demo"; blank or past expiry times and invalid drafts were accepted; a blank withdraw reason failed; negative seller costs counted as income; no message when the server is down at start.
- 28 Dec 2026: closing a buyer request, withdrawing a quote and declining a quote now ask "Are you sure?" first. Closing a request also says how many linked quotes will close with it. Reuse `ask()` in `portal.js` for other confirmations.
- 28 Dec 2026: GP desk shows "Waiting for another operator" instead of Approve and Reject on applications the signed-in operator submitted. The rule itself is unchanged.
- 28 Dec 2026: applied the calm sage design from the demo video to the web app: flat charts, Plus Jakarta Sans, shorter lists with "Show all", newest records first. Removed the 3D motion script. API and business rules unchanged.
- 16 Dec 2026: everything now lives on `main` of the new shivar-platform repository. Extra branches removed.
- 16 Dec 2026: the Android app became standalone: demo data and rules run on the phone. Fonts are now bundled instead of loaded from Google. APK still not built, waiting for approval to install the Android tools.
- 16 Dec 2026: added the Capacitor Android project with app icon, splash and server address screen. The APK itself is not built yet: the Mac had no JDK or Android SDK.
- 16 Dec 2026: full system test (API, all roles on screen, negative, monkey, server down). Fixed: server errors on invalid dates, expiry times, unknown feeds and audit cursors; no 500 q limit on buyer requests or lot edits; blank reason accepted for a role grant; occasional failed request after an idle pause. Added `scripts/api-test.mjs`.
- 16 Dec 2026: added the standing rule above and this change log.
- 16 Dec 2026: card buttons moved into one row at the bottom of each card. Disconnect feed became a small power button.
- 16 Dec 2026: buttons restyled as modern light glass with a 12px radius. Glass blur restored across the app.
- 16 Dec 2026: forms aligned, cursor glow reduced, profile cards zoom on hover, dropdown arrows fixed.
- 16 Dec 2026: Village balance card shows lots, requests, sales, a 7-day chart, price check and other crops.
- 16 Dec 2026: demo data expanded to 30 villages, 27 markets and 23 crops.
- 16 Dec 2026: approved design restored on the real backend.
