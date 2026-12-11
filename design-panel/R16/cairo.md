# Critic: Cairo (anchor), round R16

Observed:
- site/index.html:99 and 1854 (silence note), 139 (status clamp), 1963 ("N not played" plain span), 1980-1985 (overlay chips), 2171 (queue summary).
- design-panel/evidence/M38/lanes-duplicate-390.png; design-panel/evidence/M39/silnote-390.png.
- m39 phone: phone-04, phone-05, phone-08, phone-12. m39 desktop: desktop-05, desktop-08, desktop-12.
- phone-results.json: export 0:33.37 against 0:33.35 (+0.02). desktop-results.json: 0:33.29 against 0:33.19 (+0.10). pageErrors empty on both.

Findings:
F1 [praise] R15 F1 resolved. lanes-duplicate-390: Overlay 1's bar sits inside its row, chips beneath, no overlap.
F2 [praise] R15 F2 resolved. The Find speech status is two lines at 390 (phone-05) and one line at 1280 (desktop-05), unclipped.
F3 [praise] R15 F3 resolved. Each silence card shows "No speech detected here" as visible text (index.html:1854; phone-05 Scene 7; silnote-390.png). The lane segment's "Silence" still explains itself only on hover (1904), a minor residue.
F4 [defect] R15 F4 partly open. "N not played" is still a plain span (1963; lanes-duplicate-390 "1 not played"). Its clip keeps Leave out and Remove chips, so an action exists but is not linked to the cue. Non-blocking.
F5 [defect] R15 F4 queue part partly open. phone-04 reads "choose how to add it" while "Waiting files (2)" is folded. The waiting names now appear on the status line. Non-blocking.
F6 [claim] R15 F5 open. No M39 capture shows a partly covered clip at 0 s or 2 s.
F7 [claim] Export: phone +0.02 s. Desktop displays +0.10 s against 0:33.19, at the 0.1 s limit. The exact edit length is not recorded, so the run cannot be shown inside it. Reported, not reopened.
F8 [claim] phone-08: Overlay 2's chips are cut at the pane foot with no scroll cue (deferred in M39). Non-blocking.

Verdict: ACCEPT. No blocking item.

Requested change:
1. Link "N not played" to its clip's chips, or drop it.
2. Capture a partly covered clip at 0 s and 2 s.
3. Make the folded queue reachable from the "choose how to add it" status, or name "Waiting files" in it.
4. Record the exact edit length in the harness so the desktop run can be judged.
