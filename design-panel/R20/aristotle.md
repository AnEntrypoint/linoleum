# Critic: Aristotle (anchor), round R20

Observed:
- phone-08-overlay-tracks-b-c.png (m49 phone): Overlay 1 chip with Leave out, up, down and Remove inside the 390 px pane; the Overlay 2 label and its chip sit under the bottom fade (site/index.html line 65).
- desktop-08-overlay-tracks-b-c.png and desktop-12-export-done.png: "File is 0:33.16 long; the edit is 0:33.19, within 0.1 s."; header "TRIM · SCENE 1 OF 10" in view after export.
- phone-results.json step 12: ffprobe 33.307843 s against edit 0:33.35 (-0.044 s); desktop-results.json: 33.162621 s against 0:33.19 (-0.029 s); pageErrors empty in both.
- My probe (scratchpad aristotle-r20/chip-probe.js, chip-probe2.js) on a "not played" clip: highest button edge 358 px in a 390 px pane, 310 px in a 360 px pane, 708 px in a 960 px pane. Remove wraps onto a second line. Scrolled capture: aristotle-r20/out/scrolled-390.png. lanes-p360-360.png shows the wrapped row under the fade.
- Status lines: "Copied to Overlay 2 as clip 1", "Overlay 1 clip 1 left out", "Overlay 1 clip 1 put back", "Overlay 1 clip removed; 0 clips left on it".

Findings:
F1 [praise] R19 F5 (blocking) resolved. No overlay control leaves the pane at 390, 360 or 1280; Remove wraps instead of clipping.
F2 [praise] R19 F1 holds. Export lands inside 0.1 s on this build (-0.044 s phone, -0.029 s desktop). No measured run breaks the criterion.
F3 [praise] R19 F2 and F3 hold: the scene-pane note (line 2293) reads "Overlay clips play over Main scenes of their own source", and the silence note is visible in phone-05.
F4 [claim] R19 F4 is partly open. The scrolled lane now exists (scratchpad aristotle-r20/out/scrolled-390.png) but is not filed in design-panel/evidence; no M47 folder exists.
F5 [defect, non-blocking] R19 F6 is still open. The 28 px fade (line 65) dims the Overlay 2 label (phone-08) and the wrapped Remove at 360 until the pane is scrolled, so live controls read as disabled. At 390 and 360 the Overlay 2 chip row sits below the fold.
F6 [claim] The M47 status lines exist as recorded (see Observed).

Verdict: ACCEPT. No blocking item. R19 F5 is resolved; F5 above is a non-blocking defect.

Requested change:
- File scrolled-390.png into design-panel/evidence/M47.
- Keep the fade off actionable controls (line 65), or size it to stay clear of the chip rows.
- Record the R20 export figures (phone -0.044 s, desktop -0.029 s) beside the M47 range.
