# Critic: Krug (anchor), round R19

Observed:
- m48-phone: phone-05, 08, 12, phone-results.json (15 steps; ovf 0, under44 0, tiny 0; pageErrors none; trackRows 64/106/106). m48-desktop: desktop-05b, 08, 12, desktop-results.json (same zeros).
- evidence/M45/lanes-overlay-390.png now exists (R18 request met). I re-ran the overlay set on site/index.html at 390 and 1280 (scratchpad r19/probe.js, r19/lanes-390.png).
- site/index.html lines 70-71 (.bc-clips wraps, .bc-clip does not), 2016-2019.

Findings:
1. [praise] R18 F1 holds: phone-08 fades the lanes foot (data-more 1; scrollH 288, clientH 237).
2. [defect, non-blocking] R18 F2 open: Overlay 2's chip row sits below the fade in phone-08; the pane scrolls. Unchanged, still a cue only.
3. [defect, blocking] R18 F3 is checkable now and shows a new fault. With a "not played" chip at 390, the Remove button spans x 349-405 in a 390 px pane: it reads "Remo" (lanes-overlay-390.png, my lanes-390.png). Leave out also wraps to two lines. Pane scrollWidth 406 against 390; no cue for sideways scroll. The nowrap in M46 did not cure it. The unplaced row is 299 px wide, the placed row 259 px. At 1280 it fits (386-708).
4. [praise] R18 F5 holds: desktop-05b shows Scene 1 first.
5. [praise] R18 F6 holds: phone file 33.298 s against edit 33.35 (-0.05); desktop 33.136 against 33.19 (-0.056). No run breaks 0.1 s.

Verdict: OBJECT (blocking: finding 3, a destructive control cut at 390 in the not-played state)

Requested change:
- Make .bc-clip wrap (flex-wrap) or drop the number and padding so all four buttons fit in 366 px; re-capture at 390.
- Optional: scroll the lanes pane to Overlay 2's controls.
