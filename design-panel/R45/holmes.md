# Critic: Holmes, round R45

Observed:
- HEAD dcf32c8, served at http://127.0.0.1:8767/site/index.html. Read R44/holmes.md, DESIGN-LOG.md M93, AGENTS.md (29991 bytes, wc -c), index.html:91, 94, 3735-3746.
- Fixtures: short-fwd.json and short-rev.json (0.3 s overlay clip beside a 4 s clip), two-overlay.json and two-overlay-reversed.json, and fx-mixed.json (three B clips, two C clips, one clip from a second source that is not played), all under /config/tmp/claude-1000/s/584290413727/scratchpad/r45/holmes/ or the r44 and harness folders.
- probe-seam-r45.js (my probe, output seam-r45.json): centre hit of every overlay clip, at 1280x800, 1280x923, 1099x700, 923x700, 800x600, 720x540 and 720x600, for all four fixtures.
- Harness probe-r45-seam.js and probe-r45-seam720.js (720 scrolls the lanes into view): seam points, before and after Move up.
- probe-cap-r45.js (cap-r45.json) and cc-band-720x540.png: caption cue boxes.
- probe-bulk2-r45.js and bulk-sel-720x540.png: selected bulk bar.
- probe-reach-r45.js (reach-mixed.json), probe-phone-r45.js (phone-mixed.json), probe-overlap-r45.js (overlap-mixed.json), probe-vis-r45.js.

Findings:
F1 [praise] R44 F3 (blocking) is fixed. index.html:3735 sorts overlay spans by start, so DOM order is time order. In seam-r45.json every centre point returns its own clip in both orders at all eight sizes. The 0.3 s clip is 21.4 px wide at 1280x800 and 11 px at 923x700, and it hits itself. Harness seam probe on short-rev.json: hitRightEdgeOfFirst 0, hitLeftEdgeOfSecond 1, before and after Move up, at 1280x800. The 720x540 scrolled run on both orders gives 0 and 1. The seam claim in M93 and AGENTS.md holds.

F2 [praise] Reach holds on desktop and phone. reach-mixed.json: 0 of 38 overlay, caption and lanes-tools targets fail the scrolled centre test at 720x540, 800x600, 923x700 and 1280x800. phone-mixed.json, Tracks tab, at 375x667, 390x844, 360x640 and 390x700: 5 of 5 overlay segments and 24 of 24 chip and tools buttons hit. overlap-mixed.json: lanesOverflowX is 0 at every size.

F3 [claim] Non-blocking, record error. The M93 DEFERRED caption entry says "a cue under about 30 px shows no label" and names "800 by 540". cap-r45.json: at 720x540 the cue box is 11 px (clientWidth 9), and cc-band-720x540.png shows a one-letter fragment, not no label. At 800x540 and 800x600 the box is 21 px (clientWidth 19), so 800x600 should be named too. Correct the DEFERRED line.

F4 [claim] Non-blocking. Selected bulk bar at 720x540 and 923x700: the Remove button has scrollWidth 52 in clientWidth 49 (probe-bulk2-r45.js; overflow visible, gap to Clear 6 px). bulk-sel-720x540.png shows the word whole, so no clip, but the fit is tight. The M93 correction 3 values hold: font-size 12px, bulk bar 134 px tall.

F5 [claim] The raw-rect overlaps in overlap-mixed.json (lanes tools over the Trim caption input, 37 by 6 px at 720x540, 53 by 26 px at 800x600) are not visible. The lanes-tools row is an overflow-x auto scroller (clientWidth 200 at 720, 280 at 800, probe-vis-r45.js), so the overflow past 440 or 520 px is clipped. The 0.27 visibleFrac of the Captions button at 800x600 is the same clip. Not a defect.

Stop test: met on the evidence above. R44 F3 is fixed and measured. No new blocking defect was found in the sizes, fixtures and phone tabs probed. Not probed: the phone draft band (M93 correction 6 rows), and a drag-reorder run with a live pointer.
