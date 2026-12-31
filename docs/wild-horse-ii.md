# CROSSFLIP — WILD HORSE II

## 1. Mission

Evolve the existing CrossFlip application, currently released as version 1.1.1, into a more attractive, entertaining, intuitive and accessible product.

This assignment follows the first successful autonomous delivery and incorporates feedback from the product owner's initial hands-on experience.

All original mandatory requirements remain in force, except where explicitly superseded by this assignment.

Continue operating autonomously, from product design through verified production deployment.

## 2. Four Independent Product Dimensions

Redesign the application around four conceptually independent dimensions:

- Grid Size
- Difficulty
- Theme
- Game Mode

Do not confuse these dimensions or combine conceptually different options into the same selector.

The interface must make their purpose immediately understandable, including to people unfamiliar with mobile games.

## 3. Grid Size

Introduce a configurable grid size.

The current fixed 5×5 matrix is no longer sufficient.

Support at least:

- 2×2
- 3×3
- 4×4
- 5×5

Autonomously evaluate whether additional sizes would improve the product without compromising usability.

Grid size must be independent of difficulty.

Adapt puzzle generation, solving algorithms, hints, scoring, responsive layouts and win detection accordingly.

Every generated puzzle must be solvable.

## 4. Difficulty

Maintain the existing three difficulty levels:

- Easy
- Medium
- Hard

Difficulty must be independently selectable for each supported grid size.

An Easy 3×3 puzzle must be easier than a Hard 3×3 puzzle, even though both use the same grid size.

Calibrate difficulty using meaningful measures of puzzle complexity rather than merely the number of illuminated cells or randomly applied moves.

Account for the mathematical limitations of smaller grids. Do not artificially misrepresent their difficulty.

The current Easy experience is considered too difficult for a first-time casual player.

Make Easy genuinely easy.

## 5. First-Time User Experience

A new player must encounter an extremely approachable puzzle.

The default configuration must be:

- Grid Size: 3×3, or 2×2 if demonstrably more appropriate.
- Difficulty: Easy.
- Game Mode: Free Play.
- Theme: A modern, attractive and welcoming theme.

The first puzzle should require very few moves and provide immediate satisfaction.

A new player should understand the fundamental mechanics and experience an initial success without frustration.

Preserve the original principle: the game must be explainable in less than 30 seconds.

## 6. Visual Identity and Themes

The existing graphical experience does not fully satisfy the product owner.

Perform a substantial visual redesign.

The application should feel modern, playful, polished, distinctive and entertaining.

Improve typography, visual hierarchy, colors, interaction feedback, animations, transitions and overall presentation.

Introduce exactly five selectable themes:

### Theme 1 — Light

A bright, modern, clean and welcoming visual experience.

### Theme 2 — Dark

A genuinely dark, sophisticated and visually comfortable experience.

### Theme 3 — Original

Preserve the existing CrossFlip visual identity as a selectable theme.

You may choose an appropriate name for it.

### Theme 4 — Unicorn

Create a playful, imaginative and visually distinctive theme named **Unicorn**.

At least one recognizable unicorn must be incorporated into the visual experience.

You have full creative freedom regarding its appearance, placement, background, illustrations, colors and animations.

### Theme 5 — Creative Freedom

Design an additional original theme of your own choosing.

Make it contemporary, memorable and visually distinct from the other four themes.

You have complete creative freedom over its identity and name.

### General Theme Requirements

All five themes must:

- Preserve gameplay functionality.
- Maintain accessibility and sufficient visual contrast.
- Work on mobile and desktop.
- Clearly distinguish ON and OFF cells.
- Provide satisfying interaction feedback.
- Respect reduced-motion preferences.
- Remain compatible with offline operation.

Changing themes must not reset or interrupt an active game.

Persist the selected theme across sessions and application updates.

Do not introduce licensing violations or unnecessary external dependencies.

## 7. Game Mode

Correct the conceptual inconsistency in the current interface, where Daily appears alongside difficulty levels.

Daily is not a difficulty level.

It is a separate game mode.

Introduce two clearly distinguishable game modes:

- Free Play
- Daily Challenge

Free Play must allow the player to independently select grid size and difficulty.

Daily Challenge must provide a reproducible daily puzzle experience.

Autonomously design how grid size and difficulty interact with the Daily Challenge while preserving the distinction between these concepts.

If the daily puzzle has a predefined size and difficulty, clearly communicate those parameters rather than silently overriding the player's selections.

Provide a short, immediately understandable explanation of the Daily Challenge.

Do not assume that every player is familiar with mobile gaming conventions.

## 8. User Interface Architecture

Present the four product dimensions through a coherent, intuitive interface.

