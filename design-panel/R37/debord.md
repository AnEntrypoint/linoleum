# Critic: Debord, round R37

Observed:
- HEAD ac57202, clean tree; the 8767 server returns 200. No repository file changed.
- sel-{1099x800,1024x768,1280x720,720x800,390x640,1280x800}.json (probe-r37-selected.js: kitchen.webm split, two cards tapped, elementFromPoint at each action's centre): two-selected list 210, 178, 147, 158, 167, 227 px; bulk bar 184 px at all six; pane-head 45 px at all six.
- detail-390x640.json and detail-1099x800.json (probe-r37-selected-detail.js): the four selected buttons are 44 px high (computed min-height 44px); group 117 px. selected-390x640.png shows the grid with two cards in the list.
- cap-r37.json (probe-r37-cap.js): at 390x701 the caption overlay is 166 px tall and its top is 76 px above the 96 px stage; at 1280x800 it is 100 px inside a 150 px stage.
- srt-extent.json (probe-r37-srt-extent.js, export sizes 1280x720, 960, 1280, 2276); srt-vertical.json (probe-r37-srt-vertical.js, 360x640 floor case).
- Code: index.html:118 and :239 (button min-height), :114 (caption overlay pointer-events), :276-281 (export ratios), :3468-3474 (SRT shrink loop), :2917-2921 (split fades).
- Not re-run: Delete, Enter in Select mode (fix.json keyboardSelectMode), restore then reload (fix.json restoreThenReload).

Findings:
F1 [praise] R36 F3 and F4 are closed on HEAD. Two selected: the list is 167 px at 390x640 (was 90), 178 at 1024x768 (was 101), 210 at 1099x800 (was 20 in my R36 run, reach-desk2.json) and 227 at 1280x800. The stop-test items F3 and F4 are met.

F2 [praise] Reach: at all six sizes the four selected actions pass the centre hit test and sit inside .pane-scenes (selectedBtns in sel-*.json). pane-head stays 45 px at every size, so the pane label does not wrap (R35 Bringhurst F4 holds).

F3 [claim] M84 says the selected buttons are 36 px. They are 44 px (detail-390x640.json, detail-1099x800.json). index.html:118 sets .bulk-selected>button to 36 px, but .bulk-bar button at :239 sets 44 px with the same specificity and comes later, so the 36 px rule never applies. It is dead CSS, and the record should say 44 px. Non-blocking.

F4 [claim] capwrap.txt's "overlayFitsStage: true" tests width only (probe-r36-capwrap.js). cap-r37.json shows the 390x701 overlay rising 76 px above the stage, with no clipping ancestor and stage overflow visible. index.html:114 has pointer-events:none, so reach is not lost. The M84 DEFERRED preview-caption item stands; only the label is wrong. Non-blocking.

F5 [praise] SRT burn-in fit holds at every export size (index.html:276-281: width fixed at 1280, heights 720, 960, 1280, 2276). In srt-extent.json, 500-char unspaced, CJK and wide-glyph cues occupy 0.34 to 0.41 of the frame height, inside the frame and under the 42 percent cap. The R35 and R36 probes measured width only (fitsHoriz, fitsFrame); this round measured height.

F6 [claim] The shrink loop exits at a 12 px font floor (index.html:3472) even when the block is still above 42 percent. srt-vertical.json: at 360x640, 500-char CJK at 11 px is about 0.47 of the height. No export size reaches this, so it is a gap in the stated rule, not a shipped defect. Non-blocking.

F7 [praise] Split at the playhead (index.html:2917-2921) sets the first half's fade-out and the second half's fade-in to 0, so neither side of the cut dips to silence. Confirmed by code reading only; the R36 claim stands.

Stop test (this lens): met for the selection block at ac57202. No blocking item in R37. Non-blocking: F3 (record correction), F4 (evidence label), F6 (rule gap not reachable at export sizes).
