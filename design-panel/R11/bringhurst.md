# Critic: Bringhurst (anchor), round R11

Observed:
- m31-phone-20261211112737: phone-02 (queue and tab), phone-05 (status and footer), phone-08 (Tracks lane), phone-12 (export status); phone-results.json pageErrors empty.
- m31-desktop-20261211112737: desktop-12 status (33.25 against 33.19); desktop-results.json.
- m31-two-390-20261211112223.png and m31-two-1280-20261211112223.png (two-source fixture).
- site/index.html: 139 (40vh cap, no fade), 204 (split-speech description), 1405 (Find speech status), 1644 (export status), 2111 (tab label), 2202 (pane foot).

Findings:
F1 [praise] R9 F1 holds: the queue folds once scenes exist (phone-05 "1 waiting", phone-08 has no queue).
F2 [defect] R9 F2 open: line 139 still caps the queue at 40vh with no fade; phone-02 cuts the kitchen.webm card at a hard edge. Non-blocking.
F3 [defect] R9 F3 partly open: "cuts." and "scenes." no longer orphan (the Split line fits one line at 390). "speech." (line 1405, phone-05 status) and "reorder." (line 2202, phone-05 footer) still sit alone on the last line. No non-breaking space was added. Non-blocking.
F4 [defect] R9 F4 open: line 2111 wraps "Scenes 0 · 2 / waiting" (phone-02) and "Scenes 9 · 1 / waiting" (phone-05) to two lines, while Trim and Tracks stay on one. Non-blocking.
F5 [claim] R9 F5 partly resolved: both lengths now show to 0.01 s, and both renders fall within 0.1 s (phone 33.44 against 33.35, +0.09 s; desktop 33.25 against 33.19, +0.06 s). The file now runs longer than the edit, and line 1644 still names no cause. The phone margin is 0.01 s. Non-blocking.
F6 [praise] R9 F6, F7, F8 and F9 hold: the lane's short silence segment is unlabeled (phone-08); the two-source fixture places Overlay 1 at x=258 and Overlay 2 at x=98 at 390, and at x=704 and x=378 at 1280, each under its own source's Main scene; Remove takes the button text colour (phone-02); the hatched silence card matches the mode text and the status (phone-05).

Verdict: ACCEPT. No blocking defect (F2 to F5 are open and non-blocking).

Requested change:
- Line 139: drop the 40vh cap or add a bottom fade.
- Lines 1405 and 2202: bind "speech." and "reorder." with non-breaking spaces, or reword them.
- Line 2111: shorten the tab label so it stays on one line at 390.
- Line 1644: name the cause of the 0.09 s surplus in one clause, or show the file length alone.
