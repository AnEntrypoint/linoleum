# Critic: Holmes (anchor), round R20

Observed:
- Fresh renders m49-phone-20261211162047 (phone-05, phone-08, phone-12) and m49-desktop-20261211162047 (desktop-08, desktop-12), with phone-results.json and desktop-results.json: zero overflow, under-44 and tiny counts in every step (13 steps per viewport).
- Own probe, harness/probe-m48-chip.js against 127.0.0.1:8765, not-played state at 390, 360 and 1280: every chip button inside the lanes pane, paneScrollW equal to paneClientW, no page errors. Captures: /config/tmp/claude-1000/s/584290413727/scratchpad/r20-holmes/lanes-390.png and lanes-360.png (and lanes-1280.png).
- site/index.html:72 (.bc-clip wraps), :821-861 (status lines), :1438 (Find speech wording), :1705 (export-end scroll).

Findings:
F1 [praise] R19 F1 holds, and no measured run breaks the 0.1 s band. Status lines: phone file 0:33.31 against edit 0:33.35, desktop 0:33.16 against 0:33.19 (-0.04 and -0.03 s).
F2 [praise] R19 F2 holds: AGENTS.md:96 carries the -0.061 to -0.022 s range.
F3 [praise] R19 F3 holds: phone-08 fades the lanes pane; phone-05 puts the waiting name on its own line.
F4 [praise] R19 F4 holds: phone-05 has Scene 7 active and in view.
F5 [praise] R19 F5 resolved: desktop-12 reads "Trim · Scene 1 of 10" with scene 1 the active card at the top of the stack.
F6 [praise] R19 F6 resolved: the probe puts Remove's right edge at 378 px (390), 348 (360) and 708 (1280), each inside its pane.
F7 [praise] R19 F7 resolved: "Copied to Overlay 2 as clip 1" (desktop-08); move, leave out and remove also write status (index.html:821, 829, 839).
F8 [praise] R19 F8 resolved at the 3-and-2 count: phone-05 status fits on one line. M47's 4/6/6 wording was not re-rendered here.
F9 [defect] Non-blocking, carried from R19 F7: at 390 the Overlay 2 chip row sits below the fold (phone-08, pane 237 px). The fade is the only cue; the row is reachable by scrolling.

Verdict: ACCEPT. Blocking items: none.

Requested change:
- Non-blocking: give the Overlay 2 chip row a visible cue at 390 (a count on the track label, for example), or record it as deferred.
