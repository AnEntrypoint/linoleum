# Critic: Shklovsky (anchor), round R11

Observed:
- phone-05-stack-two-sources-speech.png, desktop-05-stack-two-sources-speech.png, desktop-05a-nature-waiting-in-queue.png (waiting file, Find speech status, closed fold).
- desktop-01-import-prompt-one-pending.png (kitchen.webm row: As is, Split, Split + speech).
- desktop-08-overlay-tracks-b-c.png, phone-08-overlay-tracks-b-c.png (Tracks tab).
- desktop-12-export-done.png, phone-12-export-done.png (status lines).
- m31-two-1280 and m31-two-390 PNGs (two-source fixture).
- index.html:1404-1406 (Find speech status), 1917-1920 (unplaced count, title only), 2137 (queue fold).
- phone-results.json: stack 360 px at step 03, 332 px at step 05.

Findings:
F1 [praise] R9 F1 holds: the phone status runs whole over three lines. The Scenes tab label still wraps (phone-05); deferred.
F2 [praise] R9 F2 holds: the silence card offers Leave out and Remove only (phone-05); the hatched sliver has no word (desktop-08).
F3 [praise] R9 F3 holds: kitchen.webm shows its three modes in the first view (desktop-01).
F4 [praise] R9 F4 holds and widens: Overlay 1 starts at Main 2 (desktop-08); both two-source fixtures place each clip under its own source.
F5 [claim] Partly open: both exports now run long, by 0.06 s (desktop) and 0.09 s (phone). The 0.01 to 0.07 s record range covers the 46 s stack only.
F6 [defect] Open: after Find speech, nature.webm is named nowhere on screen; the fold stays closed; the only trace is "1 waiting". Third deferral. Non-blocking.
F7 [defect] New: a clip no Main scene covers vanishes from the lane; its only signal is a title tooltip that touch and keyboard users never see. Non-blocking.
F8 [defect] Carried: the stack drops 28 px when the three-line status appears. Non-blocking.

Verdict: ACCEPT. No blocking defect.

Requested change:
- F6: name the waiting file in the Scenes status after a run, or open the queue fold then (index.html:1404-1406, 2137).
- F7: show the unplaced count as visible text on the Overlay row.
- F8: reserve the status height.
- F5: state the tolerance and the stack length of the residual range.
