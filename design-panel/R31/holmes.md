# Critic: Holmes, round R31

Observed:
- site/index.html:1894-1895 (tie text: two names, then "N scenes"); :1898 (post-export scroll, block "start"); :149 (.status two-line clamp); :192-193 (.monitor 22vh trim, 18vh scenes); :54 (.monitor 32vh); :223 (short-height rule: body scrolls, panes 300 and 260 px); :2967-2987 (transport inside section.monitor).
- AGENTS.md:95 (M61 largest cut "0.03 to 0.08 s").
- Results: scratchpad/r0/m80-phone-load-final/phone-results.json (steps 12-export-done, 12g-largest-card, 12h-tagged-card); design-panel/evidence/M61/probe-results.json (keys tieProbe360_390, short640, fixedStack390, fixedRestQueue390).
- Renders: m80-phone-load-final/phone-12h-tagged-card.png and phone-12-export-done.png; m79-phone-final/phone-03-stack-after-split.png; design-panel/evidence/M61/w390-stack-with-waiting-before.png and w390-stack-with-waiting-fixed.png; m83-640/stack/w390-stack-with-waiting.png; m83-640/rest/w390-tracks-lanes.png; m84-844/rest/w390-queue-end.png.

Findings:
F1 [praise] R30 F4 holds. Ties of three or more print a count (index.html:1894). probe-results tieProbe360_390 shows "scenes 10 and 11" fitting two lines at 360 px, and "scenes 10, 11 and 12" needing three (three2d, fits false), so the rule matches the measurement. The m80 step 12-export-done status fits two lines.
F2 [praise] R30 F5 holds. index.html:1898 uses block "start". phone-12h-tagged-card.png shows the "Scene 4 · kitchen.webm" header, thumbnail and "Planned cut 0.13 s" tag whole.
F3 [praise] The short-phone rule holds. short640.stackFixed puts the scene list at 453 to 613 (160 px). m83-640 rest/w390-tracks-lanes.png shows the Overlay 1 and Overlay 2 labels inside the lanes window.
F4 [defect] Blocking. The preview picture is squeezed out on phones. index.html:193 gives the monitor 18vh in the Scenes tab, and the 117 px transport sits inside the same section (:2967-2987). At 844 px tall the picture gets about 35 px (phone-03-stack-after-split.png, phone-12h-tagged-card.png, w390-stack-with-waiting-fixed.png; 2x rows 1130 to 1200). At 640 px tall, 115 px minus 117 px leaves no picture, and m83-640 stack shows the transport at the fold with none above it. The Trim tab (22vh, :192) gives about 69 px. The same squeeze is in w390-stack-with-waiting-before.png, so it predates M61. The M61 floor checks measured stack, label and transport rects, not the picture. Fix: size the picture from its own flex share rather than from vh.
F5 [defect] AGENTS.md:95 says the M61 largest cut was 0.03 to 0.08 s. m80 phone-results.json (12-export-done, 12g-largest-card) measured 0.13 s on scene 4, and DESIGN-LOG M61 lists it OPEN. The line is wrong until the 0.13 s is explained or repeated. Non-blocking.
F6 [claim] Still open and not re-rendered: at queue end the "More above" bar sits over the row above, with button remnants under it (m83-640 rest/w390-queue-end.png; m84-844 same). At 844 px the Overlay 1 bar is clipped at the lanes window edge (m80 phone-12-export-done.png; DESIGN-LOG M61 defers it). Non-blocking.
F7 [claim] With a waiting file at 844 px the 112 px scene list shows one whole card (w390-stack-with-waiting-fixed.png). This is an owner decision. Non-blocking.

Verdict: OBJECT. Blocking: F4.
