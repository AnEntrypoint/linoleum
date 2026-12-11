# Critic: Krug (anchor), round R23

Observed:
- m53-phone-23 phone-05a, 06, 08, 09, 10, 12, phone-results.json; m53-desktop-23 desktop-08, 12, desktop-results.json (15 steps each: ovf 0, under44 0, tiny 0, offRightCount 0; statusScrollW equals statusClientW at 366 and 1256). evidence/M50 1280-partial-0s/2s monitor and lanes, 390-partial-2s. index.html lines 73, 291, 1561, 1759.
- ffprobe: phone 33.321 s vs edit 33.352 (-0.031); desktop 33.128 vs 33.192 (-0.064).

Findings:
1. [praise] R22 F5 blocker resolved: phone-12 status is two whole lines, no clamp, ends on the length line and names scene 4 (kitchen.webm).
2. [praise] R22 F1 to F3 hold: phone-08 and phone-06 "More below"; phone-09 and 10 name the clip.
3. [praise] R22 F4: exports inside 0.1 s (-0.031, -0.064; M51 twenty runs -0.079 to -0.017).
4. [defect, non-blocking] Cut floor 0.005 s, not the 0.05 s asked: desktop-12 says "7 shortened ... by 0.01 s" and card 3 carries "Cut 0.01 s at export", under one frame. cutNote is cleared only at export start (1561), so it stays after an edit.
5. [defect, non-blocking] R22 F6 not resolved: in phone-12 and desktop-12 crops the row number "1" still sits on the white playhead at 0 s, left stroke lost. z-index 1 (line 73) lifts the text over a line the row does not hide.
6. [claim] R22 F7: phone-05a shows the queue folded; the 45% cap with several rows is not rendered.
7. [claim] R22 F8: 1280 monitor 0 s and 2 s are still the same Main frames; lanes span full width, so the overlay draw is unproven by image. The 360 status (672 px) is computed, not rendered; the phone card tag is not rendered.

Verdict: ACCEPT (no blocking item)

Requested change:
- Set the cut floor to 0.05 s; clear cutNote on any edit.
- Give .bc-row a left padding of 6 px so the number clears the playhead.
