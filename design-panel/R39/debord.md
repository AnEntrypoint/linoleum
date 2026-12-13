# Critic: Debord, round R39

Observed:
- HEAD 5ad4dcd, tree clean, 8767 serves 200. No repository file changed.
- Reruns on HEAD (scratchpad r39/debord): fit.txt (probe-r37-fit.js), short.txt (probe-r38-short.js), cap.txt (probe-r37-cap.js), transport-warn.txt (probe-r37-transport-warn.js), restore.txt (probe-r38-restore.js), parse.txt (probe-r37-parse.js).
- New read-only probes, same folder: banner.txt (probe-debord-r39-banner.js), overlap.txt (probe-debord-r39-overlap.js), band.txt (probe-debord-r39-band.js, nine points per control), noscroll.txt (probe-debord-r39-noscroll.js, hit tests with no scrolling).
- Code: site/index.html:57, :61, :115, :258, :260, :4138, :4141, :4145, :4152.

Findings:
F1 [praise] Selected group fits and is reached at eight sizes, 390 to 1280 (fit.txt: fitOverflow empty, reachOk 4 of 4). R38 F1 and F2 stay closed.

F2 [praise] R38 F4 is closed: the caption floor is 12 px (:115). At 720 by 800 the box is 164 by 80 in a 200 by 150 stage (cap.txt). No-draft transport hits 7 of 7 at 800 by 600, 800 by 540 and 720 by 560 (short.txt).

F3 [defect] Blocking. Restore draft cannot be pointed at from 720 to 739 px wide at 540 to 600 tall. At 720 the Restore button (301,187 to 423,231) has its centre hit by .empty-hint (240,202 to 440,399; noscroll.txt, banner.720x540 to 720x600). At 740 it is hit (banner.740x600). The hint is flex-centred in a 120 px stage (:57, :258) and spills into the draft bar and the transport. M86 DEFERRED names only Previous and Next, but Play is covered too. All three are disabled on an empty list (banner.txt).

F4 [defect] Blocking. The M86 DEFERRED reason is wrong. At 760 by 600 Fullscreen is not 3 px under the lanes tools: all nine points on it hit the lanes-tools group (band.txt; noscroll.txt, same at 740 by 600 and 760 by 700). Cause: the 660 px workspace (:260). At 760 by 600 the monitor row ends at 529 but its transport ends at 584 (short.txt), so the third row runs under the lanes row. At 720 by 560 and 700 six of nine points on Loop and Fullscreen are covered (band.txt). Clean at 780 by 600 and 800 by 600. Keyboard F still works.

F5 [defect] Blocking. Below about 700 px tall the status line is below the fold. At 800 by 600 it sits at 769 to 839 (short.txt, statusbar); after Restore, "Draft restored: 2 scenes restored" sits at 787 to 803 in a 600 px viewport (overlap.txt). It is visible at 1024 by 768 and 1280 by 800. The header is 179 px at 800 wide and 127 px at 1024 (short.txt, topbar). So the restore-guard message (restore.txt) and every status line need 240 px of scrolling at the record's own size. Not in M86.

F6 [claim] Confirmed: Mute and Loop are reached by scrolling at 760 by 600 with a draft; Fullscreen is still under the lanes tools (banner.txt). The M85 phone case stands: at 390 by 640 with a draft Fullscreen sits under the tab bar, 6 of 7; 390 by 701 and taller, 7 of 7 (transport-warn.txt). Not re-argued.

F7 [defect] Non-blocking. At 390 by 701 the caption box is 320 by 100 over a 96 px stage (cap.txt, aboveStageBy 10). A captioned cue covers the picture from the top edge to 6 px above the bottom. M85 DEFERRED records only the 10 px overhang.

F8 [claim] Non-blocking. R38 F5's evidence (srt-extent.json) is still absent; M86 does not name it.

Stop test (this lens): not met. F3, F4 and F5 are Blocking. The F4 correction must go into the record.
