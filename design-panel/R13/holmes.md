# Critic: Holmes (anchor), round R13

Observed:
- /config/linoleum/site/index.html:894 (syncTracksBC), 1443 (syncExportTracksBC), 1913-1944 (overlapsOnA, unclaimed), 1948 (not played label), 1965-1971 (bc-clips: bc-num, Leave out, Remove), 2273 (render captures history), 2295 (drawOverlayCanvas).
- /config/linoleum/AGENTS.md:80.
- m33b phone-results.json and desktop-results.json: 15 of 15 states each.
- Screenshots: phone-03-stack-after-split.png, phone-08-overlay-tracks-b-c.png, desktop-08-overlay-tracks-b-c.png, desktop-12-export-done.png.

Findings:
F1 [praise] R12 F1 holds: 15 of 15 states per size, zero overflow, zero sub-44 px targets, zero tiny text, zero page errors.
F2 [praise] R12 F2 and F9 hold: overlay matching by source and time at 894, 1443 and 2295; the lane uses the same rule at 1913.
F3 [praise] R12 F3 resolved: Leave out and Remove are 44 px targets under each overlay bar (1965-1971), and undo covers them because render captures history (2273).
F4 [claim] R12 F3's phone surplus is resolved by labelling: F56 stays open. M33 omits the viewport edit totals (0:33.35 phone, 0:33.19 desktop, same labels) that R12 F6 called unexplained.
F5 [claim] R12 F5 is answered by code (894, 2295) and a paused-state probe, not by the requested cross-source frame.
F6 [defect] R12 F4 still open: phone-03 cuts the first card's actions and desktop-12 scrolls its title out. Non-blocking.
F7 [defect] New, minor: the clip-number label (1968) sits on the playhead at 0:00 in phone-08 and desktop-08.
F8 [claim] AGENTS.md:80 omits the Main source match that code applies at 1443. Record drift.
F9 [claim] The duplicate-clip case and chip actions are probe-only; no capture shows "1 not played" with chips.

Verdict: ACCEPT. No blocking defect.

Requested change:
- Reserve the first card's action row (F6).
- Offset the bc-num label off the playhead, or hide it at 0:00 (F7).
- Add the Main source match to AGENTS.md:80 (F8).
- Restate the viewport edit-total gap in the M33 record (F4).
- Capture the duplicate-clip state once (F9).
