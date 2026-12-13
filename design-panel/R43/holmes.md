# Critic: Holmes, round R43

Observed:
- HEAD c2ae546, served at http://127.0.0.1:8767/site/index.html. Read R42/holmes.md, DESIGN-LOG M91 (lines 2771-2807), M21 (lines 984-1010), AGENTS.md (29987 bytes), index.html:93-94, 126, 224-226, 255-261. No code comment lines in index.html (grep for line-leading // and /*: none).
- Probes in /config/tmp/claude-1000/s/584290413727/scratchpad/r43/holmes/: probe-r43-holmes-reach.js (reach.json, 25 sizes, seeded and draft); probe-r43-holmes-rest.js (rest.json, rest-state cover, overlaps, clipped labels); probe-r43-holmes-transport.js (transport.json); probe-r43-holmes-banner320.js (banner320.json); probe-r43-holmes-seghit.js (seghit.json). Also reran harness probe-r43-seg.js (two-overlay.json) and probe-r43-draft.js (overlay-only.json).
- Screenshots: draft-320x568.png, draft-390x640.png, draft-720x560.png, draft-923x700.png in the same folder.

Findings:
F1 [praise] The M91 ADAPTs hold at HEAD. probe-r43-seg.js: both .seg-bc are absolute at 0 and 285 px of a 570 px track. probe-r43-draft.js: storedAfterEmpty null; overlay-only Restore reads "Draft restored: 1 overlay clip restored". R42 F1, F2, F3 (confirm text) and F8 are closed.

F2 [praise] Desktop reach and rest. reach.json: 0 of 68 controls fail after scroll at every size from 720x540 to 1280x923, seeded and draft. rest.json: no control covered at rest and no overlap among clip-visible controls, with no clipped labels, at 720x540 to 1280x923. lanesScroll is 218 px at rest from 540 to 923, so M91's figure holds. After scrolling it reads 242 px, the 24 px M91 records as the More-below cue (DEFERRED).

F3 [defect] Non-blocking. The phone draft banner still clips below about 350 px. banner320.json: at 320x568 the note span is 45 px wide with scrollWidth 73, so the date token is cut; at 340x600 it is 65 px with scrollWidth 73; at 360x640 it is 85 and 85, which fits. draft-320x568.png shows "Auto... draft from 12/13... 11:43...", so the "2 scenes" count that M91 says the banner names is not visible. The span runs to y 547 and the tab bar in that screenshot covers its lower part. Restore and Discard reach (reach.json, draft 320x568: 0 fails). R42 F5 is closed at 360 and up, not at 320 or 340.

F4 [defect] Non-blocking; extends M85. At rest with a draft (transport.json), the sticky tab bar covers part of the transport row: at 360x640 Loop and Fullscreen read 0% visible, Step forward, Speed and Mute 33%; at 375x667 Fullscreen 0%, Speed, Mute and Loop 67%; at 390x640 Fullscreen 0%, Speed, Mute and Loop 67% (draft-390x640.png). At 390x701 only Fullscreen is partial (67%); 360x800 and 390x760 are whole. M85 and M91 record only Fullscreen at 390x640. Reach after scroll passes (reach.json). The record should name these controls at 360 and 375.

F5 [defect] Non-blocking; new. The M21 hit area steals the neighbour's edge. M21 (DESIGN-LOG.md:989-996) gives .seg-bc a 22 px ::before per side (index.html:94). With two abutting overlay clips (two-overlay.json) at 1280x800, elementFromPoint at 20 px inside the first clip's right edge returns the second clip (seghit.json, seg 0 at 378-663); the same holds at 923x700. M21 measured each clip's own effective box, not a neighbour. The last 22 px of a 285 px clip (about 8%) therefore belong to the next clip. Owner's options: extend the hit area only on the free side, or stack the extension beneath the neighbour's body. The clip centres stay reachable.

F6 [claim] Record accuracy. M91's stop-test line says AGENTS.md is 29993 bytes; wc -c gives 29987, matching the commit message. Correct the figure in the log.

Stop test: no blocking defect at c2ae546. F3 to F5 are non-blocking. F5 is the new interaction defect and the one to fix first; F3 and F4 extend records already held.
