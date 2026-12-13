# Critic: Mace, round R35

Observed:
- HEAD fe3777e; the tree matched HEAD. Harness served http://127.0.0.1:8767/site/index.html.
- probe-r34-units3.js on site/index.html: prose120, longWord120, cjk120 and url120 all allCharsKept and fitsWidth at 1280x720 and 720x1280; fadesAfterTrimTo2s 1/1; fadesUntouchedAt4s 1/1.
- probe-r34-hit4.js (r35/mace/hit4.json): restored stack has no covered transport button at 1280x800, 1280x720, 1024x768, 1000x800, 768x1024.
- probe-r34-hit3.js (hit3-sizes.json, hit3-scroll.json): at rest, bulk buttons are under .statusbar at 390x844 and 390x720, under the tab bar at 390x701 and 390x761. After window.scrollTo(0,200) they are clear at all of these; at 360x800 Remove silence is off-viewport horizontally.
- probe-r34-phone.js (phone.json): 390x844 transport 532-705, statusbar 725, tabbar 787; 390x640 statusbar 802 (below the fold).
- probe-r34-select.js (select-1280.json, select-390.json): Delete takes 4 scenes to 2; bulkBarH 111 at 1280x800, 161 at 390x844.
- probe-group.js (mine, read only, two selected): at 1280x800 .bulk-bar scrollWidth 582 against clientWidth 279; .pane-scenes overflow hidden, right edge 280. Remove selected (x 343-466) and Clear selection (472-582) hit-test to preview-stage and VIDEO. At 1024x768 Leave selected out also misses. At 390x844 all four are hit.
- shot.js: r35/mace/selected-1280x800.png shows "Leave selec" cut at the pane edge, with no Remove or Clear. rest-1280x800.png shows drawn Main and Trim waveforms. rest-390x844.png shows the status line over the Scenes head and filter.
- DESIGN-LOG.md:2231 reads "The current build is C".

Findings:
F1 [praise] Caption wrap and fade clamp hold as M82 states (units above, 120 of 120 characters kept, fades clamp to 1 s).
F2 [praise] The restored transport is clear at every desktop size measured and at 390x844 and 390x720.
F3 [defect] Blocking. The desktop selection actions are clipped out of the 280 px pane (240 px at 1024). index.html:237 sets .bulk-bar>* to flex 0 0 auto, so the span.bulk-selected group (index.html:4100) takes its 582 px max-content width. M82's ADAPT measured only the bar height (111 px), and Delete on the keyboard is the only route to Remove selected. A pointer user at 1280x800 or 1024x768 cannot reach Remove selected or Clear selection. Fix: let the group wrap within the pane, then re-test with pointer hit tests, not keyboard.
F4 [claim] M82's DECLINED reason for R34 F3 holds: after the 200 px scroll the controls are clear at every phone size measured. The record names only 844 and 640. The rest-state covering at 701 and 761 (tab bar) and the 360x800 off-viewport Remove silence fall under the same reason. Non-blocking; add them to the record.
F5 [defect] Non-blocking. M82 says the "option C" text is not in DESIGN-LOG.md. It is at line 2231 ("The current build is C"). The build does not match C's description: at 390x844 the transport is in the fold (532-705, AGENTS.md:95), while C has the transport reached by scrolling. The owner's option choice is still unrecorded (DESIGN-LOG.md:2261). Correct M82 and record the choice.
F6 [claim] R34 F10 has no disposition in M82. The HEAD screenshots show drawn waveforms, so design-panel/evidence/R33/timeline-and-trim-1280.png should be dropped or re-shot.
F7 [claim] The hit4 key covered_restored_scrolled200 is a literal [] (probe-r34-hit4.js:48), so hit4 does not measure scrolling. The scroll claim rests on hit-probe-scroll200.json (hit3), which reproduces. Fix the probe.
F8 [claim] R34 F4 (844 status over the Scenes head and filter) and F5 (640 status below the fold) still hold (phone.json; rest-390x844.png). F4 has no named disposition in M82; it falls under M67. Non-blocking.

Verdict: one blocking item (F3). The stop test is not met on this build.
