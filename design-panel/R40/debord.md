# Critic: Debord, round R40

Observed:
- HEAD c76c721, tree clean; no repository file changed. Probes ran against http://127.0.0.1:8767/site/index.html; outputs in /config/tmp/claude-1000/s/584290413727/scratchpad/r40/debord/.
- debord-band.txt (probe-debord-r39-band.js): restored transport notFullHit [] at 720x560, 740x600, 760x600, 780x600, 790x600, 800x600, 720x700, 760x700, 760x800.
- debord-noscroll.txt (probe-debord-r39-noscroll.js): banner Restore and Discard "ok" at 720x540 to 760x600; hint rect 240 to 437 at 720x540.
- reach.txt (reach.js, restored draft, 60 controls per size, scrolled into view, elementFromPoint at centre): failCount 0 at 720x540, 720x560, 720x600, 760x600, 800x600, 800x540, 720x700, 720x701, 1099x700, 1024x768, 1280x600, 390x640, 390x701. reach820.txt: 0 at 720x820, 800x820, 820x700.
- reach.txt panes: lanes-tools 179 px and lanes-scroll clientHeight 35 at 720 wide (sh 267); 129/85 at 760x600; 106/108 at 800x600.
- top.txt (probe top.js, scrollY 0): lanes-scroll visible [795,830] at 720x560, [745,830] at 760x600; screenshots lanes-720x560.png and lanes-800x600.png (page scrolled to bottom), top-720x560.png.
- krug-s1.txt: storedAfterAdd scenes 2. restore.txt: nothing-restored note, cards 0. draft-scroll.txt: 7 of 7 at seven sizes. fit.txt: fitOverflow [], reachOk 4 of 4 at eight sizes. cap.txt: 720x800 box 164x80 in 200x150; 390x701 box 320x100 over a 96 px stage, aboveStageBy 10. fitscan.txt (probe fitscan.js): no clipped control label except the sr-only span.
- Code: site/index.html:104-105 (lanes-tools wraps, 44 px buttons), :214 (720 to 1099 columns 240px, minmax, 280px), :260 (rows minmax(240px,1fr), contain:size).

Findings:
F1 [praise] R39 F3 is closed. Restore and Discard are reached at 720x540 to 760x600 (debord-noscroll.txt, restoreHit "ok").
F2 [praise] R39 F4 is closed. Fullscreen and Mute/Loop are clear at 760x600 and the other restored sizes (debord-band.txt notFullHit []). Reach is 60 of 60 at 16 sizes (reach.txt, reach820.txt). The 390x640 draft-bar case stays as M85 records it; the restored-draft run here removes that bar.
F3 [praise] Autosave holds a restorable draft while the offer is up (krug-s1.txt). No clipped labels at 720 to 1099 (fitscan.txt).
F4 [defect] Blocking. Lanes timeline has a 35 px window at 720 wide. reach.txt gives lanes-tools 179 px and lanes-scroll 35 px inside the 240 px lanes pane, with a 24 px "More below" line below it. At 760 the window is 85 px; at 800 it is 108 px. lanes-720x560.png shows the Main bar cut off and Overlay 1 out of view. The M87 ADAPT measured the pane (240 px), not the timeline it holds. M87 correction 2 counted a 17 px lanes row at 720 and 760 as blocking, and this is the same class. Cause: the 200 px middle column at 720 (index.html:214) makes .lanes-tools wrap to four rows of 44 px buttons (:104-105); the :260 floor counts the row, not the timeline. Fix: give the tracks their own floor inside the pane, or shorten the tools at narrow widths.
F5 [claim] The M87 DEFERRED reason says the restore message "now shows in the banner". That holds only for the nothing-restored case. The success line "Draft restored: 2 scenes restored" sits in the status row below the fold (overlap.txt statusRect 872 to 888 at 760x600; 816 to 832 at 800x600, viewport 600). The deferral itself stands; its reason should say so. Non-blocking.
F6 [claim] The status row below the fold at 600 px tall is DEFERRED in M87 and is not re-argued.
F7 [claim] R38 F5 and R39 F8 (srt-extent evidence) remain absent from design-panel/evidence/R38 and R39, and M86 does not name it. Non-blocking.
F8 [claim] R39 F7 (preview caption 320x100 over the 96 px phone stage at 390x701, cap.txt aboveStageBy 10) is unchanged and sits in M85 DEFERRED. Not re-argued.

Stop test (this lens): not met. F4 is Blocking; F1 to F3 close R39 F3 and F4 by measurement.
