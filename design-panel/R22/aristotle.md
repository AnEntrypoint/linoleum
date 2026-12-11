# Critic: Aristotle (anchor), round R22

Observed:
- site/index.html: line 148 (.status clamps to two lines), line 155 (.import-queue max-height 45%), line 156 (queue-list fade), line 1669 (targetDur test), line 1750 (shortened-scene status), lines 2070-2079 (bc-row, bc-ticks), lines 324, 332, 880, 920 (named statuses).
- m52 phone-08-overlay-tracks-b-c.png, phone-06-trim-panel-open.png, phone-02-import-second-dropped-while-modal-open.png, phone-12-export-done.png; desktop-08-overlay-tracks-b-c.png, desktop-12-export-done.png.
- phone-results.json and desktop-results.json: ffprobe 33.289871 against 33.35 (-0.060 s), 33.168738 against 33.19 (-0.021 s); no page errors.
- design-panel/evidence/M50: 1280-partial-2s-monitor.png, 390-partial-0s-monitor.png, lanes captures.

Findings:
F1 [praise] R21 F1, F2, F3 hold: no overlay control leaves the pane at 390 or 1280; both exports are inside 0.1 s by ffprobe.
F2 [praise] R21 F5 resolved: no lanes fade, "More below" cue (phone-08); queue stops above the monitor (phone-02); Trim cue (phone-06); per-clip rows and ticks (phone-08, desktop-08); undo and redo name the clip.
F3 [defect, blocking] Item 6 is not visible at 390. phone-12 clamps the status to two lines ("Shortened to hold the edit length:..."); the names survive only in a hover title. A run that cut 0.87 s from a street scene is silent on the phone. Line 1669 also reports "by 0.00 s" for scenes (desktop-12 lists three).
F4 [defect, non-blocking] Item 7 does not show the overlay: both monitor captures show the same kitchen.webm frame as Main, and the lane captures show a 4 s overlap bar, not the 16 s clip.
F5 [claim] R21 F6 stays open: no removal render in m52; lines 880 and 920 rest on the M50 probe alone.
F6 [claim] The queue fade (line 156) dims the last 20 px of the waiting list, the dimming item 1 removed from the lanes; unmeasured with four names.

Verdict: OBJECT. Blocking: F3 (item 6 naming not visible at 390; zero-length entries listed).

Requested change:
- At 390, show the shortened-scene list in full, and skip entries under 0.005 s at line 1669.
- Add a removal render; for item 7, use a Main scene from a different source so the overlay pixel can be seen.
- Remove the queue fade or measure it with four names.
