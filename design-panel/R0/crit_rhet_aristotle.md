Anchor used: commit 57e9a8e message ("queued ... one at a time"); evidence.md; index.html:52, 687, 700.
Observed: a second drop during the import modal returns silently (index.html:687, 700; status unchanged in phone-01/02). At 390 px the modal sits at x=522; phone-01 shows only a dimmed backdrop. Desktop-05 status is clipped at "re-cu" (line 52) and reads "2 silence segment". Speech used synthetic noise only.
Findings:
F1 [defect]: the user must supply the missing premise that the file is loading, and nothing supplies it (enthymeme).
F2 [defect]: the import choice, the conclusion the argument must reach, is off-screen on a phone (order of appeals).
F3 [claim]: Share targets and "queued one at a time" are asserted, never exercised (ethos needs proof).
F4 [defect]: the status line, the only feedback, is clipped and mis-pluralised (logos).
F5 [premise]: speech quality rests on synthetic bursts (logos).
Verdict: OBJECT. Export meets its claim (12-export-done).
Requested change:
F1: refused drops set a status naming the file and join shareQueue.
F2: keep the import modal inside 360-430 px.
F3: test the Share queue on phone emulation, or narrow the claim.
F4: wrap the status; fix "segment" agreement.
F5: run Mark Speech on real speech before claiming it.