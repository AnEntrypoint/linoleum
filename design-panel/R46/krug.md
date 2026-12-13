# Critic: Krug, round R46

Observed:
- HEAD 583310c. The served app at 127.0.0.1:8767 matches it: index.html:119 (`.bulk-selected>button` padding 0 1px), :75 (disabled overlay arrows), :1170 (copy status).
- bulk-probe.js, bulk.json: 14 sizes, 720x540 to 1280x800, plus 860x700, 923x700, 923x923 and phone 360 to 414 wide. No fitBad at any size. Reach after scroll ok for all 56 selected buttons.
- gap-probe.js, gap.json: "Remove" text sits 1 px inside the border on the left and 0.3 px on the right at 720x540 and 1024x768. Enable has 4.5 px each side, Clear 9.1 px, and Remove 5.7 px at 1280x800. Crop: /config/tmp/claude-1000/s/584290413727/scratchpad/r46/krug/bulk-720x540-3x.png.
- ov-probe.js, ov.json: 10 sizes, 8 overlay row buttons each. scrollWidth equals clientWidth in all, reach ok after scroll in all 80. Disabled up on clip 1 computes rgb(139, 147, 163) against rgb(232, 234, 237) enabled. Sub on panel2 is 5.16:1 by the tokens at index.html:22.
- ov3-probe.js, ov3.json with two-unplayed.json: the "not played" chip and label "Overlay 1 silent 1 not played" fit their boxes, with 0 row overlaps and 0 bulk overlaps at 720x540, 923x700, 1280x800 and 390x640. focusTest: Enter on "Move overlay clip 2 up" leaves focus on "Move overlay clip 1 down", status "Overlay 1 clip 1 — moved up in the overlay order".
- det.js: in the unplayed row at 923x700, Remove wraps to a second line (row 101 px against 53 px for the others).
- probe-r45-seam.js and probe-r45-seam720.js: after the move, each clip's edge hits the clip under the pointer at 1280x800 and 720x540.
- tools-probe.js, tools.json: lanes tools reach ok after scroll at 8 sizes. At 800x600 Captions' centre at rest hits the trim INPUT, as M94 DEFERRED says.
- Lanes sit below the fold at 720x540 (lanesTop 642) and 390x640 (663), as M91 and M92 record.

Findings:
F1 [praise] M94 correction (1) holds on measurement. Remove no longer overflows at any size (bulk.json), against 48 px text in a 51 px box before.
F2 [praise] The disabled arrow colour and the focus after a move match the M94 ADAPT entries (ov.json, ov3.json focusTest).
F3 [defect] Non-blocking. The fit is 0 to 1 px at 720 to 1099 px. "Remove" touches its border on both sides (gap.json; the 3x crop), while Enable and Clear keep 4.5 to 9 px. It does not clip, but M94 records only "no overflow". Fix: a 4 px grid gap or 11.5 px label in this band, and a note in M94.
F4 [claim] The M94 DEFERRED reason for "Leave out" holds. Its label needs about 59 px on one line (bulk.json at 390 px) and the cell is 49 px at 720 to 1099 px. Not re-argued.
F5 [claim] Non-blocking note. An unplayed clip's Remove wraps onto its own line at 923 and 390 px, left-aligned under the chip (det.js). No overlap; this is the M47 wrap by design.
F6 [praise] The copy status now names the chip the user should check (index.html:1170). That answers R45 F5 in substance.
F7 [claim] Stop test: no blocking item. R46 is quiet on function. Count it quiet once M94 records F3 as a residual or DEFERRED. The 720 px overlay row is 90 px wide and 218 px tall per clip (ov.json), inside the M86 side-pane trade; not re-argued.
