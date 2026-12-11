# Critic: Aristotle (anchor), round R11

Observed:
- m31-phone-20261211112737/phone-05-stack-two-sources-speech.png and phone-05a-nature-waiting-in-queue.png: identical, fold closed. desktop-05a-nature-waiting-in-queue.png: fold closed.
- phone-08 and desktop-08 (overlay-tracks-b-c): Tracks pane, clips at the Main starts of their source.
- m31-two-390-20261211112223.png (Overlay 1 at x 258 under Main 5; Overlay 2 at x 98 under Main 1) and m31-two-1280-20261211112223.png (x 704 and 378).
- phone-results.json step 12: "File is 0:33.44 long; the edit is 0:33.35" (ffprobe 33.4405). desktop-results.json: "0:33.25" and "0:33.19" (ffprobe 33.2493).
- site/index.html lines 28, 89, 115; lines 1917 to 1925 (unplaced clips skipped on the lane); 1920 (hover title); 1597 to 1602 (last-frame hold).
- DESIGN-LOG.md line 1095 (F56 row, "about 0.2 s"), line 1328 (Frontier after M27), line 1368 (R9 resolution).

Findings:
F1 [praise] R9 F1 and F3 resolved: the transport ends at 755 px, above the tab bar at 390 (phone-05). The silence label hides through the container query at line 89.
F2 [praise] R9 F2, F7 and F8 resolved: z-index appears only at lines 28 and 115; the 0.3 s range sentence is gone from AGENTS line 96; the m31 regression is 15 of 15 per viewport with no page errors.
F3 [praise] Overlay placement matches the record in both two-source PNGs.
F4 [claim] R9 F4 open: phone-05a and desktop-05a still show the closed fold, and the rename was deferred. Non-blocking.
F5 [defect] R9 F5 is recorded as done but is not. DESIGN-LOG line 1368 says the F56 row and Frontier after M27 "carry the range". Line 1095 still reads "about 0.2 s" and line 1328 has no range. Non-blocking, but the record misstates the state.
F6 [claim] M31 names the unheld last frame as the cause, yet single-scene exports still miss by 0.035 and 0.042 s, which the hold should cover. The 0.02 s start offset explains part; the rest is unmeasured. The 0.1 s criterion still holds.
F7 [claim] The closest result is not cited: the harness phone-12 is +0.09 s and desktop-12 +0.06 s. The M31 table holds only probe runs.
F8 [claim] Unplaced overlay clips vanish from the lane. The only cue is a hover title (line 1920), which touch users on the phone cannot see. Non-blocking.

Verdict: ACCEPT. No blocking item. F4 to F8 are non-blocking.

Requested change:
- Rename phone-05a and desktop-05a, or open the fold before capture.
- Put "0.2 s" at line 1095 and the range at line 1328, or drop the line 1368 claim.
- Reword the M31 cause; list the single-scene residual as unexplained.
- Add the harness phone-12 and desktop-12 figures to the M31 table.
- Give unplaced clips a visible cue on the lane, or record that as deferred.
