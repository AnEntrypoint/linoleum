# Critic: Cairo, round R42

Observed:
- HEAD 8872d13, tree clean. Outputs: /config/tmp/claude-1000/s/584290413727/scratchpad/r42/cairo/. Probes (files in that folder): probe-tools.js (tools.txt, 19 sizes), probe-r42-shot.js (tools-720x600.png, tools-800x600.png), probe-r42-lanes2.js (lanes2.txt), probe-phone-tools.js (phone-tools.txt), probe-r42-phlanes.js (phlanes.txt), probe-r42-scen.js (scen.txt), probe-r42-caps.js (caps.txt), probe-r39-band.js (band.txt).
- Code: site/index.html:260 (band tools nowrap; fade at 720 to 1099 only), :3036 unsavedWorkCount, :3045 and :3047 saveDraftNow gates, :3106 confirm, :4079 note.

Findings:
F1 [praise] Captions under the banner now warn and survive (caps.txt). The note shows after import; Restore dismissed keeps 2 cues and the banner; accepted replaces them and clears the banner. The confirm counts items without naming kinds; M89 overstates that.

F2 [defect] Blocking. Caption controls are still clipped at rest from 720 to 800 px, the R41 blocking item (Aristotle F3). tools.txt: at 720x560, 720x600 and 740x600, CC (x 446 to 490) and Captions (496 to 586) lie outside the 200 to 220 px row. The row top is at 662 at 720x600, below the fold. At 800x600 "Captions" is cut at the box edge under the fade; tools-800x600.png reads "Ca". tools-720x600.png shows ZOOM, the zoom buttons and a fade on "+". Reach holds: after scrolling, every hit test passes (19 sizes). The fade marks overflow but does not show the controls. From 1100 px the row fits.

F3 [claim] M89's "Overlay 2 and captions start inside the window at 720 by 800 (243 px window)" is not reproduced. lanes2.txt: at 720x800 the window is 218 px; Overlay 2 is fully visible; the Captions track starts at 210, so 8 px (19%) shows. At 800x600 it is 58%; at 1280x800 100%. phlanes.txt: at 390x640 to 360x800 the window is 155 px, Overlay 2 is 43% visible and Captions 0%. Fold this into F2's fix.

F4 [defect] Non-blocking. Emptying the stack leaves the stored draft, so deleted scenes return on reload. scen.txt A: after both scenes are removed, the stored draft still holds 2; reload offers it and Restore brings back 2 scenes. :3047 returns when nothing is on screen, as a9745ad:3044 did, so this predates R41. DESIGN-LOG.md:2401 says the draft is removed when the project is empty; the build does not do this.

F5 [defect] Non-blocking. A draft holding only an overlay clip is offered, and Restore says "Nothing restored: the draft has no scenes that survive a reload. Discard it or re-add the files." scen.txt B: stored B 1, scenes 0; after Restore, 0 cards and 0 clips. The text points to re-adding files, which would not bring the clip back; the M88 decline covers the restore, not this wording.

F6 [claim] M89's unexplained residual has a cause. scen.txt C: a reload with a stored draft starts with the banner (bannerAtBoot true). The probe's removeItem does not clear state.draftOffer, so the caption import leaves storage null (:3045, "if (state.draftOffer) return;"). This is the designed pending-offer gate with the note shown. It is a probe artifact; M89 should say so.

F7 [praise] Phone Tracks tab: phone-tools.txt at 390x640, 390x701, 390x844 and 360x800 shows all four controls in the row and hit after scroll. No horizontal page overflow at any size (tools.txt pageOverflowX false). The 300 px band lanes pane holds (band.txt, lanes.txt).

F8 [claim] R40 F5 reproduces: band.txt puts the lanes pane at 584 for 720 wide and 540 to 700 tall, below the fold at 540 to 600.

Stop test: F2 is Blocking. The rest-state caption controls at 720 to 800 px are the R41 blocking item, and the fade cue does not resolve it.
