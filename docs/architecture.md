# Architecture and maintenance

The production app is plain HTML, CSS and browser modules. GitHub Pages serves `site/`. GitHub Actions tests, audits and publishes the directory from main when the app, tooling, tests or workflow change. Gameplay requires no account, analytics, backend or external assets. Deployment uses GitHub-maintained Actions. Node.js and Python are development conveniences.

## Product decisions

The owner's feedback is recorded in [Wild Horse II](wild-horse-ii.md). The previous Easy board asked too much of a new player, Daily was grouped with difficulty and the visual identity fell short of the desired direction. The new one-tap 3×3 starter is centered so the four directions are visible. Free Play, grid size, difficulty and theme are separate controls. The board remains the focus. Free Play remembers each size and difficulty independently. Daily hides Free Play controls and displays its fixed 4×4 Medium specification without changing Free preferences.

The themes share a tactile board with a shape as well as a color for each state. Light uses indigo and warm yellow, Dark uses ink and mint, Original retrieves the parchment/plum/amber palette and serif branding, Unicorn introduces a lilac palette and an original generated mascot, and Terminal uses dark green and a console palette. Themes use local CSS and system fonts. The mascot WebP is a project-specific generated illustration. It is local and is cached with the shell. Reduced-motion styling and forced-color rules cover all palettes.

## Puzzle calibration

A board uses up to 25 bits. Tapping the corresponding cross uses XOR. To find the shortest solution, the solver enumerates all possible first-row choices. Every following move is forced by the state of the tile immediately above. For each size, all successful candidates are compared by the number of moves. A generated board is accepted only if its independently solved minimum matches the intended band. A deterministic fixed-count scan handles pathological random sequences. The 2×2, 3×3 and 4×4 solver is also cross-checked against exhaustive breadth-first distances.

| Grid | Easy | Medium | Hard |
| --- | --- | --- | --- |
| 2×2 | 1 | 2 | 3–4 |
| 3×3 | 1–2 | 3–4 | 5–7 |
| 4×4 | 1–2 | 3–4 | 5–7 |
| 5×5 | 1–2 | 4–6 | 7–9 |

Minimum moves are exact. They measure solution length, while unfamiliar patterns and board size can still affect human effort. The 2×2 maximum is four moves. No larger board was added, keeping 5×5 workable on small screens with generous targets. The Daily seed is namespaced and uses the UTC date. Preserve its configuration or version the seed intentionally when changing it. An in-progress Daily remains playable across midnight. The date and the control for today's puzzle remain visible.

## Player data and migration

The version 2 storage key is `crossflip:player:2`. It keeps locale, theme, selected mode, Free settings, one in-progress board per size and difficulty, Daily games keyed by date and version, and best scores. Free scores include size, difficulty and board. Daily scores include date, size and board. Legacy Daily scores preserve their old board keys separately, and the Records dialog labels dates only where the previous schema retained one.

On first launch with version 1 data, the game maps all compatible saved Free games to the equivalent 5×5 difficulty slots. It preserves the language and copies the full saved move sequences. It keeps the old Daily board with its original date and displays it as a legacy 5×5 challenge. Players can keep playing it or open the new 4×4 challenge. Earlier difficulty bands were different, so old saved puzzles are kept exactly. The version 1 record stays in storage as a backup. Repeated launches import improved legacy scores by taking the lower result and use modern saves for active games and preferences. Version 1 tabs left open after migration can still write their old key. Their historic scores merge on the next launch, while conflicting active boards remain in the legacy backup rather than overwriting modern progress.

Scores are local to the profile. A private or full browser store can prevent persistence, and the app reports that while staying playable. If a browser evicts site data or the player clears it, CrossFlip has no server copy. Undo or Reset can continue an unusually long game at the 5,000-move protection cap.

## Release and rollback

1. Bump the same version in `site/version.mjs` and `site/sw.js` for every changed shell, including rollbacks. Keep the precache list and public artifact inventory current.
2. Run `node --test`, `node scripts/audit.mjs` and the browser suite. Use the project subpath locally and in production.
3. Publish through the Pages workflow from `main`. Verify the served version and online/offline behavior in a fresh browser, then rehearse the upgrade with a profile that already has the previous worker.
4. Keep stable tags and the release history. Roll back by publishing the previously working contents with a fresh version.

The worker precaches a complete release before it waits, so an open puzzle stays playable. The update control applies the waiting release on request. Closing the old clients also allows activation. Activation cleans up old caches. The manifest identity, scope and legacy storage key remain stable and migrations cover schema changes. The app checks for updates on reconnection, on visibility changes and periodically while in use.

Never stage the environment file. The deploy workflow uploads the explicit site directory. The audit checks its inventory and credential patterns. Do not copy credential-bearing request headers or traces into reports.


## Home and the third mode

Home presents Free Play, Daily Challenge and Challenging without changing the saved boards. Home and the play view share a sticky native language selector with an English recovery label. Existing profiles resume play on upgrade. Fresh profiles see Home before a one-tap Free or Challenging starter. The theme remains a separate preference.

The [curriculum](curriculum.md) is immutable data in `site/curriculum.mjs`, and `site/learning.mjs` enforces sequential unlocks and validates move lists. The app persists a `learning` object and `screen` alongside the existing version 2 fields. Achievements derive from saved best completions, avoiding inconsistent state. Celebration is ephemeral and respects reduced motion. Update precaching includes every curriculum and language module.
