# Architecture and maintenance

The production app is plain HTML, CSS, and browser modules. GitHub Pages serves the files in `site/`. A GitHub Actions workflow runs tests, audits the artifact and publishes that directory from main when the app, tooling, tests or workflow change. The app uses local storage and requires no account, analytics, backend or external assets. Deployment tooling uses GitHub-maintained Actions, and Node.js and Python are development conveniences.

## Puzzles and interface

The 25 tiles fit in one integer bitmask. Every generated board starts with all lights off and applies legal moves. Enumerating all 32 first-row move patterns and clearing the rows below finds the shortest solution. Easy targets 2–3 moves, Medium 4–6, Hard 7–9, and Daily 6–9. Daily generation uses a date-seeded random sequence and is shared by everyone. This makes generation and scoring testable without simulating the interface.

The game presents the board immediately, with one sentence of rules and optional help. Amber fill and a solid center distinguish lit cells from dim cells with a ring. The board supports keyboard and pointer input. Language preference is browser-detected with an English fallback, and an explicit choice takes priority. Chinese uses Simplified Chinese.

Saved state includes the current puzzle per mode, the move list and up to 100 puzzle scores. Browser storage failures leave the current page playable. There is no cross-device synchronization. The 5,000-move cap protects local storage in unusually long sessions. Undo or Reset can continue play.

## Release and rollback

1. Bump the same version in `site/version.mjs` and `site/sw.js` for every deployed app-shell change, including rollbacks. Keep the precache list and public artifact allowlist current.
2. Run `node --test` and `node scripts/audit.mjs`. Verify local browser behavior using the project subpath.
3. Publish through the Pages workflow from `main`. Verify the served version and online/offline behavior using a fresh browser, and rehearse the upgrade with a profile that already has the previous worker.
4. Keep stable tags and the release history. Roll back by publishing the previously working contents with a fresh version.

The installation registers a service worker with a cache name scoped by URL and release. A new worker precaches all files before waiting. A player can apply it from the update control. It also activates after the older clients close. A waiting worker leaves an open puzzle playable. The activation event cleans up obsolete CrossFlip caches. The manifest identity, scope, and local-storage schema key must stay stable. Preserve saved-data migrations if the schema changes. The worker checks for new code when an online page becomes visible and periodically during use.

Never stage the environment file. The deploy workflow uploads the explicit site directory, and its audit checks filenames and credential patterns. Do not copy credential-bearing request headers or shell traces into reports.
