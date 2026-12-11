# Critic: Mace (anchor), round R27

Observed:
- site/index.html L1669 and L2964-2965 (overlay gain 0, muted={true}); L1807 (1/30 s cut floor); L1890-1891 (tie names one partner); L2845-2874 (legend at L2869 inside .queue-scroll, cue at L2874 outside).
- m65-phone/phone-02 and phone-02b; m65-phone360/phone-02 and phone-02b; m65 results JSON (pageErrors empty; step 12c ERROR on .cut-note in all three).
- design-panel/evidence/M57/phone390-queue-02-rows-first.png, lanes-390-not-played.png, statusbar-360-41char.png.

Findings:
F1 [praise] R26 F1 and F4 hold: the cue sits outside the scroller (L2874); B and C are muted with export gain 0 (L1669, L2964-2965; step 02y reads true, true).
F2 [praise] R26 F3 holds: the cut floor is 1/30 s (L1807). The not-played chip and the 41-character 360 status render correctly.
F3 [defect, non-blocking] R26 F7 is open. At 390, scroll end (phone-02b) shows only the mode legend; at 360 the last row's buttons show with no name. The legend sits inside the scroller (L2869).
F4 [defect, non-blocking] At first view the first waiting row is a 13 px sliver under the cue (firstRowTop 433, cueTop 446, at 390 and 360). The M57 rows-first capture has a shorter header, so it does not show this build.
F5 [claim, non-blocking] No m65 export planned a cut (no .cut-note; step 12c aborted), so tags, the largest-cut phrase and the tie phrase are unrendered in R27.
F6 [defect, non-blocking] R26 F5 is open. No source for 30000 exists in the repo or the global CLAUDE.md, so M57's "user's standing instructions" attribution is false. audit-report.json L148 gives 30720.
F7 [claim, non-blocking] R26 F2 caveat holds: the tie phrase names only the first partner (L1890).

Verdict: ACCEPT. No blocking item; R27 is quiet, with F3 to F6 open.

Requested change:
1. Move .mode-keys out of .queue-scroll, or collapse it, so scroll end shows the last row (F3).
2. Re-render first view at 390 and 360; keep the first row's name above the cue (F4).
3. Re-run one export with a planned cut; check .cut-note, the status phrase and the tie phrase (F5).
4. Name the 30000 source, or cite the 30720 guide in audit-report.json L148 (F6).
