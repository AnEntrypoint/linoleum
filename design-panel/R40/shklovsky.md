# Critic: Shklovsky, round R40

Observed:
- HEAD c76c721; site/ unchanged; server 200.
- band.json (probe-r40-band.js, new, read-only, 39 runs): 720 to 1280 wide, 540 to 820 tall, empty and scenes, plus 375 to 390 phones. Reach is elementFromPoint at the centre after scrolling. Every run 7 of 7; transport and lanes-tools vertical overlap 0; lanes row 240 px in every band run.
- panes.json (probe-r40-panes.js): lanes row 240 px at 720, 760, 900, 1024 and 1099 wide at 560 to 701 tall; .lanes-scroll window 35 px at 720 wide, 85 px at 760.
- lanes.json (probe-r40-lanes.js): at 720 by 600 and 820, lanes-tools 180 px, scroll window 35 px, Main bar 25 of 44 px visible, both overlay bars 0 px. At 740, overlay bars 0 px. At 760, overlay 1 2 px. At 800, overlay 1 25 of 44. At 900, overlay 1 44 of 44, overlay 2 0. At 1024 and 1099, overlay 2 22 of 44.
- lanes-720x560.png (probe-r40-panes.js): Main bar cut at its top 25 px, "More below" cue, no overlay bar.
- banner-720x560.png (shots-r40.js): empty stage under the draft bar; Choose files clear of it.
- S3 (s3-under-banner.js): banner up, device-file clip split gives 4 cards; after Restore draft, 2 cards, status "Draft restored: 2 scenes restored".
- Code: index.html:66-67 (pane-lanes overflow hidden; .lanes-scroll auto), :104 (lanes-tools wraps), :214 and :260 (240/280 px side panes; 240 px row minimum), :3042 (saveDraftNow returns while an offer stands), :3101 (restoreDraft replaces the stack), :3110 (status), :4069-4073 (banner copy).

Findings:
F1 [praise] Band reach holds: the 760 by 600 Fullscreen cover (R39 F5), the 720 to 1099 transport overlap (F6) and the 701 px lanes row (F4) are closed.
F2 [praise] The empty-stage hint no longer runs under the draft bar (R39 F7).
F3 [defect] Blocking. At 720 to about 800 px wide the lanes row is 240 px, but lanes-tools takes 180 px (720) or 130 px (760) of it, leaving the timeline in a 35 to 85 px nested scroll window. At 720 the Main bar shows 25 of 44 px and both overlay bars 0 px. Overlay 1 is fully visible only from 900 px; Overlay 2 only from 1024 px at 600 tall. M87's band check measured row height and transport, not visible lane content (probe-r39-band.js), so "lanes at least 240 px" does not show the tracks are usable. No probe covers lane content at 720 to 899 px.
F4 [defect] Non-blocking. Restore under the banner discards cards added since the offer: in S3 the 4 added cards go, and the status names only "2 scenes restored". saveDraftNow returns while the offer stands (index.html:3042), the banner gives no warning (:4069-4073), and the M87 trade-off line does not mention that Restore replaces such edits. Fix: name the discarded cards, or ask first when the stack is not empty.
F5 [claim] The audio level meter (70 by 14 px, last in the transport row) reads as an empty outlined box beside Fullscreen at 1099 by 600 while silent (kids.json). Non-blocking.
F6 [claim] DEFERRED items (preview 200 px wide at 720, status below the fold, phone Fullscreen under the tab bar with a draft) are as recorded; not re-argued.

Stop test: F3 is blocking, so the round is not quiet.
