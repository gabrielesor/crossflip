# CROSSFLIP — WILD HORSE III
## The Intelligent Teacher

### 1. Mission

Evolve CrossFlip into a complete, polished and entertaining product that combines gaming with an intelligently designed learning experience.

This is the third autonomous development assignment and the final one-shot of today's MIMO experiment.

All previously established mandatory requirements remain in force unless explicitly superseded.

### 2. Navigation and Language Accessibility

Correct the following usability issues identified by the product owner:

- Introduce a clearly recognizable Home button, accessible from every game mode.
- Restore a permanently accessible language selector.
- Use a recognizable globe icon accompanied by the invariant English label **Language**.
- Display every available language using its native name.
- Ensure that users can recover their preferred language even after accidentally selecting a completely unfamiliar language.
- Preserve gameplay and progress when navigating or changing languages.

Explicitly test language recovery from Chinese and Korean to Italian and English.

### 3. Three Game Modes

Provide three clearly separated game modes:

- **Free Play:** unrestricted selection of grid size and difficulty.
- **Daily Challenge:** preserve the existing daily challenge experience.
- **Challenging:** an intelligently structured journey from absolute beginner to expert.

The name **Challenging** is mandatory. Do not present this experience as a conventional tutorial.

Preserve the conceptual independence of game mode, grid size, difficulty and visual theme.

### 4. The Intelligent Teacher Principle

A great teacher is distinguished not only by knowledge but also by the ability to determine the correct sequence in which knowledge should be presented.

Apply this principle to CrossFlip.

The Challenging mode must embody a deliberately designed pedagogical progression.

Each exercise must prepare the player for subsequent exercises by introducing, reinforcing or combining relevant concepts.

Do not merely generate increasingly difficult random puzzles.

Design a coherent curriculum that teaches players how to reason about CrossFlip.

### 5. Learning Boundaries

#### Mandatory starting point

Preserve the introductory puzzle already appreciated by the product owner:

- Grid: 3×3.
- Difficulty: Easy.
- Solution: exactly one move.

The first experience must provide immediate understanding and gratification.

#### Final learning objective

The product owner suggests 5×5 Hard as the potential endpoint.

Autonomously evaluate whether 6×6 or another configuration would provide meaningful additional intellectual value.

Avoid confusing larger grids, longer execution times and repetitive operations with genuine intellectual difficulty.

Determine and document the optimal final learning objective.

### 6. Curriculum Design

Autonomously determine the optimal number of exercises.

There is no mandatory number of steps. Select the number according to educational effectiveness and entertainment value.

The curriculum must:

- Follow a fixed, reproducible progression.
- Introduce concepts in an appropriate pedagogical order.
- Increase difficulty gradually.
- Avoid unnecessary repetition and abrupt difficulty jumps.
- Provide contextual explanations when useful.
- Introduce increasingly sophisticated reasoning strategies.
- Encourage independent problem-solving.
- Remain entertaining throughout.

Every puzzle must be mathematically validated and solvable.

Hints should progressively support understanding rather than immediately reveal solutions.

The intelligence of the teacher should reside in the curriculum design and application behavior. Do not introduce runtime AI services or unnecessary infrastructure.

### 7. Mastery Tiers

Organize the Challenging journey into four or five mastery tiers.

Create humorous, memorable and visually distinctive identities representing progression from absolute beginner to genius.

Illustrative examples:

- Curious Rookie
- Puzzle Apprentice
- Pattern Detective
- Grid Master
- CrossFlip Genius

These names are suggestions only.

Exercise your creative freedom. Humor should be playful, slightly irreverent and never offensive or humiliating.

Introduce meaningful visual rewards and achievements at important milestones.

Make the player feel that intellectual progress has been earned.

### 8. Universal Victory Celebration

This requirement applies to **all game modes**, not exclusively Challenging.

Every successfully completed puzzle must trigger an immediately recognizable, satisfying visual celebration.

Possible creative directions include:

- Confetti explosions.
- Animated fountains of particles.
- Celebratory illustrations.
- Theme-specific animations.
- Playful congratulatory messages.

Exercise your artistic judgment.

The celebration must:

- Clearly communicate success.
- Provide immediate emotional gratification.
- Be visually polished and entertaining.
- Respect the selected visual theme.
- Work on mobile and desktop.
- Respect reduced-motion accessibility preferences.
- Never obstruct or unnecessarily delay the next interaction.

Distinguish ordinary puzzle victories from major mastery achievements, with more memorable celebrations for significant milestones.

### 9. Learning Progress and Persistence

Automatically preserve the player's progress using existing local browser storage mechanisms.

