# Critic: Holmes (anchor), round R14

Observed:
- /config/linoleum/site/index.html:1925-1929 (overlapsOnA matches m.sourceId === s.sourceId), 1977-1981 (bc-clips rows), 2014-2022 (SOURCE_BARS, colorFor).
- /config/linoleum/AGENTS.md:80 (now names the Main scene's source).
- Fresh renders, m37b phone and m37 desktop: phone-results.json and desktop-results.json (15 of 15 states each, zero overflow, under-44 px, tiny text and page errors); phone-03, phone-05, phone-08; desktop-03, desktop-05, desktop-08, desktop-12.
- /config/linoleum/design-panel/evidence/M37: lanes-duplicate-390.png, lanes-silence-1280.png.
- DESIGN-LOG.md M35 to M37.

Findings:
F1 [praise] R13 F1 to F3 hold: 15 of 15 states per size, Leave out, Remove and Put back are 44 px targets, and undo covers them.
F2 [praise] R13 F7 resolved: the chip number sits off the playhead (phone-08 at x 218, playhead 197; desktop-08 at 389, playhead 379). R13 F8 resolved: AGENTS.md:80 names the Main source match. R13 F9 resolved: lanes-duplicate-390.png shows one segment and "1 not played".
F3 [defect] R13 F6 partly open: phone-03 shows the first card's full action row, but desktop-12 (after export) scrolls scene 1 out while the trim panel reads "Scene 1 of 10". Non-blocking.
F4 [claim] R13 F4 is open in the record: both totals are stated (0:33.35 phone, 0:33.19 desktop), but no entry says why one ten-scene edit gives a 0.16 s different total per viewport.
F5 [defect] R13 F5 is still open. overlapsOnA plays a clip only over Main scenes of its own source, so the cross-source frame does not play. The M37 heading "different-source overlay" names a same-source measurement. The owner decision is logged. Non-blocking.
F6 [defect] New, minor: phone-05 clamps the Find speech status at "scored...", so the rest of the sentence cannot be read.
F7 [claim] Export at phone is 0:33.44 against 0:33.35 (+0.09 s), desktop +0.01 s. Inside the 0.1 s criterion, which is not reopened; phone margin is 0.01 s.
F8 [praise] Silence labels: lanes-silence-1280.png shows the 58 px label and hides the narrower ones; phone hides all five.

Verdict: ACCEPT. No blocking defect.

Requested change:
- Keep scene 1 in view after export on desktop (F3).
- Record why the two viewports' edit totals differ (F4).
- Rename the M37 heading to same-source, and log the cross-source case as an open owner decision (F5).
- Let the Find speech status wrap in full on phone (F6).
