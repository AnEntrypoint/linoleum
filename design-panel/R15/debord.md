# Critic: Debord (anchor), round R15

Observed:
- site/index.html:1415 (scroll to first silence card), 1661 (export status), 1840 and 1902 (silence explanation as title only), 1954-1961 (overlapsOnA, "not played" count), 1978-1985 (bc-clips rows).
- m38-phone-20261211134409/phone-results.json and m38-desktop-20261211134409/desktop-results.json: 15 of 15 steps each, ovf, under-44, tiny and page errors all 0. Step 12: phone "0:33.44" against "0:33.35" (ffprobe 33.440); desktop "0:33.26" against "0:33.19" (ffprobe 33.263).
- phone-03, phone-05, phone-08, desktop-05, desktop-08; evidence/M38 lanes-duplicate-390, lanes-duplicate-1280, status-speech-390, status-speech-360.

Findings:
F1 [praise] R14 F1 holds: 15 of 15 per viewport, zero defect counts.
F2 [claim] R14 F2 open: one run per viewport logged, not five. Phone +0.09, desktop +0.07; both inside 0.1 s, phone margin 0.01 s.
F3 [defect] R14 F3 open: after speech the stack scrolls to the silence card (line 1415; phone-05, desktop-05), while Trim reads "Scene 1 of 9". phone-03 holds.
F4 [praise] R14 F4 holds: desktop-08 Overlay 1 starts at Main 2 (x 432), Overlay 2 at Main 3 (x 501).
F5 [defect] R14 F5 open: line 1661 still reads "File is 0:33.44 long; the edit is 0:33.35." with no "matches" wording. Deferred.
F6 [praise] R14 F6 holds; the duplicate lane (lanes-duplicate-390, -1280) shows the bar inside its row.
F7 [claim] R14 F7 open: desktop-08 playhead at 0:00, burned-in timecode 00:00:00.800. Unmeasured.
F8 [defect] R14 F8 partly resolved: the "1" chip clears the playhead. Control rows still form one flat row, not under each clip (lanes-duplicate-1280); binding is by number only.
F9 [defect, new, non-blocking] The silence explanation is now a title only (1840, 1902): on touch, "silence" has no visible explanation.
F10 [praise] The status fix holds: status-speech-390 and -360 fit two lines.

Verdict: ACCEPT. No blocking item. The export criterion (0.1 s) holds on every measured run; the largest is +0.09 s (phone).

Requested change:
- Log five runs per viewport (F2).
- F3: keep the Trim card in view after the speech scroll, or drop line 1415.
- F5: say "matches" when the difference is within 0.1 s.
- F8: place each control row under its clip.
- F9: show the silence explanation as visible text on the silence card.
