# Critic: Mace (anchor), round R12

Observed:
- m32-overlap-1280 (Overlay 1 segment at x=378, width 81 px of 570; Main 1 is 2 s), m32-two-play-390, m32-unplaced-390 ("1 not played", no segment), phone-08 and desktop-08 (Tracks), phone-03 and phone-05 (tab "Scenes 4 · 1 waiting" wraps; first card's Leave out and Remove cut at the stack foot), phone-05a (same state as phone-05).
- phone-results.json step 12: "File is 0:33.48 long; the edit is 0:33.35". desktop-results.json: "0:33.19 ... 0:33.19". Step-12 scene labels: 10 each, identical. silenceLabels null everywhere.
- site/index.html:89-90 (silence container query), :1583-1603 (export hold), :1896-1926 (TimelineTrack, overlapsOnA), :2247-2266 (drawOverlayCanvas), :1900 (track A label "Main").
- AGENTS.md:65, :84, :96; DESIGN-LOG.md M32 and the F56 row (line 1095).

Findings:
F1 [praise] R11 F3 (blocking, Cairo) is resolved. The lane draws one segment per overlap with the same-source Main scene, and the 1280 probe shows Overlay 1 at 0% width 14.3%, the range playback plays.
F2 [praise] R11 F7 and F8 are resolved. An unplaced clip shows "1 not played" as visible text at 390.
F3 [defect] R11 F2 is open: the first card's action row is cut at the stack foot (phone-03). Non-blocking.
F4 [defect] R11 F3 and F4 are open: the tab label wraps while a file waits; phone-05a repeats phone-05. Non-blocking.
F5 [defect] R11 F5 is open: no render at 56 px or wider shows a silence label. Non-blocking.
F6 [claim] R11 F6 is withdrawn and corrected: the step-12 labels match on both viewports. Resolved.
F7 [claim] R11 F7 is resolved (AGENTS.md:96 no longer says "0.3 s"). New: AGENTS.md:65 says track A is "labelled A", but index.html:1900 labels it "Main". Non-blocking.
F8 [defect] R11 F8 is not resolved; it has got worse. The phone 10-scene export runs +0.13 s over the edit, past the 0.1 s criterion of M28 (M31 was +0.09 s). The record now says OPEN, which is honest, but the criterion is missed and the cause is not measured. Blocking.

Verdict: OBJECT. Blocking: F8 (export length against the 0.1 s criterion).

Requested change:
- Run the phone 10-scene export at least three times on this build. Either bring the file within 0.1 s of the edit, or amend the M28 criterion in DESIGN-LOG with the measured spread.
- Keep the tab label on one line at 390 while a file waits, and keep the first card's action row whole.
- Change AGENTS.md:65 to "labelled Main", or correct the label.
- Capture a silence segment at 56 px or wider.
