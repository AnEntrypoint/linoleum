# Critic: Holmes, round R39

Observed:
- HEAD 5ad4dcd; the served copy carries the R38 strings. Probes (outputs in /config/tmp/claude-1000/s/584290413727/scratchpad/r39/holmes/): holmes-short.js (short-states.json, 20 sizes, scenes and device-file draft), holmes-band.js (band.json, 720 to 780 wide-by-tall sweep with the device-file draft), holmes-band2.js (scenes draft with banner, no restore), holmes-cap-select.js (cap-select.json, cap-720x800.png, sel-800x600.png), holmes-restore2.js, probe-r37-parse.js on HEAD.
- index.html:260 applies the 660 px workspace only at max-height 700. index.html:259 has the phone-only 760 rule. No desktop rule covers 701 to 760.
- kitchendraft.json holds skippedSceneCount 4; the warning row it adds is index.html:4069.

Findings:
F1 [defect] Blocking. A draft with device-file scenes adds a 17 px warning row. At 720 wide and 710 to 740 tall, the status bar covers Loop and Fullscreen; at 740 and 760 wide and 710 to 760 tall, it covers Mute, Loop and Fullscreen (band.json, centre hit-test returns .statusbar). The page is only 7 to 17 px taller than the viewport, and scrolling does not separate the rows (720 by 720, reachByScroll in short-states.json; draft-720x720.png shows the row cut). The same draft without the warning row is 7 of 7 at 720 by 720, 740 by 730, 760 by 740 and 720 by 740 (band2). M86's checks (800 by 540 and 600, 720 by 560) miss this band.

F2 [defect] Non-blocking. restoreDraft calls applyProjectData before its empty-scenes check (index.html:3099 to 3102). A draft with no main scenes but B/C scenes or captions is applied anyway: restore2 shows the Overlay clip count going 0 to 1 and the caption text appearing, while the status reads "Nothing restored". The banner stays; the message and overlay state are wrong.

F3 [claim] Non-blocking. M86 gives 301 px for the 1280 by 800 list with two selected. cap-select.json measures 277 (list [306,277]). The rest list (250) plus bulk (161) is 411, which 277 plus 134 matches and 301 plus 134 does not. Correct the record.

F4 [claim] Non-blocking. M86 says AGENTS.md now reads the 200 px list minimum as a rest-state rule. No AGENTS.md line states that minimum; the HEAD diff does not touch it. AGENTS.md:116 gives the 96 px preview cap only "under 719 px wide with a draft bar", but index.html:259 also applies it to phones 760 px tall or less with no draft (390 by 701, stage 96 px, short-states.json).

F5 [claim] Non-blocking, owner's call. The four-line preview clamp hides most of a long caption. At 720 by 800 a 121-character caption shows 4 lines of about 8 (cap-select.json fullLines 9 with padding; cap-720x800.png ends "that should wrap..."). At 800 by 600 it shows 4 of about 7. M86 records the clamp but not the amount hidden, and export shows every line.

F6 [praise] M86 ADAPTs hold on HEAD. The four-column selected group has no label overflow at 390 by 701, 800 by 600, 720 by 720, 1024 by 768 and 1280 by 800, and all four reach by centre hit at the desktop sizes (cap-select.json; sel-800x600.png). The caption font is 12 px on a 200 px stage (index.html:115). The cut is by code point: PARSE emoji gives clipped 1 and no lone surrogate (index.html:3347). No-draft transport at 800 by 540 and 600 and 720 by 560 is 7 of 7 (short-states.json).

F7 [claim] The deferred items stand and are not re-argued. Still open from M86: at 720 wide and 540 to 700 tall with a draft, the empty hint covers Previous and Next at scroll 0 and after scrolling (short-states.json). Whether they are disabled in that state is not checked.

Blocking: F1. The stop test is not met this round.
