# Critic: Debord (anchor), round R21

Observed:
- site/index.html:65 (.pane-lanes fade), 72-74 (.bc-clip wrap), 2030-2036 (overlay chip rows under each track), 2344-2348 (syncLaneCue), 289, 297, 881 (undo, redo, removal status). git diff 324ff27..HEAD on site/index.html: only the three status lines were added.
- Fresh renders m50, both viewports: 15 of 15 steps, zero overflow, zero under-44 targets, zero page errors. Screenshots: phone-08-overlay-tracks-b-c.png, desktop-08-overlay-tracks-b-c.png, phone-09-after-undo.png, phone-10-after-redo.png, desktop-12-export-done.png; design-panel/evidence/M47/lanes-overlay-390-scrolled.png.
- Export against the edit (ffprobe): phone 33.292 s against 33.352 s (-0.060 s); desktop 33.158 s against 33.192 s (-0.034 s). Both inside 0.1 s; no run breaks the criterion.

Findings:
F1 [praise] R20 F1 holds. Overlay Remove sits inside the lanes pane at 390 (phone-08).
F2 [praise] The undo and redo lines the R20 round asked for are now set (Shklovsky R20 F5, Cairo R20 F12): "Undid the last change." (phone-09) and "Redid the last change." (phone-10) replace the stale copy line.
F3 [claim] R20 F3 open. Per-run export figures live only in DESIGN-LOG.md; the evidence folder holds screenshots, no run data.
F4 [defect] R20 F4 open. Chip rows still sit under the whole track (desktop-08: "1 Leave out, up, down, Remove" under Overlay 1). Unchanged since 324ff27.
F5 [defect] R20 F5 open. At 390 the fade dims the "Overlay 2" label and hides its chip row until the pane scrolls (phone-08). Non-blocking: the row is reachable by scrolling, and the 360 render was not repeated.
F6 [defect] R20 F6 open. No chip-rectangle check is in the repo (git ls-files has no probe or test file); the overlay and undo probes stay in the scratchpad.
F7 [claim] The removal line "Scene removed from the stack." (site/index.html:881) is verified by code only; no m50 step removes a scene.

Verdict: ACCEPT (no blocking item). By this seat's count R21 is quiet.

Requested change: (1) Keep the chip-rectangle check (390, 360, 1280) and the undo and removal status check in the repo as a regression. (2) Stop the fade covering the "Overlay 2" label at 390. (3) Place each overlay chip row under its own clip's bar at the next layout change (F4 remainder).
