# Critic: Cairo, round R44

Observed:
- HEAD fbf355e; served site/index.html is byte-equal to git HEAD. Outputs in /config/tmp/claude-1000/s/584290413727/scratchpad/r44/cairo/ (headless Chromium hides scrollbars, so no PNG can show one).
- probe-r44.js: probe-r44-head.txt (seam, banner). hit.js: hit-head.txt. probe-r44-cap.js: probe-r44-cap-head.txt.
- geo2.js: geo2-head.txt (lanes, tools, reach, 12 sizes). overlap2.js: overlap2-head.txt. scan.js: scan-ovl-head.json (19 sizes, 2 states). labels-beyond.js: labels-beyond-head.txt. capov.js: capov-head.txt. copy.js: copy-head.txt. gap.js with gap-fixture.json: gap-run.txt. filter.js: filter-run.txt.
- PNGs: lanes-bottom-1280x923.png, geo2-720x540.png, cap-overlap-800x600.png, copy-status-360x640.png, phone-scenes-head-360x640.png.
- Index refs: index.html:94 (.seg-bc::before right:-22px), index.html:182 (8 px scrollbars), index.html:1168 (copy status).

Findings:
F1 [praise] R43 F3 (blocking) is fixed. probe-r44.js hit: 5 px inside clip 1's right edge hits clip 1 (0), 5 px inside clip 2's left edge hits clip 2 (1). hit.js at 1280x923: dx -1 hits seg1, dx +1 hits seg2.
F2 [praise] Banner fix holds. probe-r44.js banner: 320x568 spanW 304 unclipped, 340x600 spanW 324, Restore and Discard reach true; 360 and 390 unchanged. The copy status fits: copy-head.txt hostSH 34 = hostCH 34 at 360 and 390, one line at 720 and up.
F3 [claim] The cue ellipsis is Partial, as M92 says: probe-r44-cap-head.txt clientW 9, scrollW 37 at 720x540; 69 and 69 at 1280x800. Not re-argued.
F4 [defect] Non-blocking, not in M92. The sideways half of R43 F3 remains. The index.html:94 extension makes .lanes-scroll 10 px wider than its box wherever an overlay clip ends at the track end: geo2-head.txt swDelta 10 against swDeltaNoPseudo 0 at every desktop size from 720x540 to 1366x700 (1280x923: scrollW 690, clientW 680). labels-beyond-head.txt agrees. index.html:182 styles 8 px bars, so a real browser should show a horizontal bar here. M92's ADAPT cost names only the left-edge loss.
F5 [defect] Non-blocking, not in M92. The same right-only extension takes empty track. In gap-run.txt (overlay clip trimmed to 0 to 2 s, track empty from 2 to 4 s), points 2, 10, 20 and 21 px past clip 1 hit seg1; 23 px and beyond hit the timeline. Empty track beside a clip starts a clip action.
F6 [claim] The Captions and CC controls at 720 to 800 px are clipped by .lanes-tools at its box edge (geo2-head.txt inLtBox false at 720x540; cap-overlap-800x600.png shows "CA" cut at the pane edge). The overlap2 hits (caption input over CC or Captions) fall on clipped, invisible parts, so they are not visible collisions. This is R42 F2, DEFERRED in M91 and M92. Reach passes after scrolling at all 12 sizes (geo2 reachFails empty).
F7 [claim] At 360x640 with no draft, the Scenes filter input (x 208 to 348, y 582 to 626, filter-run.txt) has its right edge under the sticky tab bar (top 583) at rest. Reach is true after scrolling. This is the M85 trade, but M92 names only draft states, so it is unrecorded. Non-blocking.
F8 [claim] Clean at HEAD: no page overflow at any of 19 sizes (scan-ovl-head.json ovfX false). overlap2-head.txt shows no pairs at 900x700, 923x700, 1024x768 or 1280x923. Reach passes after scrolling for 17 of 17 controls at 720x540, 720x600, 800x600, 1280x600, 1280x720, 1366x700 and 1280x923 (geo2). No label sits past its lane edge (labels-beyond-head.txt).
F9 [claim] R43 F4, F5 and F6 match M92 DEFERRED entries. Not re-argued.

Stop test: no Blocking defect at HEAD. R43's one blocking item is fixed and measured. F4 and F5 come from one pseudo-element; they are non-blocking, but M92 should record them (cost or DEFERRED) before R44 counts as quiet. F7 needs the same entry.
