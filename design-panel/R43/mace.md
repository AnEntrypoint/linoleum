# Critic: Mace, round R43

Observed:
- HEAD c2ae546; no repository file edited. Probes in /config/tmp/claude-1000/s/584290413727/scratchpad/r43/mace/ (probe-mace-r43.js, -rest.js, -p3.js, -p4.js, -p5.js, -p6.js). Fixture: two-overlay.json plus cues.srt. Reach is scrollIntoView then elementFromPoint at the centre; cover is read at rest with scrollers reset, counting only the visible share (p5). No page errors.
- probe-mace-r43.js: mace-r43-plain.json, mace-r43-draft.json (reach, textOver, docW/innerW, lanesVisPx, statusTop).
- probe-mace-r43-p5.js: mace-r43-p5.json (clip-aware covers). probe-mace-r43-p4.js: mace-r43-p4.json (draft banner, clipX); rest-draft-320x568-0.png.
- probe-mace-r43-p6.js: mace-r43-p6-plain.json, mace-r43-p6-draft.json (transport rects, tabTop, .seg-bc). probe-mace-r43-p3.js: r3-320x568-scenes.png.
- index.html:224-226 tab bar; :255-256 phone rules, sticky status; :257-259 preview caps; :260 draft-bar spans, lanes fade.

Findings:
F1 [praise] R42 F1 holds. Reach is 67 of 67 at every desktop size from 540 to 1000 tall, 35 to 40 of 35 to 40 on phones, 20 to 21 with a draft (mace-r43-plain.json, mace-r43-draft.json). docW equals innerW in every row.

F2 [praise] Desktop at rest is clean: zero covered controls at 720x540, 720x600, 720x800, 1099x700, 1280x800, 1280x850 and 1280x923 (mace-r43-p5.json). The two Overlay 1 segments are absolute and adjacent at 378 to 663 and 663 to 948 px at 1280x923 (mace-r43-p6-plain.json), so the M91 seg fix holds.

F3 [claim] R42 F2's 105 to 122 px draft bar holds only at 390 and 430. For this two-scene draft with overlay clips and captions the bar is 225 px at 320x568, 189 at 340x600, 153 at 360x640, 117 at 390x640, 81 at 430x932 (mace-r43-p4.json, barRect).

F4 [defect] Non-blocking. At 320 and 340 wide with a draft, the message span is 45 and 65 px wide and clips 28 and 8 px (mace-r43-p4.json, clipX); it reads "Auto... draft from 12/13..." (rest-draft-320x568-0.png). Restore draft (507 to 551) sits under the tab bar at 511. The record's floor is 360 px (check_floor at 360, 390, 430), and at 360 the bar is 153 px with no clip.

F5 [defect] Non-blocking, stale record. At 390x640 with a draft, at rest, Preview playback speed, Mute and Loop sit at 591 to 635 under the tab bar at 583 (mace-r43-p6-draft.json). M85, M88 correction 4 and M91 name only Fullscreen; the owner's call stands, but the record should name these three.

F6 [defect] Non-blocking, below the floor. At 320x568 without a draft, the transport row (522 to 566) lies under the tab bar at 511 at rest (mace-r43-p6-plain.json); the header fills about 400 px of the first screen (r3-320x568-scenes.png). Reach passes after scrolling (39 of 39). Same family as M85; this size is not in the record.

F7 [defect] Non-blocking label clip. Caption-cue labels in the Captions lane overflow their segments at 320 to 800 wide: "Hello" by 20 px and "World" by 25 px at 720x540 (mace-r43-plain.json, textOver). Zero at 1099 and wider.

F8 [claim] DEFERRED items confirmed, not re-argued. At 720x540 and 600 the lanes window starts at 642 and shows 0 px. At 1280x850 the preview is 360 against 150 at 820 tall; lanes show 188 of 218 px and the status row sits at 904. At 390x760 and 844 with no draft, the sticky status covers Select scenes and Leave all out at rest (mace-r43-p5.json): the M83 decision.

F9 [claim] Stop test: no new Blocking item. F4 and F6 sit below the recorded 360 floor; F5 is the owner's deferred call with an incomplete record; F7 is a lane label, not a control. The round is quiet (1 of 2) only if the owner accepts F4 to F7 as non-blocking.
