# Critic: Aristotle, round R34

Observed:
- Code at HEAD a7eb3fd: site/index.html:253 (sticky phone statusbar), :254-256 (preview caps; static only under 719 px wide and 700 px tall), :1612-1618 (waveform reasons), :3395-3430 (caption fit), :304-305 and :1339-1340 (fade caps), :2446-2495 and :4078-4091 (selection). AGENTS.md:116 states the 700 px rule.
- Probes (new, read-only; outputs in /config/tmp/claude-1000/s/584290413727/scratchpad/r34/aristotle/): probe-r34-states.json (fresh browser per size; CLEAN after split, DRAFT after reload showing the autosave banner), probe-r34-desktop.json, caption-stress.json, and R33 units2 on HEAD.
- Working tree: another seat edited site/index.html (uncommitted, mtime 05:12:08, after every probe above finished). This verdict judges HEAD a7eb3fd; its diff leaves the sticky rule at index.html:253 unchanged.
- PNGs: /config/tmp/claude-1000/s/584290413727/scratchpad/r34/aristotle/clean-390x720.png, draft-390x844.png, clean-1280x720.png, sel-390x728.png, desk-1280x720-clean.png.

Findings:
F1 [defect] Blocking. The R32 F1 class is open outside M81's fix. M81 (DESIGN-LOG.md:2437-2441) makes the bar static only under 700 px tall (index.html:256), so at 701 to 844 px the sticky bar (index.html:253) covers transport buttons. CLEAN: Fullscreen is under the bar at 390x701 and 390x720 (states keys 390x701.CLEAN, 390x720.CLEAN; clean-390x720.png). DRAFT: Fullscreen, or Mute and Loop, are under the bar at 390x701, 720, 728, 740, 750, 760, 820, 844 and 360x800 (DRAFT keys; draft-390x844.png). Clear at 390x640, 412x915 and 390x728 to 844 CLEAN. M81's "every transport button hit-tests to itself" holds only for 640 and 844 CLEAN, not for the state a returning user sees.

F2 [defect] Non-blocking until re-measured. The zoom bar covers transport row two (Loop, Fullscreen) at 1280x720 CLEAN (states key 1280x720-CLEAN; clean-1280x720.png) and 1280x800 DRAFT. The same CSS in probe-r34-desktop.json (1280x720 clean, 1280x800 draft) shows every button self, so the layout moves between runs. index.html:254 applies the 150 px preview cap at every width under 820 px tall, the likely cause. It needs a fixed-state repeat.

F3 [defect] Non-blocking. At 1280x720 "Leave all out" is clipped to "Leave all ou" (desk-1280x720-clean.png); the bulk buttons at index.html:4079-4080 do not wrap inside the 280 px pane.

F4 [defect] Non-blocking. The phone selection group is a horizontal scroll row with no cue. At 390x728 Clear selection sits off-screen (sel-390x728.png); at 360x800 the group scrolls 374 against 344 (states key 360x800.sel). Touch selection itself works: two taps show the group, and Remove selected hits self after scroll at every phone size measured.

F5 [claim] M81 (DESIGN-LOG.md:2441) cites layout-build.json and merged/ probes as merged-build evidence. layout-build.json's note says it was measured at 6415dbf plus the uncommitted R33 build, and no merged/ directory exists under design-panel/evidence/R33 (the merged probes are in scratchpad r33/merged). The claim needs retracting or a re-measure at a7eb3fd; F1 is that re-measure.

F6 [praise] Caption fit holds at HEAD: no line cap (index.html:3395-3410), shrink to 42% of height (:3411-3430). units2 on HEAD draws all 120 characters at 1280x720 (3 lines), 720x1280 (6), 1080x1080 (5), 960x720 (4); caption-stress.json draws all at 1080x1920, 540x1080, 360x1280, 2560x1080 and 1080x1350.

F7 [praise] Fades cannot overlap. sanitizeSceneExtras caps each fade at half the trim (:304-305), setSceneFade runs it (:2618-2619), and scheduleSceneGain uses the capped values (:1339-1340). units2 fadeOutAt1x ramps 13 to 14 s; fadeOutAt2x ramps 11.5 to 12 s.

F8 [praise] The blank trim waveform states its reason (:1612-1618). R33 F7 is closed.

F9 [claim] The overruled meter stands (meter-diagnosis.json sourceSilence). Not re-argued.

F10 [claim] AGENTS.md is 29936 bytes, 64 under the 30000 working rule (DESIGN-LOG.md:2011). AGENTS.md:116 states the 700 px threshold F1 shows is wrong; any fix must edit it within that room.

Verdict: OBJECT. Stop test S2 is not met: F1 blocks. Any fix needs re-measuring at the CLEAN and DRAFT states above.
