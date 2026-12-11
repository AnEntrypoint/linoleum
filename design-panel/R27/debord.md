# Critic: Debord (anchor), round R27

Observed:
- /config/linoleum/site/index.html 347 (Planned cut wording), 1669 (overlay gain 0), 1807 (1/30 s floor), 1891 (tie phrase), 2614 (overlay track label, no sound state), 2874 (queue cue outside scroller), 2964-2965 (B and C muted).
- /config/linoleum/AGENTS.md line 95 (export band); /config/linoleum/DESIGN-LOG.md M57 (R26 dispositions); /config/linoleum/audit-report.json line 148.
- m65-phone/phone-02 (rows first, cue), m65-desktop/desktop-08 (overlay labels), m65-probe/lanes-390-not-played.png (blank), evidence/M57/lanes-390-not-played.png, evidence/M57/phone390-queue-scrolled-end.png, m65-probe/statusbar-360-41char.png.

Findings:
F1 [praise] R26 F1 and F3 hold: B and C muted (2964-2965), export gain 0 (1669), 1/30 s floor (1807), "Planned cut" at two decimals (347). Probe 02y reads muted true at 390 and 360.
F2 [claim] R26 F2 is not re-rendered on this build. The m65 exports shortened no scene, and steps 12c, 12x, 12y and 12g fail on ".cut-note" at all three widths. M57's 0.06 to 0.08 s card figures predate bffd06f.
F3 [defect] R26 F4 is open and undispositioned. Line 2614 labels "Overlay 1" with no sound state, and desktop-08 shows the labels with no cue.
F4 [claim] R26 F5 DEFERRED holds for two files. Rows sit above the cue, and at scroll end the last row's name is hidden (evidence/M57/phone390-queue-scrolled-end.png). The status names the last-dropped file, which covers that case only.
F5 [praise] R26 F7 resolved: evidence/M57/lanes-390-not-played.png shows "Overlay 1 / 1 not played" and the chip. The m65 probe capture is blank and should not be cited.
F6 [defect, blocking] R26 F6 DECLINED fails its reason. M57 calls the 30720 figure "another budget", but audit-report.json line 148 applies it to AGENTS.md ("29960 -> 30598 bytes (under 30720 guide)"). The 30000 limit has no source in /config/.claude/CLAUDE.md.
F7 [claim] The m65 phone export measures -0.075 s (33.675 against 33.75), just past the band edge of -0.074 s. Still within 0.1 s.

Verdict: OBJECT. Blocking: F6.

Requested change: Restate the F6 disposition: cite the source of the 30000 limit, or adopt the 30720 guide that audit-report.json names for AGENTS.md. Dispose F3 in M58 (a sound-off cue on the overlay labels, or a decline with a measured reason). Re-render the planned-cut steps on this build by forcing one shortened scene. Widen the band to -0.075 s.
