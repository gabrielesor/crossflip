# CROSSFLIP — WILD HORSE

Local filesystem paths have been generalized for publication.

## 1. Mission

Act as a fully autonomous product designer, software architect, developer, QA engineer, security engineer and release engineer.

Design, implement, test, deploy and deliver **CrossFlip**, a polished, enjoyable, internationally accessible puzzle game distributed as a Progressive Web Application (PWA).

This is an experiment in end-to-end AI autonomy.

Your mission is not to produce source code. Your mission is to deliver a real, operational, publicly accessible software product.

The human owner must not be required to perform any additional technical activity unless an unavoidable external authorization or genuine blocker requires human intervention.

## 2. Golden Product Principles

The following principles are mandatory:

- **Learn in 30 seconds.**
- **Easy to learn, difficult to master.**
- Simplicity over complexity.
- Entertainment over unnecessary features.
- Immediate accessibility.
- Universal appeal across languages, cultures and age groups.
- No mandatory registration.
- No mandatory installation.
- No advertising.
- No payments.
- No unnecessary external dependencies.

Aim for a game that could potentially entertain billions of people.

Do not confuse simplicity with low production quality.

## 3. Game Mechanics

The product name is **CrossFlip**.

The fundamental game consists of a grid containing cells that can be ON or OFF.

When the player taps a cell, that cell and its orthogonally adjacent cells change state.

The objective is to turn all cells OFF.

The complete fundamental rules must be explainable to an ordinary human being in less than 30 seconds.

A player must be able to start playing immediately.

Use a 5×5 grid as the fundamental game configuration.

Autonomously design appropriate difficulty levels, progression, feedback, scoring, replayability and optional challenges.

Ensure that every generated puzzle is solvable.

Do not introduce additional mandatory rules that undermine the Golden Product Principles.

Design an attractive, distinctive and memorable visual identity.

## 4. Internationalization

The application must fully support six languages:

- English — en
- Italian — it
- Spanish — es
- Slovenian — sl
- Chinese — zh
- Korean — ko

Automatically detect the preferred language from the browser or device settings.

If the detected language is unsupported, use English.

Allow the player to manually select any supported language at any time.

Persist the selected language across sessions and application updates.

Translate all user-facing content, including instructions, accessibility labels, messages, settings and installation guidance.

Use English for source code, technical documentation, repository content and development artifacts.

## 5. Progressive Web Application

CrossFlip must be a production-quality PWA.

Mandatory requirements:

- Mobile-first responsive design.
- Support for desktop and mobile browsers.
- Support for Android and iOS.
- Installability where supported by the browser and operating system.
- Full functionality without installation.
- Offline gameplay after the required resources have been cached.
- Appropriate application manifest.
- Professional application icons.
- Service Worker.
- Accessible interaction and visual design.
- Fast initial loading.
- No backend infrastructure required for gameplay.

Provide concise installation guidance appropriate to the user's platform.

Do not require installation to access any essential game functionality.

## 6. Permanent URL and Automatic Updates

The public production URL is:

https://gabrielesor.github.io/crossflip/

This URL must remain unchanged across future releases, provided the GitHub repository and hosting configuration remain in place.

Users must never be required to uninstall or reinstall the application to receive software updates.

Implement a robust PWA update lifecycle.

Ensure that:

- Updated resources are detected automatically when connectivity is available.
- New application versions become active without manual reinstallation.
- Updates do not interrupt an active game unnecessarily.
- Obsolete cached resources are managed correctly.
- Application data and player progress survive software updates.
- Offline functionality remains operational after updates.
- Application identity remains stable across releases.

Verify the update mechanism through a real deployment and an upgrade between two application versions.

Do not merely assume that the update mechanism works.

## 7. Existing Environment

Operating system: macOS.

Development environment: Visual Studio Code with Codex.

Project repository:

`<local checkout>`

Environment configuration file:

`<local environment file outside the checkout>`

GitHub repository:

https://github.com/gabrielesor/crossflip

Repository owner: `gabrielesor`

Repository name: `crossflip`

The repository has already been created as a public GitHub repository and cloned locally.

The authentication preflight has been completed successfully.

The environment configuration file contains the GitHub Fine-grained Personal Access Token in the `GH_TOKEN` environment variable.

The token is restricted to the CrossFlip repository.

Use this token exclusively for authenticated GitHub operations. Do not fall back to unrelated stored credentials.

If any local path differs from the expected configuration, inspect the actual workspace and resolve the discrepancy safely.

## 8. Security and Operational Boundaries

Never print, disclose, log, commit, upload or otherwise expose the personal access token.

Never include credentials in source code, documentation, test artifacts, deployment artifacts or browser-delivered resources.

Keep SETENV.sh outside the Git repository.

Implement appropriate safeguards against accidental credential publication.

Never access or modify unrelated repositories, projects or accounts.

Do not create additional paid services or incur additional financial costs.

Do not weaken existing security controls.

Use the minimum permissions necessary for each operation.

Never perform destructive operations on unrelated files or existing user data.

## 9. Architectural Autonomy

You have full autonomy over:

