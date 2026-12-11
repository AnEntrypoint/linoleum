# Critic: Holmes (anchor), round R23

Observed:
- Phone renders m53-phone-23: phone-08, phone-09, phone-12-export-done.png; phone-results.json: zero overflow, zero under-44 targets, zero page errors.
- Desktop renders m53-desktop-23: desktop-08, desktop-12-export-done.png.
- Evidence: design-panel/evidence/M50 390-partial-0s-lanes.png, 390-partial-2s-lanes.png, 390-partial-0s-monitor.png, 390-partial-2s-monitor.png (rewritten 17:52).
- Probe at 390 px, Split of kitchen.webm (4 scenes, real export): /config/tmp/claude-1000/s/584290413727/scratchpad/r23/probe-out.json, /config/tmp/claude-1000/s/584290413727/scratchpad/r23/phone-scenes-after-export.png.
- site/index.html:73 (.bc-row z-index), :291 (cutNote), :1675 (0.005 s floor), :1758 (status), :2386 and :2389 (scroll cues).

Findings:
F1 [praise] R22 F1 and F3 hold: "More below" cues on lanes and Trim (phone-12; :2386, :2389).
F2 [praise] R22 F5 holds (phone-09). Zero-length entries are gone: cuts under 0.005 s are dropped (:1675).
F3 [praise] R22 F6, the blocking item, is resolved in substance. The 390 status fits two lines (phone-12; probe scrollHeight 34 = clientHeight 34). Each shortened scene carries "Cut S s at export" on its card (probe 0.02 s and 0.01 s; desktop-12 Scene 3). The wrapping list became per-card tags, readable at any width.
F4 [defect] Non-blocking. The status still clamps: a 160-character message with a 60-character file name at 366 px gives scrollHeight 50 against 34, hiding "by S s". The card repeats the figure.
F5 [defect] Non-blocking. R22 F4 is partly fixed: the row number "1" sits under the 0 s playhead (/config/tmp/claude-1000/s/584290413727/scratchpad/r23/crop-p12-rownum.png, /config/tmp/claude-1000/s/584290413727/scratchpad/r23/crop-d12-rownum.png). :73 covers chip numbers only.
F6 [claim] M51 item 7's clock correction is accepted, but both monitor frames show the same kitchen.webm picture, so the monitor cannot show the overlay drawn. The proof rests on the lanes span and a canvas-pixel check.
F7 [claim] The twenty-run band is not re-run here. This round: phone and desktop both inside 0.1 s.

Verdict: ACCEPT. No blocking item. R22 F6 is resolved, so R23 is the first quiet round after R22; R24 must also be quiet for the stop test.

Requested change:
- F4: keep the file name out of the clamped line, or put "by S s" first.
- F5: clear the row number of the playhead, or give it a background.
- F6: capture the overlay against a different source, or compare frames with and without it.
- F7: state the twenty-run band from the next full run.
