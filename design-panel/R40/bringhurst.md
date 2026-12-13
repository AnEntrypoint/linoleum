# Critic: Bringhurst, round R40

Observed:
- HEAD c76c721. `git diff -U0 5ad4dcd c76c721 -- site/index.html` changes index.html:260 (band rule), the saveDraftNow guard, restoreDraft, the two To Overlay labels and the draft-note line. Lines 115 and 119 are unchanged. No repository file was changed.
- Probes live in /config/tmp/claude-1000/s/584290413727/scratchpad/r40/bringhurst/ (probe-r40-*.js). Each control is scrolled into view, then hit-tested with elementFromPoint.
- probe-r40-reach.js (a.json, b.json): 26 sizes from 720x540 to 1280x800. Twenty controls per size, plus the timeline: no null, covered or outside results; timeline reach ok at all 26.
- probe-r40-reach2.js (ph1.json, ph2.json): phones 360x640, 390x640, 390x701, 390x844, 375x667, with and without the draft banner. All controls hit; clipped list empty.
- probe-r40-panes.js (pn1.json, pn2.json): card buttons 14 of 14 and Trim buttons 9 of 9 reach ok at six band sizes. pane-scenes at 1099x540 has scrollH 569 over clientH 507 and a scroll cue.
- probe-r40-lanes-geom.js (lg.json, fp.json): at 720 wide lanes-tools is 180 px and lanes-scroll 35 px (720x701, 720x800); 85 px at 740 to 760; 108 px at 800. The 44 px Main timeline has first-paint top 805 at 720 wide, 755 at 740x600 and 760x800, and 676 at 800x600 and 800x800. Screenshots: lg-lanes-720x701.png, lg-lanes-800x600.png.
- probe-r40-transport-kids.js: the To Overlay 1 and 2 labels contain U+00A0 and each sits on one line, 98 px wide.
- Harness, unchanged: dbg-s1.js, dbg-s2.js (autosave and restore), probe-r39-banner.js (banner buttons).

Findings:
F1 [praise] R39 F3's reach failure is closed. The body scrolls (doc 924 px at 720x701), and the timeline and status bar are hit at every size. The status bar no longer covers the timeline at 800x750 or 760x800.
F2 [praise] R39 F4 is closed: the To Overlay labels fit one line. R39 F1 and F2 carry forward, since lines 115 and 119 are unchanged; I did not re-measure them.
F3 [defect] Non-blocking. The 240 px row minimum is met by the pane, not by the timeline. At 720 wide the 200 px lanes pane gives its tools 180 px, leaving a 35 px scroll area. The 44 px Main timeline shows about 25 px at 720x701: no ruler, and Overlay 1 sits behind "More below" (lg-lanes-720x701.png). At 720 wide the timeline starts at 805, below the first screen at every height up to 800. Reach passes, so this is a layout defect, not a blocker. Suggest one-row tools at narrow widths or a lanes-scroll minimum of about 120 px. The pane split is the owner's call, as in M87's Mace F5.
F4 [claim] Non-blocking. At 720 wide the Main timeline is 90 px wide after a 98 px track label (lg.json), so two scenes get 45 px each. Zoom (1 to 16) is the only mitigation. The cause is the 240/280 side-pane split, not a new defect.
F5 [praise] Autosave and restore hold at HEAD. dbg-s1: the stored draft keeps 2 scenes after a device-file scene is added. dbg-s2: restore brings back 2 cards. probe-r39-banner: Restore and Discard hit at 720x560, 720x600, 730x600, 739x600, 760x600 and 800x600.
F6 [claim] Phones: all controls hit after scrolling at five phone sizes, with no clipped labels. At 390x640 the status bar is static at the page bottom (top 882 of a 1121 px document). This is the DEFERRED M87 item, not re-argued.
F7 [claim] Containment holds at 26 sizes: pane-scenes, pane-trim and pane-lanes have scrollH equal to clientH, except pane-scenes at 1099x540, which carries a cue. No clipped label was found at any size.

Verdict: no blocking defect. R39 F3 is closed on reach and open on size (F3). The owner should weigh F3 and F4 with the side-pane split.
