# Critic: Cairo (anchor), round R13

Observed:
- site/index.html:1948 (not-played count), 1965-1972 (bc-clips chips), 803-815 (toggleSceneBC, removeSceneBC), 249-257 and 2273 (render captures history).
- m33b-phone-20261211114940/phone-04, phone-05, phone-08, phone-12; m33b-desktop-20261211114940/desktop-04, desktop-08, desktop-12; both results JSON; DESIGN-LOG M33 table.

Findings:
F1 [praise] R12 F3 resolved. Each overlay clip has Leave out or Put back and Remove chips under its track (phone-08, desktop-08). Both viewports show zero overflow and zero targets under 44 px. Remove and Leave out are undoable because render() captures history. The duplicate-clip case is probe-only (M33), so I rely on its recorded numbers.
F2 [claim] R12 F2 partly met. The requested fixture for a partly covered clip at sequence 0 s and 2 s is still missing; M33 records only a 0.5 s play probe. Not blocking.
F3 [defect] The "N not played" count (line 1948) is plain text with no action. The chips below are the only route. Low severity.
F4 [defect] R12 F4 still visible and deferred: phone-04 and phone-05 tab labels wrap, desktop-04 "Split + speech" drops to row two, phone-05 status runs three lines.
F5 [claim] R12 F5 met on these renders: phone 0:33.35 against 0:33.35, desktop 0:33.25 against 0:33.19 (+0.06). M32 recorded +0.13, so the 0.1 s criterion stays unreliable; the choice remains with the user.
F6 [defect] Low: the chip number at the lane's left edge sits under the white playhead line (phone-08 about x 200, desktop-08 about x 380) and is partly hidden.

Verdict: ACCEPT (no blocking item; R12 F3 is resolved).

Requested change:
1. Make the not-played count point to its clip's chips, or drop the count.
2. Capture the partly covered clip at sequence 0 s and 2 s (R12 change 2).
3. Offset the chip numbers clear of the playhead line.
4. F4 stays deferred; the F56 criterion decision stays with the user.
