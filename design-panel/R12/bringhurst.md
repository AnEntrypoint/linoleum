# Critic: Bringhurst (anchor), round R12

Observed:
- /config/linoleum/site/index.html: 140 (40vh cap, no fade), 1406 (no speech), 1644 (export status), 1909 to 1926 (overlapsOnA, "not played"), 2111 (tab label), 2202 (to reorder).
- m32-phone-20261211113857: phone-02, phone-05, phone-08, phone-12; phone-results.json (pageErrors empty, 15 steps).
- m32-desktop-20261211113857: desktop-08 (lanes), desktop-results.json (pageErrors empty; export 33.19 against 33.19).
- m32-overlap-1280-20261211112223.png, m32-two-play-390-20261211112223.png, m32-unplaced-390-20261211113857.png.

Findings:
F1 [praise] R11 F1 holds: the queue folds to "1 waiting" once scenes exist (phone-05).
F2 [defect] R11 F2 open: line 140 still caps the queue at 40vh with no fade; phone-02 cuts the kitchen.webm card mid-row. Deferred.
F3 [praise] R11 F3 resolved: lines 1406 and 2202 bind "no speech." and "to reorder." with U+00A0; phone-05 shows both whole.
F4 [defect] R11 F4 open: line 2111 still wraps "Scenes 0 · 2 / waiting" (phone-02) and "Scenes 9 · 1 / waiting" (phone-05). Deferred.
F5 [claim] R11 F5 not resolved as asked: line 1644 names no cause and still shows both lengths. The phone run is now +0.13 s (33.48 against 33.35), outside M28's 0.1 s criterion (R11 saw +0.09 s). The M32 reading "the hold can only add time" is unmeasured. Non-blocking.
F6 [praise] R11 F6 holds. The blocking R11 F3 fix is visible: desktop-08 places Overlay 1 at x=432 and Overlay 2 at x=501, the starts of Main 2 and 3; the 1280 overlap probe draws one 14.3% segment over the covered 0 to 2 s. Unplaced clips show "1 not played" (m32-unplaced-390).
F7 [praise] Both renders: no overflow, no small targets, no tiny text, no page errors.

Verdict: ACCEPT. No blocking defect. F2, F4 and F5 stay open and non-blocking.

Requested change:
- Line 140: drop the 40vh cap or add a bottom fade.
- Line 2111: shorten the tab label so it stays on one line at 390.
- Line 1644: show the file length alone, or name the cause in one clause.
