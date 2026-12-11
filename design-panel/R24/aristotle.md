# Critic: Aristotle (anchor), round R24

Observed:
- site/index.html:77 (.bc-clip margin-left 8px), 156-157 and 2413-2419 (queue cue), 296 (cut tag), 269 and 1564 (cuts cleared), 1678 (cut floor 0.005 s), 1757 and 1761 (largest cut, first maximum wins ties), 2034 (overlay spans matched by sourceId).
- m55-phone-24/phone-02, phone-08, phone-12, phone-12b, phone-13, phone-13b; m55-desktop-24/desktop-08, desktop-12; m55-phone360-24/phone-02, phone-12; phone-results.json (status 366/366 at 390, 336/336 at 360).
- ffprobe: kitchen, street and nature are all 640x360. AGENTS.md is 29993 bytes. DESIGN-LOG.md:1778 holds the concurrent band.

Findings:
F1 [praise] R23 F2, F4, F5, F6, F7 resolved. Status reads whole at 390 and 360. Removal status and cleared cut tags in phone-13 and phone-13b. Playhead clears the chip number by about 10 px (phone-08, desktop-08). Queue cue in phone-02. Largest cut corrected to 0.08, 0.08 and 0.09 s.
F2 [claim] R23 F3 OVERRULE accepted on its code reason: overlapsOnA (2034) draws an overlay only over Main scenes of its own source, so a cross-source frame is unreachable. M52's fit clause is not the reason; remove it.
F3 [claim] Cut-floor OVERRULE accepted on the measured 0.01 s case. M52's "drops exact zeros" is wrong: 1678 drops any cut under 0.005 s.
F4 [claim] DEFERRED accepted: 29993 of 30000 bytes; the band stays at DESIGN-LOG.md:1778.
F5 [defect, non-blocking] phone-12b: scene 3 reads "Shortened 0.08 s", and the status names scene 4 at 0.08 s. Display rounding hides which is largest.
F6 [defect, non-blocking] phone-02 (390) and 360 phone-02: the sticky "More below" line cuts through the "Add all as" labels at the queue's scroll edge.

Verdict: ACCEPT. Blocking items: none. R24 is quiet; the stop test still needs R25 quiet.

Requested change:
- Show cut amounts to three decimals, or name ties, so "largest" is checkable.
- Stop the queue scroll at a row edge so labels are not cut.
- Fix M52: the floor's wording and the item-7 reason (code at 2034, not fit).
- Capture a 390 "not played" chip for a clip with no same-source Main.