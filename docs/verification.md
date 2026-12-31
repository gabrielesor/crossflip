# Acceptance evidence

[Production application](https://gabrielesor.github.io/crossflip/)

| Requirement | Evidence |
| --- | --- |
| Rules and immediate play | The opening sentence explicitly names the four directions and the goal. The first 5×5 puzzle is ready without a login or setup. Design and keyboard walkthroughs inspected the rendered application. |
| Mechanics, solvability and progression | Five Node suites cover cross boundaries, repeated moves, a first-puzzle solution, 1,000 deterministic generated boards across all difficulty modes, daily rollover, storage and translations. Browser checks cover flipping, undo, hints, win, scoring, reset and a fresh puzzle. |
| Internationalization | Browser runs checked the six selectors and root language, detected Italian, fell back to English from French, and retained a manual Slovenian selection. Node checks cover every message and interpolation field. |
| Responsive design and accessibility | Production desktop and mobile automation checks layout, target size, keyboard use and the help dialog. Chromium axe checks cover WCAG 2.0 and 2.1 A/AA rule sets. Independent design evaluation checked three widths and the language layouts at 320px. |
| Manifest and app installability | The asset audit checks relative scope, stable identity, launch path, standalone display, icon dimensions and maskable icon. Chromium checks installability through CDP using fresh regular profiles. WebKit and Android-shaped Chromium profiles check installation guidance. |
| Offline play | Verified offline reload and gameplay on both production versions using service workers. The newer app completed the original game after a further offline reload. |
| Stable URL and deployment | GitHub Pages serves the specified HTTPS path. Production files matched all 13 audited browser-visible files byte for byte. |
| Automatic updates and player data | Two browser contexts opened 1.0.0 while it was still live and received 1.1.0 through GitHub Pages. First context checked waiting behavior, the in-app reload, intact tiles, a saved move count, Slovenian preference, a best score of 3, stable manifest identity, old-cache cleanup and offline win. Second context cycled normal connectivity, detected the new worker through the app’s online handler, then activated it by closing the old client. Chinese and the ongoing move were retained. The 1.1.0 to 1.1.1 upgrade was also verified on the live site, including waiting, saved state, cache cleanup and an offline win. No reinstall was performed. |
| License and credential protections | MIT license included. The app uses system fonts and original icons. Staged data and all public files were checked against the actual token without printing it. The offline/site audit validates deployable filenames and scans for credential signatures. |
| MIMO and maintenance | Mission, design decisions, acceptance evidence and release history are versioned in the repository. |

## Production deployment history

| Version | Commit | Workflow | Release verification |
| --- | --- | --- | --- |
| 1.0.0 | `48f421167f30bfac4206378daff1ca7161924274` | [Successful push deployment](https://github.com/gabrielesor/crossflip/actions/runs/52942066774) | HTTP 200, active worker, offline reload and gameplay. |
| 1.1.0 | `5778fb00d82c3376c661e2e14d5740a7049722c3` | [Successful push deployment](https://github.com/gabrielesor/crossflip/actions/runs/52942312109) | HTTP 200, updated instructions and actual two-context upgrade. |
| 1.1.1 | `0422e838130551d64f80cdfe1587e9239f3e8917` | [Successful push deployment](https://github.com/gabrielesor/crossflip/actions/runs/52942984475) | HTTP 200, three-platform browser suite passed locally and in production, live upgrade from 1.1.0 passed. |

## Reproduce the checks

Run `node --test` and `node scripts/audit.mjs`. For browser checks, install Playwright and axe into a temporary directory, install the Playwright WebKit browser, and make Google Chrome available locally.

```sh
tool_dir="$(mktemp -d)"
npm install --prefix "$tool_dir" playwright@1.66.1 @axe-core/playwright@4.14.1
"$tool_dir/node_modules/.bin/playwright" install webkit
CROSSFLIP_BROWSER_TOOLS="$tool_dir" node scripts/browser-check.mjs https://gabrielesor.github.io/crossflip/ 1.1.1
```

For a live upgrade rehearsal, open the older production version in two fresh browser profiles before deploying a new shell version. Wait for the worker to control both profiles. Make and save moves, a score and a language choice. Reload once offline. Restore connectivity and check that the new worker waits while the old game is open. Apply it in one profile with the update button and close all old tabs in the other profile. Verify the served version, prior player data, the stable manifest identity, and successful offline play. Use the same public path and browser profile across the upgrade.

## Defects and limits

- The initial localized one-line rules used an ambiguous word for neighbors. Version 1.1.0 explicitly names above, below, left and right in all six languages.
- The checkout was in a nested directory. Git pushes and release checks used the actual checkout. Pages was configured to use GitHub Actions. Default-branch push runs published the application.
- The local preview initially returned HTTP 404 for service-worker JavaScript. Version 1.1.1 adds JavaScript serving to the preview so the full PWA suite runs locally.
- Mobile verification used browser emulation and a real macOS WebKit build. Physical iOS and Android home-screen installation and OS-level behavior are unverified. Automated accessibility scans and keyboard testing do not guarantee conformance for every device or assistive technology. A timed study with first-time players was outside the test run.
