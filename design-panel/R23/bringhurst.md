# Critic: Bringhurst (anchor), round R23

Observed:
- Phone renders /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m53-phone-23/ (phone-02, phone-05a, phone-08, phone-12) and desktop renders .../r0/m53-desktop-23/ (desktop-08, desktop-12). Both results JSON show zero overflow and zero under-44 targets.
- /config/linoleum/site/index.html:149 (status two-line clamp), :156-157 (import queue cap and list), :293 (cutNote), :1758 (export status), :2085 (bc-ticks).
- Headless Chromium wrap test at 360 (336 px) and 390 (366 px): /config/tmp/claude-1000/s/584290413727/scratchpad/r0/r23-measure/measure2.mjs.

Findings:
F1 [praise] Export status is readable at 390: phone-12 shows the full text on two lines. The wrap test puts each export status string at two lines at 360 as well, inside the clamp. R22 F5 is closed.
F2 [praise] Only cut scenes are listed now; the "by 0.00 s" entries are gone.
F3 [defect] The card tag reads "Cut 0.01 s at export" (desktop-12, Scene 3); the status reads "7 shortened, most scene 4". One event, two terms, and "most" alone is unclear. No phone capture shows the tag, so its 390 layout is unverified.
F4 [defect, blocking] At 390 with two files waiting, phone-02 opens the queue onto its legend and "Add all as" row, and stops at y 412. The file rows, each with its mode buttons, sit below the 45 percent cap with no scroll cue. The per-file choice is hidden in the default open state.
F5 [praise] Overlay ticks match their bars: desktop-08 Overlay 1 at x 432 to 501 and Overlay 2 at 501 to 570; phone-08 tick at 252 to 320.
F6 [defect] The playhead still covers the first chip number in each overlay row (phone-08 at x 197, desktop-08 at x 379). R22 F6 is not addressed. Non-blocking.
F7 [claim] Scene 4's tag is not in desktop-12, so the Scene 3 tag and the "scene 4" status cannot be matched from the renders.

Verdict: OBJECT. Blocking: F4.

Requested change:
- F4: at 390, show the file rows without scrolling (rows above the legend, or the legend collapsed to one line), and add a more-below cue to the queue.
- F3: use "shortened" in the tag too, and name the status item "longest cut: scene 4".
- F6: start the chip row clear of the playhead line.
- F7: capture Scene 4's tag in the next render.
