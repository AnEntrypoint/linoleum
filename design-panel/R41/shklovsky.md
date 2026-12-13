# Critic: Shklovsky, round R41

Observed:
- HEAD a9745ad, app served at http://127.0.0.1:8767/site/index.html (200). Read-only puppeteer probes, outputs in /config/tmp/claude-1000/s/584290413727/scratchpad/r41/shklovsky.
- No clips (content-run.txt, probe-shk-lanes.js): window 158 px tall at 720 to 900 by 600. Main bar 44 of 44 px visible; Overlay 1 44 of 44 at 720; Overlay 2 bar 5 of 44 at 720 and 22 of 44 at 760 to 1099.
- Overlay clips seeded in one page by the To Overlay 1 and To Overlay 2 buttons (p4-run.txt, probe-shk-lanes4.js; index.html:3594-3595; copies 2, clip rows 3): first view at scroll top 0. Overlay 2 bar 0 of 44 px at 720x560, 720x600, 740x600, 760x600, 800x600, 900x600, 1024x768, 1099x600 and 1280x800 (window 254, Overlay 2 top 255). Captions bar 0 of 44 at every size.
- Reach after scrolling each control into view (p4-run.txt, field reach): 12 of 12 clip buttons and 4 of 4 tool buttons hit at every size. Clip rows: clipOverflowX 0; track labels labelOverflowX 0.
- Clean first view (p5-run.txt, probe-shk-clean.js; clean-720x600.png, clean-1280x800.png): at 720 the tools row (200 px, scrollWidth 486) shows Zoom, minus, 100 percent and plus; CC sits at 206 to 250 and Captions at 256 to 346 outside the row. At 800 Captions is still cut (280 px row); both fit from 1099.
- Phone, Tracks tab (phone-run.txt) at 390x844, 390x640, 360x800, 412x915: window 155 px; Main and Overlay 1 44 of 44, Overlay 2 0 of 44. Tools wrap to two rows.

Findings:
F1 [praise] The tools row is one row at 720 to 1099 px and the window is 158 px (R40 measured 35 px). Main and Overlay 1 are now fully visible at 720 (p4-run.txt). The squeeze R40 F3 named is closed for those two lanes.
F2 [defect] Blocking. R40 F3 is only partly closed. Once Overlay 1 holds two clips, Overlay 2 and the captions lane are not visible at first view at any tested size from 720 to 1280 wide, at 600 or 800 tall, or on phones (0 of 44 px each). Without clips Overlay 2 shows 5 of 44 at 720 and 22 of 44 at 760 to 1099. Each clip row is about 85 px (four 44 px buttons), so the 158 px window cannot show the stack. M88's ADAPT measured the window's height and the tool reach (probe-r41-lanes.js), not lane content, and M88 records no DEFERRED for Overlay 2 visibility. Owner's call on layout; it needs a DEFERRED record or a fix.
F3 [defect] Non-blocking. At 720 to 800 wide the CC and Captions import controls sit outside the tools row with no scrollbar or edge cue (clean-720x600.png). M88 says the sideways scroll "reaches any that clip": reach passes (4 of 4 after scrolling), but a user cannot discover the caption import at 720 without guessing. A wrap at these widths or a visible cue would close it.
F4 [praise] R40 F4 is closed. With a draft offer up, the restore confirm names the count ("Restoring replaces the 4 scenes on screen"), dismissing keeps 4 cards and the banner, and accepting leaves 2 (s3 evidence).
F5 [claim] R40 F5 (silent meter) and F6 are DEFERRED in M88 with reasons; not re-argued. Lanes at 540 px were not measured here.

Stop test: F2 is blocking, so the round is not quiet.
