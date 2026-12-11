# Critic: Debord (anchor), round R12

Observed:
- phone-results.json step 12 and phone-12-export-done.png: "File is 0:33.48 long; the edit is 0:33.35" (downloaded file 33.484 s, +0.13 s). desktop-results.json step 12 and desktop-12-export-done.png: "0:33.19" for both (0.00 s).
- site/index.html:1598-1603 (holdLastFrame, wall clock); 1644-1645 (status, no tolerance).
- desktop-05, desktop-08, desktop-12 PNGs: first card's title cut above the stack top.
- site/index.html:1909-1926 (overlapsOnA, "not played" label); m32-overlap-1280 and m32-two-play-390 PNGs; m32-unplaced-390 PNG.
- Both results files: 15 of 15 states, zero overflow, zero under 44 px, zero tiny text, zero input under 16 px, empty pageErrors.

Findings:
F1 [praise]: R11 F1 holds in all 30 states.
F2 [defect, blocking]: R11 F2 (R10 F2, export within 0.1 s) is reopened. I accepted +0.06 and +0.09. The phone run is now +0.13 s, and the record marks F56 OPEN. The hold waits on the wall clock, so the residual follows machine timing (eleven runs, -0.003 to +0.13). Stop test S1 is not met.
F3 [defect, non-blocking]: R11 F4 persists. The first card's title is cut in desktop-05, -08 and -12; still deferred.
F4 [praise]: R11 F5 holds. At 1280, Overlay 1 starts at Main 2 and Overlay 2 at Main 3 (desktop-08).
F5 [defect, non-blocking]: R11 F6 is worse. The 0.13 s surplus shows as a plain mismatch with no tolerance.
F6 [praise]: R11 F3 (blocking) is resolved. overlapsOnA draws one segment per overlap, the playback rule. R11 F7/F8 are resolved: "1 not played" shows as text at 390.
F7 [claim, non-blocking]: In m32-overlap-1280 the playhead reads about 0.93 s of Main, while the burned-in frame reads source 2.68 s (0.68 s into the sequence). The record's 2.9 s and 2.65 s figures do not match the picture. Check before relying on the lane for timing.

Verdict: OBJECT. Blocking: F2 (export length outside the 0.1 s criterion on the phone run; F56 open).

Requested change:
- F2: tie the hold to media time or cap it, so file length follows trimmed lengths, not the wall clock. Then take five runs per viewport and record them against 0.1 s.
- F5: name the tolerance in code and show "matches" inside it.
- F3: keep the selected card's title in view after a stack scroll.
