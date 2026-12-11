# Critic: Holmes (anchor), round R22

Observed:
- Renders m52-phone-20261211172017 (phone-05, -06, -08, -12) and m52-desktop-20261211172017 (desktop-05a, -08, -09, -12). Both results JSON files: zero overflow, under-44, tiny and off-right at every step; zero page errors.
- Layout probe (scratchpad harness probe-layout.js, layout mode) at 390x844 and 1280x800: queueTwo, lanesOverlay, trimPane.
- site/index.html:148 (.status, line-clamp 2), :155 (.import-queue max-height 45%), :880 and :920 (removal statuses), :1750 (shortened list), :2075 (ticks), :2376 and :2379 (scroll cues).
- design-panel/evidence/M50/1280-partial-0s-monitor.png and 1280-partial-2s-monitor.png (burned timecodes 00:00:00.280 and 00:00:02.280).
- Export file lengths in status: phone 33.29 against 33.35 s; desktop 33.17 against 33.19 s.

Findings:
F1 [praise] Item 1 fixed. No fade; at 390 the lanes cue shows (line at y 693) and no label is dimmed. Overlay 2 sits below the fold until scrolled, with the cue as the only signal.
F2 [praise] Item 2 fixed. Queue box 253 to 413 at 390, above the monitor at 565. Cost: two waiting files leave the stack 131 px tall at 390.
F3 [praise] Item 3 fixed. Trim cue at y 693 over 436 px of content in 298 px. Preview clip stays below the fold, as requested.
F4 [praise] Item 4 fixed. Each tick matches its bar (desktop-08 432 to 500; phone-08 252 to 320). [defect, minor] The row number at x 380 sits under the 0 s playhead.
F5 [praise] Item 5 fixed. "Undid adding Overlay 2 clip 1 (kitchen.webm)." (desktop-09, phone-09); removal names the file (:920).
F6 [defect, BLOCKING] Item 6 is not delivered at 390. The status clamps to two lines (:148); phone-12 ends "Shortened to hold the edit length:..." and no scene name is readable. The tooltip is no touch route. The list also names zero shortenings: desktop-12 reads "scene 4 ... by 0.00 s", "scene 9" and "scene 10" likewise (:1750 has no threshold). Length holds (F8).
F7 [claim] Item 7 captures exist, but their burned timecodes read 0.280 s and 2.280 s; M50 records 0.093 s and 2.019 s. Both layers show kitchen.webm, so these frames cannot show the overlay drawn. Non-blocking; correct the record.
F8 [praise] R21 F1 to F6 hold (zero floor failures; lengths inside 0.1 s). R21 F8 is resolved by item 5. R21 F7's cue is resolved; the Overlay 2 track-label count is still absent (non-blocking).

Verdict: OBJECT. Blocking: F6. R22 is not quiet, so the second consecutive quiet round does not hold.

Requested change:
- F6: list only scenes whose shortening rounds to at least 0.01 s, state the count, and let the list wrap at 390 (no two-line clamp for this message).
- F7: correct M50 item 7 to the timecodes read from the frames, or re-capture with the frame time read.
- Non-blocking: add the Overlay 2 track-label count.
