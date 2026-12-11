# Critic: Mace (anchor), round R20

Observed:
- site/index.html:65 (lanes fade, vertical only), :70 (.bc-clips), :72 (.bc-clip flex-wrap, max-width 100%), :2006 ("not played"), :2026-2027 (chip buttons), :812, :825, :833 (overlay status lines).
- Fresh renders m49: phone-05, phone-08, phone-12 (390 x 844); desktop-08, desktop-12 (1280 x 800); phone-results.json, desktop-results.json.
- My probes on the current build (harness probe-r19-overflow.js, overlay and waiting modes): scratchpad r20/r19-ov-390/lanes.png, r20/r19-ov-360/lanes.png, r20/r19-ov-1280/lanes.png, r20/r19-wait-360/statusbar.png.

Findings:
F1 [praise] R19 F4 (blocking) resolved. With one "not played" clip: Remove ends at x 365 in a 390 pane and x 220 in a 360 pane; pane scrollWidth equals clientWidth at both. All 8 chip buttons sit inside the pane at 390, 360 and 1280. lanes.png (390) shows Remove wrapping onto its own line.
F2 [praise] R19 F1 and F2 hold. phone-05: silence card active and in view, status "3 speech and 2 silence sections". Export: phone-12 0:33.31 against 0:33.35 (-0.04 s); desktop-12 0:33.16 against 0:33.19 (-0.03 s). No run breaks 0.1 s.
F3 [praise] R19 F3 holds: three waiting names are two unclipped lines at 360 and one line at 390. Four names not re-run.
F4 [claim] R19 F5 still open, deferred. At 390 the Overlay 2 chip sits below the fold (pane content 336 px in 237 px; last chip bottom 806 against pane bottom 717). At 360 the pane shows 166 px of 384 px, so the not-played Remove needs a pane scroll; the fade and scroll reach it. Not blocking.
F5 [claim] R19 F6 unmet. M47 records no concurrent desktop+phone export pair and does not list it as deferred. Not blocking; the request stays open.

Verdict: ACCEPT. No finding is a blocking defect. R19 F4 is resolved.

Requested change:
- Record the concurrent desktop+phone export pair on this build, or mark it deferred in DESIGN-LOG (R19 F6).
- Optional, not a condition of ACCEPT: a scroll cue or a taller lanes pane at 360 for the chip rows (F4).
