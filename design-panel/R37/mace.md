# Critic: Mace, round R37

Observed:
- HEAD ac57202; git shows only design-panel/R37/ untracked; the app at http://127.0.0.1:8767/site/index.html answers 200.
- probe-mace-r37-select.js on labels-project.json (2 scenes) and four-project.json (4 scenes), 8 sizes: /config/tmp/claude-1000/s/584290413727/scratchpad/r37/mace/select-2scenes.json and select-4scenes.json (rest and two-selected pane, list, bar heights; whole cards in the list; elementFromPoint reach as-is and after scrollIntoView; pane head). Screens: .../r37/mace/sel-390x640.png, sel-800x600.png.
- probe-mace-r37-clip.js: .../r37/mace/ CLIP output (selected button scrollWidth against clientWidth), six sizes.
- probe-mace-r37-srtvert.js: VERT output (box height against frame, 12 cases). R36 selection-srt.json keptAll is cited, not re-run.
- probe-r36-capwrap.js re-run at HEAD: CAP output. fix.json and children-warn.txt are cited from R36, not re-run.

Findings:
F1 [praise] R36 F3 holds. All four selected actions hit-test ok at every size tested, as-is and after scrolling (select-2scenes.json twoReachAsIs, twoReachScrolled; select-4scenes.json the same). The pane head does not overflow at 720 to 1099 px (paneHead sw equals cw, 239 px; index.html:52).

F2 [defect] Blocking. With a selection, phone lists still collapse. At 390x640, select-2scenes.json two: list 167, bulk 184 (rest 61), cardH 271, whole cards in list 0 of 2 (rest 1 of 2). The same holds at 390x701, 390x844 and 360x800. sel-390x640.png shows only a cut card. M84's 167 px is up from 90, but the fix neither bounds the bar nor moves the actions out of the list, which were the two fixes R36 F2 named. The 420 px pane minimum (index.html:258) supplies the height. S2 is not met on this criterion.

F3 [defect] Non-blocking. Selected labels are cut at 720 to 1099 px. CLIP: at 720x800, 800x600 and 1024x768, "Leave selected out" scrollWidth 122 against clientWidth 107, and "Remove selected" 111 against 107. sel-800x600.png shows "Leave selected ou". Phones and 1280x800 fit. Not in M84. Cause: index.html:118 and :238 (nowrap in a 2-column grid).

F4 [claim] The DEFERRED entry "Selected bar at 800 by 600" is now measured: the list is 16 px with two selected and also 16 px at rest (select-2scenes.json 800x600). The grid is not the cause, so the entry should say the list is short at rest too. Non-blocking.

F5 [claim] At desktop sizes no whole card fits the list at rest: 1280x800 list 250, 1024x768 list 201, 720x800 list 181, card height 271 (select-2scenes.json rest). The cause is the 161 px rest bulk bar, already in DEFERRED (Krug F7). Non-blocking.

F6 [praise] The SRT burn-in fits vertically. VERT: unspaced500, cjk500, prose600 and url500 at 1280x720, 720x1280 and 1280x2276 all sit in frame, with box heights 0.33 to 0.41 of the frame. Text was kept (selection-srt.json keptAll). The 12 px floor (index.html:3472) was not reached.

F7 [claim] The preview caption check is width-only. CAP at 390x701: overlay 166 px tall in a 96 px stage (overlayFitsStage true tests width alone). DEFERRED already covers the height. Read "fits" in capwrap.txt as width.

F8 [claim] Split at playhead (index.html:2917 to 2919) zeroes the first half's fade-out and gives the second half fadeInSec 0. This is verified by reading the code, not by a runtime probe. R36 F3's warning row is cited from children-warn.txt, not re-run.

Stop test: S2 is not met on ac57202 because of F2. Everything else in M84 that I re-measured holds.
