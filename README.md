# CrossFlip

[Play CrossFlip](https://gabrielesor.github.io/crossflip/)

Tap a tile to flip it and its neighbors directly above, below, left and right. Turn every light off in as few moves as you can. Choose Easy, Medium, Hard, or a shared daily puzzle that changes at midnight UTC. Undo, replay, and hints are available. The app speaks English, Italian, Spanish, Slovenian, Simplified Chinese, and Korean.

CrossFlip runs in the browser. Install it from the browser when supported, or play directly from the link. Once the service worker has cached the app, the game works offline. Your chosen language, puzzle progress and best scores stay in that browser's local storage.

## Development

Use Node.js 20 or later. Run `node scripts/serve.mjs`, then open `http://127.0.0.1:4173/crossflip/`. Run `node --test` and `node scripts/audit.mjs` to validate a change. The deployed directory is `site/`.

- [Mission](docs/mission.md)
- [Design, architecture and maintenance](docs/architecture.md)
- [Acceptance and release evidence](docs/verification.md)
- [Release history](CHANGELOG.md)

Original code, design and icons are under the [MIT License](LICENSE). The app uses system fonts and has no third-party runtime assets or libraries.
