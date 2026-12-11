# Critic: Mace (anchor), round R7

Observed:
- m25-phone/phone-05-stack-two-sources-speech.png and phone-05a (390 x 844): Find speech status in full, silence card "Scene 7 · street.webm · silence 0:00.3" whole, Leave out and Remove inside the list.
- R6/speech-stack-390.json and .png (vp 390x844): list 333 to 486, card 333 to 487, both action buttons inside, status text whole.
- R6/tracks-390-overlays.png: phone Tracks with Overlay 1 and 2 clips under Main clips 1 to 3.
- m25-phone/phone-03-stack-after-split.png: first card action row cut mid-label at about 514 px.
- m25-desktop/desktop-05-stack-two-sources-speech.png: first card title scrolled out.
- R5/f52-probe.json: no viewport key.
- site/index.html:89 (container query now 56 px), :1407, :1638, :2114; AGENTS.md:96.
- git diff 11c3cdf 69a9671 -- site/index.html: only line 89 changed.

Findings:
F1 [praise] R6 F2 (blocking) is resolved: saved 390 renders show the Find speech status and a whole silence card with one file waiting.
F2 [defect] R6 F1 stays open, non-blocking: phone-03 first card "Leave out" is cut mid-label at the foot edge. It scrolls.
F3 [claim] phone-05a repeats phone-05's state; only the PNG bytes differ, so the distinct capture asked for in R6 is not made.
F4 [defect] R6 request 4 is open, non-blocking: f52-probe.json still has no viewport; only DESIGN-LOG names 1280 x 800.
F5 [praise] R6 F3 is closed by tracks-390-overlays.png: overlay clips sit under the Main clips they overlap.
F6 [praise] R6 F5 and F6 are closed: AGENTS.md:96 now says "up to about 0.3 s", and the 390 status reads whole.
F7 [claim] Evidence gap: the m25 run errors at the "As is" step, so no export or desktop overlay render is from this build. The only change since R6 is the silence label threshold, so the R6 renders still stand. No render shows a labelled silence segment.
F8 [defect] Non-blocking, still open: the tab "Scenes 18 · 1 waiting" wraps to two lines at 390, and desktop-05 scrolls the first card's title out.

Verdict: ACCEPT. No blocking defect. R6 F2 is resolved; F2, F4 and F8 are non-blocking.

Requested change:
- Record the viewport (1280 x 800) in R5/f52-probe.json.
- Make phone-05a a capture after a real queue change, not a repeat of phone-05.
- Keep the first card's action row whole when a file waits.
- Run the harness past the "As is" step so the export status and desktop overlay render come from this build.
- Capture one silence segment at 56 px or wider to show its label.
