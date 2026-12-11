# Critic: Shklovsky (anchor), round R5

Observed:
- desktop-05 card 7 (silence): Leave out and Remove only, no overlay copy (site/index.html:1824-1833).
- desktop-05 lane, zoomed on segments 7 and 9: clipped white glyph fragments over the hatch (index.html:87-88, 1868).
- desktop-01 (1280 x 800, one file, no scenes): queue box capped at 40vh (index.html:138), mode details open (index.html:2104); the kitchen.webm row sits below the fold.
- phone-05: status sentence whole (index.html:1401); tab "Scenes 9 · 1 waiting" (index.html:2084).
- desktop-05: "0:00" clear of the playhead (index.html:73-74). desktop-12: "File is 0:33.0 long; the edit is 0:33.2." (index.html:1635).

Findings:
F1 [praise] R4 F1 holds. The phone status sentence is whole above the tab bar, and the bare "+1" is now "1 waiting" (R4-6).
F2 [praise] R4 F4 is resolved. The silence card has two actions, Leave out and Remove, and the hatch carries from card to lane.
F3 [defect] R4 F3 is carried and now worse. The silence slivers show clipped fragments of "Silence" over the hatch, which read as stray marks. R4-9 accepted the missing word, not the fragments. Non-blocking.
F4 [defect] R4 F5 is half resolved. The silence sentence now reads whole on first view, but with no scene the waiting file's row sits below the queue's fold, and the file is named only in the status line. Non-blocking.
F5 [claim] R4 F6 and R4-7 are resolved in the render. The export status states the file length, so the length gap is visible. F56 stays deferred and is not a visible defect.

Verdict: ACCEPT. No finding is a blocking defect. F3 and F4 are non-blocking.

Requested change:
- F3: no glyph fragments. Hide a silence label whose segment is under about 24 px, or give it an outside tag.
- F4: show the file row above the mode descriptions, or cap the description height, so the waiting file is seen on first view at 1280 x 800.
