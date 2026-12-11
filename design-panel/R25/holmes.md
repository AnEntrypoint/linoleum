# Critic: Holmes (anchor), round R25

Observed:
- Phone 390 (m60-phone-30): phone-02, phone-02b, phone-08, phone-12, phone-12b, phone-12h, phone-13. Phone 360 (m60-phone360-30): phone-02. Evidence: design-panel/evidence/M54 (phone390 and phone360 queue-scrolled-last-row), design-panel/evidence/M53 (fit43 pair). Results JSON for all three viewports.
- site/index.html:159 (.queue-list, nested scroller), :2316 (cue outside the scroller), :1590 (export el.muted = false), :2375-2376 (trackVideoB and trackVideoC, no muted attribute), :2036 (overlapsOnA), :298 and :1763 (planned-cut wording), :291 (tags cleared on undo and redo).

Findings:
F1 [praise] R24 F5 resolved: M53 corrects the phone figure to -0.025 s, matching the render.
F2 [defect] Blocking, not resolved. Overlay copies play unmuted in preview (index.html:2375) and export (:1590). Under the same-source rule (:2036) an overlay sits only over Main of its own source, so its sound duplicates Main's. M54's +2.9 dB measurement holds; "product decision" does not justify an echo as the default.
F3 [claim] Partly resolved. The 4:3 test shows an overlay can draw a different frame; for 16:9 assets phone-08 and phone-13 monitors match. The owner ruling or fit-layer label is absent. Non-blocking.
F4 [defect] Non-blocking. The phone-02b and M54 "last row" captures show no nature.webm row: it sits in the nested .queue-list (:159), which has no cue, and the outer cue hides at the bottom.
F5 [praise] R24 F8 resolved: the cue clears the kitchen.webm buttons; "Add all as" is whole at 360.
F6 [claim] Non-blocking. Two decimals restore the tie M53 split; ties go silently to the earlier scene. M54's 0.07 s and 0.11 s figures do not reproduce here.
F7 [praise] Tags survive an overlay Remove and clear on Undo and Redo. Tags per export fall to 2 of 10 and 1 of 5; carryOverrun (F56) stays open.

Verdict: OBJECT (blocking: F2). R25 is not quiet.

Requested change:
- F2: mute overlay audio by default in preview and export, measure an overlap against the same span without overlay, and record the owner's ruling on opting in.
- F4: remove the nested queue scroller or give it a cue; recapture phone-02b with nature.webm visible.
- F3, F6: record the owner's ruling and label the run behind each cut figure.
