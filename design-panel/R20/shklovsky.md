# Critic: Shklovsky (anchor), round R20

Observed:
- Fresh renders m49-phone-20261211162047 (390 x 844 only) and m49-desktop-20261211162047 (1280 x 800): phone-05, phone-08, phone-09, phone-12, desktop-05, desktop-08, desktop-09, desktop-12. The set has no 360 render and no "not played" frame.
- My probe (harness probe-items.js, overlay mode, same build, headless Chromium): /config/tmp/claude-1000/s/584290413727/scratchpad/r20-shklovsky/360/lanes.png and .../390/lanes.png. Zero of 8 chip buttons outside the pane at 360, 390 and 1280 (rightmost 310, 365 and 708 px).
- site/index.html 71 (bc-note nowrap), 72 (bc-clip wraps), 285-290 (undo, no status write), 812-861 (overlay status lines), 1577-1592 (carryOverrun), 1701-1705 (export status and scroll), 2024-2030 (chip rows).

Findings:
F1 [praise] R19 F1 resolved: phone-12 reads 0:33.31 against 0:33.35; desktop-12 reads 0:33.16 against 0:33.19. The status is computed (1702).
F2 [praise] R19 F2 resolved: the silence card is active and in view (phone-05, desktop-05).
F3 [praise] R19 F3 resolved: the fade shows (phone-08); the note reads without clipping (desktop-08).
F4 [defect, non-blocking] R19 F4 open: carryOverrun (1592, 1623) shortens scenes with no status note. M47 leaves the ruling to the owner.
F5 [defect, non-blocking] R19 F5 mostly resolved: copy, leave out, move and remove now set status (812-861). Undo and redo do not (285-290). desktop-09 and phone-09 show the Overlay 2 clip gone, while the status still reads "Copied to Overlay 2 as clip 1".
F6 [defect, non-blocking] R19 F6 partly resolved: m49 has no 360 render or not-played frame; the probe above supplies both. At 360 the chip's second row (down, Remove) sits under the fade at the pane foot (scrollH 384, clientH 207), so it needs a scroll.
F7 [claim] Export on fresh runs is within 0.1 s (phone -0.04 s, desktop -0.03 s). The criterion is not reopened.

Verdict: ACCEPT. No blocking item, so R20 is quiet (the first of the two quiet rounds needed).

Requested change:
1. Write a status line in undo and redo, or clear the overlay status on undo.
2. Add a status note when carryOverrun shortens a scene, or record the owner's ruling on option (a) in DESIGN-LOG.
3. Put the 360 not-played capture in the R21 set and note that the second chip row needs a scroll.
