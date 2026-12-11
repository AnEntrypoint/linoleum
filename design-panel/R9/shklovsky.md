# Critic: Shklovsky (anchor), round R9

Observed:
- phone-05-stack-two-sources-speech.png and desktop-05-stack-two-sources-speech.png (waiting file, Find speech status, closed fold).
- phone-05a-nature-waiting-in-queue.png and desktop-05a-nature-waiting-in-queue.png (same state as step 05).
- desktop-01-import-prompt-one-pending.png (kitchen.webm row and three mode buttons).
- desktop-08-overlay-tracks-b-c.png and m29-tracks-390-20261211110419.png (overlay clips against Main).
- desktop-12-export-done.png and phone-12-export-done.png (status lines; probes 33.039 s and 33.380 s in the results JSON).
- index.html:1403-1404 (Find speech status overwrites the waiting status); index.html:2107 ("N waiting"); index.html:2121 (queue fold open only when the stack is empty); index.html:1894 and 1909 (sequenceStartOfSource in TimelineTrack).

Findings:
F1 [praise] R8 F1 holds: the phone status runs whole over three lines (phone-05). The tab label still wraps ("Scenes 9 · 1 / waiting" in phone-05; "Scenes 4 · 1 / waiting" in the Tracks capture). Deferred, non-blocking.
F2 [praise] R8 F2 and F3 hold: the Scene 7 silence card carries Leave out and Remove only (phone-05, desktop-05). The sliver between Main lanes 6 and 8 is hatch with no word (desktop-12).
F3 [praise] R8 F4 holds: kitchen.webm with As is, Split and Split + speech shows in the first view (desktop-01).
F4 [praise] New: the overlay lane now shows the time each clip plays. Overlay 1's clip starts at x 432, the start of Main scene 2 (desktop-08); Overlay 2's clip starts at x 501, Main scene 3. At 390 the Overlay 2 clip at x 168 sits under Main scene 2 (tracks-390).
F5 [claim] R8 F5 holds as a status line: desktop-12 reads "File is 0:33.0 long; the edit is 0:33.2" (file 33.04 s). phone-12 reads 0:33.4 against 0:33.4 (file 33.38 s), a rounded match. The gap shows; its cause stays with F56, not this seat. Non-blocking.
F6 [defect] R8 F6 not resolved. With a file waiting (phone-05, desktop-05) the status after Find speech does not name nature.webm, and the fold stays closed (index.html:2121 opens only when the stack is empty). The only trace is "1 waiting" (index.html:2107). The name survives only on the Tracks status (tracks-390: "nature.webm is waiting: choose how to add it"). Deferred again, non-blocking.

Verdict: ACCEPT. No blocking defect.

Requested change:
- F6: keep the waiting file's name in the Scenes status after a run, or open the waiting fold when a file waits after a run (index.html:2121 open condition; status write at index.html:1403-1404).
- F1: the tab label wrap stays on the deferred list; no change requested from this seat.