Avoid overwhelming the player with configuration options.

The game itself must remain the primary focus.

Use progressive disclosure, settings panels or other appropriate interaction patterns where beneficial.

You have full autonomy over the interface architecture.

The result must be understandable without technical knowledge or previous gaming experience.

## 9. Backward Compatibility

CrossFlip is already publicly available.

Treat this assignment as the evolution of an existing production application, not the creation of an unrelated product.

Preserve:

- The permanent production URL.
- PWA application identity.
- Existing installations.
- Player preferences.
- Historical statistics and personal records.
- Saved games wherever technically compatible.
- Existing Daily Challenge history.
- Offline functionality.
- Automatic update functionality.

Design and test any necessary data migrations.

Ensure that statistics and records remain meaningful when different grid sizes and difficulty levels are introduced.

Never silently discard existing player data.

## 10. Internationalization

Maintain complete support for all six existing languages:

- English
- Italian
- Spanish
- Slovenian
- Chinese
- Korean

Translate all new user-facing content, settings, explanations, theme descriptions and accessibility labels.

Maintain automatic language detection, manual language selection and preference persistence.

All technical documentation and development artifacts must remain in English.

## 11. Autonomous Quality Assurance

Design and execute appropriate automated and manual verification procedures.

At minimum, verify:

- Every supported grid size.
- Every supported difficulty level.
- Puzzle solvability across all supported combinations.
- Genuine beginner accessibility.
- All five visual themes.
- Theme switching during active gameplay.
- Free Play and Daily Challenge behavior.
- Responsive layouts.
- Accessibility and visual contrast.
- All six languages.
- Offline operation.
- Persistence and data migration.
- Backward compatibility.
- Production deployment.
- Automatic upgrades from version 1.1.1.

Perform visual quality assurance using browser screenshots where practical.

Inspect the actual rendered application rather than relying exclusively on functional tests.

Correct discovered defects autonomously.

Never fabricate test results or claim that unperformed tests have passed.

## 12. Security and Licensing

Maintain all original security and licensing requirements.

Continue using the existing authorized GitHub environment.

Never expose credentials.

Do not introduce paid services, advertising, mandatory registration or unnecessary backend infrastructure.

Maintain the MIT License.

## 13. Production Delivery

Autonomously select an appropriate new release version.

Complete the entire development and delivery lifecycle:

1. Inspect the existing implementation.
2. Design the evolution.
3. Implement the changes.
4. Execute functional and visual tests.
5. Verify backward compatibility.
6. Commit and push the changes.
7. Deploy through GitHub Actions.
8. Verify the actual production application.
9. Verify the upgrade from the previous release.
10. Correct any discovered defects.
11. Publish the final stable release.

The permanent production URL remains:

https://gabrielesor.github.io/crossflip/

Existing users must receive the new version without reinstalling the application.

Do not stop at source code generation or local testing.

## 14. MIMO — Knowledge and Evidence Preservation

Continue applying the MIMO principle.

Preserve structured evidence of:

- Product owner feedback.
- New requirements.
- Architectural and design decisions.
- Difficulty calibration.
- Theme design decisions.
- Visual verification screenshots.
- Data migration strategy.
- Test results.
- Defects and resolutions.
- Deployment and upgrade verification.
- Known limitations.
- Release history.

Update all relevant existing documentation.

Maintain traceability between requirements, implementation and acceptance evidence.

Prepare a new versioned ZIP handoff package suitable for independent review by another AI agent or human architect.

Exclude all credentials and secrets.

## 15. Definition of Done

The assignment is complete only when the updated CrossFlip is publicly available and operational, with:

- Four clearly separated product dimensions.
- Configurable grid sizes.
- Three meaningful difficulty levels.
- A genuinely easy first-time experience.
- Five distinct visual themes, including Unicorn.
- A separate Daily Challenge mode.
- A substantially improved graphical experience.
- Complete internationalization.
- Preserved user data.
- Verified automatic updates.
- Updated MIMO documentation.
- A versioned handoff package.

Explicitly report any requirement that could not be independently verified.

## 16. Final Handoff

Provide a concise final report containing:

- Public playable URL.
- New release version.
- Overall acceptance status.
- Summary of implemented improvements.
- Requirement verification matrix.
- Functional and visual test results.
- Deployment and migration verification.
- MIMO documentation locations.
- Handoff ZIP file location.
- Known limitations and outstanding risks.

Do not ask the product owner to make routine technical or artistic decisions.

Exercise your creativity, architectural judgment and engineering capabilities autonomously.

Make CrossFlip not merely functional, but genuinely delightful.

**Wild Horse II — Begin autonomous execution now.**