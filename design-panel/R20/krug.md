# Critic: Krug (anchor), round R20

Observed:
- m49-phone: phone-08, phone-12, phone-results.json (15 steps; ovf 0, under44 0, tiny 0, offRightCount 0; pageErrors none; trackRows 64/106/106). m49-desktop: desktop-05b, 08, desktop-results.json (same zeros).
- I re-ran the R19 not-played probe on site/index.html at 390, 360 and 1280 (scratchpad r20/run.sh; r20/lanes-390.png, lanes-360-full.png, lanes-390-full.png).

Findings:
1. [praise] R19 F3 resolved. Every button of both chips lies inside the pane: 390 px pane, Remove right edge 365; 360 pane, 348; 1280 pane, 708 (pane 960). Pane scrollWidth equals clientWidth at all three. "Remove" reads whole in lanes-390.png.
2. [praise] R19 F1 holds: data-more 1 at 390 and 360, 0 at 1280.
3. [defect, non-blocking] R19 F2 still open. At 390 the pane holds 336 px in 237; at 360, 384 in 166. Overlay 2 is off-screen in phone-08, and at 360 Overlay 1's Remove is below the fold (lanes-360-full.png). Only the fade says so.
4. [defect, non-blocking] The not-played chip wraps raggedly at 390: Leave out starts at x 186, Remove sits alone at x 106 on line 2.
5. [praise] R19 F4 holds: desktop-05b shows Scene 1 first.
6. [praise] R19 F5 holds: phone file 33.308 s against edit 33.352 (-0.044); desktop 33.163 against 33.192 (-0.030). Status lines say so. No run breaks 0.1 s.
7. [praise] Status line now reads "Copied to Overlay 2 as clip 1" (phone-08).

Verdict: ACCEPT (no blocking item)

Requested change:
- Optional: scroll the lanes pane to the newest chip row, or tighten chips so Overlay 1 fits at 360.
