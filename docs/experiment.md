# Wild Horse experiment record

The original goal was a public, globally accessible, self-contained puzzle that a player could learn quickly. The permanent link, six languages, offline PWA, MIT distribution, no registration, no advertising and no backend were requirements across the experiment.

| Assignment | Product-owner direction | Codex implementation decisions and evidence |
| --- | --- | --- |
| [I](mission.md) | Build and publish the 5×5 product end to end. Preserve knowledge and prove a live upgrade. | Used vanilla browser modules with static GitHub Pages and Actions. Implemented the cross bitmask and exact row solver. Released 1.0.0, 1.1.0 and 1.1.1, with live upgrade evidence in the [1.1.1 snapshot](https://github.com/gabrielesor/crossflip/blob/v1.1.1/docs/verification.md). |
| [II](wild-horse-ii.md) | The initial Easy experience was too demanding. The visual identity fell short, and Daily belonged in a separate mode. Required independent settings, four grid sizes, five themes and a beginner board. | Chose exact move bands and a one-tap 3×3 starter. Added the five theme palettes, original Unicorn art, historical records and a shared 4×4 Medium Daily. Deployed 2.0.0 and verified 1.1.1 migration. [2.0 evidence](https://github.com/gabrielesor/crossflip/blob/v2.0.0/docs/verification.md) |
| [III](wild-horse-iii.md) | Add Home, make language recovery always available, preserve the successful introductory puzzle and teach a deliberate sequence of concepts. Required Challenging, mastery tiers, celebrations and a final experiment package. Suggested a 5×5 Hard endpoint and delegated its evaluation. | Designed 15 fixed exercises and five mastery tiers, a three-stage hint and a nine-tap 5×5 endpoint. Added a launch screen, sticky navigation, themed win/milestone states and backwards-compatible learning saves. [Curriculum](curriculum.md) and [verification](verification.md) |

## Human governance and autonomous work

The owner created and authorized the single GitHub repository, supplied the environment file outside the checkout and required exclusive use of its project token. During the initial read-only preflight, the owner pointed out the nested checkout. During assignment III, the owner replenished the workspace credits after the interface implementation was interrupted and asked Codex to resume. These were human environment or product decisions. Designs, solver calibration, curriculum sequencing, test suites, fixes, credentials-safe publishing and the choice of release versions were Codex decisions. Design implementation and independent review used Codex agents under the same available provider.

The prompts are preserved above. The original prompt's private local paths are generalized. The verification pages preserve the historical test findings and release evidence. Documented defects include ambiguity about neighbors, the dev server failing to serve the worker, transient contrast on theme switches, and cramped tier labels. Wider responsive checks and actual published app upgrades complemented unit tests.

## Measurable evidence and availability

| Recorded milestone | Evidence |
| --- | --- |
| First app commit | `48f4211`, 2026-12-31 10:44:56 CET |
| 1.1.1 app commit | `0422e83`, 2026-12-31 10:51:36 CET |
| 2.0.0 app commit | `33fca85`, 2026-12-31 11:24:23 CET |
| 2.0.0 evidence commit | `de9f04f`, 2026-12-31 11:26:11 CET |
| 3.0.0 app commit | `4b7df09`, 2026-12-31 11:51:39 CET |
| Deploy execution and timestamps | Linked workflow runs in [verification](verification.md) are the record for individual Actions runs. |
| Verification volume | Assignment I tested 1,000 generated boards, II and III each tested 2,400. III also verifies 15 authored exercises and traverses all of them in three browser profiles. |

Commit times are timestamps from Git, which include work and waiting on either side. They do not measure active development duration. The recorded GitHub run start-to-last-update intervals were 31 s for 1.0.0, 39 s for 1.1.0, 23 s for 1.1.1, 52 s for 2.0.0 and 42 s for 3.0.0. The 3.0.0 payload has 17 browser-visible files totaling 131,824 bytes uncompressed. These figures measure deployment and artifact size. No consolidated agent token counts, interruption lengths, monetary cost, energy use or total execution duration were captured. The credits interruption establishes no consumption figure. The release asset, test counts, workflow records and production screenshots provide measurable artifacts. Human learning outcomes and physical-device installation remain unmeasured.
