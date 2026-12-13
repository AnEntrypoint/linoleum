# Critic: Debord, round R41

Observed:
- HEAD a9745ad, tree clean; read-only git status only. Served app http://127.0.0.1:8767/site/index.html. Outputs in /config/tmp/claude-1000/s/584290413727/scratchpad/r41/debord/.
- a.json, b.json, c.json (probe-lanes-debord.js): lanes pane, window, track bars, tool reach by elementFromPoint after scrollIntoView, 720x540 to 1280x600, 390x560/640/844, 760x923. Shots lanes-a-*.png, lanes-b-*.png.
- clean.json, clean-s1.json, clean-s2.json (probe-lanes-clean2.js): timeline-labels rects, tools scrollbar height. Shot lanes-clean-720x600.png.
- bar-p1/p2/p3/q1/q2.json (probe-bar-debord.js): pending-edit draft bar, 11 sizes.
- Harness, read-only: out-banner.txt, out-drawScroll.txt, out-s3.txt, out-note.txt, out-fit.txt, out-band.txt (probe-r39-banner.js, probe-r39-band-draft-scroll.js, probe-r41-s3.js, probe-r41-note.js, probe-r37-fit.js, probe-r39-band.js).
- Code: site/index.html:104-105, :214, :260 (band rule), :3645-3649 (timeline-labels).

Findings:
F1 [praise] R40 F4 is closed. The lanes window is 158 px at 720x560 (a.json; R40 measured 35 px) and 158 to 172 px across the band and phone sizes (b.json, c.json). Main and Overlay 1 bars are fully in the window at rest (a.json barVisibleFrac 1).
F2 [praise] R40 F1 and F2 hold. Restore and Discard hit at six sizes, 720x560 to 800x600 (out-banner.txt). The transport is clear at 15 sizes (out-band.txt miss []). Draft scroll is 7 of 7 (out-drawScroll.txt).
F3 [praise] The pending-edit note and confirm work. The note is unclipped in the bar at 720x540, 760x923 and 390x560 (bar-q1.json, bar-q2.json, clipY false). Dismissed keeps 4 cards and the banner; accepted shows 2 (out-s3.txt). The restore note is 374 px at 390 wide (out-note.txt).
F4 [defect] Non-blocking. At 720 to 800 wide the tools row overflows sideways: scrollWidth 486 in a 200 px pane (a.json). The CC toggle (rest rect 446 to 490) and Captions (496 to 586) sit past the pane edge at 440. Reach passes after scroll, except the hidden file input. Nothing marks the overflow: the horizontal scrollbar is not drawn (clean-s1.json scrollbarH 1, the border only), and lanes-clean-720x600.png shows no cue. The captions state is not visible at rest.
F5 [defect] Non-blocking. At 720 the timeline labels overlap their own row: spans total 96 px in a 90 px row, with zero gap (clean.json, 720x600). "total" wraps, and the row is 34 px against 17 px at 760 and 800. lanes-clean-720x600.png reads "0:00:04.00:08.0". M88's DEFERRED entry (Cairo F6) covers a 6 px overrun "not clipped"; it does not cover touching or wrapping. Reopen as label fit.
F6 [claim] lanes-window.txt reports four of four tool buttons "in the row". That count is a viewport test (probe-r41-lanes.js btnsVisible), not a pane test. At 720 two of the four sit past the pane (F4). Correct the README wording.
F7 [claim] R40 F7 holds: srtfloor.txt, named in the R38 README, is absent from design-panel/evidence/R38. Non-blocking.
F8 [claim] Recorded, not re-argued: the lanes pane starts at y 584 at 720x540 and 600 (a.json), below the first screen (M88 DEFERRED). The status row at 701 to 923 px is M88 DEFERRED. The phone caption is M85. None of this build's measurements contradicts those records.

Stop test (this lens): met. No defect is Blocking. F4 and F5 are the fix list for the next round.
