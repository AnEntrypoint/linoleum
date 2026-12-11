# Critic: Debord (anchor), round R23

Observed:
- site/index.html:73 (.bc-row z-index 1), 108-109 (.cut-note), 156 (queue max-height 45%), 291-293 (cutNote), 1561 (exportCuts cleared at export start), 1675 (cut threshold 0.005 s), 1758-1759 (status and exportCuts set), 2084-2096 (per-clip row, tick, controls).
- Renders m53: phone-02, phone-06, phone-08, phone-09, phone-10, phone-12; desktop-08, desktop-09, desktop-12. Results JSON: pageErrors empty; phone file 33.321 s against edit 33.352 s; desktop 33.128 s against 33.192 s.
- Crops in scratchpad r23: d08-chiprow.png, p08-chiprow.png.
- Evidence M50: 390-partial-2s-monitor, 1280-partial-2s-monitor, 1280-partial-2s-lanes, 390-partial-2s-lanes.

Findings:
F1 [praise] R22 F3 resolved. At 390 the export status wraps to two lines and reads in full (phone-12; no overflow). No "0.00" entries; the 0.005 s threshold shows as 0.01 s.
F2 [praise] R22 F1 holds: no fade, More-below cues (phone-06, phone-08), queue above the monitor (phone-02), one chip row and tick per clip (phone-08, desktop-08). Undo and redo name the clip (phone-09, phone-10, desktop-09).
F3 [defect, minor] R22 F5 partly fixed. The row sits above the playhead, but the 0 s chip number still meets the line (crops d08-chiprow.png, p08-chiprow.png).
F4 [claim] R22 F4 still open. Overlay and Main are both kitchen.webm at 16:9, so the monitor cannot show the overlay (390-partial-2s-monitor). Request (4) was not met.
F5 [defect, minor] exportCuts (1759) clears only at the next export (1561), so a card keeps its "Cut S s at export" tag after its trim or order changes. No 390 Scenes-tab capture after export shows the tags.
F6 [claim] Repo checks and removal status (R22 F6, F7) declined or probe-only. Not blocking.

Verdict: ACCEPT. No blocking item. R22's blocking item (F3) is resolved; F3 and F5 above are minor.

Requested change: (1) Clear or re-key state.exportCuts when the stack changes, or label the tag as the last export. (2) Capture the 390 Scenes tab after export so the card tags are seen. (3) Give the playhead a 2 px clearance from the 0 s chip number. (4) For item 7, capture a Main scene from another source at a time past 4 s.
