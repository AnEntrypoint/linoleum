# Critic: Holmes (anchor), round R21

Observed:
- Fresh renders m50-phone-20261211163128 (phone-05, phone-08, phone-12; phone-results.json: zero overflow, under-44 and tiny at every step) and m50-desktop-20261211163128 (desktop-08, desktop-09, desktop-12).
- ffprobe of linear-edit.webm: phone 33.2923 s against edit 33.3524 s (-0.060); desktop 33.1582 s against 33.1920 s (-0.034).
- probe-m48-chip.js on 127.0.0.1:8765/site/index.html, not-played state: Remove right edge 378 px (390), 348 (360), 708 (1280); paneScrollW equals paneClientW; no page errors.
- probe-undo.js overlay mode at 1280: status "Scene removed from the stack."; 0 of 8 chip buttons outside the pane.
- site/index.html:289, 297 (undo, redo status), 881 (removeScene), 65 (lanes fade), 72 (.bc-clip), 825-865 (overlay statuses), 1443 (Find speech), 1707 (export status), 1710 (export-end scroll).
- git diff 324ff27..129e8d2 on site/index.html: five added lines, all status text; no CSS change, so the R20 layout captures still hold.
- design-panel/evidence/M47/lanes-overlay-390-scrolled.png.

Findings:
F1 [praise] R20 F1 and F2 hold: ffprobe gives phone -0.060 s and desktop -0.034 s, both inside 0.1 s; the phone sits near the floor of the AGENTS.md:96 band.
F2 [praise] R20 F3 and F4 hold: phone-08 fades the lanes pane; phone-05 puts the waiting name on its own line, with Scene 7 active and in view.
F3 [praise] R20 F5 holds: desktop-12 reads "Trim · Scene 1 of 10" with scene 1 at the top.
F4 [praise] R20 F6 holds on a fresh probe: Remove's right edge at 378, 348 and 708 px; every chip button inside its pane.
F5 [praise] R20 F7 and F8 hold: overlay copy, move, leave out and remove write status (index.html:825, 833, 843, 865); phone-05's status fits.
F6 [praise] M48's undo, redo and removal statuses are in: desktop-09 "Undid the last change.", phone-10 "Redid the last change.", probe "Scene removed from the stack."
F7 [defect] R20 F9 is not fixed, non-blocking: phone-08 shows the Overlay 2 chip row below the fold, with only the fade as cue and no track-label count. M48 defers it.
F8 [claim] The removal status does not name the scene removed. Non-blocking.

Verdict: ACCEPT. Blocking items: none. R21 is quiet; with R20 also quiet, this is the second quiet round for the stop test.

Requested change:
- Non-blocking: give the Overlay 2 label a clip count (as Overlay 1 gets "not played"), or keep the M48 deferral; name the scene in the removal status.
