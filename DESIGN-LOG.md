
## Decision Record, M4 (BREAK for drag-only trimming). Written before the move.

Move M4: The trim pane gets its own controls. Set in and Set out take the parked preview position. Nudge −0.1 s and +0.1 s for each point. The trim header names the scene's place in the stack. The handles are centred on the trim point again (a regression from M3, found by reading the handle style against the 44 px width). The drag and the existing Reset trim, Preview clip and fit controls stay. Depends on: M3 (44 px targets are set).
Anchors: Rule WCAG 2.2 Contrast and Perceivability (2.5.8 target size, 3.3.2 labels and instructions); Rule Ten Principles of Good Design (one control for one action, labelled); Critic Krug (first use: the only way to trim is a drag, and a drag on a 280 px track has about 40 ms per pixel); Critic Holmes and Critic Mace (fine control with a finger); Breaker Making and Breaking the Grid (the trim panel becomes a column of set points and nudges, not a strip only); dotted counterpoint Complexity and Contradiction, "less is a bore answers" Less Is More (the drag stays, buttons are added beside it).
Intent: a trim can be made without dragging: park the preview at the point and press Set in or Set out, or nudge the point by a tenth of a second. A drag still works.
Formal argument: Claim: drag-only trimming is too coarse and too imprecise for touch. Grounds: the trim track is about 280 px on a phone for a scene of several seconds; M3 measured the handle at 44 px but the drag precision depends on the track width, not on the hit area. Also the M3 change moved the visible bar 17 px right of the trim point, which the M4 measurement must catch. Warrant: set points and 0.1 s nudges give the same precision at any width, and each is a 44 px labelled button.
Alternatives rejected: (a) arrow keys only: deferred to M8, where the keyboard map is built; arrows alone do nothing for a phone user. (b) typed timecodes in input fields: rejected for now, typing on a phone is slow and the field would need its own parsing rules; the nudges cover the need. (c) removing the drag: rejected, the drag is a shipped capability and the owner asked for it to stay.
Consequence: the trim pane gets taller, so it scrolls on a phone. The Set buttons are disabled when the preview is not parked on this scene's source.
Fence: the in and out values stay in the pane; history still captures every change through render; a nudge keeps in at or after the scene start, out at or before its end, and at least 0.05 s apart.
Frontier effect: closes F8 (trim precision on touch) and F9 (handle centring). Opens: measure the handle centre against the in point at 390 and 1280; check that a nudge is undone by Undo.
Mode field: Advanced pole: frame-scale trimming by nudges and set points, with the drag kept. Acceptable pole: every trim action is a labelled 44 px button and each point's value is readable as text.

## Measurement after M4 (commit recorded below)

Same harness at 390 x 844 and 1280 x 800, 15 states, check_floor.py, and two probes (probe-trim.js at 1280 and probe-phone-trim.js at 390).

| Figure | After M3 (65ccd7d) | After M4 |
|---|---|---|
| Trim handle centre against the trim point (desktop probe) | handle box 5 px left of the point centre; visible bar 17 px right of the point at 390 (M3 regression) | centre equals the range edge: 974 and 1267 px (desktop), 13 and 377 px (phone) |
| Nudge +0.1 s on the in point | not available | in 0:00.0 to 0:00.1; duration 3.5 to 3.4 s; handle moves with it |
| Undo after a nudge | not available | restores in 0:00.0 and duration 3.5 s |
| Set in / Set out | not available | present as 44 px buttons; enabled when the preview is parked on the scene's source |
| Trim header | "Trim Scene" | "Trim · Scene 1 of 4" |
| Phone trim tab, monitor height | 32vh (the trim pane had 276 px) | 22vh on the trim tab only (the trim pane has 360 px); Set in, Set out and the nudges are on screen and reachable after the track |
| Targets under 44 px in the trim pane (phone) | not measured | 0 (every visible button and handle in the pane is at least 44 px) |
| Targets under 44 px, both sizes, 15 states | 0 | 0 |
| Sideways overflow, both sizes | 0 | 0 |
| Export with three sources | 34.0 s (phone) | 34.3 s (phone), 34.2 s (desktop) |
| Mobile Floor, initial state, 360 / 390 / 430 | 11 of 12 | 11 of 12; the failing row is contrast, n = 2 |
| Page errors | none | none |

Harness gap found: the phone state 06 of measure-states.js is recorded with the Scenes tab still on screen, although the step calls tabTo('Trim'). The phone trim pane is therefore measured by probe-phone-trim.js, not by the harness, until the harness step is fixed (open).

Frontier after M4: F8 CLOSED (trim precision by set points and nudges). F9 CLOSED (handle centring, regression from M3 fixed). Open: the harness phone trim state (harness gap, not a UI defect); lane targets (M5).
