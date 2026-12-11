# Critic: Shklovsky (anchor), round R17

Observed:
- m40-phone-20261211135958: phone-05-stack-two-sources-speech.png (silence card 7 shows "No speech detected here"; status two lines, then "Waiting to be added: nature.webm"); phone-08-overlay-tracks-b-c.png (Overlay 2 chip row cut at the pane foot); phone-12-export-done.png ("File is 0:33.56 long; the edit is 0:33.35").
- m40-desktop-20261211135958: desktop-08-overlay-tracks-b-c.png (lanes whole); desktop-12 status "File is 0:33.39 long; the edit is 0:33.19".
- ffprobe of the two downloads: 33.562585 s (phone), 33.386714 s (desktop).
- design-panel/evidence/M38: lanes-duplicate-390.png, status-speech-390.png (360 not re-rendered).
- site/index.html 62 (.pane-lanes, no cue), 1841 and 1904 (title), 1854 (visible note), 1963 ("not played").
- AGENTS.md 97; DESIGN-LOG.md 1523.

Findings:
F1 [praise] R16 F1 resolved: the Overlay 1 bar sits inside its row (phone-08, lanes-duplicate-390).
F2 [praise] R16 F2 resolved: the status is two unclipped lines at 390 (phone-05, status-speech-390), and it now names the waiting file.
F3 [praise] R16 F3 resolved: "No speech detected here" is visible on each silence card (phone-05).
F4 [defect] R16 F4 partly open: DESIGN-LOG 1523 still describes the explanation only as the title; the visible note is recorded in M39 alone. Record only, not blocking.
F5 [defect] R16 F5 open: phone-08 cuts the Overlay 2 chip row at the pane foot, and index.html 62 has no fade or scroll cue. Not blocking.
F6 [defect] R16 F6 is contradicted by this run. Export residual on this build: phone +0.21 s (33.56 against 33.35), desktop +0.20 s (33.39 against 33.19). Both are past the 0.1 s criterion, and AGENTS.md 97 ("+0.01 to +0.10 s") and the M40 "closed" wording now state a range the build does not hold. The tolerance is not reopened; the record and the residual are the defect. Blocking.
F7 [defect] R16 F7 open: "1 not played" (index.html 1963, lanes-duplicate-390) still names no clip. Needs a link design. Not blocking.
F8 [claim] R16 F7 same-source limit and the left-out lane remain for the owner (index.html 1928 to 1956). Not blocking.

Verdict: OBJECT. Blocking: F6 (export residual past the 0.1 s criterion on both viewports, against AGENTS.md 97 and the M40 closure).

Requested change:
1. Keep the 0.1 s criterion. Re-run the export several times per viewport, record each ffprobe length in the F56 row, and either fix the residual or correct AGENTS.md 97 and withdraw "closed".
2. Give the Overlay 2 chip row a fade or scroll cue at 390 (index.html 62).
3. Link "1 not played" to its clip, or name the clip.
4. Update DESIGN-LOG 1523 to say the visible note ships (M39).
