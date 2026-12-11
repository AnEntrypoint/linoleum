# Critic: Cairo (anchor), round R6

Observed:
- phone-04-import-prompt-second-source.png and desktop-04-import-prompt-second-source.png: two waiting files, rows folded under "Waiting files (2): choose how to add" (index.html:2113-2114).
- phone-05-stack-two-sources-speech.png and desktop-05-stack-two-sources-speech.png: status still reads "street.webm is waiting"; phone scenes stay at 4; desktop goes 4 to 3 with no silence card.
- phone-12-export-done.png: "File is 0:33.7 long; the edit is 0:33.4." desktop-12-export-done.png: "File is 0:29.2 long; the edit is 0:29.2."
- phone-08-overlay-tracks-b-c.png: Scenes tab active; phone-results.json trackRows [0,0,0] on every step.
- phone-04-import-prompt-second-source.png: tab reads "Scenes 4 · 2 / waiting" on two lines.
- index.html:1831-1833 (Leave out / Put back); AGENTS.md:96 (export length), :97 (overlap rule), :98 (silence label); design-panel/R5/f52-probe.json: drawn 10.95 px, effective 54.95 px, left, centre and right probes hit.

Findings:
F1 [praise] R5 F2 is resolved by folding. Once scenes exist the queue rows sit in a closed details element, so the second row is no longer cut by the 40vh scroll; each file's buttons are one click away.
F2 [praise] R5 F4 is resolved: the overlap rule is in AGENTS.md:97. R4-2 (Put back) is in code at index.html:1831-1833, and the R4-13 hit area is measured on disk (f52-probe.json).
F3 [defect] R5 F3 is only partly open. The status now shows both lengths, but AGENTS.md:96 says the gap is "about 0.2 s", and this round's phone run shows 0.3 s (33.7 against 33.4). Desktop shows 0.0. The note should give the measured range.
F4 [claim] The speech step is not shown. The status still reads the waiting message, the phone count is unchanged, and the desktop count drops with no silence card. The M24 evidence for the silence card (probe-speech-stack.js, 153 of 154 px) is not saved under design-panel. Until a render shows it, R5 Holmes F1 and Mace F5 are unverified.
F5 [defect] R5 F5 is open: no phone Tracks render with B and C clips in any step. Non-blocking.
F6 [defect] R5 F6 is open: the phone tab wraps to two lines while files wait. Non-blocking.

Verdict: ACCEPT. No blocking defect. F3 to F6 are non-blocking. Close F4 before the M24 claims are relied on.

Requested change:
1. Replace "about 0.2 s" in AGENTS.md:96 with the measured range, or record the 0.3 s phone run (F3).
2. Save a Find speech render at 390 and 1280 with one file waiting, showing the status line and the silence card (F4).
3. Capture the phone Tracks tab with B and C clips (F5).
4. Keep the tab label on one line while files wait, or accept the wrap by design (F6).
