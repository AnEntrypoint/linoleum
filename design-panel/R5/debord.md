# Critic: Debord (anchor), round R5

Observed:
- desktop-12-export-done.png: "Export complete — download started. File is 0:33.0 long; the edit is 0:33.2." Main reads "0:33.2 total"; Overlay 1 and 2 populated.
- phone-12-export-done.png: "File is 0:33.2 long; the edit is 0:33.4."
- desktop-results.json, phone-results.json: ffprobe of linear-edit.webm, 33.04 s (desktop) and 33.25 s (phone).
- site/index.html:1620-1636: the file length is measured from the exported blob and shown beside the edit total.
- phone-05-stack-two-sources-speech.png, y 668-828: the nature.webm row (As is, Split, Split + speech, Remove) is whole; the first stack card starts at y 848.
- desktop-05-stack-two-sources-speech.png: "Scene 7 · street.webm · silence 0:00.3" with Leave out and Remove in one row.
- DESIGN-LOG.md, M23: the length runs were nine and four scenes, not ten.

Findings:
F1 [praise]: R4 F1 is met by its second option. The status shows the measured file length beside the edit total, so the user is no longer told a total the file does not have.
F2 [defect, non-blocking]: The gap remains. The ten-scene edit is 0.16 s short on desktop and 0.15 s short on phone, outside the 0.1 s criterion. R4 asked for three runs per viewport at ten scenes; R5 holds one run each. "0:33.0" beside "0:33.2" with no cause reads as an error.
F3 [praise]: R4 F4 is resolved: the queue row sits whole above the stack on phone (phone-05). R4 F5 is resolved by the overrule: the silence card carries the word (desktop-05).
F4 [claim]: The ledger's F40 "CLOSED" rests on the four-scene run. It should say so.
F5 [claim, non-blocking]: On phone the first stack card shows its up and down buttons with its title scrolled out (phone-05, y 848), so the user cannot tell which scene they move.

Verdict: ACCEPT. No blocking finding. R4 F1 is met by disclosure rather than by the length it first asked for, and F2 keeps the length gap open.

Requested change:
F2: Record three ten-scene runs per viewport. Until the gap is under 0.1 s, name it in the status (for example "the file is 0.2 s shorter than the edit").
F4: Limit the F40 closure in the ledger to the four-scene case.
F5: Keep the card's title in view when its buttons are.
