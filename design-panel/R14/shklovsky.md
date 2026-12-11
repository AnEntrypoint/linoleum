# Critic: Shklovsky (anchor), round R14

Observed:
- phone-results.json and desktop-results.json: phone stack 364 px at steps 03 to 05b (R13 read 360 and 332); desktop stack 663 px; export status at step 12 reads "0:33.44 ... 0:33.35" (phone) and "0:33.20 ... 0:33.19" (desktop); pageErrors empty at both sizes.
- phone-05a-nature-waiting-in-queue.png and desktop-05a-nature-waiting-in-queue.png: status line second line "Waiting to be added: nature.webm"; phone scene 7 silence card keeps Leave out and Remove.
- phone-08-overlay-tracks-b-c.png and desktop-08-overlay-tracks-b-c.png: chip numbers sit right of the playhead line.
- evidence/M37 lanes-put-back-390.png, lanes-duplicate-390.png, lanes-duplicate-1280.png, lanes-silence-1280.png.

Findings:
F1 [praise] R13 F4 resolved: the waiting file is named under the status at both sizes. R13 F5 resolved: the stack holds its height through the status wrap. R13 F7 resolved: the chip number has a gutter. R13 F8 resolved: Put back, duplicate and silence states are captured. R13 F1 to F3 hold.
F2 [claim] R13 F6 partly resolved: both lengths show to 0.01 s; phone +0.09 s is inside 0.1 s but near its edge; no tolerance is stated. Non-blocking.
F3 [defect] lanes-duplicate-390.png: Overlay 1's two segments sit at y 0 to 58, over the Main bar and hiding its numbers 2 to 4. At 1280 the same state draws them in the Overlay 1 row. M37 logs this state as measured. Blocking.
F4 [claim] A left-out clip leaves the lane entirely (lanes-put-back-390.png). Non-blocking.
F5 [claim] M37 limit: a clip plays only over Main of its own source, so one source over another's footage reads "not played". Owner's decision. Non-blocking here.
F6 [claim] Silence hatch has no legend; at 1280 one segment carries "Silence" (lanes-silence-1280.png). Non-blocking.

Verdict: OBJECT. Blocking: F3 (duplicate-state overlay segments drawn over the Main bar at 390).

Requested change:
- F3: fix the Overlay 1 segment offset when a track holds two chip rows; re-render lanes-duplicate-390 and confirm Main numbers 1 to 5 read.
- F5: record the cross-source decision for the owner.
- F2: show the 0.1 s tolerance next to the export figures, or record that it stays out of the UI.
