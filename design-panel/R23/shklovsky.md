# Critic: Shklovsky (anchor), round R23

Observed:
- Fresh renders m53: phone-12-export-done.png (390 x 844, status in two lines, full text to "by 0.05 s."); desktop-12-export-done.png (one line); phone-08, desktop-08 (Overlay 2 row, "More below"); phone-09, desktop-09 (undo status); desktop-08 Scene 3 card "Cut 0.01 s at export". Both results files: pageErrors none, overflow 0, under-44 0.
- /config/linoleum/site/index.html:149 (.status still -webkit-line-clamp:2), :1675 (cut threshold 0.005), :1758 (status names only the largest cut), :73 (.bc-row z-index 1).
- Width in Noto Sans 12 px (the render font): the kitchen.webm sentence wraps to two lines at 366 px; a 41-character phone name wraps to three lines, the third clipped by the clamp; at 336 px (360 floor) a 30-character name does the same.

Findings:
F1 [praise] R22 F1 holds: "Undid adding Overlay 2 clip 1 (kitchen.webm)." (phone-09, desktop-09).
F2 [praise] R22 F2 holds: lanes scroll under "More below" (phone-08, phone-09).
F3 [defect, blocking] The R22 item. Zero-length entries are gone (:1675) and the sample readout is complete at 390. But the clamp (:149) still hides the cut amount for realistic file names at 390 and 360. I rated this non-blocking in R22; the M51 fix keeps the clamp, so I now object.
F4 [defect, non-blocking] The status names one scene of seven; the rest are on their cards. Only desktop shows the card tag (desktop-08); m53 has no phone Scenes render.
F5 [claim] M51 says chip numbers are not covered. phone-08 zoom: the "1" at 0 s sits over the playhead, legible but weaker where grey crosses white.
F6 [claim, open] The M51 item-7 re-capture is not in design-panel/evidence/M51, which does not exist. No 5 s or 8 s capture, no 360 render, no two-clip track render.
F7 [praise] Export within 0.1 s on fresh renders: phone 33.32 s against 33.35 s, desktop 33.13 s against 33.19 s. M51 gives the largest cut as 0.03 s; the phone status says 0.05 s. Reconcile.

Verdict: OBJECT. Blocking: F3 (the two-line clamp hides the cut amount for realistic file names at 390 and 360).

Requested change:
1. Remove the two-line clamp on .status (index.html:149), or give the readout its own line, keeping the 70 px statusbar fitting with the waiting line shown.
2. Render 360 and 390 with a 41-character name and a 12-character name; read the status in full.
3. Capture the phone Scenes tab showing "Cut S s at export".
4. Store the M51 item-7 capture under design-panel/evidence/M51; add 5 s and 8 s captures and a two-clip track render.
5. Reconcile the 0.03 s and 0.05 s largest-cut figures.
