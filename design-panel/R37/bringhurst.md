# Critic: Bringhurst, round R37

Observed:
- HEAD ac57202, clean apart from design-panel/R37/. The app answered HTTP 200 at 127.0.0.1:8767. No repository file was changed.
- probe-r37-bringhurst.js gives probe-r37-bringhurst.json (eight sizes: rest, two selected, caption overlay). probe-r37-bringhurst-2.js gives -2.json (SRT at three canvases; four sizes) and PNGs pane-1024x768.png, pane-720x800.png, monitor-caption-390x844.png, monitor-caption-720x800.png, monitor-caption-1280x800.png. probe-r37-capmeasure.js gives capmeasure.json. probe-r36-children.js gives children-warn-r37.txt. All are in the scratchpad r37/bringhurst directory.
- Code: site/index.html:52, :114, :118, :213, :239, :3465-3474.

Findings:
F1 [praise] The R36 blocking items are closed. Two selected: the list is 167 px at 390 wide (290 at rest). All four selected buttons hit at their centre (elementFromPoint) at 390x640, 390x701, 390x844, 360x800, 720x800, 1024x768, 1099x800 and 1280x800 (probe-r37-bringhurst.json, layout[*].selected.buttons). The device-file warning is 374x34 at 390x701 and 534x17 at 1280x800 (children-warn-r37.txt). All 18 SRT cases keep every character at 1280x720, 720x1280 and 1280x2276 (-2.json, srt).

F2 [defect] Blocking. The selected labels overflow their buttons in the 240 px side pane (720 to 1099 px). "Leave selected out" is 112 px in an 87 px content box, and "Remove selected" 101 px (-2.json, layout["1024x768"].textFits; the same at 720x800). The 25 px overflow exceeds the 10 px padding, so the text crosses the border. pane-1024x768.png shows "Leave selected ou". Cause: the two-column grid at index.html:118 with 109 px cells. fix.json measured reach at 1024, not text fit. At 1280 the labels fit.

F3 [defect] At 720 to 1099 px the "Scenes (2/2)" label has no gap before the filter field: both edges sit at x 91 (-2.json, paneGap gapPx 0; probe-r37-bringhurst.json at 1099). pane-1024x768.png shows them touching. The F4 fix holds: the label is one line (17 px) at every size. Non-blocking.

F4 [defect] The caption is half the stage wide at every size. .caption-overlay sets left:50% with shrink-to-fit, so max-width:82% never applies (index.html:114). Overlay width is 0.5 of the stage at 390, 720, 1024 and 1280 (probe-r37-bringhurst.json, caption). monitor-caption-390x844.png shows four lines of about 20 characters. With left and right at 0 and fit-content (capmeasure.json), a prose cue drops from 100 to 78 px tall, a 120-character unspaced cue from 166 to 100 px, and a 120-character CJK cue from 300 to 180 px at 390x701. So M84's deferred caption height has this cause too, not only the 96 px stage. Non-blocking.

F5 [defect] At 720x800 the stage is 200 px wide (index.html:213). A prose cue is 254 px tall and starts 113 px above the stage; elementFromPoint at its top is the top bar (-2.json, layout["720x800"].caption.prose; monitor-caption-720x800.png). Non-blocking; F4's change cuts it to 122 px.

F6 [claim] M84 says the selected buttons are 36 px. They are 44 px at every size (layout.*.selected.buttons). The rule at index.html:118 (min-height 36px) is overridden by the one at :239 (min-height 44px), which has equal specificity and comes later. The rule is dead. Correct the record and remove it. Non-blocking.

F7 [defect] One export canvas uses two type sizes. At 720x1280 a 2-line prose cue is 56 px and a 14-line unspaced500 cue 28 px; at 1280x720 the figures are 32 and 26 px (-2.json, srt). The per-cue shrink at index.html:3465-3474 causes it. Use one size per video and let the line count set the cut. Non-blocking.

F8 [claim] Owner items are not re-argued: selection bar height, rest bulk controls under the chrome at 390, Fullscreen at 640. The 200 px preview at 720 follows from the recorded 240/280 columns (DESIGN-LOG.md:173). Owner call.

Verdict: one blocking item (F2). F3 to F7 are non-blocking. R36's blocking items are closed by measurement.
