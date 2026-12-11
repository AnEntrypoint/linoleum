# Critic: Debord (anchor), round R6

Observed:
- site/index.html:1636-1638: the status reads the probe-measured file length beside the edit total. AGENTS.md:96 says the gap is "about 0.2 s".
- m24-phone/phone-12-export-done.png: "File is 0:33.7 long; the edit is 0:33.4." (6 scenes, file 33.70 s in phone-results.json)
- m24-desktop/desktop-12-export-done.png: "File is 0:29.2 long; the edit is 0:29.2." (5 scenes)
- R5 phone-12: file 0:33.2 against the same 0:33.4 phone total (design-panel/R5/debord.md).
- m24-phone/phone-05-stack-two-sources-speech.png, m24-desktop/desktop-05-stack-two-sources-speech.png.

Findings:
F1 [praise]: R4 F1 is still met by disclosure. The status names the measured file length beside the edit total.
F2 [defect, blocking]: The length gap is open and wider. The phone file is 0.3 s longer than its edit, and the status names no cause. The same 0:33.4 phone total gave 33.25 s in R5 and 33.70 s now, a 0.45 s spread, against "about 0.2 s" in AGENTS.md. The ten-scene runs were not made: R6 has six and five scenes, one run each. My R5 criterion (name a gap above 0.1 s) is not met.
F3 [claim]: My R5 praise for the silence card's word cannot be checked in this render set; neither step-05 render shows a silence card. The word is in code (index.html:1820).
F4 [claim]: The F40 closure limit is in the DESIGN-LOG M24 corrections. The M23 ledger row still reads CLOSED above it. Resolved in the record.
F5 [claim, non-blocking]: On phone, phone-05's first card now shows its title with its up and down buttons, so my R5 F5 is resolved there. Desktop-12 still shows the first card with its title scrolled out and its buttons visible.
F6 [claim]: The desktop run goes from four kitchen scenes at step 03 to three at step 05 with no step naming a removal. Its step-05 status still reads "street.webm is waiting", so that step is not evidently a speech run. The harness log must explain this before the desktop run is cited.

Verdict: OBJECT. Blocking item: F2.

Requested change:
- F2: record three ten-scene exports per viewport and the spread; correct AGENTS.md:96 to the measured range; when the gap exceeds 0.1 s, the status names its cause (for example the first scene's start wait), or the gap closes under 0.1 s.
- F3: one Find speech render on this build showing a silence card.
- F5: keep the card title in view with its buttons after export on desktop.
- F6: explain the four-to-three change in the harness log, or rerun step 05.
