# Critic: Aristotle, round R43

Observed:
- HEAD c2ae546, tree clean at start; no repository file changed. Probes (read-only, output in /config/tmp/claude-1000/s/584290413727/scratchpad/r43/aristotle/): probe-r43-a.js gives r43-a.json (30 sizes, rest and edit, empty stack with draft banner); probe-r43-b.js gives r43-b.json (15 sizes after Restore draft, scenes loaded); probe-r43-c.js gives r43-c.json (phone at-rest hits); probe-r43-d.js gives r43-d.json (two Overlay 1 copies); probe-r43-e.js gives r43-e.json and probe-r43-f.js gives r43-f.json (draft round trip, copies after restore).
- 90 states (72 desktop). Reach after scrollIntoView: 0 nulls, 0 covers. Label, tool, status and draft-span clipping: none. Desktop overlaps: none. Rect overlaps with clipped tool children (r43-b) are not visible collisions.
- Screens: view-*-edit.png, restored-*.png, ovl-1280x720.png in the same folder.

Findings:
F1 [praise] R42 F1 (blocking) is fixed. The lanes window is 218 px or more at every desktop state from 540 to 923 tall and 720 to 1920 wide: 1100x701 218 (r43-a "1100x701-rest" winH), 1280x720 218, 923x700 218. 218 is a floor: 296 at 1280x850 and 369 at 1280x923 (empty stage, r43-a).

F2 [praise] R42 F6 is fixed. The phone banner line wraps with no clipped span: 390x640 edit 34 px high, 360x640 edit 36 px (r43-a barSpans). AGENTS.md:119 matches: stage 180 px at 390x844 with a banner, 96 px at 390x760 (r43-a).

F3 [praise] The Shklovsky F3 fix holds. After two copies to Overlay 1, both .seg-bc are absolute at 0% and 50% of a 570 px track (r43-d "1280x720").

F4 [claim] M91 (4) says the pending note is inline from 1024 px. Measured in the edit state: 1024x700 bar 113 px, 923x700 113, 860x700 87, 1099x700 61 (r43-a). The four items need about 1045 px (347 + 407 + 122 + 121, three 8 px gaps, 24 px padding), so inline starts near 1045. 1024x768 gets the two-row bar. R42 F4 has only this correction in M91, with no ADAPT, OVERRULE, DEFERRED or DECLINED entry, so it lacks a disposition.

F5 [claim] M91 (2) says CC and Captions sit outside the row at rest at 720 to 800. CC (206 to 250) is inside at 800x600 (cw 280, r43-a "800x600-rest"). It is outside only below about 745 px (740x600, cw 220).

F6 [defect] Non-blocking. Copy status and chips disagree after a draft restore. r43-f step3: the fourth copy reports "it plays where its source time overlaps Main" (index.html:1168), yet its chip says "not played" (index.html:3760) and the track label "2 not played" (index.html:3732). The cause is the shared taken list (index.html:3722): later clips on the one Overlay lane get only source time no earlier clip claims. AGENTS.md:109 and M45 name only the no-own-source case. Fix the status and extend the record.

F7 [claim] Non-blocking. The M91 line "218 px at every height from 540 to 923" holds only as a floor and only for the geo state (360 px preview). Use "218 px minimum" in the record; the measured values vary by state (F1).

F8 [praise] Phone scope holds. At 390x640 with a banner, Mute, Loop and the speed select are hit at their centres by themselves. Only Fullscreen (top 611) is under the Scenes tab (r43-c "390x640-banner-atrest"), matching M85.

F9 [praise] The overlay draft round trip holds: 2 segments, "Draft restored: 2 scenes, 2 overlay clips restored", no not-played chip (r43-e).

F10 [claim] Stop test for this lens: met, with no new blocking defect. Observed but not re-argued (owner DEFERRED): Captions lane 32% visible at 720 to 740 with scenes and a 24 px More below cue (r43-b); four Overlay 1 clips make that row 101 px at 923 (r43-d). Record F4, F5, F7, F6 next round.