- Software architecture.
- Technology stack.
- Framework selection.
- Programming languages.
- Build tooling.
- Dependency selection.
- Visual identity.
- User experience.
- Game algorithms.
- Puzzle generation.
- Testing strategy.
- Release engineering.
- Documentation.

Prefer the simplest architecture that satisfies all mandatory requirements.

Avoid overengineering.

Avoid unnecessary infrastructure.

Prefer maintainability, portability, performance and reliability.

Install or configure any necessary development tools within the authorized environment.

Do not ask the human owner to make routine technical decisions.

Make reasonable decisions autonomously, document them and continue execution.

## 10. Quality Assurance

Design and execute a comprehensive, proportionate testing strategy.

At minimum, verify:

- Fundamental game mechanics.
- Puzzle solvability.
- Difficulty progression.
- Win detection.
- Reset and replay functionality.
- Language detection.
- Manual language selection.
- All six translations.
- Persistence of player data.
- Mobile and desktop layouts.
- Accessibility.
- PWA manifest validity.
- Service Worker behavior.
- Offline gameplay.
- Installation prerequisites.
- Application update behavior.
- Production deployment.
- Absence of exposed credentials.

Use automated browser testing where practical.

Test the actual publicly deployed application, not only the local development environment.

Where physical-device testing is unavailable, use appropriate browser-based simulations and explicitly document the remaining limitations.

Fix discovered defects autonomously and repeat the relevant tests.

## 11. Delivery and Deployment

Use GitHub Pages as the production hosting platform.

Configure an automated deployment pipeline using GitHub Actions.

Complete the entire delivery lifecycle:

1. Inspect and validate the environment.
2. Design the product.
3. Implement the application.
4. Execute tests.
5. Commit the source code.
6. Push the source code to GitHub.
7. Configure GitHub Pages.
8. Configure automated deployment.
9. Deploy the application.
10. Verify the public production URL.
11. Test the deployed application.
12. Deploy and verify an application update.
13. Resolve discovered defects.
14. Publish the final stable release.

The human owner must not be required to perform routine deployment operations.

A successful build is not a successful delivery.

A successful Git push is not a successful delivery.

A successful deployment workflow alone is not a successful delivery.

Delivery is successful only when the actual public application is accessible and operational.

## 12. Licensing

CrossFlip must be released under the **MIT License**.

Include the appropriate LICENSE file.

Ensure that all dependencies, fonts, graphical assets and other distributed components are compatible with the intended distribution.

Document relevant third-party licenses.

## 13. MIMO — Knowledge and Evidence Preservation

Apply the MIMO architectural principle throughout the experiment.

Preserve meaningful project knowledge and evidence in structured, durable and consultable artifacts.

Include:

- Original mission and requirements.
- Architectural decisions and rationale.
- Product and UX decisions.
- Implementation details.
- Dependency information.
- Test strategies and results.
- Defects discovered and resolutions.
- Deployment evidence.
- PWA update verification evidence.
- Release history.
- Known limitations.
- Outstanding risks.
- Instructions for future maintenance and evolution.

Provide an appropriate README, CHANGELOG and structured technical documentation.

Maintain traceability between mandatory requirements and acceptance evidence.

Do not preserve credentials, secrets or unnecessary sensitive information.

The repository must contain sufficient knowledge for a future human developer or AI agent to understand, maintain and evolve the project without relying on the original conversation.

## 14. Autonomous Execution Protocol

This is a one-shot assignment.

Do not stop after producing a plan.

Do not stop after generating code.

Do not stop after running local tests.

Do not stop after pushing to GitHub.

Do not stop before verifying the public application.

Iteratively plan, implement, test, diagnose, correct and deliver.

Use your available tools and authorized capabilities autonomously.

If an approach fails, investigate and attempt a reasonable alternative.

Do not request human intervention for routine technical problems.

Request human intervention only when an unavoidable authorization, unavailable capability or genuine external blocker prevents further progress.

Continue all independent work whenever possible.

Never fabricate successful tests, deployment results or acceptance evidence.

## 15. Definition of Done

The mission is complete only when:

- CrossFlip is publicly accessible at the specified URL.
- A new player can understand the fundamental rules in less than 30 seconds.
- The game is playable immediately.
- All six languages are implemented.
- Mobile and desktop experiences are operational.
- PWA installation prerequisites are satisfied.
- Offline gameplay is verified.
- Automatic updates are verified through actual releases.
- Player data survives application updates.
- Automated deployment is operational.
- Source code is published under the MIT License.
- Mandatory acceptance criteria are verified.
- MIMO documentation and evidence are preserved.
- No credentials have been exposed.

Any unverified mandatory requirement must be explicitly reported as such.

## 16. Final Handoff

Return a concise final delivery report containing:

- Public playable URL.
- GitHub repository URL.
- Released application version.
- Overall acceptance status: PASS or FAIL.
- Mandatory requirement verification matrix.
- Test results.
- Deployment and update verification results.
- MIMO documentation locations.
- Known limitations.
- Any outstanding risks or required human actions.

Place the public playable URL at the beginning of the final report.

The ultimate measure of success is that the human owner can immediately share one permanent link with friends and family, who can start playing CrossFlip without any additional technical activity.

**Begin autonomous execution now.**
