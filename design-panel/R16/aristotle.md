# Critic: Aristotle (anchor), round R16

Observed:
- site/index.html: line 1854 ".silence-note" "No speech detected here" (CSS line 99, 12 px); titles at lines 1841 and 1904 remain hover-only on the card and lane segment; ".status" two-line clamp line 139; ".track-row" flex-shrink 0 line 63.
- Fresh phone run m39-phone-20261211135331: phone-05, phone-05a, phone-08, phone-12; phone-results.json has zero overflow, under-44, tiny text and page errors; step 12 "File is 0:33.37 long; the edit is 0:33.35"; downloaded file 33.370222 s.
- Fresh desktop run m39-desktop-20261211135331: desktop-05, desktop-08; desktop-results.json step 12 "File is 0:33.29 long; the edit is 0:33.19"; downloaded file 33.290070 s.
- evidence/M39: silnote-390.png, silnote-360.png. evidence/M38: lanes-duplicate-390.png.
- DESIGN-LOG row 1095 (F56 CLOSED), row 1089 (F39 closed again in M39); AGENTS.md line 97.

Findings:
F1 [praise] R15 F1 holds: phone-05 and silnote-360 show the Find speech status in two lines, unclipped, scroll width equal to client width.
F2 [claim] R15 F2 is at the 0.1 s limit on the fresh desktop run: file 33.2901 s against an edit shown as 0:33.19 (+0.10; exact edit length not recorded). Phone run +0.02. Row 1095 and AGENTS line 97 ("+0.01 to +0.09 s") do not include this run.
F3 [praise] R15 F3 (blocking) is resolved in the build: each silence card shows "No speech detected here" as visible 12 px text (silnote-390, silnote-360, phone-05, desktop-05).
F4 [claim] R15 F4 is resolved in the record: row 1095 is closed and the M38 claim is corrected in M39. The row cites M36 to M38 only, so it omits the M39 run in F2.
F5 [defect] R15 F5 is not resolved: lanes-duplicate-390 still cuts the third Overlay 1 chip row, and phone-08 cuts Overlay 2's chips at the pane foot. M39 defers it because the pane scrolls; there is no scroll cue. Non-blocking.
F6 [claim] R15 F6 is resolved: AGENTS line 97 states the single-scene residual (about -0.03 s) and that its cause is unmeasured. Its ten-scene range needs the F2 run.

Verdict: ACCEPT. Blocking: none. R15 F3 is resolved in the build.

Requested change:
- Add the M39 desktop run (33.2901 s against 0:33.19, +0.10) and the phone run (+0.02) to row 1095 and AGENTS line 97, and record the exact edit length so the difference reads to 0.001 s.
- Recapture lanes-duplicate-390 and phone-08 with the third chip row in view, or add a scroll cue.
