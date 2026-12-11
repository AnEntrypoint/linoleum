# Critic: Aristotle (anchor), round R21

Observed:
- phone-08-overlay-tracks-b-c.png (390 px): Overlay 1 chip row (Leave out, up, down, Remove) inside the pane, rightmost edge about 365 px. The Overlay 2 label and its chip sit under the fade (site/index.html line 65). No 360 px render this round; the M48 probe reports 310 px.
- desktop-08-overlay-tracks-b-c.png (1280 px): both overlay chip rows whole; pane-foot note (site/index.html line 2298) reads "Overlay clips play over Main scenes of their own source."
- design-panel/evidence/M47/lanes-overlay-390-scrolled.png: "1 not played" chip with Remove wrapped inside the pane.
- Renders, both viewports: step 08 "Copied to Overlay 2 as clip 1" (line 865); step 09 "Undid the last change." (line 289); step 10 "Redid the last change." (line 297). Removal status (line 881) is in the diff; no render in this set shows it.
- Export, step 12: phone "File is 0:33.29 long; the edit is 0:33.35" (deviation -0.05 to -0.07 s from rounding); desktop "0:33.16 ... 0:33.19" (-0.02 to -0.04 s). The result JSON has no ffprobe value, so these are status figures at 0.01 s resolution. Both inside 0.1 s.

Findings:
F1 [praise] R20 F1 holds. No overlay control leaves the pane at 390 (phone-08) or 1280 (desktop-08); the not-played chip wraps (M47 capture).
F2 [praise] R20 F2 holds. Both viewports are inside 0.1 s; the phone reading is the nearest to the bound this round and still inside. No measured run breaks the criterion.
F3 [praise] R20 F3 holds: the pane-foot note (line 2298) is on screen in desktop-08.
F4 [praise] R20 F4 resolved: the scrolled capture is filed at design-panel/evidence/M47/lanes-overlay-390-scrolled.png and committed in 129e8d2.
F5 [defect, non-blocking] R20 F5 is still open. In phone-08 the Overlay 2 label and chip sit under the fade (line 65), so the live row reads as dimmed until the pane is scrolled. M48 deferred it as a layout change. Not blocking: the controls are reachable by scrolling and the fade is a cue.
F6 [claim] R20 F6 holds with a gap: undo, redo and copy statuses are in the renders, but the removal status (line 881) has no screenshot in this set. Not blocking.

Verdict: ACCEPT. No blocking item. R21 is quiet on this seat.

Requested change:
- Shorten the fade (line 65) or cap the lanes rows so the Overlay 2 row clears it at 390 and 360; otherwise record the fade as a chosen cue.
- Add a removal render to the next set so line 881 has a screenshot.
- Record the phone export as the status-derived band (-0.07 to -0.05 s), since the render JSON carries no ffprobe value.
