# Critic: Debord (anchor), round R16

Observed:
- site/index.html:1416 (scroll to silence card), 1662 (export status), 1841 and 1854 (silence title and visible note), 1980 (bc-clips rows).
- m39-desktop-20261211135331/desktop-05-stack-two-sources-speech.png, desktop-08-overlay-tracks-b-c.png; m39-phone-20261211135331/phone-05-stack-two-sources-speech.png, phone-08-overlay-tracks-b-c.png; phone-results.json and desktop-results.json (15 of 15 each; ovf, under-44, tiny and page errors 0).
- evidence/M38: lanes-duplicate-390.png, lanes-duplicate-1280.png, status-speech-390.png; evidence/M39: silnote-390.png.

Findings:
F1 [praise] R15 F1, F4, F6 and F10 hold: 15 of 15 per viewport with zero counts; Overlay 1 starts at Main 2 (desktop-08, x 432); the duplicate bar sits in its row (lanes-duplicate-390); the status fits two lines (status-speech-390).
F2 [defect] R15 F3 open: desktop-05 shows the stack on Scene 7 (silence) while the Trim header reads "Scene 1 of 9".
F3 [defect] R15 F5 open: line 1662 still has no "matches" wording.
F4 [claim] R15 F2 open: one run per viewport. Desktop export 0:33.29 against edit 0:33.19 is +0.10 displayed (ffprobe 33.290, +0.1001); phone +0.02. Desktop is on the 0.1 s edge; reported, not reopened.
F5 [defect] R15 F8 partly open: at 1280 (lanes-duplicate-1280) Overlay 1's three control groups form one flat row that does not sit under their clips. At 390 they stack. Binding is by number only.
F6 [praise] R15 F9 resolved: "No speech detected here" is visible on each silence card (phone-05, silnote-390).
F7 [claim] R15 F7 answered: desktop-08 Trim In is 0:00.8, so the burned-in 00:00:00.800 is source time under sequence playhead 0. Not a defect.
F8 [defect, non-blocking] phone-08: Overlay 2's control row is cut at the pane foot with no scroll cue.

Verdict: ACCEPT. No blocking item. F4 is reported at the 0.1 s edge; the criterion is the dispatcher's and is not reopened.

Requested change:
- Keep the Trim card in view after the speech scroll, or drop line 1416 (F2).
- Say "matches" when the difference is within 0.1 s, line 1662 (F3).
- Place each clip's control group under its clip at 1280 (F5).
- Log five runs per viewport, and give the ffprobe value with each export length (F4).
