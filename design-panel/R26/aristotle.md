# Critic: Aristotle (anchor), round R26

Observed:
- site/index.html:381, 1543, 2377-2378 (overlay copy muted in preview, export gain 0); 1764-1765 (tie clause); 149 (.status clamps to two lines); 2036 (overlapsOnA); 2098 (not played); 2289-2318 (queue scroller and cue).
- AGENTS.md 29993 bytes.
- m61-phone-33: phone-02, phone-02b, phone-08, phone-12, phone-12h, phone-13; pageErrors empty.
- m62 runs 1 to 20, recomputed from status lines: desktop -0.074 to -0.020 s, phone -0.068 to -0.033 s; no page errors.

Findings:
F1 [praise] R25 F1 holds: phone-13 names the removed clip, phone-08 clears the chip numbers, phone-12h keeps the planned-cut tag after an overlay Remove.
F2 [claim] R25 F2 and F3 unchanged; they still hold.
F3 [praise] R25 F8 resolved: export audio with or without an overlay copy reads -14.8 and -14.9 dB mean, max -0.0 dB (M55). I withdraw the unmute-control request: an overlay clip copies a same-source Main span, so its sound can only repeat Main.
F4 [defect] R25 F4 declined as "not established"; the 30000 limit appears only in panel and log records, so the band deferral rests on an unsourced limit.
F5 [defect] R25 F7 deferred on cost; one step (copy a Main scene, remove it) yields the not-played chip.
F6 [claim] R25 F5 tie: lines 1764-1765 are correct but untested. At 360 px the tie text (about 125 characters, estimated) may need three lines, and .status hides the third.
F7 [defect] phone-02b: scrolled to the last row, the row's buttons show but its file name is scrolled off.
F8 [praise] R25 F6 holds: the phone-02 cue sits below the row, and it clears in phone-02b.

Verdict: ACCEPT. No blocking item; R25 F8 is resolved and measured.

Requested change:
1. Render a tie and a not-played chip at 360 and 390.
2. Name the source of the 30000-byte limit or drop it and the band deferral.
3. Keep the file name visible at the queue's scroll end.
4. Record the owner's ruling on overlay sound (silent, no control) in DESIGN-LOG.md.