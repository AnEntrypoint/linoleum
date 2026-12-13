# Critic: Cairo, round R36

Observed:
- HEAD 1862dc3; the tree matches HEAD apart from the untracked design-panel/R36/. Same-origin app at 127.0.0.1:8767. Outputs in /config/tmp/claude-1000/s/584290413727/scratchpad/r36/cairo/.
- probe-r35-fix.js gave fix.json: restoreThenReload, selectReach1280, selectReach1024, keyboardSelectMode, phoneList390x640, phoneList390x844.
- probe-cairo-srt-edges.js (canvas, drawCaptionOnCanvas extracted from site/index.html, centre-aligned edges) gave the SRT units.
- probe-cairo-caption-preview.js gave caption-preview.json (overlay scrollWidth against clientWidth; 1280x800 and 390x844).
- probe-cairo-select-height.js gave select-height.json (rest and two-selected heights; card height).
- unit-split-fades.js (node; index.html lines 289-323, and the statements of lines 2916-2919 replayed on the split-project fixture).
- Code: index.html:113, 2916-2919, 3091-3095, 3458-3492 (ellipsis test 3478-3479; cap 3472).

Findings:
F1 [praise] Restore then reload is fixed as M83 records. fix.json restoreThenReload: cardsAfterRestore 2, savedKey 2, bannerAfterReload true. The scenes return on Restore, the banner's own offer.
F2 [praise] Selection actions are reachable by element-centre hit test. fix.json selectReach1280 and selectReach1024: all four actions reachable and inPane. Enter in Select mode gives "2 scenes selected" (keyboardSelectMode).
F3 [praise] The SRT width fix holds. probe-cairo-srt-edges.js: insideFrame true, two lines, for all eight cases at 1280x720 and 720x1280.
F4 [defect] Blocking. Long unspaced cues are cut with no ellipsis. Same probe: unspaced120 at 720x1280 keeps 34 of 120 characters, cjk120 at 720x1280 keeps 20 of 120, url at 720x1280 keeps 35 of 128; lastLineEndsWithEllipsis is false in every truncated case. Cause: index.html:3479 compares the joined line word count with words.length. A broken word yields more tokens after the join, so the test never fires, and the cap at 3472 drops text silently. M83's "with the ellipsis where a long cue is cut" is false for the cases R35 raised.
F5 [defect] Non-blocking. The preview overlay still does not break unspaced cues. caption-preview.json: at 1280x800 unspaced scrollWidth 1122 against clientWidth 558, url 1171 against 558; at 390x844 1122 and 1171 against 320. The text runs to x 1463 on a 1280 px viewport. CJK and prose fit. Cause: index.html:113 has no overflow-wrap. Preview and export now disagree.
F6 [defect] Non-blocking. A split puts a fade-out at the cut. index.html:2916-2917 copies the scene's fadeOutSec into the first part, and the clamp at 2918 shortens it without removing it. unit-split-fades.js on split-project.json (4 s, fades 1.5 s): first part fadeIn 1.0 and fadeOut 1.0, levels 0.5 at 1.5 s, 0.1 at 1.9 s, 0.01 at 1.99 s; the second part starts at level 1 (fadeIn 0). Each split dips the audio to silence before the cut and restarts at full level. The first part's fadeOutSec should be 0. M83 correction (3) is only partly met.
F7 [defect] Non-blocking. The selection bar grew after the praised figure. select-height.json at 1280x800: bar 161 px at rest, 211 px with two selected (R35 F5 praised 111 px). The list is 200 px and the 254 px card is never fully visible in it (cardsFullyInList 0). At 1024x768 the bar is 261 px and the list 101 px; at 800x600 the list is 16 px at rest and with a selection. M83 records 211 px as a figure for the next round. The owner needs a target height, and 800x600 needs a DESIGN-LOG line.
F8 [claim] The DEFERRED and DECLINED items (phone bulk scroll, phone reach at rest, draft-bar heights) are not re-argued. They were not re-measured this round, and nothing in the build contradicts their recorded reasons.
