# Critic: Shklovsky (anchor), round R21

Observed:
- Renders m50-phone-20261211163128 (390 x 844, phone-00 to phone-12) and m50-desktop-20261211163128 (1280 x 800); phone-results.json and desktop-results.json. Viewed: phone-05, phone-08, phone-09, phone-12, desktop-05, desktop-08, desktop-09, and design-panel/evidence/M47/lanes-overlay-390-scrolled.png.
- site/index.html: 289 and 297 (undo and redo status), 881 (removal status), 825, 833, 843, 865 (overlay status lines), 1582, 1597, 1628 (carryOverrun), 1706-1708 (export status), 2011 and 2031 (not played label and chip).
- The m50 set has no 360 render, no not-played frame and no removal step.

Findings:
F1 [praise] R20 F5 resolved. Undo and redo set a status (289, 297). Step 09 reads "Undid the last change." with the Overlay 2 clip gone (phone-09, desktop-09).
F2 [praise] R20 F2 holds. The silence card is active and in view (phone-05, Scene 7; desktop-05, Trim Scene 7 of 9).
F3 [praise] R20 F1 and F7 hold. The export status states the match: phone 0:33.29 against 0:33.35 (-0.06 s), desktop 0:33.16 against 0:33.19 (-0.03 s). No run here breaks 0.1 s.
F4 [defect, open] R20 F4 not resolved. carryOverrun (1582, 1597, 1628) shortens scenes with no status line, and DESIGN-LOG has no owner ruling (M48 says it is still needed).
F5 [defect, open] R20 F6 and request 3 not resolved. No 360 render or not-played frame in m50. The 360 second chip row still needs a scroll; not re-measured this round.
F6 [defect, non-blocking] The lanes fade cuts the Overlay 2 label and its clip at the pane foot (phone-08, phone-12). Deferred in M48.
F7 [claim] "Undid the last change." names no action. Naming the restored clip would tie the line to the lanes. A refinement only.
F8 [claim] "Scene removed from the stack." (881) appears in no m50 step; checked by code only.

Verdict: ACCEPT. No blocking item. With R20 this is the second quiet round for the stop test (S3).

Requested change:
1. Name the undone or redone action in the undo and redo status.
2. Add a status line when carryOverrun shortens a scene, or record the owner's ruling in DESIGN-LOG.
3. Put a 360 not-played capture and the chip-row scroll measurement in the next set.
