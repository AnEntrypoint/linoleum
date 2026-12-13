# Critic: Mace, round R38

Observed:
- HEAD 01f39b6; app at http://127.0.0.1:8767/site/index.html answers 200. No repository file changed.
- Re-run on HEAD: probe-r37-fit.js (fit.txt), probe-r36-verify.js (verify.json), probe-r37-parse.js (parse.txt), probe-r37-cap.js (CAP), probe-mace-r37-srtvert.js (srtvert.txt). Reach is elementFromPoint at each centre.
- r38/mace/sizes.js (sizes.json): 14 sizes, rest and two selected.
- r38/mace/tw2.js (transport-warn-wide.txt), tw3.js (transport-reach-phone.txt): draft bar with device-file scenes.
- r38/mace/vid.js (video-1280x800.png): a 640 by 360 clip loaded.
- r38/mace/srtcue.js (srtcue.txt), lift.js (cue-lift-1280x800.png): a real 8 s SRT cue with CC on.
- Code: index.html:115, 257-258, 2919-2921, 3103, 4061, 4238-4240; DESIGN-LOG.md:2279.

Findings:
F1 [praise] R37 F1 and F6 hold. Selected actions are reachable 4 of 4 at every size; SRT cues keep every character, box heights 0.33 to 0.41 of frame (srtvert.txt).

F2 [praise] R37 F3 and F4 are fixed as M85 records. Selected labels do not overflow from 320 to 1440 px (sizes.json labelOver []). The 800 by 600 list is 200 px. The draft warning is one line at every width (warnInfo).

F3 [defect] Blocking. index.html:257-258 (added in b1302ebc) cap the preview at 150 or 120 px with no max-width gate, but M67 records "Change (phones only)" (DESIGN-LOG.md:2279). Measured stage: 680 by 150 at 1280 by 800, 504 by 150 at 1024 by 768, 200 by 150 at 720 by 800, 280 by 120 at 800 by 600 (sizes.json). With a clip loaded the picture is 267 by 150 at 1280 by 800 (video-1280x800.png). Fix: gate both rules to max-width:719px, or record the desktop cap as an owner decision.

F4 [defect] Non-blocking. The SRT overlay is sized to the stage, not the picture (index.html:115). With a real cue (srtcue.txt, lift.js): at 1280 by 800 the box is 558 px against a 267 px picture (209%), and the text runs onto the black bars (cue-lift-1280x800.png). At 720 by 800 the box is 90% of picture height. Export burns cues into the frame, and the preview type is about three to four times larger relative to the picture than the export font. M85's "558 by 78, inside" measures the stage.

F5 [defect] Non-blocking. The per-scene lift (index.html:4238-4240) is 13% of canvas height, about 19 px at 150 px. That does not clear the 78 px SRT box, so the per-scene caption sits under it (cue-lift-1280x800.png). AGENTS.md's "lifted above an SRT cue" holds in the drawing code, not on screen at this size.

F6 [defect] Non-blocking. The DEFERRED phone draft-bar entry names 390 by 640 only. tw3: at 360 by 640 Loop and Fullscreen sit under the tab bar; at 375 by 667 Fullscreen does. At 320 by 568 all transport buttons start below the fold and are reachable after scrolling. Add these sizes to the entry.

F7 [defect] Non-blocking. The device-file reason is only a title tooltip (index.html:4061). Touch devices do not show it, and the phone is where the warning appears. The reason shows in the status line only after Restore (index.html:3103). M85 records the tooltip, not this loss.

F8 [claim] R37 F2 stays as M85 records it: two selected at 390 by 640 gives list 200, bar 184, no whole card (sizes.json, verify.json). This is the owner's DEFERRED call and is not re-argued.

F9 [claim] R37 F7 holds as DEFERRED: the 390 by 701 overlay is 100 px tall, 10 px above the 96 px stage (CAP). R37 F8 holds by reading index.html:2919-2921; not probed at runtime.

Stop test: S2 is not met because of F3. F4 to F7 are new non-blocking items for the owner.
