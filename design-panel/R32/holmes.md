# Critic: Holmes, round R32

Observed:
- site/index.html:223 (max-width 719px: body overflow auto, workspace flex none, monitor flex 0 0 auto, preview-stage min-height 180px, pane-scenes clamp(220px, 100vh - 430px, 320px), tabbar sticky); :2967-2987 (monitor holds the transport); :159 ("More above" cue).
- AGENTS.md:95; DESIGN-LOG.md:2182-2215 (M62).
- design-panel/evidence/M62/probe-results.json: keys p31c.stack640, p31final.stack640, p31b.stack640, p31final.stack844, unloaded.v390, unloaded.v360.
- Renders: /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m94-phone-final/phone-03-stack-after-split.png (390 x 844); /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m95-phone360-final/phone-03-stack-after-split.png (360); /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m94-phone-final/phone-02b-queue-scrolled.png; /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m94-phone-final/phone-06-trim-panel-open.png.
- /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m80-phone-load-final/phone-results.json steps 12-export-done and 12g-largest-card (loaded run).
- No final-build 390 x 640 render exists; the m86-stack640css directory named in the brief is absent.

Findings:
F1 [praise] R31 F4 is adapted at 390 x 844 in the render. phone-03 shows the picture band from about y 633 to 787 above the sticky tab bar (probe 844 preview [633,852], tabbar [787,844]). The 35 px of R31 is gone. The same band shows at 360 px (m95 phone-03).
F2 [praise] AGENTS.md:95 now matches its source: m80 12-export-done reports "largest planned cut 0.13 s on scene 4", and 12g shows the card "Scene 4 · kitchen.webm | Planned cut 0.13 s".
F3 [defect] AGENTS.md:95 restates the band "0.03 to 0.13 s", but DESIGN-LOG.md:2200 says "A repeat loaded run is needed before any band is restated", and the 0.13 s is one loaded run. The record contradicts itself. Non-blocking: cite it as a single M61 run, or repeat the run.
F4 [defect] 390 x 640 is adapted, but the evidence conflicts. p31c.stack640 (preview 533-752, scene pane 220, tabbar 583-640) matches the current clamp and is the row DESIGN-LOG quotes. p31final.stack640 reports vh 640 with a 320 px scene pane and preview 633-852, the 844 layout, which clamp(220px, 210px, 320px) cannot produce. p31b.stack640 shows a 170 px pane, below the 220 px minimum. The R31 blocking condition (tab bar unreachable, no preview height) is cleared by p31c and p31final. At rest, though, p31c shows only about 50 px of picture, and the transport (752-869) sits below the fold. Non-blocking: re-probe the final build at 640 and render it.
F5 [defect] R31 F6 (queue-end cue) is not dispositioned in M62. phone-02b-queue-scrolled.png shows the "More above" strip (index.html:159) over the lower part of the row above, with cut button edges beneath it. Non-blocking: fix it or add it to the deferred list.
F6 [claim] unloaded.v390 and unloaded.v360 end with an ERROR entry ("failed to find element matching selector .cut-note") after 12g. DESIGN-LOG counts this as "24 steps, zero page errors". pageErrors is empty, so that half holds, but the run is not complete. Also 12g reports cards [] on unloaded runs, so the largest-cut check is not exercised there. Non-blocking.
F7 [claim] DESIGN-LOG.md:2191 says the monitor is "flex auto"; index.html:223 has flex 0 0 auto. Wording only.
F8 [claim] The M62 header cites an "uncommitted 760-px rule". No 760 match exists in site/index.html, and git status is clean at f5a67c6. Confirm the R31 probes ran without it; p31c matches the current CSS.

Verdict: no blocking item. R31 F4 is verified in render at 844 px and by probe at 640 px. Fix F3 and F4 before the record quotes these numbers; F5 needs a disposition.
