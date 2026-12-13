# Critic: Aristotle, round R36

Observed:
- HEAD 1862dc3; served app equals git show HEAD:site/index.html.
- probe-r36-draft.js (new, read-only) to r36/aristotle/draft.json: 390x701, 720, 761, 844, 360x800 in four states: draft offer on an empty stage (A), after Restore (B), scenes plus draft bar (C), reloaded kitchen draft (D). Hit tests use element centres.
- probe-r36-extra.js to extra.json: offer at 360x800, 390x640, 390x701, 412x915; 1280x800 restored and with two selected.
- Reruns on HEAD: probe-r35-bannerscenes.js, probe-r35-reach.js, probe-r35-fix.js (bannerscenes.json, reach.json, fix.json), probe-r35-srt.js, probe-r34-units3.js. Values match design-panel/evidence/R35.
- Code: site/index.html:237 (rest bulk buttons display:none while a selection exists), :254 (statusbar sticky under 719 px), :257 (draft rule; static status at 760 px or less), :2916-2919 (splitSceneAtPlayhead).

Findings:
F1 [praise] R35 F1 (Fullscreen under the tab bar at 390x701 and 720 with a draft bar) does not reproduce. In draft.json no transport control is covered in states A to D at 701, 720, 761, 844 or 360x800; Fullscreen is self at 583-627. The failure was measured at fe3777e with the two-row draft bar (87 px); the one-row bar (53 px, draftBar.h) cleared it. The DECLINED reason holds; the record omits that the bar change fixed it.

F2 [defect] Non-blocking. The M83 ADAPT for R35 F2 does not make the status visible. At 390x701 and 720 with a draft bar the status is static at y 955 (draft.json A, C, D); at 390x640 it is out of view (extra.json statusInView false). It is sticky only from 761 px up. M83 records no trade-off, and its DEFERRED list names only 640. Record it as a decision or fix it.

F3 [praise] Restore-then-reload reproduces (fix.json: 2 cards restored, savedKey 2, banner returns). Restore and Discard hit themselves at 360 to 412 px (extra.json; Discard ends at x 352 at 360 wide). Enter toggles in Select mode (fix.json keyboardSelectMode). At 1280x800 with two selected, every visible bulk control hits itself (extra.json 1280x800_selected2); the four rest buttons are hidden by design (index.html:237).

F4 [praise] SRT burn-in: probe-r35-srt.js fits every case at 1280x720 and 720x1280. probe-r34-units3.js keeps every caption character with lines inside the width.

F5 [defect] Non-blocking; code read, not run. Split at playhead keeps the first half's fade-out. index.html:2916 gives the second half fadeInSec 0, but the first half keeps its fadeOutSec (clamped only at 2918), so the scene's original end fade lands on the cut and dips the sound before it.

F6 [claim] Non-blocking. DESIGN-LOG.md:2536-2539 cite fix2.json, fix.json, bannerscenes2.json and reach.json. None exists under design-panel/evidence/R35, which holds fix-behaviour.json, banner-with-scenes-hit.json and phone-reach-701-to-360.json. The numbers match the reruns; the citations do not resolve.

F7 [claim] Non-blocking. At 1280x800 the bulk bar is 161 px at rest and 211 px with two selected (extra.json bulkBarH). M83 defers the 211 px height with no recorded decision.

F8 [claim] Non-blocking. M83 correction (4) cites lines 2231 and 2244 for "option C". Those lines hold the A, B or C choice; the phrase is at DESIGN-LOG.md:2515 and 2533, inside the M82 entry. Mace F9 is "left open", a disposition S5 does not list.

F9 [claim] R35 F8 is fixed: AGENTS.md is 29947 bytes and its preview-cap line now gives 96 px at 760 px or less.

F10 [claim] The DEFERRED and DECLINED items reproduce as recorded: the 390x640 draft case covers Fullscreen with the tab bar (extra.json), and rest bulk buttons sit under the tab or status bar with scenes at 701 to 844 (draft.json C), clear after a 200 px scroll (bannerscenes.json).

Verdict: no finding blocks the stop test at HEAD. R35 F1 holds on measurement. F2, F5 and F6 need owner or follow-up action before S5 is met.
