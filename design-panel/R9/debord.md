# Critic: Debord (anchor), round R9

Observed:
- m29-desktop-20261211110419/desktop-12-export-done.png: "File is 0:33.0 long; the edit is 0:33.2." ffprobe of linear-edit.webm: 33.039 s.
- m29-phone-20261211110419/phone-12-export-done.png: "File is 0:33.4 long; the edit is 0:33.4." ffprobe: 33.380 s; the exact edit length was not measured for this run.
- site/index.html:1637: status still reads both totals to one decimal.
- AGENTS.md:96: "up to about 0.2 s short, and once 0.3 s long (DESIGN-LOG M25, M26)".
- m29-phone-20261211110419/phone-05-stack-two-sources-speech.png and m29-desktop-20261211110419/desktop-05-stack-two-sources-speech.png: silence card with Leave out and Remove inside the stack.
- m29-desktop-20261211110419/desktop-05 and desktop-12: first card's title above the stack's top edge.
- desktop-08 and desktop-12, m29-tracks-390-20261211110419.png: overlay clip starts sit on the Main scene starts.

Findings:
F1 [praise]: R8 F1 holds on both viewports.
F2 [defect, blocking]: R8 F2 is not resolved. The desktop run is 0.11 to 0.21 s short, and the status shows "0:33.0" against "0:33.2" with no explanation. The criterion is still 0.1 s and is recorded as not met. M27 refutes the per-scene loss hypothesis, which is progress, but names no cause, and neither requested option (fix it, or state a tolerance and have the status use it) is applied.
F3 [claim]: R8 F3 is resolved in part. AGENTS.md:96 now gives measured runs; "about 0.2 s" fits them.
F4 [defect, non-blocking]: R8 F4 persists. The desktop first card's title is cut at the stack top in desktop-05 and desktop-12. Deferred in the log; acceptable as deferred.
F5 [praise]: R8 F5 holds. The Find speech status reports 3 speech and 2 silence sections, with 9 scenes in the stack.
F6 [praise]: overlay clips now start where Main shows their source (M27), on desktop and at 390.

Verdict: OBJECT. Blocking item: F2.

Requested change:
- F2: choose one and apply it. Either measure the desktop shortfall per run and fix its cause, or set a stated tolerance and show both totals to two decimals so the status does not read 0:33.0 against 0:33.2 unexplained. Do not name a cause without a measurement.
- F4: keep the first desktop card's title in view after the stack scrolls.
