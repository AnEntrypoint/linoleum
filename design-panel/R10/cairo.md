# Critic: Cairo (anchor), round R10

Observed:
- site/index.html:1903-1919 (sequenceStartOfSource; null fallback at 1919), :869-900 (syncTracksBC match), :1753 and :1772 (Main in/out edits, which leave overlay clips alone).
- desktop-08-overlay-tracks-b-c.png, phone-08-overlay-tracks-b-c.png, m30-tracks-390-20261211111220.png, phone-04, phone-05, desktop-04, phone-12 and desktop-12 PNGs; both results JSON files.

Findings:
F1 [praise] R9 F1 holds. desktop-08: Overlay 1 clip at x 432 against Main scene 2 at 432; Overlay 2 at 501 against Main scene 3 at 499.
F2 [claim] R9 F2 is not done. phone-08 still shows the Scenes pane, and both JSON files record trackRows [0,0,0] at step 08. m30-tracks-390 is byte-identical (same md5) to m29 and r6-tracks-390, so it is a copy, not a capture of 170a978.
F3 [claim] R9 F3 holds. phone-12 reads 33.24 against 33.35 (-0.11 s); desktop-12 reads 33.01 against 33.19 (-0.18 s); "up to about 0.2 s" matches.
F4 [defect] Open, deferred. phone-04 "Scenes 4 · 2 waiting" and phone-05 "Scenes 9 · 1 waiting" wrap to two lines.
F5 [defect] Open, deferred. desktop-04 "Split + speech" sits alone on row two.
F6 [defect] Open, deferred. phone-05 status runs three lines; stack height 332 against 360 at step 00.
F7 [defect] Blocking, reopened with wider scope. M28 says the null fallback needs a left-out Main scene. That is wrong: Main in/out edits (:1753, :1772) leave overlay clips alone. Once a Main in point passes a copied clip's trimIn, sequenceStartOfSource returns null; the lane draws the clip at raw trimIn and syncTracksBC plays nothing there. That is the lane-versus-playback mismatch R8 F7 was blocked on. From code reading; not rendered.

Verdict: OBJECT. Blocking: F7.

Requested change:
1. At index.html:1919, draw a clip with no covering enabled Main scene as inactive and unplaced, not at raw trimIn. Correct AGENTS.md:84 and the M28 scope sentence.
2. Re-take the phone Tracks capture at harness step 08 on 170a978, not a copy.
3. F4 to F6 stay deferred as layout polish.
