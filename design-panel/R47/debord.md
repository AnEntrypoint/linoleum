# Critic: Debord, round R47

Observed:
- HEAD 35d00d1, tree clean. Served app http://127.0.0.1:8767/site/index.html. Output in /config/tmp/claude-1000/s/584290413727/scratchpad/r47/debord/.
- focus.txt (probe-r47-focus.js, three-overlay fixture): clip 1 down focuses "Move overlay clip 2 down"; clip 2 down to the end focuses bc-row; Enter on the row changes nothing; clip 3 up focuses "clip 2 up"; clip 2 up to the top focuses bc-row.
- fit.txt (probe-r37-fit.js): scene pane 420 px at 390x640, 390x701, 390x844, 360x800; fitOverflow []; reachOk 4 of 4.
- reach-two.json and reach-caption.json (probe.js, 38 states, 22 sizes): 1,938 and 1,762 controls; notHit 0, offscreen 0, sticky 0. Counts are one above R46's per desktop size: the Trim scene-notes input is new since 583310c.
- r46d.json (probe-r46d.js): Remove textL 2, textR 1.3 at 720 to 1099 px; copy status one line at 720 and up, two lines inside the 62 px bar at 320 to 412; disabled arrow rgb(139, 147, 163) on rgb(23, 26, 33) is 5.8:1 by my calculation.
- probe-r46s.js: status row top 884 at 720x540, 828 at 800x600, 664 at 1099x540 (below the fold).
- scan.json (probe-r47-scan.js, 15 sizes): no text spills its box. Overlap pairs come from the clipped .lanes-tools row and sticky bars; probe-r47-ov2.js finds no input hit in visible boxes.
- delete-probes.txt (probe-r47-delete.js, probe-r47-delete2.js): with "Remove overlay clip 1" focused, Delete removes Main scene 1 (scenes 2 to 1; overlay count stays 2). With "Duplicate scene 2" focused, Delete also removes scene 1. Handler at index.html:4413-4421 exempts only inputs, selects and Space on buttons.
- focus-keys (probe-r47-focus-keys.js): Enter on "Leave out overlay clip 1" keeps focus on "Put back"; Enter on "Remove overlay clip 2" leaves focus on BODY. removeSceneBC (index.html:1136-1147) moves no focus.
- index.html:3789 is <div class="bc-row" tabindex="-1"> with no role or aria-label.

Findings:
F1 [praise] The M96 focus rule holds at every step measured (focus.txt).
F2 [praise] Phone scene pane is 420 px at four phone heights, with no overflow and full reach (fit.txt).
F3 [praise] Reach: 0 misses across 3,700 controls in two projects at 22 sizes.
F4 [praise] Disabled overlay arrows read as disabled; enabled ones stay high contrast (r46d arrows).
F5 [claim] Recorded items re-measured, not re-argued: Remove clearance 1.3 px (M96 DEFERRED), status row below the fold at short heights (M87, M88), Overlay 2 below Overlay 1 at 720 (M96 DEFERRED), Leave out wrapping. Numbers match.
F6 [defect] Non-blocking. Global Delete acts on the active Main scene whenever a button has focus, not on the focused control (delete-probes.txt). Undo restores it and the status names it, so not blocking. Not in DESIGN-LOG. Fix: Delete should bail when focus is on a button.
F7 [defect] Non-blocking. Keyboard Remove on an overlay clip drops focus to BODY (focus-keys). M96 fixed focus after moves only, so a keyboard user restarts from the top of the page. Fix: focus the next row after removeSceneBC.
F8 [defect] Non-blocking. The row that takes focus at an end (M96 ADAPT) has no role or accessible name (index.html:3789). Fix: role="group" with an aria-label naming the clip.
F9 [claim] Record corrections: M96 gives AGENTS.md as 29995 bytes; wc -c gives 29996 (under 30000). R46's spans-sort citation index.html:3735 is now index.html:3771.

Stop test (this seat): no blocking item. F6 to F8 are new to the record and non-blocking; the owner should rule on F6 if wrong-target destructive keys count as blocking.
