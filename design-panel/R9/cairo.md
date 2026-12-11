# Critic: Cairo (anchor), round R9

Observed:
- site/index.html:1881-1910 (TimelineTrack, sequenceStartOfSource and the fallback at 1910), :869-882 (syncTracksBC), :800 and :834 (enabled toggles). AGENTS.md:84 and :96.
- desktop-08-overlay-tracks-b-c.png: Overlay 1 block at x 432 against Main scene 2 at 432; Overlay 2 at 501 against Main scene 3 at 499.
- m29-tracks-390-20261211110419.png: Overlay 1 clips at x 100 and 237, Overlay 2 at 167, against Main scenes at 100, 167 and 237.
- phone-04, phone-05 and desktop-04 PNGs; phone-12 and desktop-12 status text; both results JSON files.

Findings:
F1 [praise] R8 F7 is resolved. TimelineTrack places each clip at sequenceStartOfSource(trimIn), and desktop-08 and the 390 Tracks capture show the clips under the Main scenes they play with (within 2 px at 1280).
F2 [claim] R8 F3 is resolved by the separate Tracks capture. phone-08 still shows the Scenes pane, and both results files record trackRows [0,0,0] at 390, so the phone step 08 still does not open Tracks (as Krug F6).
F3 [claim] R8 F2 holds. AGENTS.md:96 "up to about 0.2 s short" matches phone-12 (33.38 s against 33.4 s) and desktop-12 (33.04 s against the 33.2 s total).
F4 [defect] R8 F4 is open. "Scenes 4 · 2 waiting" (phone-04) and "Scenes 9 · 1 waiting" (phone-05) wrap to two lines. Deferred; non-blocking.
F5 [defect] R8 F5 is open. desktop-04 shows "Split + speech" alone on row two. Deferred; non-blocking.
F6 [defect] R8 F6 is open. phone-05 status runs three lines and the stack is 332 px, against 360 px at step 00.
F7 [defect] New, non-blocking. index.html:1910 falls back to raw trimIn when no enabled Main scene covers the clip's source. Leaving that Main scene out (toggle at :800) draws the overlay clip at a source-seconds position where it never plays. AGENTS.md:84 admits the agreement holds only while a Main scene shows the source, but the lane still draws the clip. From code reading; not reproduced in a render.

Verdict: ACCEPT. No blocking defect. R8 F7, the blocking item, is resolved.

Requested change:
1. Draw a clip with no covering enabled Main scene as inactive (dimmed, unplaced), not at raw trimIn (F7).
2. Open the Tracks pane in phone harness step 08 and record its metrics (F2).
3. F4 to F6 stay deferred as layout polish.
