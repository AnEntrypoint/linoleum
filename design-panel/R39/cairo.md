# Critic: Cairo, round R39

Observed:
- HEAD 5ad4dcd, app at http://127.0.0.1:8767/site/index.html. Read-only probes, outputs in /config/tmp/claude-1000/s/584290413727/scratchpad/r39/cairo/: probe-cairo-r39-transport.js (transport.txt, seven sizes, no draft, centre and grid hit tests), probe-cairo-r39-edge.js (edge.txt, 770, 780, 790 by 600), probe-cairo-r39-phone.js (phone.txt), probe-cairo-r39-lanes.js (lanes.txt). Harness re-runs: probe-r37-fit.js (fit.txt), probe-r37-cap.js, probe-r38-restore.js (restore.txt), probe-r38-transport-desk.js (tdesk.txt), probe-r37-transport-warn.js (twarn.txt), probe-r37-parse.js (parse.txt), probe-r35-srt.js (srt.txt).
- PNGs: r39/cairo/r39-760x600.png, r39/cairo/r39-lanes-800x600.png.
- Code: index.html:54 list minimum, :56 monitor, :62 transport wrap, :115 caption clamp, :119 bulk selection grid, :214 240 px side panes at 720 to 1099, :260 fixed 660 px workspace at min-width 720 and max-height 700, :2922 split clears fade-out.

Findings:
F1 [praise] R38 F1, F7 and F8 hold. restore.txt: Restore with no restorable scenes keeps the banner, cards 0, status "Nothing restored...". parse.txt: 600-character cue gives clipped 1, text 500; emoji case no lone surrogate. srt.txt: all eight cases fitsFrame and leftEdgeOk. phone.txt: no draft at 390 by 640, 390 by 701, 360 by 800 and 390 by 844, every transport control hit at its centre.

F2 [praise] R38 F3 is fixed on screen, not only in the box. fit.txt: two-selected bar 134 px at all eight sizes (was 234). lanes.txt: at 800 by 600 at rest the list shows 215 of 220 px in the viewport. fit.txt fitOverflow is empty at eight sizes, so label fit holds.

F3 [claim] R38 F5 is closed by construction: index.html:115 sets font-size clamp(12px, 5.5cqw, 16px), so the 11 px case cannot recur. Legibility at 12 px on a 200 px stage remains the owner's call.

F4 [defect] Blocking. At 760 by 600 Fullscreen preview cannot be reached by pointer. transport.txt: its rect is 532 to 576, clearPct 0, centre covered by .lanes-tools (top 530). After scrolling it to centre (scrollY 239) the cover is still .lanes-tools. Cause: between 720 and 1099 the side panes are 240 px (index.html:214), so the seven-button transport wraps to 284 px (299 to 584) inside a monitor that ends at 529 (index.html:62, :260). r39-760x600.png shows the zoom row over the bottom button row. edge.txt: 770, 780 and 790 are clear, so the failure window is about 720 to 765. At 720 by 540 and 720 by 560, Loop and Fullscreen are 60 percent clear; their lower 20 px sit under the zoom row. M86's DEFERRED entry ("a 3 px overlap") is wrong: the whole button lies in the zoom row. The F key still works; pointer reach does not.

F5 [defect] Non-blocking. At 800 by 600 the editing surface is off-screen at rest. lanes.txt: .lanes-scroll, .timeline and .statusbar all have visibleH 0 (status at 769 to 839). The topbar takes 179 px (transport.txt) and the 280 px monitor column wraps the transport to 229 px. Reach is 7 of 7 at 800 by 600 and 800 by 540, so this is a visibility choice that M86 does not record: it names the 839 px page and the list, not the timeline or status. The owner should record it or change it.

F6 [claim] M86's fit.txt value for 1280 by 800 with two selected (list 301) is not reproduced: fit.txt at HEAD gives 277 with the same pane (603) and bar (134). The rest value (250) matches. The cause is not found; not blocking.

F7 [claim] The DEFERRED phone caption item stands: cap.txt at 390 by 701 gives a 100 px box against the 96 px stage (aboveStageBy 10). Not re-argued.
