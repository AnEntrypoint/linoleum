# Critic: Mace (anchor), round R5

Observed:
- phone-05-stack-two-sources-speech.png and phone-05a-nature-waiting-in-queue.png (390 x 844, Find speech with one file waiting); zoom of the stack region at /config/tmp/claude-1000/s/584290413727/scratchpad/r0/mace-r5-p05-zoom.png.
- phone-03-stack-after-split.png (one file waiting, four scenes); phone-12-export-done.png.
- desktop-05-stack-two-sources-speech.png, desktop-08-overlay-tracks-b-c.png, desktop-12-export-done.png.
- phone-results.json and desktop-results.json (under44 0 at every step; no hit-test field).
- site/index.html:138 (.import-queue max-height 40vh), :1404 (silence card scrollIntoView), :2172 (pane-foot).

Findings:
F1 [praise] The phone status after Find speech reads whole, with the R4-8 wording on screen (phone-05). R4 F1 holds.
F2 [praise] Overlay clips show in the lanes after a copy (desktop-08). No target under 44 px at either size. R4 F2 and F3 hold.
F3 [praise] The export status states the measured length, "File is 0:33.2 long; the edit is 0:33.4" (phone-12). R4-11 is resolved in the render.
F4 [defect] Phone, one file waiting, after Find speech (phone-05, 05a): the queue takes about 165 CSS px and pane-foot starts near 485 px, leaving the stack list about 70 px. The silence card shows its thumbnail and up and down buttons only; its label and action row are not visible. The scroll at :1404 centres the card on the full list box, not its visible window. R4 F4 and F5 stay open. Blocking.
F5 [defect] Same cause at phone-03: Scene 1's overlay row sits below pane-foot. Desktop-05 is clear, so the fault is phone-only.
F6 [claim] The 44 px effective hit box (F52) is in neither R5 results JSON (no effective or elementFromPoint field). It rests on DESIGN-LOG, not this render.

Verdict: OBJECT (blocking: F4, which keeps R4 F5 open).

Requested change:
- At 390 px with a waiting file, cap the queue so the stack list keeps one full silence card visible (for example a shorter queue with its own scroll, or the mode details moved out of the flow).
- Keep pane-foot out of the stack list's box so no card row is hidden under it.
- Change :1404 to bring the card into the visible window, and record the card's visible rect and action-row rect at 390 px with a waiting file.
- Put an elementFromPoint probe at a 0.3 s overlay clip's left, centre and right edges into the render results, not only the log.
