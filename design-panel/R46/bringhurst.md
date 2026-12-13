# Critic: Bringhurst, round R46

Observed:
- Result files: /config/tmp/claude-1000/s/584290413727/scratchpad/r46/bringhurst/ (scripts probe-a.js, probe-contrast.js, probe-status.js, probe-statuslen.js; the harness probe-r46.js for focus).
- HEAD 583310c; diff from dcf32c8 touches only index.html:75 (.bc-row button:disabled colour), :119 (bulk button padding 0 1px), :1117 (focus kept on the moved arrow) and the copy status string. Seam code, label text and font sizes are unchanged.
- Reach and overlap (probe-a.js, mode reach, two-overlay.json with cues.srt; results reach-desktop-HEAD.txt, reach-phone-HEAD.txt): 0 of 77 desktop controls and 0 of 46 phone controls unreached after scrolling, at 720x540 to 1600x900 and 320x568 to 390x844. Overlaps counted on clipped rects: 0 at every size.
- Bulk selected buttons (probe-a.js, mode bulk; bulk-HEAD.txt): 12 px, scrollWidth and scrollHeight equal clientWidth and clientHeight at 720x540, 800x600, 1024x768, 1280x800, 1280x700, 1099x540, 923x700, 390x640, 360x640 and 320x568. "Leave out" wraps to two lines at 51 and 61 px cells.
- Text-to-edge gaps (bulk-gaps-HEAD.txt): "Remove" at 720x540 has 2.0 px on the left and 1.3 px on the right inside its 51 px cell.
- Contrast (probe-contrast.js; contrast-HEAD.txt, contrast-1280x800.png): 0 visible text leaves under 4.5:1 (or 3:1 large) at 1280x800, 720x540 and 390x844; minimum 4.64:1. Disabled arrow rgb(139,147,163) on the panel rgb(30,34,43) is 5.16:1 by my computation; enabled 13.21:1 (arrows-HEAD.txt, arrows-923x700.png).
- Focus (harness probe-r46.js; focus-r46-HEAD.txt): Enter on "Move overlay clip 2 up" leaves focus on "Move overlay clip 1 down", the moved clip; a second Enter leaves it on "clip 2 up".
- Copy status (probe-status.js, probe-statuslen.js; copy-status-HEAD.txt, status-length-HEAD.txt): the 93-character message takes two lines (scrollHeight 34 equals clientHeight 34) at 320, 360 and 390 px, and three-digit clip numbers still fit. One line at 720 and 1280 px. The clamp is index.html:178.
- Rest geometry (probe-status.js, rest rects): .lanes-tools ends where .pane-trim starts (720 px: 440; 800 px: 520; 1280 px: 960). Captions at 720x540 starts at top 591, below the 540 px viewport.

Findings:
F1 [praise] R45 F2 and F5 hold at HEAD: selected bulk actions are 12 px, and Remove no longer overflows its cell at any measured width.
F2 [praise] Reach holds at every size measured, including the 700 to 923 px band and phone heights 640 to 844 px. No band overlap remains after clipping.
F3 [defect] Non-blocking. "Remove" at 720x540 sits 1.3 to 2.0 px from its cell edges (bulk-gaps-HEAD.txt). The 1 px padding stops overflow, but the label is cramped. The cause is the 51 px cell from four equal columns in the 240 px side pane. Owner's call: a wider cell or a two-row grid.
F4 [claim] R45 F7 is corrected: the 6 px overlap is the clipped overhang of Captions beyond .lanes-tools (overflow-x auto, index.html:260 at 720 px and up). Nothing paints over the Trim pane at rest. Reach is by scrolling, as DEFERRED in M94.
F5 [praise] Disabled overlay arrows are clearly muted (5.16:1) and still legible. Focus follows the moved clip as M94 states.
F6 [praise] The copy status fits its two-line clamp at 320 px with three-digit numbers, so the reworded status is not clipped.
F7 [claim] The M94 DEFERRED items hold at HEAD: Captions reads "CA" under the fade at 800x600, Clear captions sits past the row at 1024x768, the lanes row is below the fold at 540 px tall, and "Leave out" wraps. Not re-argued.
F8 [claim] Cue titles at index.html:3986 to 3987 hold the full text, as M94 correction 2 says. This code is unchanged in the diff, but I did not re-measure cue labels at HEAD.

Blocking: none from the typography, label-fit or reach lens at HEAD 583310c.
