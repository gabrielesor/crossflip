# Acceptance evidence

[Production application](https://gabrielesor.github.io/crossflip/) · [Wild Horse II brief](wild-horse-ii.md)

## 2.0.0 acceptance

| Requirement | Evidence |
| --- | --- |
| Four independent dimensions | Browser tests exercised the distinct mode, size, difficulty and theme controls. Daily setup preserved Free settings. Theme switching preserved board and moves. |
| 2×2 through 5×5 and three meaningful levels | Node generated and solved 2,400 puzzles across all 12 combinations. Independent exhaustive distance tables for 2×2, 3×3 and 4×4 matched the row-chase solver. Browser tests selected all 12 combinations in each platform profile. |
| Beginner experience | A clean profile starts at Light, Free Play, Easy and 3×3. The highlighted center tile wins in exactly one tap. The localized opening rules state the four directions and goal. |
| Five themes and visual quality | Light, Dark, Original, Unicorn and Terminal were exercised during active play. Desktop and mobile screenshots capture the production layouts. Unicorn art is original and cached for offline use. The theme colors change immediately to avoid intermediate low contrast. |
| Daily Challenge | Separate mode with a localized 4×4 Medium specification and dated puzzle. The three browser profiles got the same board. The node suite covers versioned history and preserving an in-progress game at UTC rollover. |
| Responsive and accessible | Chromium desktop and 320 px Android emulation returned zero axe WCAG A/AA violations for all themes. WebKit exercised iPhone dimensions. Retested keyboard, dialogs, reduced motion and focus. Measured normal-motion tile glyph contrast was at least 5.99:1. |
| Six languages | Browser exercised all six locales, automatic Italian detection, English fallback from French and a saved Slovenian override. Node checked message coverage and interpolation fields. |
| Offline and installability | Verified controlled service-worker reload, offline play and offline Unicorn art. Chromium returned no CDP installability errors and device profiles displayed platform-specific install guidance. The manifest is byte-identical to 1.1.1. |
| User data and migration | See the production upgrade evidence below. Unit tests cover migration, preserving the legacy backup, best-score merge and distinct Daily identities. |
| Repository, license and privacy | MIT license retained. GitHub Actions deploys the static site. The asset audit verifies the public inventory, offline precache, manifest, and credential patterns. |

### Visual evidence

[First screen at 320 px](evidence/2.0.0/starter.jpg) · [Light](evidence/2.0.0/desktop-light.jpg) · [Dark](evidence/2.0.0/desktop-dark.jpg) · [Original](evidence/2.0.0/desktop-original.jpg) · [Unicorn](evidence/2.0.0/desktop-unicorn.jpg) · [Terminal](evidence/2.0.0/desktop-terminal.jpg) · [Daily](evidence/2.0.0/desktop-daily.jpg) · [Android Unicorn](evidence/2.0.0/android-unicorn.jpg) · [iPhone Unicorn](evidence/2.0.0/ios-unicorn.jpg)

Independent design evaluation inspected desktop, tablet and mobile views, the win state, Daily and Records, and all six languages at 320 px. It suggested putting the beginner cue where it is visible on a short phone. The board now highlights the center tile. A separate QA run also found a brief contrast dip during theme changes. Animation now applies to movement and depth while theme colors switch together.

### Live upgrade from 1.1.1

Two fresh browsers loaded production 1.1.1 before deployment. Both detected 2.0.0 through normal online events while their older client was still open.

- The first profile used the in-app update control. It kept the Slovenian preference, a two-move 5×5 Free game with a three-move score, and the saved 5×5 Daily with its own best score. Both scores appeared in Records. The manifest identity was stable, the old cache was removed and the version 1 storage payload remained intact. The browser switched to Unicorn, reloaded offline and finished both saved games.
- The second profile closed the old client and reopened CrossFlip. The new version activated without using the update control. The Korean preference and the medium 5×5 game with one saved move survived.
- No reinstallation was used. All 14 browser-visible production files matched the audited local app byte for byte and did not contain the token.

## Production deployment history

| Version | Commit | Workflow | Release verification |
| --- | --- | --- | --- |
| 1.0.0 | `48f421167f30bfac4206378daff1ca7161924274` | [Successful push deployment](https://github.com/gabrielesor/crossflip/actions/runs/52942066774) | HTTP 200, active worker, offline reload and gameplay. |
| 1.1.0 | `5778fb00d82c3376c661e2e14d5740a7049722c3` | [Successful push deployment](https://github.com/gabrielesor/crossflip/actions/runs/52942312109) | HTTP 200, updated instructions and actual two-context upgrade. |
| 1.1.1 | `0422e838130551d64f80cdfe1587e9239f3e8917` | [Successful push deployment](https://github.com/gabrielesor/crossflip/actions/runs/52942984475) | HTTP 200, three-platform browser suite passed locally and in production, live upgrade from 1.1.0 passed. |
| 2.0.0 | `33fca85e3e1fe514582b354d5df22efb32e2f4f7` | [Successful push deployment](https://github.com/gabrielesor/crossflip/actions/runs/52947581123) | HTTP 200, local and production browser QA, two independently verified 1.1.1 migrations. |

## Reproduce the checks

Run `node --test` and `node scripts/audit.mjs`. For browser checks, install Playwright and axe into a temporary directory, install the Playwright WebKit browser, and make Google Chrome available locally.

```sh
tool_dir="$(mktemp -d)"
npm install --prefix "$tool_dir" playwright@1.66.1 @axe-core/playwright@4.14.1
"$tool_dir/node_modules/.bin/playwright" install webkit
CROSSFLIP_BROWSER_TOOLS="$tool_dir" node scripts/browser-check.mjs https://gabrielesor.github.io/crossflip/ 2.0.0
```

For a live upgrade rehearsal, open the older production version in two fresh browser profiles before deploying a new shell version. Wait for the worker to control both profiles. Make and save moves, a score and a language choice. Reload once offline. Restore connectivity and check that the new worker waits while the old game is open. Apply it in one profile with the update button and close all old tabs in the other profile. Verify the served version, prior player data, the stable manifest identity, and successful offline play. Use the same public path and browser profile across the upgrade.

## Earlier defects and current limits

- The initial localized one-line rules used an ambiguous word for neighbors. Version 1.1.0 explicitly names above, below, left and right in all six languages.
- The checkout was in a nested directory. Git pushes and release checks used the actual checkout. Pages was configured to use GitHub Actions. Default-branch push runs published the application.
- The local preview initially returned HTTP 404 for service-worker JavaScript. Version 1.1.1 adds JavaScript serving to the preview so the full PWA suite runs locally.
- Mobile verification used browser emulation and a real macOS WebKit build. Physical iOS and Android home-screen installation and OS-level behavior are unverified. Automated accessibility scans and keyboard testing do not guarantee conformance for every device or assistive technology. A timed study with first-time players was outside the test run.


## Historical 1.x acceptance

Evidence for the original 5×5 release, the 1.0.0 to 1.1.0 upgrade and the 1.1.0 to 1.1.1 upgrade remains in the [1.1.1 verification snapshot](https://github.com/gabrielesor/crossflip/blob/v1.1.1/docs/verification.md).
