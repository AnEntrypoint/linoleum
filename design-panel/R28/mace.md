# Critic: Mace (anchor), round R28

Observed:
- site/index.html L156, L222 (queue cap); L2847-2879 (queue scroller, closed legend L2871-2876, cue L2879 outside the scroller); L1671 and L2969-2970 (B and C muted, gain 0); L1809 (1/30 s floor); L1892-1893 (tie phrase); L221 (empty-stage button hidden); L38, L212, L218 (16 px inputs); L2616 (overlay track label).
- Renders: m68-phone phone-00-empty, phone-01, phone-02, phone-02b, phone-08; m68-phone360 phone-02, phone-02b, phone-08; m68 result JSON (12c n=0, then ERROR on .cut-note); m66-desktop-load results (12c n=4 through 13x) and desktop-12h-tagged-card.png; m67 desktop-1 to 10 and phone-1 to 10 results.

Findings:
F1 [praise] R27 F3 resolved: the closed legend sits after the rows; phone-02b at 390 and 360 shows the nature.webm row and its buttons.
F2 [praise] R27 F1, F2 hold: the cue is outside the scroller (L2879); overlays are muted with gain 0; the cut floor is 1/30 s.
F3 [praise] Bringhurst F2 resolved: the empty-stage button is hidden; phone-00 has Next and the readout clear. One-file queue (phone-01) shows the whole row.
F4 [defect, residual] R27 F4: with two files at rest (phone-02) the first row's buttons lose their lower 11 px under the scroller edge. Non-blocking.
F5 [claim, partly resolved] R27 F5: tags are measured only on the desktop load run (4 tags, kept through overlay Remove, undo, redo and edit). Phone and 360 exports shortened no scene, so their tags and the tie phrase are unrendered.
F6 [defect, BLOCKING] phone-08 at 390 and 360 shows the overlay rows with no Overlay 2 label, though L2616 renders it and desktop shows it. M58 defers this as "not yet explained; next round", which gives no reason.
F7 [defect] The 16 px filter box truncates its placeholder to "Filter scer" at phone widths.
F8 [claim] R27 F6 (30000 bytes) stays open to the owner; the retraction is honest. Non-blocking.
F9 [claim] The m67 band (-0.060 to -0.018 s) matches AGENTS L95, which cites M59; no M59 record is in DESIGN-LOG.
F10 [claim] M58 dispositions: the overlay-sound cue DEFERRED holds (silent by default). Krug's More-above DEFERRED does not hold: the cue marks a scrolled state, and phone-02b hides kitchen.webm with no cue.

Verdict: OBJECT. Blocking: F6 (overlay labels missing on the phone Tracks view, deferred without a reason). R27 F3 is resolved; F4 and F5 are residual.

Requested change:
1. Find why the phone overlay label is absent (computed box of .track-label at 390 and 360); re-render phone-08 with Overlay 1 and Overlay 2 visible, or state the cause (F6).
2. Clear the two-file first row's buttons from the cue at 390 and 360 (F4).
3. Run one shortened export at 390 and 360; record .cut-note and the tie step (F5).
4. Give the filter placeholder room at phone widths (F7).
5. Add the M59 record, or correct AGENTS L95's citation (F9).
