# Critic: Aristotle, round R37

Observed:
- HEAD ac57202. site/index.html and site/sw.js are byte-equal to the served copy at http://127.0.0.1:8767/site/index.html (cmp; scratchpad/r37/aristotle/head-index.html).
- Re-ran at HEAD, read-only, with harness/caption-project.json as the project: probe-r36-verify.js (selection-srt.json), probe-r35-fix.js (fix.json), probe-r35-bannerscenes.js (bannerscenes.json), probe-r36-children.js, probe-r36-capwrap.js, probe-r35-srt.js. Each matches design-panel/evidence/R36 exactly (selection, srt and fix compared key by key).
- New probes, outputs in /config/tmp/claude-1000/s/584290413727/scratchpad/r37/aristotle/: probe-r37-split.js (split-fades.json), probe-r37-srt-extents.js (srt-extents.json), probe-r37-pane.js (pane-head.json), probe-r37-spill.js (caption-spill.json), and parse-captions-test.js (node, real parseCaptions extracted from index.html).

Findings:
F1 [praise] R36 F1 holds. bannerscenes.json at HEAD: with scenes and a draft bar, no .transport-btn is covered at 390x701 to 1024x768. The rest-bulk rows under the status or tab are the DECLINED case.

F2 [praise] The split fix works. split-fades.json: Split at playhead at 4 s leaves the first half with fadeOutSec 0 and the second with 1.5 (index.html:2919). This closes R36 F5 by a UI run; Cairo's unit probe was not re-run.

F3 [praise] R36 F7 and the label item are closed. fix.json selectReach1280 bulkH is 184 (was 211). pane-head.json: the pane-head first span has scrollW equal to clientW and overlapPx 0 at 720 to 1280 (index.html:52).

F4 [defect] Non-blocking. At 800x600 the scene list is 16 px at rest and with two selected (pane-head.json "800x600" rest.list 16, two.list 16; at 1099x700 it is 133 and 110). M84's DEFERRED entry (DESIGN-LOG.md:2591) says the 16 px "predates the grid". The measurement refutes that reason: the grid does not change it. Fix it, or record the owner's decision.

F5 [defect] Non-blocking. The preview SRT overlay does not fit the phone stage. caption-spill.json at 390x701: the stage is 96 px; a 160-character prose cue is 210 px tall and rises 120 px above the stage, over HEADER.topbar and the toolbar (elementsAtOverlayTop). An unspaced 120 cue rises 76 px. .caption-overlay (index.html:114) is a fixed 16 px with no shrink. M84's DEFERRED reason (DESIGN-LOG.md:2589), "prose captions are shorter", does not hold at 160 characters. AGENTS.md:117 "SRT cues shrink to fit" is true of export only.

F6 [defect] Non-blocking, but the same class as the R36 blocking item. parseCaptions cuts cue text at 500 characters (index.html:3335; JSON import at 3293). parse-captions-test.js: a 600-character cue returns 500 characters, skipped 0, and no status note. DESIGN-LOG.md:2581 says "every character kept" without this qualifier. Raise the cap or report the cut.

F7 [claim] The 42 percent rule holds at export sizes. srt-extents.json: at 1280x720, 720x1280, 1280x2276 and 1920x1080 every 500-character case is kept and inside the frame, with box height at most 0.417 of the frame. At 640x360 the 12 px floor (index.html:3472) is reached: the cjk500 and wide500 boxes are 0.583 of the height. Export never produces that size (CANVAS_RATIOS, index.html:276; width fixed at 1280, index.html:2022), so the claim stands for export. The floor is not a universal guarantee.

F8 [claim] The R36 citation corrections hold: DESIGN-LOG.md:2244 and 2246 carry the A, B or C text, and M84 correction (1) names the real evidence files. The status-line item (R36 F2) is DEFERRED and not re-argued here.

F9 [praise] Invariant 2 holds for R36. None of the 25 lines the R36 diff adds to site/index.html and AGENTS.md contains a comment token.

Verdict: no finding is Blocking. F4 to F6 need an owner decision or a fix before the R36 items can be called closed; F4 and F5 also need their DESIGN-LOG entries corrected.
