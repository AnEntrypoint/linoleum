# Critic: Debord (anchor), round R22

Observed:
- site/index.html:65-67 (lanes scroll and More-below cue; fade gone), 74-75 and 2075-2081 (per-clip tick and chip row), 155 (queue capped at 45%), 148 (status clamped to two lines), 324, 332, 880, 920 (named undo, redo, removal), 1637-1669 and 1750 (carryOverrun and shortened list).
- Renders m52: phone-02, phone-06, phone-08, phone-09, phone-10, phone-12; desktop-08, desktop-09, desktop-12. M50 evidence: 390-partial-0s-lanes, 1280-partial-2s-lanes, 390-partial-0s-monitor, 1280-partial-2s-monitor.
- ffprobe: phone 33.290 s against 33.35 s (-0.060); desktop 33.169 s against 33.19 s (-0.021).

Findings:
F1 [praise] Items 1 to 4 hold at 390 and 1280: no fade (phone-08); More-below cues (phone-06, phone-08); queue ends near y 413, above the monitor at 565 (phone-02); a chip row and tick under each clip bar (phone-08, desktop-08).
F2 [praise] Item 5: "Undid adding Overlay 2 clip 1 (kitchen.webm)." (phone-09, desktop-09); "Redid ..." (phone-10). Removal is probe-only.
F3 [defect] Item 6: at 390 the status clamps at two lines (line 148); phone-12 ends at "length:" and no scene name is readable. Lines 1669 and 1750 list "by 0.00 s" entries (desktop-12: scenes 4 and 10). M50 records up to 0.87 s cut from one scene.
F4 [claim] Item 7: both monitor captures show the same kitchen frame as Main, so they cannot show the overlay drawn. Only the lane span is evidence.
F5 [defect, minor] The playhead covers the first chip number in each row (phone-08, desktop-08).
F6 [claim] The twenty-run band is only in DESIGN-LOG; no run data in repo or evidence (R21 F3 open).
F7 [claim] R21: F1, F2 hold; F4, F5 resolved (desktop-08, phone-08); F3 open (F6 here); F6 open, no chip-rectangle or undo check in the repo (only design-panel/R5/f52-probe.json); F7 partly, removal probe-only.

Verdict: OBJECT. Blocking: F3 (item 6: the names the status promises are not readable at 390, and it reports zero-second shortenings).

Requested change: (1) List only shortenings of at least 0.01 s (line 1669). (2) Make the shortened-scene names readable at 390, e.g. a count with an expandable list. (3) Add a 390 check that reads the full status text. (4) Re-capture item 7 with a Main scene from another source, or past 4 s, so the overlay's presence shows. (5) Move the chip-rectangle, undo and removal checks into the repo.
