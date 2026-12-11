# Critic: Cairo (anchor), round R19

Observed:
- Fresh renders m48-phone-20261211160905 (phone-04, -05, -08, -12) and m48-desktop-20261211160905 (desktop-05, -08, -12); phone-results.json and desktop-results.json (pageErrors empty).
- site/index.html:71 (bc-note nowrap), 821 (moveSceneBCByOffset status), 825-857 (toggleSceneBC, removeSceneBC, copySceneToTrack), 1435, 1889, 1695-1696, 1999, 2019.

Findings:
F1 [praise] R18 F1 holds: Overlay 1's bar and chips sit inside the lane at 390 (phone-08) and 1280 (desktop-08).
F2 [praise] R18 F2 holds: Find speech status is two unclipped lines at 390 (phone-05), one at 1280 (desktop-05).
F3 [praise] R18 F3 resolved (M46): active silence card 7 and "No speech detected here" visible at 390 (phone-05) and 1280 (desktop-05).
F4 [claim] R18 F4 "not played": code present (1999, 2019, nowrap at 71); no m48 capture has an unplaced clip. Not blocking.
F5 [praise] R18 F5 holds: phone-04 waiting line reads "nature.webm, street.webm" in full.
F6 [defect] R18 F6 open: no partly covered clip at 0 s or 2 s captured. Not blocking.
F7 [praise] R18 F7 holds: phone-12 "within 0.1 s" (ffprobe -0.054 s); desktop-12 -0.056 s.
F8 [defect] R18 F9 open: toggleSceneBC, removeSceneBC and copySceneToTrack set no status; phone-08 and desktop-08 still read "added as one scene, 10 scenes in the stack". Not blocking.
F9 [claim] desktop-05 Trim preview is black at Scene 7; phone-05 shows a frame. Unmeasured. Not blocking.
F10 [defect] "sections." alone on line 2 of the 390 status (phone-05). Cosmetic.

Verdict: ACCEPT. Blocking items: none. Every measured export this round is inside 0.1 s.

Requested change:
1. Write a status line in toggleSceneBC, removeSceneBC and copySceneToTrack, as moveSceneBCByOffset does (site/index.html:821).
2. Capture an unplaced clip ("not played") and a partly covered clip at 0 s and 2 s, at 390 and 1280.
