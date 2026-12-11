# Critic: Aristotle (anchor), round R17

Observed:
- m40-phone-20261211135958/phone-results.json step 12: "File is 0:33.56 long; the edit is 0:33.35" (ffprobe 33.562585 s). m40-desktop-20261211135958/desktop-results.json step 12: "File is 0:33.39 long; the edit is 0:33.19" (33.386714 s).
- phone-05, evidence/M39 silnote-390.png and silnote-360.png; phone-results and desktop-results show statusScrollW equal to statusClientW.
- phone-08 and evidence/M38/lanes-duplicate-390.png.
- DESIGN-LOG.md line 1583 and the M40 record (line 1573); AGENTS.md line 97. The latest record is M40, not M38 as the brief says.

Findings:
F1 [defect] Blocking. Two fresh runs break the 0.1 s export criterion: phone 33.563 s against 0:33.35 (+0.21 s), desktop 33.387 s against 0:33.19 (+0.20 s). Reported as instructed; the tolerance is not reopened. The cause is unmeasured.
F2 [claim] Blocking with F1. M40 says F56 "remains closed" (line 1583) and AGENTS.md line 97 says "+0.01 to +0.10 s". Both are contradicted. The +0.098 figure takes its edit length from another run, and the 0.088 spread omits the new run: three desktop files span 33.20 to 33.39 s on a 33.19 s edit.
F3 [praise] R16 F3 resolved: "No speech detected here" is visible at 390 and 360. The status is two lines, unclipped, so R16 F1 holds.
F4 [defect] R16 F5 open, non-blocking: phone-08 cuts Overlay 2's chips at the pane foot, and lanes-duplicate-390 cuts the third Overlay 1 row. There is no scroll cue.
F5 [claim] R16 F2 is worse, not resolved (+0.10 became +0.20). R16 F4 is reopened by F2. R16 F6 holds as text, but its range is contradicted.

Verdict: OBJECT. Blocking: F1 (the export breaks the 0.1 s criterion on fresh runs) and F2 (the record calls it closed).

Requested change:
- Reopen F56 in the ledger, with each run's file length and the edit length from the same run. Correct AGENTS.md line 97 and DESIGN-LOG line 1583.
- Diagnose the recorder timing (the M33 option a). Do not change the criterion here.
- Add a scroll cue to the lanes pane, or capture the scrolled third chip row.
