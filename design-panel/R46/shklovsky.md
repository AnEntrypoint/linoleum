# Critic: Shklovsky, round R46

Observed:
- HEAD 583310c, read-only. Scratch output in /config/tmp/claude-1000/s/584290413727/scratchpad/r46/shklovsky/.
- results.json (probe-shk-r46.js): 13 sizes from 1280x800 to 360x640, each in idle, each tab and bulk-selected. Reach (elementFromPoint at the centre after scrollIntoView) has 0 failures in every state. Clip (scrollWidth above clientWidth on buttons, chip, label, count): 0 in every state.
- overlap.json and band.json (probe-shk-r46-overlap.js, probe-shk-r46-band.js): overlaps counted inside each box's visible clip rectangle. Zero at 1280x800, 1280x600, 1280x540, 1099x540, 1024x768, 923x700, 880x700, 800x600, 800x540, 720x600, 720x540. At 390x844, 390x640 and 360x640 the sticky tab bar covers pane controls at rest.
- Disabled overlay arrows (results.json 1280x800 idle.arrows; same at 1024, 923, 880, 800): enabled rgb(232, 234, 237), disabled rgb(139, 147, 163), opacity 1, cursor not-allowed. Render: overlay1-row-390x640.png in the same folder.
- Selected bulk buttons (results.json bulkSelected.bulk): scrollWidth equals clientWidth at 1280 (59 px), 1024, 923, 880, 800 (49 px), 720; font 12px, height 44. Render: bulk-selected-720x540.png.
- Seam (probe-r45-seam.js, and a scrolled copy probe-seam-scrolled-shk-r46.js whose output was printed, not saved): after Move overlay clip 2 up, DOM order is time order and both edge probes hit the correct clip at 1280x800 and 720x540. An unscrolled null at 720x540 is the timeline below the viewport.
- Chip rows (chips.json, chips2.json; measure-chips-shk-r46.js): row height 53 px at 923 and wider; 101 px at 800 and 880; 149 px at 768; 218 px at 720, where the row is 90 px wide and its four controls stack. Overlay 2's row starts 224 px below Overlay 1's.
- Code: index.html:75 (.bc-row button:disabled), :94 (hit extension), :119 (bulk-selected padding 0 1px, 12px), :3737 (start sort), :3763-3766 (chip buttons).

Findings:
F1 [praise] R45 F3 is fixed as M94 records. Disabled up and down arrows now read grey (rgb 139, 147, 163 against 232, 234, 237), and the 390x640 render shows it.
F2 [praise] R45 F4 is fixed. Selected bulk labels fit at every size measured, with no overflow in any state.
F3 [praise] The overlay seam holds on HEAD after a reorder, at 1280x800 and 720x540 with the timeline in view.
F4 [claim] Non-blocking, recorded. At 720 each overlay row is 90 px wide and 218 px tall, so one clip fills the 218 px lanes window and Overlay 2 sits 224 px lower. At 800 and 880 a row is 101 px tall. This is the lane-column trade in DEFERRED (M91, M93, M94). I do not re-argue it. Reach passes after scroll.
F5 [claim] Non-blocking, recorded. On phones the sticky tab bar covers pane controls at rest: at 390x844 the Scenes-pane Put back and Tap buttons, at 390x640 Zoom timeline out on Tracks, at 360x640 the Filter input. Reach passes after scroll. This is the M93 and M94 DEFERRED entry.
F6 [claim] Not re-measured this round: the Main ruler at 720 (R45 F6), the caption cue label at 720 (M94 correction 2), and Leave out wrapping to two lines in the bulk bar (M94 DEFERRED). They stand as recorded.
F7 [claim] Limit: the overlap probe reads only the first screen (scroll 0). Overlaps below the fold are covered by reach only.

Stop test: no Blocking item. R45 F3 and F4 are closed and the seam holds. The round is quiet. By M94's rule the count reaches 2 of 2 if the owner accepts F4 and F5 as recorded DEFERRED entries.
