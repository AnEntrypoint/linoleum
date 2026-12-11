# Critic: Debord (anchor), round R7

Observed:
- site/index.html (export status, grep "Export complete"): 1638, 1639; the status still reads the probe-measured file length beside the edit total.
- m25-phone/phone-05-stack-two-sources-speech.png and m25-desktop/desktop-05-stack-two-sources-speech.png: Find speech run; silence card "Scene 7 · street.webm · silence, 0:00.3" with Leave out and Remove, inside the stack.
- m25-phone/phone-results.json and m25-desktop/desktop-results.json: both end in an ERROR step, "no .queue-all .mode-btn with text As is". Neither run reaches an export.
- AGENTS.md:96 (uncommitted working-tree edit): "up to about 0.3 s ... no cause is measured".
- DESIGN-LOG M25 table: Debord F2 DEFERRED; the ten-scene runs were not made.

Findings:
F1 [praise]: R6 F3 is resolved. The silence card renders on both viewports with its two actions inside the stack.
F2 [defect, blocking]: R6 F2 is still open. Both m25 runs stop at the As is step, whose button sits in the closed "Waiting files" fold, so no export on this build is measured. Measured gaps are +0.30 s (phone, R6) and -0.15 s (phone, R5). The record names no cause and makes none of the ten-scene runs. Widening AGENTS:96 to 0.3 s records the observation; it does not explain or close the gap.
F3 [claim]: AGENTS:96 is not supported by the record. M23 gives a 0.54 s spread (34.03 to 34.57 s) for one nine-scene edit.
F4 [claim, non-blocking]: R6 F5 persists. In desktop-05 the first card's title is scrolled out while its buttons show.
F5 [praise]: R6 F6 is resolved. The harness opens the fold; the desktop run goes from 4 to 9 scenes at step 05, not 4 to 3.

Verdict: OBJECT. Blocking item: F2 (the export length is unmeasured on this build, and the gap is unexplained above the 0.1 s bar).

Requested change:
- F2: on this build, open the fold before As is, run three ten-scene exports per viewport, and record each status pair and the spread. Then name the cause of any gap above 0.1 s or close it under 0.1 s. Set AGENTS.md:96 to the measured range and commit it with the code.
- F3: the same runs fix the AGENTS bound; drop the 0.3 s figure until they do.
- F4: keep the first desktop card's title in view after export.
