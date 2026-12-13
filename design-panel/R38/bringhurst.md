# Critic: Bringhurst, round R38

Observed:
- HEAD 01f39b6. App at 127.0.0.1:8767 answered 200. No repository file changed; probe output went to scratchpad/r38/bringhurst.
- probe-r38-bringhurst.js (fixture harness/labels-project.json, two selected, caption text set on #captionOverlay) gives r38-bringhurst.json: selected[size] (btns, clipped, reachOk, paneScroll), head[size].gapPx, caption[size]. Seven sizes, 390x701 to 1280x800. PNGs pane-<size>.png, caption-<size>.png.
- probe-r38-capview.js gives capview.json and capview-800x600.png, capview-390x701.png.
- probe-r38-balance.js (BAL) injects text-wrap:balance on .bulk-selected>button.
- Code: site/index.html:115 (.caption-overlay, no height bound), :119 (.bulk-selected button), :239-240 (.bulk-bar nowrap, 44 px), :51 (pane-head gap), :54 (stack-list 200 px), :3582 (To Overlay 1). No min-height 36px rule remains.

Findings:
F1 [praise] R37 F2 (blocking) is closed. No selected label overflows its box at 720, 800x600, 1024, 1099 or 1280 (selected[*].clipped empty at all seven sizes). Reach hits 4 of 4 at each size by elementFromPoint at the centre.
F2 [praise] R37 F3, F4 and F6 are closed. The Scenes label to filter gap is 8 px at 720 to 1099 (head[*].gapPx, was 0). Selected buttons are 44 px and no 36 px rule remains. The caption box is 320 px at 390, 164 px in the 200 px stage at 720 and 558 px at 1280 (caption[*].prose121.boxW).
F3 [defect] Non-blocking. At 800x600 the caption rises above its 280 by 120 px stage. The 121-character box is 230 by 138 px at top -25; its first line sits 19 px above the stage (capview.json; .preview-stage overflow is visible). capview-800x600.png shows that line over the toolbar and empty-hint text. M85 measured caption fit only at 390x701, 720x800 and 1280x800, so this case is unrecorded. Root: index.html:115 has no height bound and font-size min(16px,5.5cqw) ignores stage height. The DEFERRED phone item shares the root: a 200-character cue at 390x640 is 166 px tall, 76 px above the 96 px stage (caption[390x640].long200).
F4 [defect] Non-blocking. At 720x800 the caption is 11 px (caption[720x800].prose121.fs), six lines (capview.json), filling 102 of the 150 px stage. The narrow stage has no size floor. Cap the lines or raise the minimum stage width.
F5 [defect] Non-blocking. Widows in button labels: "Leave selected" / "out" at 390 and 720 to 1099, "Remove" / "selected" at 720 to 1099 (selected[*].btns[].lines). Scene-card buttons "To Overlay" / "1" split at 720x800 and 1024x768 (pane-720x800.png, pane-1024x768.png; index.html:3582). BAL: text-wrap:balance on .bulk-selected>button gives "Leave" / "selected out" at 390x701, 720x800 and 1024x768. A non-breaking space in Overlay 1 and Overlay 2 keeps each number with its label.
F6 [defect] Non-blocking. The two-column selected grid (index.html:119) leaves an empty cell beside "Remove selected" at 720 to 1099 (pane-1024x768.png). Span the odd button or state the gap as intended.
F7 [claim] The M85 DEFERRED items stand; F3 and F4 extend the caption deferral without changing its owner call.

Verdict: no blocking item. R36 and R37's blocking items are closed by measurement. F3 to F6 are non-blocking.
