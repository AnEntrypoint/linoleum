# Critic: Debord (anchor), round R18

Observed:
- Fresh renders: /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m46-desktop-20261211153921/desktop-05-stack-two-sources-speech.png, /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m46-desktop-20261211153921/desktop-08-overlay-tracks-b-c.png, /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m46-desktop-20261211153921/desktop-12-export-done.png, /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m46-phone-20261211153921/phone-05-stack-two-sources-speech.png, /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m46-phone-20261211153921/phone-08-overlay-tracks-b-c.png, /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m46-phone-20261211153921/phone-12-export-done.png, desktop-results.json, phone-results.json (pageErrors empty).
- Downloaded files probed with ffprobe: phone 33.310480 s, desktop 33.143359 s.
- site/index.html:65 (lanes fade), 407 (EXPORT_DRAW_INTERVAL_MS), 1435 (active card scroll), 1696 (export status), 2016-2025 (overlay control groups), 2314 (waiting line). AGENTS.md:84.

Findings:
F1 [praise] Both fresh runs: 15 of 15 steps, zero overflow, under-44, tiny text and page errors. R17 F1 holds.
F2 [praise] R17 F2 resolved: desktop-05 reads "TRIM · SCENE 1 OF 9" with Scene 1 in view.
F3 [defect] R17 F3 open: line 1696 gives both lengths with no match or tolerance wording (phone-12, desktop-12).
F4 [praise] R17 F4 (blocking) resolved on these runs: phone file 33.310 s, -0.04 s against 33.35; desktop 33.143 s, -0.05 s against 33.19 (R17: +0.21, +0.20). No measured run breaks 0.1 s.
F5 [claim] The twenty-run acceptance (M43) predates the M44 absorb. This build's runs sit at a steady -0.04 s with no recorded cause. Repeat the twenty runs on this build.
F6 [defect] R17 F5 partly: desktop-08 groups controls per clip (line 2016), but in a wrap row under the track, keyed by number. The Overlay 1 group spans x 390 to 645; its clip is at x 432 to 500.
F7 [praise] R17 F6: phone-08 fades the lanes pane foot (line 65). The Overlay 2 row stays below the fold.
F8 [claim] The M45 "not played" chip (line 2019) and four-name waiting line (line 2314) have no R18 capture; evidence/M45 is absent.

Verdict: ACCEPT. No blocking defect.

Requested change: (1) Line 1696: state the 0.1 s match or the difference. (2) Repeat the twenty sequential exports on this build and record them. (3) Place each overlay control group under its clip, or key it visibly. (4) Capture the not-played chip and the four-name waiting line into evidence/M45.
