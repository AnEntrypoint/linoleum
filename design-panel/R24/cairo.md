# Critic: Cairo (anchor), round R24

Observed:
- Renders: phone-02, phone-08, phone-12, phone-12b, phone-13, phone-13b (390); phone360-02, phone360-12, phone360-12b (360); desktop-08, desktop-12 (1280). pageErrors empty in all three results files.
- index.html:261 (snapshot includes activeSceneId), :269 (exportCuts cleared on snapshot change), :989 and :1945 (selectScene, card click), :1104 (playCurrentSegment sets activeSceneId), :1678 (0.005 floor), :2034 (overlapsOnA), :2405 (render calls captureHistoryIfChanged), :1523 and :2437 (overlay draw rule).
- AGENTS.md 29993 bytes; DESIGN-LOG.md:1778 (concurrent band), :1825 (M50 twenty-run band).

Findings:
F1 [praise] R23 F3 and F5 hold: no "0.00" tag (line 1678 floor); chip numbers clear the playhead by about 10 px (phone-08, desktop-08).
F2 [claim] R23 F2 is partly resolved: the two-line status is complete at 390 and 360 (phone-12, phone360-12), and cards carry tags, but only 1 of 9 is captured at 390.
F3 [defect] Blocking. Tags clear on any card click or Play: activeSceneId is in the history snapshot (261), so render (2405) clears exportCuts (269) when selectScene (989) or playCurrentSegment (1104) sets it, while the status keeps "9 shortened". M52 tested only Remove.
F4 [defect] The queue cue sits 8 px above the queue's bottom edge, leaving clipped Add-all labels beneath (phone360-02, phone-02).
F5 [claim] The second-source OVERRULE holds: overlapsOnA (2034) plays only same-source overlays. Equal fits make the overlay frame the Main frame (1523, 2437), so "alpha 255" shows no effect.
F6 [claim] The 0.005 floor OVERRULE is weak: 0.01 s is under one 30 fps frame, so "9 shortened" counts deadline jitter.
F7 [claim] Nine cuts and 0.09 s exceed M50's 1-8 and 0.03 s; M52 re-ran nothing.
F8 [praise] DEFERRED concurrent band holds (AGENTS.md 29993 bytes; DESIGN-LOG 1778). carryOverrun is open, not measured.

Verdict: OBJECT. Blocking item: F3.

Requested change:
1. Clear exportCuts only when scenes, order or tracksBC change, not on activeSceneId. Record the .cut-note count at 390 after export, after a card click and after Play (expect 9 each), and capture all nine tags (F2, F3).
2. Lift the queue cue to the scrollport's bottom edge so no row content shows under it (F4).
3. Re-run twenty exports, or record the new cut band against M50 (F7).
4. Capture an overlay with a fit that differs from Main, or record default overlays as a same-frame layer by design (F5).
5. Count only cuts of one frame or more, or name the sub-frame ones separately (F6).
