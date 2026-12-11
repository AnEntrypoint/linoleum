# Critic: Debord (anchor), round R19

Observed:
- Fresh renders m48-phone-20261211160905 and m48-desktop-20261211160905 (phone-results.json, desktop-results.json): 15 of 15 steps each, zero overflow, under-44, tiny text, small inputs, page errors. desktop-05 reads "TRIM · SCENE 7 OF 9" with the silence card in view; phone-05 shows "No speech detected here" on it. phone-12 and desktop-12 read "within 0.1 s".
- ffprobe on the downloaded files: phone 33.298269 s against the 33.3524 s edit (-0.054 s); desktop 33.136460 s against 33.1920 s (-0.056 s).
- site/index.html:65 (lanes fade), 70-74 (.bc-clips, .bc-clip, .bc-clip button), 407 (EXPORT_DRAW_INTERVAL_MS), 1435 (active card scroll), 1696 (export status), 2016-2025 (overlay controls), 2314 (waiting line).
- Unplaced-clip probe (scratchpad harness/probe-m48-chip.js, not in the repo): at 390 the Overlay 1 chip spans x 106-405, its Remove button 349-405 in a 390 pane with overflow-x hidden (scrollWidth 406). At 360 only 349-360 is inside the pane. Captures: scratchpad r0/m49-chip/lanes-390-unplaced.png and lanes-360-unplaced.png; evidence/M45/lanes-overlay-390.png shows "Remo". At 1280 the same chip fits (Remove 642-708 in a 680 px pane).

Findings:
F1 [praise] R18 F1 holds: both viewports show zero overflow, under-44, tiny text, small inputs and page errors.
F2 [praise] R18 F2 resolved: desktop-05 has the active silence card in view.
F3 [praise] R18 F3 resolved: line 1696 states "within 0.1 s" or the signed gap (phone-12, desktop-12).
F4 [praise] R18 F4 holds: -0.054 s phone and -0.056 s desktop by ffprobe, both inside 0.1 s.
F5 [claim] R18 F5 is answered by M46's twenty runs (worst -0.061 s). The per-run data is not in evidence; only the record holds it.
F6 [defect] R18 F6 partly open: overlay controls are still a wrap row keyed by number (line 2016). Not blocking.
F7 [praise] R18 F7 resolved: phone-08 fades the pane foot (line 65).
F8 [praise] R18 F8 resolved: evidence/M45 holds the 390, 1280 and 360 captures.
F9 [defect] Blocking. An unplaced clip's chip is one inline-flex item (lines 70-72), so it cannot wrap. At 390 its Remove button is cut by the pane edge and reads "Remo"; at 360 only 11 of its 56 px are visible. M46's check measured page overflow only, so it missed this state, which M45 added.

Verdict: OBJECT. Blocking: F9.

Requested change: (1) Let .bc-clip wrap inside itself, or put the "not played" note on its own line, so every button lies inside .pane-lanes at 360 and 390. (2) Add a check of each .bc-clip button's rect against .pane-lanes to the regression. (3) Key each overlay control row under its clip (the F6 remainder). (4) Record the phone's -0.054 s in M46's band (it sits outside -0.022 to -0.048).
