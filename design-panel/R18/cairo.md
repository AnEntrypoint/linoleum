# Critic: Cairo (anchor), round R18

Observed:
- phone-04, phone-05, phone-08 and desktop-05, desktop-08 (fresh renders in m46-phone-20261211153921 and m46-desktop-20261211153921); phone-results.json and desktop-results.json (export lengths, pageErrors empty).
- site/index.html:65 and 2334 (pane-foot fade), 1435 (active card scrolled into view), 1854 (silence note), 1999 and 2019 ("not played" chip, code only), 812, 825, 839 (overlay actions, no status write).

Findings:
F1 [praise] R17 F1 holds: Overlay 1's bar sits inside its row at 390 (phone-08) and 1280 (desktop-08).
F2 [praise] R17 F2 holds: Find speech status is two unclipped lines at 390 (phone-05) and one line at 1280 (desktop-05).
F3 [claim] R17 F3 not re-captured. M45 no longer scrolls to the first silence card, so neither silence card nor its note appears in phone-05 or desktop-05. Not blocking.
F4 [claim] R17 F4 "not played" chip exists in code (1999, 2019). No M46 capture has an unplaced clip, so the chip is unseen in this set.
F5 [praise] R17 F5 resolved: phone-04 shows "Waiting to be added: nature.webm, street.webm" in full at 390.
F6 [defect] R17 F6 open: no partly covered clip captured at 0 s or 2 s. Not blocking.
F7 [praise] R17 F7 resolved on these runs: phone 33.3105 s against 33.3524 s (-0.042 s), desktop 33.1434 s against 33.1920 s (-0.049 s). Both inside 0.1 s; one run per viewport.
F8 [praise] R17 F8: the pane-foot fade (phone-08) is the scroll cue. Overlay 2's chips still sit below the fold until scrolled.
F9 [defect] Overlay copy, Leave out, Remove and move set no status. phone-08 and desktop-08 still read "nature.webm: added as one scene, 10 scenes in the stack". Not blocking.

Verdict: ACCEPT. Blocking items: none. The R17 blocking export item measures inside 0.1 s on both viewports.

Requested change:
1. Write the overlay actions (copySceneToTrack, toggleSceneBC, removeSceneBC, moveSceneBCByOffset) to the status line.
2. Capture a partly covered clip at 0 s and 2 s, and an unplaced clip showing "not played", at 390 and 1280. The M45 set in design-panel/evidence/M45 is missing; restore it or replace it.
3. Capture a silence card with its note after Find speech, or name where it sits in the status.
