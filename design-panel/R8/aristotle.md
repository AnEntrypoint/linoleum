# Critic: Aristotle (anchor), round R8

Observed:
- m28-phone-20261211104231/phone-05-stack-two-sources-speech.png and m28-desktop-20261211104231/desktop-05-stack-two-sources-speech.png: "Find speech: 3 scenes split into 3 speech sections and 2 silence sections", Scenes 9/9, silence card 0:00.3 with Leave out and Remove in view; phone transport bottom 727 px.
- phone-05a and desktop-05a: queue fold closed, no nature.webm row shown; they differ from step 05 only inside the silence card (phone box 24,666 to 764,972; desktop 12,353 to 271,507).
- phone-results.json and desktop-results.json: 15 states each, no step error, no page errors, zero overflow, zero targets under 44 px, zero tiny text.
- phone-12-export-done.png: "File is 0:33.2 long; the edit is 0:33.4." Probe: 33.19 s.
- m28-ten-{1280,390}-{1,2,3}-*/linear-edit.webm: ffprobe durations 45.865 to 45.905 s, audio start 0.018 to 0.031 s; matches the M26 table.
- site/index.html z-index at lines 28 and 115 only (progress bar, playhead); AGENTS.md line 96 (export range) and line 97 (overlap rule); design-panel/R5/f52-probe.json carries its viewport.

Findings:
F1 [praise] R7 F1 holds: at 390 the transport sits above the tab bar.
F2 [praise] R7 F2, F3 and F4 hold: the f52 probe records its viewport, the F26 row reads synthetic speech, and no clip sets a z-index.
F3 [praise] R7 F5 holds: at 390 the silence card shows both action rows, and the container query at line 89 hides the 0.3 s label.
F4 [claim] R7 F6 partly resolved: the harness now opens the fold before its As is click, but 05a still shows the closed fold, so its name and its absent nature.webm row disagree. Non-blocking.
F5 [claim] R7 F7 partly resolved: AGENTS now says "about 0.2 s", and M26 gives six runs (-0.126 to -0.183 s, verified above). The F56 ledger row (DESIGN-LOG line 1095) and the Frontier after M26 still lack the range. Non-blocking.
F6 [claim] R7 F8 partly resolved: M26 corrects the md5 and 15-state claims but names no folder for the first complete pass; the m28 results JSON holds it. Non-blocking.
F7 [claim] AGENTS line 96 is accurate for ten-scene runs only. The R6 two-source phone run was 0.30 s long (33.70 against 33.40), a direction the sentence does not state. Non-blocking.

Verdict: ACCEPT. No blocking item.

Requested change:
- Rename or drop phone-05a and desktop-05a, or open the fold before capturing them.
- Set the F56 ledger row and the Frontier after M26 to the measured ranges.
- Name m28-phone-20261211104231 and m28-desktop-20261211104231 as the first complete regression pass in the M26 record.
- In AGENTS line 96, state that the file can also run long.
