# CrossFlip

[Play CrossFlip](https://gabrielesor.github.io/crossflip/)

Tap a tile to flip it and its neighbors directly above, below, left and right. Turn every light off in as few moves as you can. The first board in Free Play and Challenging is a one-move 3×3.

Free Play has four grid sizes and three independent difficulty settings. Daily Challenge has a shared 4×4 Medium puzzle for each UTC date. Challenging teaches reasoning through 15 authored exercises and five mastery tiers. Choose Light, Dark, Original, Unicorn or Terminal without interrupting your game. Use hints, undo, reset and the Records panel as needed. English, Italian, Spanish, Slovenian, Simplified Chinese and Korean are supported.

CrossFlip runs in the browser. Install it from a supported browser or play directly from the link. After the service worker caches the app, it works offline. Your language, theme, puzzles and records stay in that browser's local storage.

## Development

Use Node.js 20 or later. Run `node scripts/serve.mjs`, then open `http://127.0.0.1:4173/crossflip/`. Run `node --test` and `node scripts/audit.mjs` to validate changes. The deployed directory is `site/`.

- [Original mission](docs/mission.md) and [Wild Horse II brief](docs/wild-horse-ii.md) and [Wild Horse III brief](docs/wild-horse-iii.md)
- [Design, architecture and migration](docs/architecture.md)
- [Acceptance and release evidence](docs/verification.md)
- [Challenging curriculum](docs/curriculum.md) and [Wild Horse experiment record](docs/experiment.md)
- [Release history](CHANGELOG.md)

CrossFlip is distributed under the [MIT License](LICENSE). The app uses system fonts and project-specific artwork. It bundles no third-party runtime libraries.
