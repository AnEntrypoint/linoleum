# Critic: Debord (anchor), round R4

Observed:
- desktop-12-export-done.png: "0:33.2 total" beside "Export complete — download started" (10 scenes, Overlay 1 and Overlay 2 populated).
- linear-edit.webm, the same 10-scene edit: desktop run 33.06 s, phone run 33.19 s (ffprobe).
- site/index.html:1615 (export status), 1848 (total label), 196 and 2122 (RNNoise network note); manifest.webmanifest description "a video editor that runs in the browser".
- phone-05-stack-two-sources-speech.png, y about 905 to 1005: the queue card's button row is cut where the first stack card begins.
- desktop-05-stack-two-sources-speech.png: the 0.3 s silence segment in the Main lane (x about 862) is a sliver with no word.
- DESIGN-LOG.md, M18: F40 criterion (file within 0.1 s of the total), closed on a four-scene kitchen export; F56 open, loss about 0.02 s per scene.

Findings:
F1 [defect, blocking]: The desktop file of the ten-scene edit is 0.14 s shorter than the displayed 33.2 s; the phone file of the same edit is within 0.01 s. The M18 model predicts about 0.2 s for ten scenes, so the loss is neither stable nor measured at this length. The F40 criterion fails on one run.
F2 [claim]: F40 was closed on four scenes. That does not support the total announced for a ten-scene export.
F3 [praise]: Overlay clips sit at their times on track A (4.0 s and 8.0 s, desktop-08). The RNNoise network note now shows in the tooltip and the card text (phone-05). R3 F2 and F3 are closed.
F4 [defect, non-blocking]: The queue card's buttons are clipped under the first stack card on the phone (phone-05).
F5 [claim, non-blocking]: At 0.3 s the silence segment is about 4 px wide, so the lane word promised in M13 (F48) does not show there.

Verdict: OBJECT (blocking: F1)

Requested change:
F1: Measure the ten-scene edit on three desktop and three phone runs. Make the file length equal the sum of the trimmed scenes within 0.1 s on each run, by removing the per-scene clock-wait loss or compensating for it, or show the measured file length beside the total after export.
F2: Keep F56 open until F1 holds at ten scenes.
F4: Keep the queue card's bottom edge clear of the stack on phone widths.
F5: Label the silence segment at its drawn width, or state that the stack card carries the word.
