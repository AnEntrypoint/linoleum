# Critic: Debord, round R38

Observed:
- HEAD 01f39b6, tree clean, 8767 serves 200. No repository file changed.
- Probes run on HEAD; outputs in /config/tmp/claude-1000/s/584290413727/scratchpad/r38/debord/: fit.txt (probe-r37-fit.js, eight phone and desktop sizes, reach by elementFromPoint at centre), fit-desk.txt (same probe, 1099x800, 1280x720, 1099x600, 1440x900, 1100x700), cap.txt (probe-r37-cap.js), caption-r38.txt (probe-r38-caption.js, new: caption computed font, stage and box, centre hit), transport-warn-r38.txt (probe-r37-transport-warn.js), srtfloor.txt (probe-r38-srtfloor.js, new: font steps and box fraction read from drawCaptionOnCanvas).
- Code: site/index.html:115 (.caption-overlay), :119 (.bulk-selected button rules, no 36 px), :126 (.draft-warn 12 px), :240 (.bulk-bar button min-height 44 px), :3464-3476 (SRT shrink loop, 12 px floor at :3476), :4061 (draft warning span with title).

Findings:
F1 [praise] Selected-action labels fit and are reachable at all 13 sizes on HEAD. fit.txt and fit-desk.txt: every fitOverflow is empty, and reachOk equals reachTotal (4 of 4). At 1099x800 two-selected, list 200 px and bulk bar 234 px. Closes R37 F1 and F2.

F2 [claim] M85 correction (1) holds in code. No 36 px rule remains in .bulk-selected (index.html:119); the operative height is .bulk-bar button at :240, 44 px. R37 F3 is closed.

F3 [claim] R37 F4 is covered by M85 correction (3). cap.txt, key 390x701: overlay 10 px above the 96 px stage (aboveStageBy 10), inside at 720x800 and 1280x800. pointer-events is none (:115), so reach is not lost. The DEFERRED record stands.

F4 [defect] Non-blocking. The preview caption is 11 px at 720 by 800: caption-r38.txt, key 720x800, fontPx "11px", stage 200 by 150. The formula min(16px, 5.5cqw) (:115) drops below 12 px for any stage under about 218 px wide. The app's other small text is 12 px (:72, :126, :240). M85 does not record the 11 px case. It is 16 px at 1024x768 and 1099x800 (stage 504 and 579 px).

F5 [claim] Non-blocking. R37 F5's height range (0.34 to 0.41) has no trace in evidence: srt-extent.json and probe-r37-srt-extent.js are absent from design-panel/evidence/R37 and the harness. Re-measured on HEAD (srtfloor.txt): cjk500 at 720x1280 ends at 44 px with boxFrac 0.415; cjk500 at 1280x720 is 0.317; unspaced500 at 720x1280 is 0.307. All sit under the 0.42 cap. The file should be named in the README.

F6 [claim] Non-blocking. The 12 px floor (:3476) is not reached at any export size. srtfloor.txt: 1280x720 cases end at 32 px and 720x1280 at 44 px or more. The gap is in the stated rule, not a shipped defect.

F7 [claim] The recorded DEFERRED phone transport item is confirmed on HEAD and not re-argued. transport-warn-r38.txt, key 390x640: transportBlocked ["Fullscreen preview<-on"], 6 of 7 reachable. Sizes 390x701 to 412x915 are 7 of 7. Bar 70 px with a 17 px warning. The M85 reason (under the tab bar) stands.

F8 [praise] The caption box sits inside the stage horizontally at every size measured, and vertically at 720x800, 1024x768, 1099x800 and 1280x800 (caption-r38.txt, overflowOutStage). The 390x640 case is the one in F3.

Stop test (this lens): met for the selection block. No new blocking item. F7 stays a recorded owner deferral; if the stop test requires every control reachable at 390 by 640 with a draft bar, it blocks there.
