# Critic: Mace (anchor), round R18

Observed:
- Fresh renders, m46 stamp 20261211153921: phone-05, phone-08, phone-12 (390 x 844); desktop-08, desktop-12 (1280 x 800); phone-results.json, desktop-results.json.
- ffprobe on linear-edit.webm: phone 33.310 s (status edit 0:33.35); desktop 33.143 s (edit 0:33.19).
- site/index.html:65 (lanes fade), :407 (EXPORT_DRAW_INTERVAL_MS), :1571 to :1617 (carryOverrun), :1435 (scroll to active card), :1889 (silence note), :1999 and :2019 ("not played").
- AGENTS.md:96 (export band).
- design-panel/evidence/M45 is absent.

Findings:
F1 [praise] R17 F4 holds in fresh runs: phone file 33.31 s against 0:33.35 (-0.04 s), desktop 33.14 s against 0:33.19 (-0.05 s), both inside 0.1 s. The file timestamps show the two runs sequential, so R17's concurrent-load case is still unmeasured on this build.
F2 [claim] AGENTS.md:96 cites a -0.073 to +0.021 s band for twenty sequential exports, measured on 9a1fca7. The absorb (5744f89, M44) came later and is what main runs. Post-absorb runs: +0.09 phone (M45 regression, inside the criterion), -0.04 and -0.05 here. No ten-run post-absorb set is recorded.
F3 [defect, non-blocking] Overlay 2's chip row is still below the fold at 390 (phone-08). The fade at index.html:65 covers its bar and label. A cue, not a fix.
F4 [claim] R17 F1 silence note: still in code at index.html:1889, but Find speech now scrolls the active card (:1435), so no fresh capture shows a silence card.
F5 [claim] R17 F6 "not played" chip exists at :2019, but no fresh capture holds an unplaced clip and evidence/M45 is absent. The 360 wrap is unverified.
F6 [praise] R17 F3 holds: phone-05 card 1 shows its full action row; the Find speech status is two lines, unclipped.

Verdict: ACCEPT. No blocking defect. The export criterion holds on both fresh runs.

Requested change:
- Run ten sequential exports per viewport on 54970f9 with ffprobe, and replace the pre-absorb band in AGENTS.md:96 and DESIGN-LOG with it. Add one R17-style concurrent pair as a recorded stress case.
- Commit the M45 captures (unplaced chip, 360 wrap, silence card) or record that they were not made.
- Make the Overlay 2 chip row reachable without relying on the fade cue, or record it as deferred.
