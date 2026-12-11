# Critic: Cairo (anchor), round R12

Observed:
- site/index.html:1906-1939 (TimelineTrack: overlapsOnA 1909-1921, unplaced title 1926, segments 1929-1939); 870-902 (syncTracksBC predicate 889-891); 1439 (syncExportTracksBC); 2262 (drawOverlayCanvas); 799-811 (toggleSceneBC, removeSceneBC: no caller); 2195-2200 (Scenes pane lists Main scenes only).
- AGENTS.md:84.
- m32-overlap-1280-20261211112223.png, m32-two-play-390-20261211112223.png, m32-unplaced-390-20261211113857.png; m32-phone-20261211113857/phone-04, phone-05, phone-08; m32-desktop-20261211113857/desktop-04, desktop-08; both results JSON.

Findings:
F1 [praise] R11 F3 resolved for the lane and its text. The lane uses the playback predicate: at 1280 the overlap is one segment at 0% with width 14.3%; at 390 two sources place Overlay 1 at 57.1% and Overlay 2 at 0%, under the matching Main scenes. AGENTS.md:84 states the overlap rule.
F2 [claim] R11 F3 item 3 is not met as asked. The probe is one screenshot at sequence 0.9 s, not 0 and 2 s, and no harness step holds a partly covered clip. The logged playback reading (Overlay 2.65 s against Main 2.9 s) is inside the 0.3 s tolerance at line 898.
F3 [defect] BLOCKING. An overlay clip cannot be removed or muted anywhere in the UI. toggleSceneBC and removeSceneBC have no caller, lane segments only drag and drop, and the Scenes pane lists Main scenes only. An unplaced clip ("1 not played", m32-unplaced-390) stays until Undo, and the count offers no action.
F4 [defect] R11 F4 open and deferred: phone-04 and phone-05 tab labels wrap, desktop-04 "Split + speech" sits on row two, phone-05 status runs three lines.
F5 [defect] R11 F5 no longer holds. phone-12 reads "File is 0:33.48 long; the edit is 0:33.35" (+0.13 s, outside the 0.1 s criterion); desktop-12 is 0.00 s. The log's F56 OPEN is accurate.

Verdict: OBJECT. Blocking: F3 (no remove or mute path for an overlay clip, so the unplaced cue has no action).

Requested change:
1. Give each overlay clip a remove and an enable control, wired to removeSceneBC and toggleSceneBC, reachable at 390 and 1280; the "not played" count should lead to it.
2. Add the R11 harness fixture: a partly covered clip, lane and overlay paused state captured at sequence 0 and 2 s.
3. F4 and F5 stay deferred; restate the 0.1 s criterion in the F56 record.
