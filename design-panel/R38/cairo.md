# Critic: Cairo, round R38

Observed:
- HEAD 01f39b6; tree clean apart from design-panel/R38/. App at http://127.0.0.1:8767/site/index.html.
- Probes (outputs in /config/tmp/claude-1000/s/584290413727/scratchpad/r38/cairo/): probe-r37-fit.js (fit.txt) and probe-r37-cap.js (cap.txt) reproduce the M85 numbers; probe-cairo-r38-list.js (list.txt, new, read-only) at 12 desktop sizes measures list, pane and card heights with the list clipped by the pane; probe-cairo-r38-phone.js (phone.txt) at 5 phone sizes; probe-cairo-r38-capfont.js (capfont.txt); probe-r35-fix.js (fix.txt); probe-r37-transport-warn.js (tw.txt); probe-r37-parse.js (parse.txt); probe-r35-srt.js (srt.txt); probe-r35-bannerscenes.js (banner.txt).
- Not re-run: probe-r37-split.js, probe-r36-children.js.

Findings:
F1 [praise] Restore then reload holds: fix.txt cardsAfterRestore 4, cardsAfterReload 0, bannerAfterReload true.

F2 [praise] R37 F7 (label clipping) is fixed. Overflow scan of .pane-scenes, .pane-head, .bulk-bar, .statusbar and .draft-bar descendants finds 0 overflowing elements at 12 desktop sizes (list.txt overflowCount) and 5 phone sizes (phone.txt). The wrap rule is index.html:119. Reach by elementFromPoint: 4 of 4 at all 17 sizes.

F3 [defect] Blocking. The R37 F6 answer is a box height, not what a user sees. The 200 px minimum (index.html:54) is the list box. At 800x600 the list shows 146 px at rest and 73 px with two selected (list.txt listVisInPane; bulkH 234 in a paneH 351). 720x600 and 900x600 match. The pane scrolls (paneScroll 642 against 351) and the list scrolls inside it (index.html:54-55): two nested scroll regions. No 271 px card is fully visible at any desktop size tested (cardVisInListAndPane peaks at 242). At 1024x600 with two selected the visible list is 125 px. M85's ADAPT is accurate to its box measure, but the collapse R37 F6 raised is still there in view. Needed: a short-height selected layout that stops taking 234 of a 351 px pane, or a DESIGN-LOG decision stating the visible figure and its reason.

F4 [claim] Correction to my R37 F5. I wrote the two-selected bar was 184 px at every size. It is 184 px only on phones (phone.txt, 390 to 412 wide). Desktop is 234 px at 720 to 1440 (list.txt two.bulkH), because index.html:119 gives two columns in the 240 px side panes.

F5 [defect] Non-blocking. Preview caption text is 11 px at a 200 px stage (capfont.txt, 720x800), against 16 px at 390 and 1280. The size rule is min(16px,5.5cqw) at index.html:115. The box fits (cap.txt 164x102 inside 200x150), so this is legibility, not overflow. A floor of 12 px, or a recorded owner decision, is needed.

F6 [claim] R37 F9 stands, not re-argued (DEFERRED in M85): at 390x701 the caption box is 320x100 against a 96 px stage, 10 px above it (cap.txt aboveStageBy 10). R37 F4 holds: box widths rose from 195 and 340 to 320 and 558 px, all inside the stage horizontally (cap.txt inStageX).

F7 [praise] Phone selection and the draft bar hold. phone.txt: two-selected list shows 192 of 200 px at 390x640, reach 4 of 4 at all 5 sizes. tw.txt: 7 of 7 transport buttons reachable at 390x701 to 412x915, bar 70 px with the one-line warning. The 390x640 Fullscreen block stays DEFERRED.

F8 [praise] Cue truncation is reported: parse.txt long 600 gives 1 cue, clipped 1, text 500; the import status at index.html:3373 names the 500-character cut. srt.txt: all 8 SRT cases fitsFrame and leftEdgeOk true.

F9 [defect] Non-blocking. At 360x800 with a draft bar, the sticky status line covers the centres of three bulk-bar buttons at scroll top (banner.txt restCovered: Select scenes, Enable all, Leave all out). It is scroll-dependent; the owner should state whether this is accepted.

F10 [claim] Not re-run: R37 F2 (split fades) and R37 F10 (children warning) stay as R37 recorded them.
