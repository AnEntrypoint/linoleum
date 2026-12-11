# Critic: Krug (anchor), round R22

Observed:
- m52-phone phone-05a, 05b, 06, 08, 09, 12, phone-results.json; m52-desktop desktop-05a, 08, 12, desktop-results.json (15 steps each: ovf 0, under44 0, tiny 0, offRight 0). evidence/M50 390-partial-2s-lanes.png, 1280-partial-0s-lanes.png. index.html line 148 (.status clamp), 1750.
- ffprobe: phone 33.290 s vs edit 33.352 (-0.062); desktop 33.169 vs 33.192 (-0.023).

Findings:
1. [praise] R21 F5 resolved (item 1). phone-08/09: no fade, "More below" line; Overlay 2 reached by scroll.
2. [praise] Item 3: phone-06 shows "More below" under the half-cut In row.
3. [praise] Item 5: phone-09 "Undid adding Overlay 2 clip 1 (kitchen.webm)."; redo likewise. R21 F2 holds.
4. [praise] Item 6: exports inside 0.1 s on both viewports.
5. [defect, non-blocking] Item 6 wording: phone-12 clamps the status to two lines ("Shortened to hold the edit length:..."), so the named scenes are unreadable at 390. Nine scenes listed at 0.00 to 0.01 s are noise. Hide under 0.05 s.
6. [defect, non-blocking] Item 4: the shared playhead at 0 s covers each row's clip number (desktop-08, phone-08 "1" cut) and crosses the button rows.
7. [claim] Item 2: renders show the queue folded (phone-05a); the 45% cap is M50 measurement only.
8. [claim] Item 7: monitor frames identical; only the lanes captures differ, and they show a full-width clip.

Verdict: ACCEPT (no blocking item)

Requested change:
- List only scenes shortened by 0.05 s or more; end the status on the file-length line.
- Clip the playhead to the bar area, off the control rows.
