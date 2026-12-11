# Critic: Bringhurst (anchor), round R8

Observed:
- m28-phone: phone-01, phone-02, phone-05, phone-12. m28-desktop: desktop-01, desktop-05a, desktop-12. Both results JSON: pageErrors empty, ovf 0, under44 0.
- site/index.html line 89 (56 px label query), 139 (queue cap, no fade), 202-203 (mode descriptions), 1637 (export status), 2086 (Scenes tab label), 2177 (pane foot).

Findings:
F1 [praise] R7 F1 holds: the queue folds once scenes exist (phone-05, desktop-05a).
F2 [defect] R7 F2 open: line 139 still caps the queue at 40vh with no fade. phone-02 cuts the first card hard and hides nature.webm; desktop-01 shows a clipped button row. Non-blocking.
F3 [defect] R7 F3 open: "cuts." (line 202), "scenes." (line 203) and "reorder." (line 2177) stand alone; "speech." sits alone in the phone-05 status line. Remove no longer wraps alone.
F4 [defect] R7 F4 open: "Scenes 9 · 1 / waiting" wraps to two lines at 390 (phone-05, phone-02; line 2086).
F5 [defect] R7 F5 open: line 1637 still prints two lengths, phone 0:33.2 against 0:33.4 (0.2 s, outside the 0.1 s bar), desktop 0:33.1 against 0:33.2. No cause is named.
F6 [claim] R7 F6 holds: line 89 hides silence labels under 56 px; no fragments in phone-05 or desktop-05a. Accepted.
F7 [claim] R7 F7 not re-checked: the m28 set has no phone Tracks capture.
F8 [praise] R7 F8 resolved: Remove takes the text colour in phone-01, phone-02 and phone-05.
F9 [praise] The hatched silence card matches the footer's description in phone-05 and desktop-05a.

Verdict: ACCEPT. No blocking defect. F2 to F5 stay open and are non-blocking.

Requested change:
- Fade the queue's bottom edge, or drop the 40vh cap (line 139).
- Bind "cuts.", "scenes.", "reorder.", "speech." and "is 0:33.4." with non-breaking spaces (lines 202-203, 2177, the Find speech status).
- Shorten the tab label so it stays on one line at 390 (line 2086).
- Show one export length within 0.1 s, or name the cause in one clause (line 1637).
