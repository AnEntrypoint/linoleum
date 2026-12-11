# Critic: Shklovsky (anchor), round R6

Observed:
- phone-05-stack-two-sources-speech.png: status "street.webm is waiting: choose how to add it" whole above the tab bar; tab "Scenes 4 · 2 waiting" (index.html:2087).
- desktop-01-import-prompt-one-pending.png (1280 x 800): kitchen.webm row with As is, Split and Split + speech visible on first view; queue capped at 40vh (index.html:139); "Waiting files (1)" fold open (index.html:2113).
- desktop-12-export-done.png: "File is 0:29.2 long; the edit is 0:29.2." (index.html:1638).
- No fresh run has a silence section, so the stack renders do not show F2 or F3. DOM probe on the current CSS (scratchpad/R6-probe/silence-width.js, silence-width.png): silence labels at 6 to 24 px are display none; at 29, 35 and 43 px they are shown but clipped ("Sile", "Silen", "Silenc"; scrollWidth 52).
- Silence card actions: index.html:1831-1833 (Leave out or Put back, Remove; To Overlay buttons hidden).

Findings:
F1 [praise] R5 F1 holds. The phone status sentence is whole and the queue reads "2 waiting". The tab label wraps to two lines (Cairo F6, deferred, not new).
F2 [claim] R5 F2 holds in code (silence cards get Leave out and Remove, index.html:1831-1833). No fresh render shows a silence card, so this rests on the M24 measurement.
F3 [defect] R5 F3 is half resolved. Labels under 24 px are hidden (index.html:89). Labels at 29 to 43 px still show as clipped fragments on the hatch, the same defect moved up the scale. The M24 record says the wider labels are kept, but they are clipped too. Non-blocking.
F4 [praise] R5 F4 is resolved. The kitchen.webm row and its three mode buttons are visible at 1280 x 800 on the first run. The 40vh cap cuts the next line at the bottom edge, which is a scroll cue, not a hidden file. Non-blocking.
F5 [praise] R5 F5 holds. The export status states the file length beside the edit total. In this run they match (0:29.2), so no gap shows.

Verdict: ACCEPT. No blocking defect. F3 is a non-blocking repeat of the R5 defect.

Requested change:
- F3: hide the silence label under 52 px segment width (the word needs 52 px including its padding) at index.html:89, instead of under 24 px; or show no label on a silence segment narrower than that.
