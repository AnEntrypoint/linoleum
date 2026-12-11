# Critic: Shklovsky (anchor), round R8

Observed:
- phone-05-stack-two-sources-speech.png (390 x 844) and desktop-05-stack-two-sources-speech.png: the Find speech status is whole; the Scene 7 silence card (street.webm) shows Leave out and Remove only; the "Waiting files (1): choose how to add" fold is closed; the header reads "1 waiting"; the phone tab wraps to "Scenes 9 · 1 / waiting".
- desktop-12-export-done.png: the sliver between lane segments 6 and 8 is unlabelled hatch.
- phone-12-export-done.png and desktop-12-export-done.png: "File is 0:33.2 long; the edit is 0:33.4." and "File is 0:33.1 long; the edit is 0:33.2." Probe lengths in the results JSON: 33.193 s and 33.061 s.
- desktop-01-import-prompt-one-pending.png: kitchen.webm with As is, Split and Split + speech in the first view.
- index.html:89 (silence label container query, 56 px); index.html:697 (waiting status); index.html:1637 (export status); index.html:2113 (fold summary).
- phone-results.json and desktop-results.json: 15 steps each, no ERROR, no page errors, download present.

Findings:
F1 [praise] R7 F1 resolved on render: the phone status runs whole over three lines. The tab wrap remains, deferred and non-blocking.
F2 [praise] R7 F2 holds: silence cards carry Leave out and Remove and no overlay buttons.
F3 [praise] R7 F3 holds: the silence slivers are hatch only, and the card carries the word.
F4 [praise] R7 F4 holds: the kitchen.webm row and its three mode buttons show in the first desktop view.
F5 [claim] R7 F5 resolved: the export step is rendered at both sizes and the status reads the file length against the edit. The file runs 0.21 s short on the phone and 0.14 s short on the desktop. The status now shows the gap instead of hiding it; the cause is the open F56 and is not explained here. Non-blocking.
F6 [defect] R7 F6 not resolved: after Find speech the status (phone-05, desktop-05) no longer names nature.webm, and the fold it points to is closed in both renders. The only trace is the "1 waiting" count. Krug's deferral stands; non-blocking.

Verdict: ACCEPT. No blocking defect.

Requested change:
- F6: keep the waiting file's name in the status after a run, or open the waiting fold when a file waits after Find speech.
- F5: none for this seat; the gap belongs to F56.
