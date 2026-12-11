# Critic: Shklovsky (anchor), round R22

Observed:
- Renders m52-phone-20261211172017 (390 x 844: phone-02, -05a, -06, -08, -09, -12) and m52-desktop-20261211172017 (1280 x 800: desktop-05a, -06, -08, -09, -12). phone-results.json and desktop-results.json: overflow 0, under-44px targets 0, page errors none, in every step.
- design-panel/evidence/M50: 390-partial-0s-lanes.png, 1280-partial-2s-lanes.png, 1280-partial-0s-monitor.png.
- /config/linoleum/site/index.html: 65-67 (lanes cue), 148 (status clamp), 155 (queue cap), 1669 and 1750 (shortened list), 2053-2090 (overlay rows), 2376-2381 (cues).

Findings:
F1 [praise] R21 F1, F7 and item 5 resolved: "Undid adding Overlay 2 clip 1 (kitchen.webm)." (phone-09, desktop-09).
F2 [praise] R21 F6 and item 1 resolved: no fade; the lanes scroll under "More below" (phone-08, phone-09).
F3 [praise] Items 2 and 3 resolved: queue capped at 45% (line 155), ending at y 412, above the monitor (phone-02); Trim cue at phone-06.
F4 [praise] Item 4 resolved for one clip per track: one row per clip, tick under its segment (desktop-08). [claim] Rows sit under the whole track bar, not each segment; no multi-clip track is rendered.
F5 [defect, non-blocking] R21 F4 is answered in the status, but line 148 clamps it to two lines. At 390, phone-12 cuts off at "length:...", so the scene list, including the 0.87 s cut in phone run 14, shows only on hover. "by 0.00 s" entries are noise.
F6 [claim, non-blocking] Item 7 captures sit in the covered 0 to 4 s span only. The monitor cannot show the overlay pixel, as overlay and Main show one frame. Burned timecodes read 0.280 and 2.280, not 0.093 and 2.019.
F7 [defect, open, non-blocking] R21 F5 still open: no 360 render or not-played frame in m52.

Verdict: ACCEPT. No blocking item. R22 is quiet, so with R21 this is the second consecutive quiet round.

Requested change:
1. Let the export status show its full text on phone (tap to expand), and drop "by 0.00 s" entries.
2. Capture the partial clip at 5 s and 8 s, with a frame where the overlay's source differs from Main; reconcile the timecodes.
3. Add a 360 set and a two-clip track render.
