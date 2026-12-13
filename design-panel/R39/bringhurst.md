# Critic: Bringhurst, round R39

Observed:
- HEAD 5ad4dcd, app at 127.0.0.1:8767 (200). No repository file changed. Outputs in scratchpad/r39/bringhurst.
- probe-r39-bringhurst.js: r39-bringhurst.json (selected[size], btnLines, cap[size]); shot-<size>.png.
- probe-r39-lanes.js, probe-r39-lanes-sweep.js, probe-r39-lanes-hit.js: r39-lanes.json, r39-lanes-sweep.json, r39-lanes-hit.json; vp-800x750.png, vp-760x800.png, vp-720x800.png, lanes-720x800-full.png.
- Harness, unchanged: probe-r38-short.js (800 by 600, 800 by 540, 720 by 560: 7 of 7 transport hits; 760 by 600 Fullscreen under .lanes-tools, DEFERRED in M86). probe-r37-parse.js (PARSE). probe-r38-restore.js exited 1 on labels-project.json, so the restore claim rests on evidence/R38/restore-guard.txt.
- Code: index.html:260 (720 to 1099 short-window rule, max-height 700 only), :115 (caption clamp), :119 (selected grid), :3590-3591 (To Overlay labels). M86 has no disposition for R38 F5 widows.

Findings:
F1 [praise] R38 F1, F2 and F6 hold. At nine sizes from 390 by 640 to 1280 by 800 the selected group has four 44 px buttons, no overflow, reach 4 of 4 by elementFromPoint, and no empty cell (r39-bringhurst.json selected[*]).
F2 [praise] R38 F3 and F4 hold for overflow. The 121-character caption at 800 by 600 is 230 by 96 at top 17 in a 280 by 120 stage; at 720 by 800 it is 164 by 80 at 12 px in 200 by 150 (cap[*].prose121).
F3 [defect] Blocking. The Main timeline is unusable in 720, 760 and 800 px wide windows from 701 to 800 px tall. In r39-lanes-sweep.json .lanes-scroll is 0 px at all those sizes except 800 by 800 (40 px). At 720 by 800 the timeline sits at top 805 in an 800 px viewport; body overflow is hidden and the document is no taller than the window, so nothing scrolls it into view. At 800 by 750 and 760 by 800 .statusbar covers it: elementFromPoint at its centre returns the status bar (r39-lanes-hit.json; vp-800x750.png shows no Main lane). Cause: index.html:260 starts the short-window rule at max-height 700, and the 200 to 240 px monitor column stacks 435 px of stage, transport and tools before the lanes. M86 does not cover this band; 1024 and 1099 are clear.
F4 [defect] Non-blocking. R38 F5 widows remain, with no M86 disposition. To Overlay splits before the number at 720 by 800, 760 by 600, 800 by 600, 800 by 540 and 1024 by 768 (btnLines). A non-breaking space at index.html:3590-3591 fixes it.
F5 [claim] Non-blocking. At 720 to 759 px the preview caption is clamped, not fitted: at 720 by 800 a 121-character caption has scrollH 131 against clientH 80, so about 51 px is hidden (cap[720x800].prose121). Export shows every line. The root is the narrow monitor in F3.
F6 [claim] Non-blocking. The phone caption overhang is DEFERRED M85: at 390 by 701 the box top is 10 px above the 96 px stage (cap[390x701].prose121). Not re-argued.
F7 [claim] Non-blocking. The selected-group Clear button clears the selection, but it sits beside Remove and shares its word with the header's two-click Clear all, which empties the stack. Deselect would separate them.
F8 [praise] The caption cut reproduces: PARSE long clipped 1, textLen 500; the emoji case has no lone surrogate.

Verdict: one blocking item (F3). M86's 700 px rule leaves a band open that hides the main timeline at a size R38 measured. The other R38 items are closed or unchanged. The stop test is not met.
