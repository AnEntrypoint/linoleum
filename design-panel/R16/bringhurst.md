# Critic: Bringhurst (anchor), round R16

Observed:
- /config/linoleum/site/index.html: 63-64 (track rows), 99 and 1854 (silence note), 140 (status-waiting, nowrap ellipsis), 146-147 (queue list cap and fade), 1841 (silence title kept), 2170 (queue folds when scenes exist), 2275-2276 (status bar).
- Renders m39-phone: phone-02, phone-05, phone-08, phone-12. m39-desktop: desktop-05, desktop-08, desktop-12. Both results files: 15 of 15 states, zero overflow, zero under 44 px, zero tiny text, pageErrors empty.
- Exports (results downloaded durations): phone 33.370 s against edit 33.35; desktop 33.290 s against edit 33.19.

Findings:
F1 [praise] R15 F1 holds: queue folds once scenes exist (phone-05); "Scenes 0 / 2 waiting" splits cleanly (phone-02).
F2 [defect] R15 F2 partly resolved. With no scenes, phone-02 still cuts nature.webm at the monitor edge (y 573); the fade at line 147 ends near y 688, out of sight. Non-blocking.
F3 [defect] R15 F3 open: phone-05 status leaves "sections." alone on line 2. Cosmetic.
F4 [praise] R15 F4 resolved: visible "No speech detected here" on silence cards (line 1854; phone-05 Scene 7, desktop-05).
F5 [claim] R15 F5: phone +0.02 (33.370 s against 33.35); desktop +0.10007 (33.290070 s against 33.19). Desktop sits on the 0.1 s criterion; not reopened.
F6 [defect] R15 F6 open: lanes-duplicate-390 not recaptured (deferred in M39); phone-08 shows Overlay 2's chip row cut at the pane foot with no scroll cue. Non-blocking.
F7 [claim] Line 140 (nowrap, ellipsis): with three or more waiting files and scenes present, later names are cut and only the hover title shows them. Not measured.
Verdict: ACCEPT. No blocking defect; the round is quiet. Open and non-blocking: F2, F3, F6, F7.

Requested change:
- Line 147: cap the waiting list so its fade sits above the stack foot at 390, or hide the queue body while the monitor shows.
- Reword the 390 Find speech status so "sections." does not stand alone.
- Recapture lanes-duplicate-390 scrolled to Overlay 1's third chip row, and add a scroll cue to the lanes pane.
- Let the waiting line wrap, or show a count with the names, so three names are visible without hover.
- Record the desktop +0.10007 reading in DESIGN-LOG beside the ledger.