The player must be able to close the browser or installed PWA, return later and resume the journey without additional configuration.

Preserve:

- Completed exercises.
- Current exercise and relevant unfinished gameplay.
- Mastery tier.
- Earned achievements.
- Overall curriculum progress.

Allow completed exercises to be revisited.

Provide an optional curriculum reset with explicit confirmation.

Do not require registration, authentication, cloud synchronization or backend infrastructure.

Handle cleared or unavailable browser storage gracefully.

Preserve progress across application updates.

### 10. User Experience and Visual Design

Make Challenging a first-class product experience.

Design an attractive visual representation of the player's journey, including:

- Current position.
- Completed exercises.
- Upcoming milestones.
- Mastery tiers.
- Earned achievements.
- Overall progress.
- A prominent continuation action.

Maintain all five existing visual themes, including Unicorn.

Integrate navigation, gameplay, celebrations and educational progression into a coherent visual experience.

Preserve accessibility, responsive design and offline functionality.

### 11. Internationalization

Maintain complete support for all six existing languages:

- English
- Italian
- Spanish
- Slovenian
- Chinese
- Korean

Translate all new educational content, achievements, congratulatory messages and navigation elements.

Ensure that humor remains culturally appropriate.

Preserve the universal language recovery mechanism.

### 12. Autonomous Quality Assurance

Design and execute comprehensive verification covering:

- Homepage navigation.
- Language selection and recovery.
- All three game modes.
- Every Challenging exercise.
- Mathematical solvability.
- Curriculum progression.
- Educational explanations and hints.
- Mastery tiers and achievements.
- Victory celebrations in all game modes.
- Progress persistence and restoration.
- All five visual themes.
- All six languages.
- Mobile and desktop layouts.
- Accessibility.
- Offline functionality.
- Backward compatibility.
- Automatic application updates.

Perform an automated end-to-end traversal of the entire Challenging curriculum.

Inspect actual rendered screenshots wherever practical.

Distinguish mathematically verified puzzle difficulty from educational effectiveness, which ultimately requires human validation.

Never fabricate test results.

### 13. Production Delivery

Complete the entire development lifecycle autonomously:

1. Inspect the current implementation.
2. Design the curriculum and product evolution.
3. Implement all requirements.
4. Execute functional, mathematical and visual verification.
5. Correct discovered defects.
6. Commit and push changes.
7. Deploy the new release.
8. Verify the actual production application.
9. Verify automatic upgrades and data preservation.
10. Publish the final stable release.

Preserve the permanent production URL:

https://gabrielesor.github.io/crossflip/

Do not stop at local implementation.

### 14. MIMO — Experiment and Knowledge Preservation

This release concludes the first complete Wild Horse product development experiment of the day.

Preserve structured evidence of the entire experiment, including all three autonomous development assignments.

Document:

- Original product objectives.
- Evolution of requirements.
- Product owner feedback.
- Human architectural and governance interventions.
- Autonomous decisions made by Codex.
- Curriculum design and pedagogical rationale.
- Mathematical difficulty analysis.
- Visual design evolution.
- Defects discovered and corrected.
- Functional and visual verification.
- Release and deployment history.
- Known limitations.
- Available execution times and measurable resource consumption.

Clearly distinguish human decisions from autonomous agent decisions.

Preserve original prompts where available.

Do not invent missing historical evidence, timing information or metrics.

Prepare a final versioned ZIP handoff package suitable for independent technical review and future analysis of the MIMO experiment.

Exclude credentials and secrets.

### 15. Definition of Done

The assignment is complete only when the public production application provides:

- Reliable homepage navigation.
- Universally accessible language selection.
- Three distinct game modes.
- A complete Challenging curriculum.
- A one-move introductory puzzle.
- A justified final learning objective.
- Four or five entertaining mastery tiers.
- Satisfying victory celebrations across all game modes.
- Automatic learning progress persistence.
- Complete internationalization.
- Verified backward compatibility.
- Complete MIMO documentation.
- A final versioned handoff package.

### 16. Final Handoff

Provide a concise final report containing:

- Public production URL.
- Final release version.
- Overall acceptance status.
- Curriculum structure and rationale.
- Number of exercises.
- Mastery tiers.
- Maximum difficulty and justification.
- Verification results.
- Known limitations.
- MIMO documentation locations.
- Final handoff ZIP location.
- Evidence available for evaluating the complete Wild Horse experiment.

Exercise your autonomy as a software engineer, architect, game designer, artist and teacher.

Do not merely teach the player how to play CrossFlip.

Teach the player how to think about CrossFlip.

**Wild Horse III — Begin autonomous execution now.**
