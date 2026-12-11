# Critic: Holmes (anchor), round R28

Observed:
- site/index.html:149 (.status, -webkit-line-clamp: 2), :1892-1893 (tie phrase), :222 (filter 104 px at 719 px and under), :349 (Planned cut), :2847 and :2879 (queue scroller; cue outside it), :2871 (closed "What the modes do"), :2969-2970 and :1671 (overlay muted, gain 0).
- Renders: m66-layout w390 and w360 two-files-scrolled-end; m68-phone and m68-phone360 phone-02b and phone-00/01; m66-desktop-load steps 12c to 13x.
- Probe (page CSS, 336 px and 366 px boxes; font calibrated: 351 px probe against 350.5 px in the 390 render): scratchpad/r0/r28/probe-tie2.js.

Findings:
F1 [praise] R27 F1, F4, F7 hold: overlay copies muted (:2969-2970, :1671); inputs at 16 px.
F2 [claim] R27 F2 met on desktop only: under four busy CPUs the cut notes show through 13x. Phone cut tags are unmeasured; the 390 and 360 runs stop at 12c.
F3 [praise] R27 F3 resolved: the last file name shows at scroll end at 390 and 360.
F4 [defect, blocking] The 360 export status clips on a tie. "(tie: scene N)" makes the status 644 px on one line (probe), which wraps to three lines in the 336 px box; .status clamps to two (:149), hiding the phrase. At 390 it fits. M57's "fits" compared one-line width with two-line capacity; statusScrollW cannot see vertical clipping. R27 F6's forced-tie render is absent.
F5 [defect] The filter placeholder reads "Filter scer" at 390 and 360 (:222). Cosmetic.
F6 [claim] M58 cites "Holmes F4" for the sound-off cue; holmes.md F4 is praise.
F7 [claim] The commit title says cut tags are "measured"; the figures are planned cuts (:349).
F8 [praise] Twenty-export band (m67): zero page errors; desktop -0.060 to -0.018 s, phone -0.048 to -0.018 s.

Verdict: OBJECT. Blocking: F4.

Requested change:
- F4: capture a forced tie at 360 px; let the export status use three lines or shorten the phrase so it fits two; check it with a height probe, not statusScrollW.
- F2: run the cut-tag steps on the phone at 390 and 360 under load.
- F5: widen the filter at 719 px and below, or shorten the placeholder.
- F7: say "planned" in the commit title.
