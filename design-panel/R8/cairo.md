# Critic: Cairo (anchor), round R8

Observed:
- m28-desktop/desktop-08-overlay-tracks-b-c.png: Overlay 1 block at x about 447, Overlay 2 block at about 515; Main scene 2 starts at about 432, scene 3 at about 499; the trim panel shows scene 1 in point 0:00.8.
- m28-desktop/desktop-04 and desktop-05, m28-phone/phone-04, phone-05 and phone-12, and both results JSON files (phone trackRows [0,0,0]: Tracks never opened).
- site/index.html:1901 (left = s.trimIn / totalA), :869-882 (syncTracksBC maps sequence time to absolute source time), AGENTS.md:84.

Findings:
F1 [praise] R7 F1 and F2 hold. phone-04: the waiting files fold to one summary line. phone-05: the silence card's Leave out and Remove sit inside the stack (209 to 541 px).
F2 [claim] R7 F4 is resolved. M26 corrects the 0.8 s figure, and AGENTS.md:96 now says "about 0.2 s", which matches phone-12 (33.2 s against 33.4 s).
F3 [claim] R7 F3 is not re-observed. The R8 phone steps never open Tracks, so the R6 image is the only phone Tracks evidence.
F4 [defect] R7 F5 is open. phone-04 and phone-05: "Scenes 4 · 2 waiting" wraps to two lines.
F5 [defect] R7 F6 is open. desktop-04: "Split + speech" sits alone on row two.
F6 [defect] R7 F7 is open. phone-05: the status runs three lines and the stack is 332 px, down from 360 px in phone-04.
F7 [defect, blocking] New. The overlay lanes place each clip at its source in-point (left = trimIn / totalA), but syncTracksBC starts the clip where track A reaches that source time, which is a sequence time. In desktop-08 both overlay blocks sit 0.8 s late against the Main scene they play under, the length of scene 1's trim-in. Overlay 1 is drawn at source 4.0 (about 3.97 s) and plays from 3.2 s; Overlay 2 is drawn at source 8.0 (about 7.93 s) and plays from 7.2 s. Any earlier trim or second source widens the error, and a clip whose in-point passes the edit's total is drawn past the lane (the overflow is visible). AGENTS.md:84 states the opposite.

Verdict: OBJECT. Blocking item: F7.

Requested change:
1. Place each overlay clip at the sequence time where syncTracksBC starts it: accumulate track A durations up to the scene that covers the clip's trimIn, add the offset, and clamp to the lane. Or label the lane as source time and say so in AGENTS.md:84.
2. Correct AGENTS.md:84 to match whichever is chosen.
3. Open the Tracks pane in the phone harness and capture it (F3).
4. F4 to F6 stay deferred as layout polish.
