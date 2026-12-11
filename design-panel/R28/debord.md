# Critic: Debord (anchor), round R28

Observed:
- site/index.html:2616 (overlay label, no sound state), 2969-2970 (B and C muted), 1671 (B/C export gain 0), 1809 (1/30 s floor), 349 (Planned cut, two decimals), 2871 (closed "What the modes do").
- design-panel/evidence/M58/w390-two-files-scrolled-end.png; m68-phone360/phone-02b-queue-scrolled.png; m68-desktop/desktop-08-overlay-tracks-b-c.png; m66-desktop-load/desktop-results.json; m67-desktop-1..10 and m67-phone-1..10 results; AGENTS.md:95; DESIGN-LOG.md M58.

Findings:
F1 [praise] R27 F1 holds: B and C muted, export gain 0, 1/30 s floor, two-decimal planned cut.
F2 [claim] R27 F2 partly resolved. Under load the desktop shows four cut notes (m66-desktop-load). The 390 and 360 renders (m68) shorten no scene and fail on ".cut-note", so phone tags remain unrendered.
F3 [defect] R27 F3 open. "Overlay 1" (line 2616; desktop-08) gives no sound state while B and C are silent. M58's DEFERRED reason ("changes the label design") is unmeasured, and no owner ruling exists; silence is a panel ADAPT. Rejected.
F4 [praise] R27 F4 resolved: the legend is closed, and the scrolled end shows the last row's name and buttons (scrolled-end PNG; phone-02b at 360).
F5 [claim] At rest the "More below" strip covers the lower 11 px of row 1's mode buttons (probe 02x: cue 503-527, row 433-514). "Filter scene" clips to "Filter scer" at 390 px.
F6 [defect] R27 F6 disposition fails. The 30000-byte limit is in no source: not in /config/.claude/CLAUDE.md, not in the repo. audit-report.json:148 names 30720. M58 defers it instead of adopting either. AGENTS.md is 29993 bytes (wc -c), not 29984 as M58 states.
F7 [claim] R27 F7 resolved by re-measure. The twenty m67 exports span -0.060 to -0.018 s (computed from their status lines); none reaches -0.075. AGENTS.md:95 cites "M59", which DESIGN-LOG.md does not contain.

Verdict: OBJECT. Blocking: F3, F6.

Requested change:
1. Add a muted state to the overlay labels (line 2616), or decline with a measured reason.
2. Adopt the 30720 figure and restore the condensed bullets, or name the file that sets 30000.
3. Write the M59 record for the band runs; correct the M58 byte count.
4. Render phone and 360 cut tags with one forced shortened scene.
5. Keep the "More below" strip off row 1's buttons at rest.
