# Critic: Cairo (anchor), round R21

Observed:
- Fresh renders m50-phone-20261211163128 (phone-04, -05, -08, -09, -12) and m50-desktop-20261211163128 (desktop-05, -08, -09, -12); both results files list pageErrors [].
- ffprobe: phone linear-edit.webm 33.2923 s against the status edit 0:33.35; desktop 33.1582 s against 0:33.19.
- site/index.html:65 (lanes fade), 289 and 297 (undo and redo status), 881 (removeScene status), 2011 (not played count), 2031 (chip note).
- design-panel/evidence/M47 holds only lanes-overlay-390-scrolled.png.

Findings:
F1 [praise] R20 F12 resolved in its stale-status form: after undo, phone-09 and desktop-09 read "Undid the last change." and the copy line is gone. Redo and removal also set a line (index.html:297, 881).
F2 [defect] Non-blocking, R20 F12 naming open: neither undo nor removal says which clip became "not played" (index.html:881 reads "Scene removed from the stack."). Only the track label count (index.html:2011) shows it.
F3 [defect] Non-blocking, R20 F11 open: at 390 (phone-08) the Overlay 2 chip row and its controls sit below the fold, and the "Overlay 2" label falls under the 28 px fade (index.html:65). M48 defers this as a layout change; no new cue exists.
F4 [defect] Non-blocking, R20 F6 open: no partly covered clip is captured at 0 s or 2 s, in m50 or in design-panel/evidence/M47.
F5 [praise] R20 F4 holds: overlay buttons sit inside the pane (phone-08 Remove ends at 365 of 390 px; desktop-08 all inside). The unplaced state is not in m50, so this rests on the M47 and M48 probe.
F6 [claim] Export inside 0.1 s on both runs: phone -0.058 s, desktop -0.032 s. The status line matches each file to 0.01 s.

Verdict: ACCEPT. Blocking items: none.

Requested change:
1. Name the clip that became "not played" in the removal and undo status (index.html:881, 289) (F2).
2. Give the overlay rows a visible cue or a shorter row at 390 and 360 (F3).
3. Capture a partly covered clip at 0 s and 2 s, and the unplaced state at 390 and 1280 (F4, F5).
