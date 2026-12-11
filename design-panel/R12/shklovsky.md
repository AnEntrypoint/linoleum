# Critic: Shklovsky (anchor), round R12

Observed:
- m32-overlap-1280-20261211112223.png: one Overlay 1 segment, 14.3% of the lane, under Main scene 1.
- m32-unplaced-390-20261211113857.png: "1 not played" under Overlay 1.
- m32-two-play-390-20261211112223.png and m31-two-390-20261211112223.png: Overlay 1 under Main 5, Overlay 2 under Main 1.
- phone-05-stack-two-sources-speech.png, desktop-05a-nature-waiting-in-queue.png; phone-results.json (stack 360 px at step 03, 332 px at step 05).
- phone-12-export-done.png and desktop-12-export-done.png (status lines).
- site/index.html:870-902 (syncTracksBC), 1909-1926 (overlapsOnA, unplaced note), 1404-1409 (Find speech status), 2137-2138 (queue fold).

Findings:
F1 [praise] R11 F3 (blocking, lane against playback) is resolved. overlapsOnA draws one segment per overlap, and the 1280 probe shows the 2.0 s overlap as 14.3% of the lane. syncTracksBC (870-902) uses the same source and time predicate, so the lane and playback agree.
F2 [praise] R11 F7 and F8 are resolved. "1 not played" is visible text on the Overlay label at 390, with no hover needed.
F3 [praise] R11 F1 to F4 hold. The phone status runs whole over three lines; the silence card offers Leave out and Remove only; the kitchen modes show in the first view; two-source clips sit under their own Main scenes (390 image; 1280 per the M31 measurement).
F4 [defect] R11 F6 is still open. After Find speech, nature.webm is named nowhere on screen; the fold is closed and the only trace is "1 waiting" (desktop-05a). Non-blocking; third deferral.
F5 [defect] R11 F8 is still open. The stack drops from 360 to 332 px when the status wraps to three lines (phone-results.json). Non-blocking.
F6 [claim] R11 F5 is still open. The phone export reads "File is 0:33.48 long; the edit is 0:33.35" (+0.13 s, past the 0.1 s criterion); the desktop reads 0.00. The status gives both numbers with no tolerance, so a user cannot tell whether the gap matters. DESIGN-LOG marks F56 OPEN, which is the honest record.

Verdict: ACCEPT. No blocking defect. R11's blocking finding is resolved; F4 to F6 are non-blocking.

Requested change:
- F4: name the waiting file in the Scenes status after a run, or open the queue fold then (index.html:1404-1409, 2137).
- F5: reserve the status height so a wrapped status does not move the stack.
- F6: state the tolerance on screen, or leave the length figures out of the status until F56 closes.
