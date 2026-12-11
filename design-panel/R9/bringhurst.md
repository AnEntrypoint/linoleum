# Critic: Bringhurst (anchor), round R9

Observed:
- m30-phone-20261211111220: phone-02, phone-05, phone-12; phone-results.json pageErrors empty, 15 of 15 steps.
- m30-desktop-20261211111220: desktop-05a, desktop-12; desktop-results.json pageErrors empty, 15 of 15 steps.
- m30-tracks-390-20261211111220.png (phone Tracks lane).
- site/index.html: 89 (56 px label query), 139 (40vh queue cap, no fade), 202-203 (mode descriptions, unchanged), 1405 (Find speech status), 1639 (export status), 2104 (tab label), 2139 (Remove; no .remove CSS rule), 2195 (pane foot).

Findings:
F1 [praise] R8 F1 holds: the queue folds once scenes exist (phone-05 "1 waiting", desktop-05a).
F2 [defect] R8 F2 open: line 139 still caps the queue at 40vh with no fade; phone-02 cuts the kitchen.webm card at a hard edge. Non-blocking.
F3 [defect] R8 F3 open: no non-breaking space was added. "speech." sits alone in the phone-05 status (line 1405); "reorder." sits alone in the phone-05 footer (line 2195); "cuts." and "scenes." are unchanged (lines 202-203). Non-blocking.
F4 [defect] R8 F4 open: "Scenes N · k waiting" still wraps at 390 (phone-02, phone-05, m30-tracks-390; line 2104), so the three tabs differ in height.
F5 [defect] R8 F5 partly open: both lengths now show to 0.01 s (phone 0:33.24 and 0:33.35; desktop 0:33.01 and 0:33.19). The gap is 0.11 s and 0.18 s, and the line names no cause (line 1639). Neither requested option is met. Non-blocking, as in R8.
F6 [praise] R8 F6 holds: the short hatched silence segment in desktop-05a is unlabeled (line 89).
F7 [praise] R8 F7 resolved: m30-tracks-390 shows the phone Tracks lane with three overlay clips under Main scenes 1 to 3.
F8 [praise] R8 F8 resolved: Remove (phone-02, line 2139) takes the mode-button text colour; no sub-colour rule remains.
F9 [claim] R8 F9 holds: the hatched silence card in phone-05 matches the mode description and the Find speech status.

Verdict: ACCEPT. No blocking defect. F2 to F5 stay open and are non-blocking, as in R8.

Requested change:
- Fade the queue's bottom edge or drop the 40vh cap (line 139).
- Bind "speech.", "reorder.", "cuts." and "scenes." with non-breaking spaces (lines 202-203, 1405, 2195).
- Shorten the tab label so it stays on one line at 390 (line 2104).
- Name the export gap's cause in one clause, or bring the two lengths within 0.1 s (line 1639).
