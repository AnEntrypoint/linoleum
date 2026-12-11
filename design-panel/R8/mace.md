# Critic: Mace (anchor), round R8

Observed:
- m28-phone/phone-03-stack-after-split.png and phone-05 (390 x 844): first card "Leave out" and "Remove" cut at the foot edge; tab "Scenes 4 · 1 waiting" wraps to two lines.
- m28-phone/phone-05 and phone-05a: same state, different bytes (md5 e8287f98 vs f4e8f225), one file waiting in both.
- m28-desktop/desktop-05: silence card "Scene 7 · street.webm · silence 0:00.3" whole, Leave out and Remove inside; first card title scrolled out.
- m28-desktop/desktop-08 and desktop-12: overlay clips under Main; export status "File is 0:33.1 long; the edit is 0:33.2."
- m28-phone/phone-08: captioned overlay clips, but shows the Scenes tab; no phone Tracks render in m28.
- m28 phone-results.json and desktop-results.json: 13 steps each, pageErrors empty; phone export 33.19 s against "0:33.4", desktop 33.06 s against "0:33.2".
- design-panel/R5/f52-probe.json:23 "viewport": "1280x800"; AGENTS.md:96 "about 0.2 s"; site/index.html:89 container query 56 px.

Findings:
F1 [praise] R7 F1 holds: phone-05 and desktop-05 show the silence card whole with both actions inside the stack.
F2 [praise] R7 F4 and F6 are closed: the probe records its viewport, and AGENTS.md:96 now states the measured range without a cause.
F3 [praise] R7 F7 is closed: the harness now runs past "As is" at both viewports, so the export status and the desktop overlay render come from this build.
F4 [defect] R7 F2 stays open, non-blocking: the first card's action row is cut mid-label at the foot on 390 (phone-03, phone-05). The stack scrolls, so the buttons are reachable.
F5 [defect] R7 F8 stays open, non-blocking: the tab label wraps at 390, and desktop-05 scrolls the first card title out.
F6 [claim] R7 F3 stays open: phone-05a shows the same frame as phone-05 with no queue change, so the distinct capture is not made. The M26 "one state by design" holds for the pixels.
F7 [claim] R7 request 5 stays open: no render shows a labelled silence segment. The one silence sliver (desktop-05) is under 56 px, so its label is hidden by design.
F8 [claim] The same ten-scene flow reports edit totals of 0:33.4 on phone and 0:33.2 on desktop. The two files are not comparable against one total, and the cause is not measured here.

Verdict: ACCEPT. No blocking defect in the current render. Open items F4 to F8 are non-blocking.

Requested change:
- Capture phone-05a after a real queue change so it is a distinct frame.
- Keep the first card's action row whole on 390 while a file waits, or reserve its height.
- Capture a 390 Tracks render from this build (phone-08 shows the Scenes tab).
- Capture one silence segment at 56 px or wider, or record that no fixture gives one.
- State the edit total per viewport in the export record, or measure the exact length for each.
