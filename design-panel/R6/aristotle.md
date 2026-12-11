# Critic: Aristotle (anchor), round R6

Observed:
- /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m24-phone/phone-05-stack-two-sources-speech.png and m24-desktop/desktop-05-stack-two-sources-speech.png (md5 identical to the 05a PNGs; status "street.webm is waiting")
- phone-results.json step 12 (status "File is 0:33.7 long; the edit is 0:33.4") and linear-edit.webm duration 33.70 s; desktop-results.json step 12 (0:29.2 against 0:29.2)
- index.html line 1404 (speech sentence), line 78 (.seg-bc::before, 22 px), no z-index on the clip rules (only lines 28 and 115)
- AGENTS.md overlap bullet; design-panel/R5/f52-probe.json; DESIGN-LOG.md line 963

Findings:
F1 [praise] R5 F2 holds: the transport (y 694 to 755 at 390 px) sits above the tab bar in every phone step.
F2 [praise] R5 F3 resolved: f52-probe.json is saved (drawn 10.95 px, effective 54.95 px; left, centre and right edges hit the segment).
F3 [praise] R5 F4 resolved: DESIGN-LOG line 963 reads "synthetic speech (piper TTS)".
F4 [praise] R5 F6 resolved: AGENTS.md states the overlap rule. No z-index is set on clips, so the later clip paints and hits over the earlier clip's extension, as the rule says.
F5 [claim] R5 F5 and R5 F1 are resolved in code only. Line 1404 carries the sentence, but no M24 capture runs Find speech, so neither is seen in this build's renders.
F6 [defect] BLOCKING. The capture named "05-stack-two-sources-speech" is byte-identical to "05a" on both viewports and reads "street.webm is waiting", so the speech state is not in the evidence. The layout figures that close Holmes F1 and Mace F4 and F5 (queue 80 px, stack 153 px, silence card 153 of 154 px visible) come from probe-speech-stack.js. Its output is saved nowhere on disk. This repeats the R5 F3 pattern.
F7 [claim] Non-blocking. The phone export file is 33.70 s against a 33.4 s edit, a 0.3 s gap. That is outside the "about 0.2 s" in AGENTS.md and the F56 record. The status shows both figures, so the UI is honest; the stated bound is wrong.

Verdict: OBJECT. Blocking: F6.

Requested change:
F6: save the probe-speech-stack output as JSON under design-panel/R6 (queue box, stack box, silence card visibility, action buttons, at 390 and 1280). Capture a real Find speech state with one file waiting as a PNG that differs from 05a, and correct the "speech mode run" note on phone-05 and desktop-05.
F7: change "about 0.2 s" in AGENTS.md and the F56 record to the measured range, with the phone run added.
