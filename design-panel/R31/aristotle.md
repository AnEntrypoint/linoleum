# Critic: Aristotle, round R31

Observed:
- Renders checked against HEAD 5c75f41. m80 = /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m80-phone-load-final (loaded 390 px; phone-results.json). m83 and m84 = /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m83-640 and /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m84-844 (640 and 844 px). Evidence = /config/linoleum/design-panel/evidence/M61 (probe-results.json, probes/).
- Code: site/index.html:70, :149, :156, :223 (phone and short-height rules), :1778-1809 (carryOverrun), :1894-1898 (tie text, scroll).
- Records: AGENTS.md:95, :96; DESIGN-LOG.md:2000, :2158, :2164.

Findings:
F1 [praise] R30 F5 fixed. The tagged card shows its header at 390 px: "Scene 4 · kitchen.webm 0:04.0 Planned cut 0.13 s" (m80/phone-12h-tagged-card.png; same bytes as evidence/M61/w390-tagged-card-after-export-load.png). Cause: site/index.html:1898 uses block "start".

F2 [praise] R30 F1 and F2 hold. At 390 px "Overlay 1 silent" sits inside the first lanes window (probe-results.json short640.restFixed: label 594-628, window 519-778; m83-640/rest/w390-tracks-lanes.png). At rest As is, Split, Split + speech and Remove are whole above "More below" (m80/phone-02-import-second-dropped-while-modal-open.png), and the 41-character name stays whole (m84-844/rest/w390-queue-end.png). The export status is two lines at 360 and 390 px (probe-results.json tieProbe360_390; m80/phone-12-export-done.png).

F3 [praise] The short-height rule holds. At 390 x 640 the scenes pane is 300 px (short640.stackFixed, paneScenes [313,613]) and the lanes window holds both overlay labels (evidence/M61/w390x640-tracks-lanes-fixed.png).

F4 [defect] Non-blocking. AGENTS.md:95 is contradicted by the final loaded run. It says the largest cut was "0.03 to 0.08 s (M50 to M61)". m80 step 12-export-done reads "4 shortened; largest planned cut 0.13 s on scene 4". DESIGN-LOG.md:2164 logs this as OPEN, but AGENTS was not changed. R30 F6 (the -0.060 to -0.018 band, AGENTS.md:95) is also still unrestated. Restate the sentence or record the run there.

F5 [claim] Non-blocking, owner. The 0.13 s cut is one run. Its mechanism (carryOverrun, site/index.html:1778-1809) is unchanged, so the size is a load result, not a code change. Repeat it under the same load before the band is updated, and keep S1 open until then.

F6 [defect] Non-blocking, deferred. At 390 px with a waiting file, the scenes list shows one card of four at both 844 and 640 tall: fixedStack390.stackList 453-565 (112 px), m84-844/stack/w390-stack-with-waiting.png. There is no "More below" cue, and the card's action row is cut at the preview edge. The fix removed the sliver, but neither a cue nor a second card is shown. DESIGN-LOG.md:2158 gives the choice to the owner.

F7 [defect] Non-blocking. At 390 x 640 the transport starts below the fold: Play is cut at the viewport edge in m83-640/stack/w390-stack-with-waiting.png. The body scrolls (site/index.html:223), so it is reachable, but the main control is off the first screen at that height. M61 does not record this.

F8 [claim] Blocking (owner ruling only, as R30 F7). The 30000-byte limit has no source. DESIGN-LOG.md:2000 attributes it to "the user's standing instructions", and the CLAUDE.md in this session has no byte limit. AGENTS.md is 29985 bytes (wc -c), up from 29966, so M61 used the headroom without settling the source.

F9 [claim] Non-blocking. AGENTS.md:96 says "Under 760 px tall the page scrolls". The rule at site/index.html:223 also requires max-width 719 px; state both conditions.

F10 [claim] Non-blocking. R30 F8 is unchanged: AGENTS.md:95 quotes the M71 -0.077 s outlier beside a band that excludes it. The 360 px overlay row height (161 px) was not re-measured this round.

Verdict: OBJECT. Blocking: F8 (owner ruling only; the build renders as claimed). F4 should be fixed before the stop test. Not quiet.
