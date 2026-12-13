# Critic: Cairo, round R43

Observed:
- HEAD c2ae546, served at 127.0.0.1:8767 (200). Outputs in /config/tmp/claude-1000/s/584290413727/scratchpad/r43/cairo/. Probes: geo-head.txt (probe-r43-geo.js), seg2-head.txt (probe-r43-seg.js with two-overlay.json), draft-head.txt (probe-r43-draft.js), tools-head.txt (probe-tools.js), phone-tools-head.txt (probe-phone-tools.js), caps-head.txt (probe-r42-caps.js), band-head.txt (probe-r39-band.js). New, same folder: ovl-head.txt (ovl.js), phone2-head.txt (phone2.js), bulk-head.txt (bulk.js), phone-scenes-head.txt (phone-scenes.js), scan-head.json and scan-ovl-head.json (scan.js, 19 sizes, empty and draft-banner states), lanes-head.txt and ovp-head.txt (lanes.js, ovp.js), hit-head.txt (hit.js), note-head.txt (note.js).
- PNGs: tools-720x600.png, tools-800x600.png, phone-draft-360x640.png, phone-bulk-390x700.png, lanes-scrollbar-1280x923.png, note-720x600.png, view-1280x600.png, view-720x540.png, view-900x700.png.
- Record: DESIGN-LOG M85, M87, M88, M91; evidence/R42/banner-transport-phone.txt.

Findings:
F1 [praise] M91 ADAPTs hold at HEAD. Overlay clips sit at 0 and 285 px of a 570 px track (seg2-head.txt). Emptying the stack leaves no stored draft (draft-head.txt, storedAfterEmpty null). Overlay-only drafts restore; two clips survive removal of Main as "2 not played" and return as chips (ovl-head.txt). Caption note shows, Restore dismissed keeps 2 cues, accepted replaces them (caps-head.txt). Phone banner 81 px, reach true (draft-head.txt, phoneBanner). Lanes window 218 px at 600, 700, 720, 850 and 923 tall (278 at 800), reach 11 of 11 at 1200 to 1600 wide (geo-head.txt).

F2 [claim] R42 F2 still measures as stated and is DEFERRED in M91, so not re-argued. At 720x560, 720x600, 740x600 and 720x800, CC (x 446 to 490) and Captions (496 to 586) lie outside the 200 px row (tools-head.txt, inBox false); at 800x600 "Captions" is cut under the fade (tools-800x600.png). Reach is true after scrolling at all 16 desktop sizes probed. Not Blocking.

F3 [defect] Non-blocking. The M21 hit extension (index.html:94, .seg-bc::before, 22 px per side) takes the neighbour's edge: at 1280x923 a point 1 to 21 px inside clip 1's right end hits clip 2 (hit-head.txt, dx -21 to -1 gives seg2). M21's amendment records the extension size, not this overlap. It also adds sideways travel: lanes-scroll 690 in 680 px and .timeline-bc 592 in 570 px; with the pseudo-element hidden both fit (ovp-head.txt).

F4 [defect] Non-blocking; extends M85. At 360x640 with a draft, "+ frame", the speed select and Mute sit under the sticky tab bar (top 583) at rest, and Loop and Fullscreen start at 629, below the fold (phone2-head.txt; phone-draft-360x640.png). banner-transport-phone.txt covers 390x640 and no 360x640 size. Reach is true after scrolling.

F5 [defect] Non-blocking. Scenes tab at 390x700: the bulk bar (627 to 688 px) sits under the tab bar (top 643), so its first button row shows only its top edge (bulk-head.txt; phone-bulk-390x700.png). scan-head.json: "Select scenes" overlaps the tab bar by 5 px at 390x640 and 35 px at 390x700. No DESIGN-LOG entry names this. Reach is true after scrolling at all six phone sizes (phone-scenes-head.txt).

F6 [claim] M91 correction 4 holds. The draft bar with the caption note is 87 px at 720x600 and 800x600, and 113 px at 1000x700 (note-head.txt). At 720x600 the lanes window starts at 806, below the fold; at 1000x700 it starts at 607 and shows 93 of 218 px. This is the DEFERRED page-scroll trade-off (M87, M88).

Stop test: no new Blocking defect at HEAD. R42 F2 stays DEFERRED with its stated reason. F3 to F5 are non-blocking layout and target defects on phone and short-height layouts.
