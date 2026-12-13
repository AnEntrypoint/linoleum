# Critic: Debord, round R45

Observed:
- HEAD dcf32c8. The served app at http://127.0.0.1:8767/site/index.html is byte-equal to site/index.html (216002 bytes).
- Seam: site/index.html:3735 sorts overlay spans by start; :94 .seg-bc::before is right:-22px; :91 .timeline-bc overflow:hidden. Harness probe-r45-seam.js (1280x800) and probe-r45-seam720.js, run on HEAD: after Move overlay clip 2 up, labels ["2","1"], domTimeOrder true, hit 5 px inside the first clip's right edge 0, inside the second clip's left edge 1, lanesOverflow 0. The 720x540 run of probe-r45-seam.js returns null for both, which is below the fold, not a cover. Same numbers as design-panel/evidence/R44/seam-reorder.txt.
- Reach and overlap: scratch r45/debord/probe.js writes caption.json and two.json at /config/tmp/claude-1000/s/584290413727/scratchpad/r45/debord/. 38 states each: 22 sizes from 320x568 to 1440x900 (540 to 600 heights, 700 to 923 band, phones 320 to 412), with every phone tab. 3,656 visible controls. Each was scrolled into view and hit-tested at its centre: 0 misses, 0 offscreen, 0 covered by .tabbar or .statusbar.
- Text: probe3.js (spill-two.json) finds no text spill or clipped label at 320x568 to 1280x923. probe6.js (notplayed.json): a second copy of scene 1 gives the chip "not played" (60x17) and the track note "1 not played" (76x17), both unclipped; bc-row buttons hit at six sizes. probe4.js (copy-status.json): the 92-character copy status has scrollHeight equal to clientHeight at 320 to 1280 px.
- Bulk: probe2.js (bulk.json) and probe5.js (remove-text.json), two scenes selected: buttons 12 px, bulk bar 134 px at every size.

Findings:
F1 [praise] R44 F1 (the seam after a reorder) is fixed at HEAD. Spans render in start order (index.html:3735), and the seam probe above holds at 1280x800 and 720x540. AGENTS.md:80 states the rule and matches the code.

F2 [praise] Reach after scroll holds: 0 misses in 3,656 controls across 540 to 923 px heights and phones, so the M93 claim "reach passes after scrolling at every size" stands for the states measured. R44 F2 (at-rest sticky cover) stays as M93 DEFERRED; not re-argued.

F3 [defect] Non-blocking. With two selected at 720x540 and 800x600 (and 720x700), the bulk "Remove" text box runs 1 px past its button: text 128 to 175 px against button 123 to 174 (remove-text.json); scrollWidth 52 against clientWidth 49 (bulk.json). The cause is the 11 px to 12 px change at index.html:119 in a 51 px cell. M93 measured reach but not label fit. Fix: 11.5 px, or padding of 2 px, or a measured ink check.

F4 [claim] Recorded, not new: at rest, "Import captions file" overlaps the caption text control at 800x600 (53x26), and "Toggle captions overlay" overlaps it at 720x700 (37x6) (caption.json and two.json, overlaps lists). This is R44 F5 and the M91 or M92 DEFERRED case. Both are reachable after scroll.

F5 [claim] The overlay track and its clips report scrollWidth 22 px over clientWidth (two.json, "x" entries). That is the hit extension clipped by .timeline-bc (index.html:91), as M93 intends, not content overflow. Not a defect.

Stop test (this seat): no blocking item. F3 is the one non-blocking defect.
