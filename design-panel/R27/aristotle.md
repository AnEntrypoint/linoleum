# Critic: Aristotle (anchor), round R27

Observed:
- Build bffd06f. site/index.html:1891 (tie phrase), 1669 and 2964-2965 (overlay B and C muted, gain 0), 2614 and 2642 (not-played label and chip), 2856 and 2874 (queue list and cue).
- m65 desktop, 390 and 360: pageErrors empty. No scene was shortened in any export, so step 12c fails on ".cut-note" at all three widths.
- m65 phone-02b: 390 shows only the mode legend at scroll end; 360 and desktop show the last row's buttons without its name.
- evidence/M57/lanes-390-not-played.png shows "Overlay 1 / 1 not played". m65-probe/lanes-390-not-played.png, same name, shows no overlay row.
- evidence/M57/statusbar-360-41char.png: both lines complete.

Findings:
F1 [praise] R26 F3 resolved: overlay copies are muted (m65 02y: b=true, c=true) and export gain is 0 (line 1669). R26 F5 resolved at 390 by the M57 render.
F2 [defect] R26 F7 unresolved, worse than M57 records: at 390 scroll end no waiting row shows. Deferral as "the owner's call" is not a measurement.
F3 [defect] R26 F6 unrendered: no m65 run shortens a scene, so the tie phrase, cut tags and overlay-Remove rule have no render at any width. M57's 644 px is a width probe.
F4 [defect] M57's DECLINED reason for the 30000-byte limit ("the user's standing instructions") appears in no CLAUDE.md or AGENTS.md; it appears only in design-panel and DESIGN-LOG records.
F5 [defect] m65-probe/lanes-390-not-played.png is a different capture under the same name.
F6 [claim] phone-08 at 360 and 390 shows overlay lanes without the "Overlay 2" label; desktop-08 shows it. Unexplained.
F7 [praise] The 41-character waiting line renders complete at 360 px.
F8 [claim] The m65 phone export is -0.08 s on a 33.75 s edit, outside the M57 phone band (on a 33.35 s edit). One run per width does not change the band.

Verdict: OBJECT. Blocking: F2, F3, F4.

Requested change:
1. At 390, 360 and 1280, scroll the queue to its end and show at least one waiting row's name and controls. Render each.
2. Render a forced tie at 360 and 390, with status and card tag, and the overlay-Remove tag rule. Fix the ".cut-note" step.
3. Name the source of the 30000-byte limit or drop the limit and its DECLINED reason; restore any bullets condensed for it.
4. Replace the stale probe capture; check the overlay label at phone widths.
