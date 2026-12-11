# Critic: Aristotle (anchor), round R18

Observed:
- m46-phone-20261211153921/linear-edit.webm: ffprobe 33.310480 s against the edit 0:33.35 (-0.039 s). m46-desktop-20261211153921/linear-edit.webm: 33.143359 s against 0:33.19 (-0.047 s). Both files carry one run stamp (written 15:40 and 15:41).
- phone-08-overlay-tracks-b-c.png: the pane fade sits over the Overlay 2 row. desktop-08: no fade, both rows visible.
- desktop-05-stack-two-sources-speech.png: "TRIM · SCENE 1 OF 9" visible after Find speech.
- phone-02-import-second-dropped-while-modal-open.png: "Waiting to be added: kitchen.webm, nature.webm" on one line at 390.
- site/index.html line 65 (data-more mask), 407 (EXPORT_DRAW_INTERVAL_MS), 1571-1617 (carryOverrun), 1889 (silence note), 1999 and 2019 ("not played").
- AGENTS.md line 96 states the measured export range. design-panel/evidence/M45 does not exist.

Findings:
F1 [praise] R17 F1 (blocking) is resolved. M43 gives twenty sequential exports: desktop -0.031 to +0.014 s, phone -0.073 to +0.021 s, no page errors. The M46 renders are -0.039 and -0.047 s. All lie inside 0.1 s.
F2 [praise] R17 F2 is resolved. AGENTS line 96 and DESIGN-LOG M41 correct the "closed" claim. The twenty-run harness lives in the scratchpad, not the repo.
F3 [claim] M45's fixes have no captures on disk. The "not played" chip, the 360 px waiting line (336 of 336 px) and the Trim header rest on probe-items.js in the scratchpad. No M46 render shows an unplaced clip or 360 px.
F4 [defect] Source-time matching means a clip from another source plays nowhere, which is the core overlay case in a multi-source stack. The scene-pane note "Overlay 1 and 2 play over Main" (desktop-08, phone-05) says otherwise. Non-blocking.
F5 [praise] R17 F4 is resolved as a cue: the fade appears at the lanes foot. The chips still need a scroll, and the fade dims Overlay 2's label.
F6 [claim] R17 F3 (silence note) is in code at line 1889, but no M46 capture shows a silence card, so it is not re-seen this round.

Verdict: ACCEPT. No blocking defect.

Requested change:
- Capture the unplaced "not played" chip, the 360 px waiting line and a scrolled lane into design-panel/evidence/M45.
- Reword the scene-pane note to say overlay clips play over Main scenes of their own source.
