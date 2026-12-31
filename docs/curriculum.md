# Challenging curriculum

The 15 boards are authored and stable. Each tier ends in a mastery stamp, and an exercise unlocks its successor when solved. The curriculum teaches the local effect of a tap, cancellation, decomposition, row chasing, and comparison of viable opening patterns. The player can solve freely, replay completed exercises, and ask for help only when wanted.

| # | Tier | Grid | Minimum | Concept |
| --- | --- | --- | --- | --- |
| 1 | Button Rookie | 3×3 | 1 | Match the center cross on the familiar introduction. |
| 2 | Button Rookie | 3×3 | 1 | Identify the shortened edge cross. |
| 3 | Button Rookie | 3×3 | 1 | Recognize the smallest footprint at a corner. |
| 4 | Cross Collector | 3×3 | 2 | Account for the lights that two overlapping taps cancel. |
| 5 | Cross Collector | 3×3 | 2 | Break a board into independent crosses. |
| 6 | Cross Collector | 3×3 | 3 | Pick a set of taps before worrying about their order. |
| 7 | Row Detective | 4×4 | 3 | Clear a light using the tile immediately below it. |
| 8 | Row Detective | 4×4 | 4 | Plan several columns together and clear a row at a time. |
| 9 | Row Detective | 4×4 | 4 | Verify that two equally short solutions are possible. |
| 10 | Grid Whisperer | 4×4 | 5 | Choose the first row and deduce every later row. |
| 11 | Grid Whisperer | 5×5 | 5 | Transfer the strategy to a wider board at the same minimum. |
| 12 | Grid Whisperer | 5×5 | 6 | Use any lights in the bottom row to reject an opening. |
| 13 | Lights-Out Legend | 5×5 | 7 | Combine opening search and row chasing with deliberate taps. |
| 14 | Lights-Out Legend | 5×5 | 8 | Compare the costs of different successful routes. |
| 15 | Lights-Out Legend | 5×5 | 9 | Combine cancellation, row reasoning, final checks and Undo. |

A contextual observation accompanies each board. A hint request first gives a reasoning strategy for the current tier. A second request narrows the search to a row, and a third marks a tile from a shortest continuation. The hint sequence starts over when the board changes. The first exercise highlights the center as a deliberate onboarding exception.

## Difficulty and the stopping point

A tap is its own inverse, and the order of taps does not affect the resulting board. The shortest solution needs each chosen tile at most once. Enumerating possible first-row choices and forcing lower rows finds an exact global minimum. Unit tests compare every authored target with that calculation, verify the authored solution and verify two distinct shortest routes in exercise 9. The economy board has four solutions without repeated taps, at lengths 8, 10, 10 and 16. The finale has four, at lengths 9, 11, 15 and 17. The progression changes board size twice while holding its exact minimum steady. The other steps add at most one required tap.

The endpoint is 5×5 Hard with nine required taps. A 6×6 board adds no new rule or reasoning strategy to this journey, doubles first-row cases from 32 to 64 and extends the number of cells from 25 to 36. It would also require wider masks and tighter phone layouts. The final aim is to learn to choose an opening, chase rows and compare solutions on the existing board. The minimum-tap evidence measures the puzzle, while educational effectiveness and enjoyment need validation with players.

## Saving and revisiting

Stable exercise IDs identify the selected lesson, per-exercise moves and best completions. Completion count and the ordered mastery stamps are derived from completed exercises. Replaying a board resets its moves through the regular Reset action and preserves its best result and stamp. The separate journey reset requires confirmation and leaves Free Play and Daily data intact. The optional additions to the version 2 storage object preserve 2.0 data and work alongside the earlier 1.1 migration. Browser storage remains local to the device.
