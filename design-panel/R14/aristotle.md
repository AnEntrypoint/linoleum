# Critic: Aristotle (anchor), round R14

Observed:
- site/index.html: .status two-line clamp 138; status line with the waiting note 2273; .bc-clips padding 67; TimelineTrack 1925-1990; export endScene 1595-1609; silence container query 93-94.
- phone-05a-nature-waiting-in-queue.png, phone-08-overlay-tracks-b-c.png, desktop-08-overlay-tracks-b-c.png, evidence/M37 lanes-duplicate-390.png, lanes-put-back-390.png, lanes-placed-390.png, lanes-silence-1280.png, preview-overlay-playing-390.png.
- phone-results.json and desktop-results.json: zero overflow, under-44, tiny text and page errors in all 13 steps; step 12 "0:33.44 vs 0:33.35" (phone), "0:33.20 vs 0:33.19" (desktop).
- DESIGN-LOG.md 596, 1089, 1095, 1383, 1419, 1441-1443, 1472; AGENTS.md 97.

Findings:
F1 [praise] R13 F3 resolved: phone-05a, with the fold closed, shows "Waiting to be added: nature.webm" in the status bar.
F2 [praise] R13 F8 resolved: the bc-num chip sits clear of the playhead in phone-08 and desktop-08.
F3 [praise] R13 F4, F5 and F7 resolved in the record: "The cause was" and "can only add time" are gone; 1441 gives -0.042 to +0.071; 1443 is scoped to M31 onward.
F4 [claim] R13 F6 open: AGENTS.md 97 has no residual wording. Non-blocking.
F5 [claim] F56: M35 closes it on six runs, but the F56 row (1095) still reads OPEN. The M36 and M37 phone runs read +0.09 s and the desktop runs +0.01 s. None breaks 0.1 s, so nothing is reopened. All ten post-M35 ten-scene runs are positive, and the phone margin is 0.01 s.
F6 [defect] F39 regressed on the phone: the two-line clamp (138) cuts the gloss in phone-05a at "scored...", so "no speech" is not visible on touch. M12 closed F39 on that visibility (596, 1089). Non-blocking; reopen F39 for 390.
F7 [claim] lanes-duplicate-390.png: a grey block labelled "2" sits in the Overlay 1 row. The code (1951-1956, 1973) draws the first copy as "1" and leaves the second unplaced. Either the crop bleeds from the Main row or two copies are drawn. Recapture with the full lane. Non-blocking.
F8 [claim] The M37 different-source limit follows from copySceneToTrack: overlay clips are copies of Main scenes, and "1 not played" shows when the Main scene is removed. Acceptable; the owner decision stands.

Verdict: ACCEPT. Blocking items: none. No measured run breaks the 0.1 s criterion.

Requested change:
- AGENTS.md 97: state the residual (ten-scene +0.01 to +0.09 s; single-scene about -0.03 s; cause unmeasured).
- Update the F56 row with the M35-M37 runs and the phone margin.
- Show the full status gloss on 390 (three lines, or the gloss beneath the status) and reopen F39 for the phone.
- Recapture lanes-duplicate-390 with the full Overlay 1 row.
