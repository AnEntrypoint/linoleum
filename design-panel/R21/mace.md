# Critic: Mace (anchor), round R21

Observed:
- site/index.html: the only change since R20 is commit 129e8d2, five JS lines: undo() L289 and redo() L297 set a status and render; removeScene L881. No CSS changed (lanes fade L65, .bc-clips rule unchanged).
- Probes on this build (scratchpad r21/: ov-390, ov-360, ov-1280, undo-1280, probe-remove-status.js, concurrent-pair, concurrent-pair2, concurrent-pair3): Remove buttons end at x 365 in a 390 pane, 220 in a 360 pane, 708 in a 960 pane; pane scrollWidth equals clientWidth. Lanes at 390: scrollH 336, clientH 237, last chip bottom 806 against pane bottom 717; at 360: scrollH 384, clientH 166.
- Renders m50: phone-05, phone-08, phone-09, phone-10, phone-12, desktop-08, desktop-09, desktop-12.
- Export: m50 phone 33.2923 s against edit 33.3524 (-0.060); desktop 33.1582 against 33.1920 (-0.034). Three concurrent desktop+phone pairs: phone -0.054, -0.086, -0.052; desktop -0.060, -0.015, -0.033.

Findings:
F1 [praise] R20 F1 (R19 F4) holds. With the not-played chip every Remove sits inside its pane at 390, 360 and 1280.
F2 [praise] Undo, redo and removal now state their result: "Undid the last change." with 0 overlay chips, "Redid the last change." with 1 (probe-undo), and removal goes from 4 to 3 scenes with "Scene removed from the stack." The stale copy line is gone.
F3 [claim] R20 F4 (R19 F5) is open and deferred. At 390 the Overlay 2 row is below the fold and its label is washed out under the fade in phone-08. At 360 the pane shows 166 of 384 px. The fade is the only cue. Not blocking; M48 records it as a layout change.
F4 [claim] R20 F3 (waiting names at 360) is not re-measured. The commit does not touch CSS, so M47 still stands.
F5 [claim] R20 F5 is recorded as deferred in M48 and now measured. All six concurrent exports are within 0.1 s, range -0.086 to -0.015 s. The sequential band is -0.061 to -0.022 s, so the concurrent band is wider and should be recorded as its own.
F6 [claim] "Undid the last change." does not name the change, so a user cannot tell which step was reverted. Not blocking.

Verdict: ACCEPT. No blocking defect. R20 F1 is resolved. R20 F4 is open and deferred, not blocking.

Requested change:
- Record the concurrent-pair band (six runs, -0.086 to -0.015 s) in DESIGN-LOG and AGENTS next to the sequential band.
- Optional: name the undone change in the undo status (F6); a scroll cue or taller lanes pane at 360 for the chip rows (F3).
