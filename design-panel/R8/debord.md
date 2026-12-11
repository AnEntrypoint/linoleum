# Critic: Debord (anchor), round R8

Observed:
- site/index.html:1637-1638: the status reads "File is {file} long; the edit is {edit}."
- m28-phone/phone-12-export-done.png: "File is 0:33.2 long; the edit is 0:33.4." ffprobe of linear-edit.webm: 33.193 s.
- m28-desktop/desktop-12-export-done.png: "File is 0:33.1 long; the edit is 0:33.2." ffprobe: 33.061 s.
- m28-phone/phone-05-stack-two-sources-speech.png and m28-desktop/desktop-05-stack-two-sources-speech.png: silence card "Scene 7 · street.webm · silence, 0:00.3" with Leave out and Remove.
- m28-desktop/desktop-05 and desktop-12: the first card's title and thumbnail sit above the stack's top edge while its buttons show.
- AGENTS.md:96: "up to about 0.2 s short ... no cause is measured."
- DESIGN-LOG M26 table: six ten-scene runs, all -0.126 to -0.183 s.

Findings:
F1 [praise]: R6 F3 holds. The silence card sits in the stack on both viewports, with both actions inside it.
F2 [defect, blocking]: R7 F2 is not resolved. Runs now exist: six in M26, two in m28 (phone short by about 0.16 to 0.26 s, desktop by at least 0.09 s, from one-decimal totals). All are short, and no cause is named. The status shows the user a mismatch of 0.2 s with no explanation. The M26 per-scene hypothesis is stated as consistent, not measured. The requested change (name the cause or close the gap under 0.1 s) is not met.
F3 [claim]: R7 F3 is resolved. AGENTS.md:96 now states a measured bound. "About 0.2 s" sits at the phone edge, so widen it once F2 is answered.
F4 [defect, non-blocking]: R7 F4 persists on desktop, as in desktop-05 and desktop-12.
F5 [praise]: R7 F5 holds. Step 05 runs speech: queue 1, scenes 9 on desktop (from 4), and the status counts 3 speech and 2 silence sections.

Verdict: OBJECT. Blocking item: F2.

Requested change:
- F2: on this build, either measure the per-scene shortfall for one ten-scene edit (file timestamps against each trim) and fix its cause, or amend the criterion in the record to a stated tolerance and have the status text use that tolerance. Do not name a cause without a measurement. Set AGENTS.md:96 to the measured range.
- F4: keep the first desktop card's title in view after the stack scrolls.
