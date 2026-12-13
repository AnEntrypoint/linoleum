# Critic: Debord, round R46

Observed:
- HEAD 583310c. Served app http://127.0.0.1:8767/site/index.html. Probes and output are under /config/tmp/claude-1000/s/584290413727/scratchpad/r46/debord/ (probe-r46d.js, probe-r46bc.js, probe-r46m.js, probe-r46tick.js, probe-r46s.js, probe-r46shot.js). Also re-run: probe-r45-seam.js, probe-r45-seam720.js, probe-r46.js, probe.js.
- reach-caption.json and reach-two.json (probe.js, 38 states each, 22 sizes from 320x568 to 1440x900, every phone tab): 1,740 and 1,916 controls; notHit 0, offscreen 0, sticky 0 in both.
- r46d.json (probe-r46d.js, 12 sizes, two scenes selected): bulk buttons' text ranges inside each button, sw equal to cw at every size; the copy status is 93 characters, one line at 720 px and up (sh 17 = ch 17), two lines at 320 to 412 (sh 34 = ch 34, inside the 62 px bar); disabled overlay arrows rgb(139, 147, 163), enabled rgb(232, 234, 237), on rgb(23, 26, 33).
- Seam: probe-r45-seam.js (1280 by 800) and probe-r45-seam720.js (720 by 540, scrolled): after Move overlay clip 2 up, labels ["2","1"], domTimeOrder true, lanesOverflow 0, hits on the later clip. The unscrolled null at 720 by 540 is the fold.
- probe-r46.js: Enter on "Move overlay clip 2 up" leaves focus on "clip 1 down" (the moved clip); a second Enter leaves focus on "clip 2 up".
- Screenshots: bulk-720x540.png, bcrows-1280x800.png.
- probe-r46s.js: after a copy at scroll top, the status bar is below the fold at 720 by 540 (top 884 of a 954 px page), 800 by 600, 1099 by 540 and 1280 by 600; visible at 1024 by 768 and 1280 by 800.

Findings:
F1 [praise] R45 F1 holds at HEAD. Spans render in start order (index.html:3735) and AGENTS.md:80 matches the measured rule.
F2 [praise] R45 F2 holds: 0 misses in 3,656 controls across both projects, including 540 to 600 and 700 to 923 px heights and phones.
F3 [praise] R45 F3 is fixed: at 720 to 1099 px every selected bulk label sits inside its button (r46d bulk; probe-r46c equal scrollWidth and clientWidth).
F4 [defect] Non-blocking. The fit comes from 1 px side padding (index.html:119), not from room. At 720 to 1099 px "Remove" has 2.0 px left and 1.3 px right clearance to the button edge (r46d, 720 by 540 and 800 by 600), so it touches the frame in bulk-720x540.png. Fix: 11.5 px type or a measured ink check.
F5 [praise] Disabled overlay arrows read as disabled (index.html:75). By my calculation the disabled colour is about 5.6:1 on the row background, and the greyed ends show in bcrows-1280x800.png.
F6 [praise] Focus after a move follows the moved clip, and a repeat Enter moves it again (probe-r46.js).
F7 [claim] The copy status (index.html:1170) fits at every size measured: one line at 720 and up, two lines at 320 to 412, with no clipping (r46d copyStatus).
F8 [claim] Recorded, measured again, not re-argued: the desktop status row sits below the fold at 540 to 600 px tall (probe-r46s.js). DESIGN-LOG has this as an owner item ("Status line below the fold at short heights").
F9 [claim] Recorded, not re-argued: at 720 by 540 the overlay track and Main are 90 px wide (probe-r46m.js). One clip's four chips stack to 218 px, the whole lanes window (probe-r46bc.js), so Overlay 2 starts below it. This is the M88 and M91 entry.
F10 [claim] Recorded, not re-argued: "Leave out" wraps to two lines at every width (r46d lines 2), and Captions and Clear captions sit past the tools row at rest (probe-r46b). Both are DEFERRED in M94, and the reach result after scroll matches that entry.

Stop test (this seat): no blocking item. R46 is quiet for this seat.
