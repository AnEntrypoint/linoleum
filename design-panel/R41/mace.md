# Critic: Mace, round R41

Observed:
- HEAD a9745ad (git log). No repository file was edited. Probes and outputs are in /config/tmp/claude-1000/s/584290413727/scratchpad/r41/mace/. Reach is scrollIntoView then elementFromPoint at the centre.
- probe-mace-r41.js, r41-band.json: 9 widths (720 to 1099) x 6 heights (540 to 923), plus 1280x800 and 1100x600. Keys: scrollH, visibleWindow, mainTimeline, trackRowsTops, docH, statusbar, toolBtns, transportReach.
- probe-tools-mace-r41.js, r41-tools.json: lanes-tools geometry at 720x560, 720x800, 800x800, 1024x800 (rowScrollW, btns[].fullyInRow, hasFadeOrCue).
- probe-phone-mace-r41.js, r41-phone.json: seven phone sizes, 320x568 to 430x932, with a draft bar on reload.
- probe-note-mace-r41.js, r41-note.json: device-file draft with 4 cards under the banner at 390x640, 390x844, 720x560, 760x600.
- Harness, unchanged: probe-r41-s3.js (pending note, confirm), probe-r41-note.js (noteW), probe-reach-c76.js (r41-reach.json, 14 sizes). Screenshots lanes-720x800.png and lanes-720x560.png.
- Code: index.html:259-260 (static status rules; band rule with .lanes-tools overflow-x), index.html:3101 (restore confirm), :4074 (draft note). AGENTS.md:116.

Findings:
F1 [praise] R40 F2 (blocking) is fixed on its metric. .lanes-scroll is 158 px at 720 to 900 wide up to 800 tall (r41-band.json scrollH; R40 measured 35 to 108 px). Main lane is 44 px at every size; the tools row is 57 px.

F2 [praise] M88 restore fixes hold. probe-r41-s3.js: pendingNote shown; storedAfterAdd 2 with 4 cards on screen; dismiss keeps 4 cards and the banner; accept shows 2 and clears the banner; both confirms name 4 scenes. probe-r41-note.js: note 374 px at 390x640, not clipped. AGENTS.md:116 matches index.html:259-260. R40 F4 and F5 are resolved.

F3 [defect] Non-blocking. M88's "the four tool buttons are in the row" holds only in the DOM. At 720 the row is 200 px with 486 px of content (r41-tools.json rowScrollW). CC (206 to 250) and "Captions…" (256 to 346) sit outside the row, and at 800 "Captions…" still does; hasFadeOrCue is false, so no cue. probe-reach-c76.js lists CC and Import captions as clipped at 720 px. Reach passes only after a sideways scroll (70 of 70 in r41-reach.json). lanes-720x800.png shows Zoom, the minus and plus, and nothing after them. Fix: wrap to two rows under about 800 px, or add an edge cue.

F4 [defect] Non-blocking, not in M88's record. The 158 px window holds Main and most of Overlay 1. Overlay 2 and Captions start at window offsets 148 and 201 at 720x800, and 131 and 184 at 800x800 (r41-band.json trackRowsTops less scroll top). The Captions lane needs an inner scroll in the band. At 1024 and wider all four rows fit in 278 px.

F5 [claim] DEFERRED items unchanged; not re-argued. At 540 and 600 tall the lanes window shows 0 to 14 px across 720 to 1099 wide (visibleWindow). The status row is below the fold at 701 to 800 tall (docH 924 and 868 in r41-band.json). Discard wraps at a 112 px bar (r41-note.json bar 179 to 291 at 720x560).

F6 [praise] Reach holds for the controls that matter. With a device-file draft and 4 cards, the transport is 7 of 7 and the draft buttons 2 of 2 at 390x640, 390x844, 720x560 and 760x600 (r41-note.json reach). Phone tabs are 3 of 3 and transport 7 of 7 at seven phone sizes (r41-phone.json). Desktop is 70 of 70 at 14 sizes (r41-reach.json); that count differs from the 88 R40 recorded, so read it per run.

F7 [claim] Stop test. No finding blocks it. R40 F2 is resolved on its stated metric. F3 and F4 are residuals of the band design (a sideways tools row and a 158 px window); the owner can record them as DEFERRED with a reason. If the owner accepts them as non-blocking, this round is quiet 1 of 2 under the M88 count.
