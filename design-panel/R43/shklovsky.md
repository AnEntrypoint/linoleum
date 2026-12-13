# Critic: Shklovsky, round R43

Observed:
- HEAD c2ae546. Outputs and PNGs: /config/tmp/claude-1000/s/584290413727/scratchpad/r43/shklovsky (scripts hit.js, phone-shot.js, lbl.js, lanes-shot.js beside them).
- seg-two.txt (probe-r43-seg.js): both .seg-bc absolute at leftPx 0 and 285 of a 570 px track. hit-two.txt: ticks at [0,285] and [285,285].
- draft.txt (probe-r43-draft.js): storedAfterEmpty null; ovlRestored status "Draft restored: 1 overlay clip restored"; phone barH 81, spanClipped false. band-draft-scroll.txt: 7 of 7 at 720x560 to 1280x800. phone-stage.txt: 96, 96, 180, 96.
- geo-caps.txt and geo-two.txt (probe-r43-geo.js): reachOk 11/11 at every desktop size. Phone 7/11 in both; phone-two.txt shows the four misses are tools on the unselected Tracks tab (box 0,0,0,0).
- lanes-two.txt (probe-r41-lanes.js): 4/4 tools at 720 to 1024. labels-two.txt (lbl.js): labels scrollWidth 96 in clientWidth 90 at 720x560.
- phone-tracks.txt (phone-shot.js): tabbarTop 583; lanesTools top 583; Main top 673 at 390x640, 796 at 390x844.
- PNGs: shot-1280x800.png, shot-1280x850.png, lanes-720x560.png, lanes-1100x700.png, phone-tracks-390x640.png.

Findings:
F1 [praise] R42 F3 holds at HEAD: each overlay clip sits at its own offset, and its tick matches (seg-two.txt, hit-two.txt).
F2 [praise] The M91 draft fixes hold: an emptied stack clears the draft, overlay-only drafts restore, the phone banner wraps unclipped, and the draft bar reaches 7 of 7 from 720 to 1280 (draft.txt, band-draft-scroll.txt, phone-stage.txt).
F3 [defect] Blocking. The overlay hit extension takes the neighbour's pointer zone. .seg-bc::before (index.html:94) reaches 22 px left, so as a later sibling it covers the previous clip's right edge. At 1280x800 with two Overlay 1 clips, elementFromPoint 5 px inside clip 1's right edge returns clip 2 (hit-two.txt, segs[0].hitRightMinus5). Clip 2 is draggable (index.html:3738) and its dragstart sets dragId to clip 2 (index.html:3739), so a drag begun on clip 1's last 22 px reorders the wrong clip. I measured the hit target, not a live drag. Limit the extension to the outer side.
F4 [defect] Non-blocking. Phone Tracks opens with no lane in view (phone-tracks.txt). At 390x640 the sticky tab bar (583 to 640) covers the lanes-tools row (583 to 663), and Main starts at 673. Reach passes after scrolling, so this is discovery. M85 records only the Fullscreen cover.
F5 [defect] Non-blocking. The preview steps from 150 to 360 px between 800 and 850 tall. Caption project at 1280 wide (geo-caps.txt): at 800 the window is 278 px, all four tracks are 100% visible, and docH is 800. At 850 the window is 218, Captions 57%, docH 974. Two clips (geo-two.txt): 254 px at 800 and 218 at 850, with Overlay 2 and Captions 0% at both. The taller viewport shows less of the lanes. Captions visibility is DEFERRED; this step is not recorded. Owner's call.
F6 [claim] M91's "218 px at every height from 540 to 923" is wrong as written; 218 is the floor. Measured: 278 at 1280x800, 244 at 1280x1000, 276 at 1600x900 (geo-caps.txt).
F7 [claim] At 720x560 with two clips, the Main timeline is 90 px and its labels overflow by 6 px; "0:08.0 total" wraps to two lines (labels-two.txt). No rects collide. This is evidence for the owner's DEFERRED lane-column call.
F8 [praise] The R42 reach claims hold: 11 of 11 at every desktop size, and 4 of 4 lanes tools at 720 to 1024 with two clips. The DEFERRED entries match: with two Overlay 1 clips, Overlay 2 and Captions are 0% visible at every desktop size (geo-two.txt). Not re-argued.

Stop test: F3 is Blocking. F4 to F7 are non-blocking. The round is not quiet.
