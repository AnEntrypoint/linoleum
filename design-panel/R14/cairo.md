# Critic: Cairo (anchor), round R14

Observed:
- site/index.html:1960 ("N not played" track note), 1977-1983 (bc-clips chips with Leave out, Put back and Remove), 2156 (Scenes tab with waiting badge), 2273 (status bar, waiting line).
- m37b-phone-20261211130347: phone-03, phone-04, phone-05, phone-08, phone-12; phone-results.json (statusText, export length).
- m37-desktop-20261211130102: desktop-01, desktop-04, desktop-05, desktop-08, desktop-12; desktop-results.json.
- design-panel/evidence/M37: lanes-duplicate-390, lanes-put-back-390, lanes-silence-1280.

Findings:
F1 [praise] R13 F6 resolved. The chip numbers sit clear of the playhead line (phone-08 chip at about x 218, line at 197; desktop-08 chip at 389, line at 379). R13 F1 chips remain and are undoable.
F2 [praise] R13 F4 resolved on the tab. M36 stacks "Scenes 4" over "1 waiting" on phone-03, phone-04 and phone-05, one line each. In desktop-01 "Split + speech" stays on row one; only "Remove" wraps.
F3 [defect] R13 F3 open. Line 1960 is still plain text with no action, and the lanes-duplicate-390 capture shows the same label. Non-blocking.
F4 [defect] New, low. On phone-05 the status clamps to two lines and ends "scored...", so "no speech." is lost; the full text is only in the title. The overflow metric does not catch a line clamp. Non-blocking.
F5 [claim] R13 F2 open. No capture in M37 of a partly covered clip at 0 s and 2 s.
F6 [claim] R13 F5 holds on this run: phone 33.44 against 33.35 (+0.09), desktop 33.20 against 33.19 (+0.01). The phone margin is thin; the 0.1 s criterion is unchanged and is the user's decision.
F7 [defect] New, low. Once scenes exist the queue folds, yet the status says "choose how to add it" (phone-04, desktop-04). The mode row sits inside the closed disclosure, so the choice needs an extra tap.

Verdict: ACCEPT. No blocking item.

Requested change:
1. Point "N not played" to its chips, or drop it (R13 change 1).
2. Keep the silence sentence at phone width: allow a third status line, or move the explanation off the clamped line.
3. Open the queue, or show its mode row, while a file waits.
4. Capture a partly covered clip at sequence 0 s and 2 s (R13 change 2).
