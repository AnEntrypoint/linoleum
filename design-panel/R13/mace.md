# Critic: Mace (anchor), round R13

Observed:
- phone-08-overlay-tracks-b-c.png, desktop-08-overlay-tracks-b-c.png (Main label; Overlay 1 over Main scene 2 and Overlay 2 over Main scene 3; Leave out and Remove rows; index numeral at the timeline start).
- phone-03-stack-after-split.png, phone-05-stack-two-sources-speech.png (tab "Scenes 4 · 1 waiting" wraps; first card's action row under the hint strip).
- phone-results.json and desktop-results.json, step 12: "0:33.35 ... 0:33.35" and "0:33.25 ... 0:33.19".
- site/index.html:93-94 (silence container query), :1904 (label "Main"), :1948 (not played), :1965-1970 (overlay controls), :1968 (bc-num). AGENTS.md:65. DESIGN-LOG.md M33.

Findings:
F1 [praise] R12 F1 resolved: the lane draws each overlay span where Main shows its source, as playback plays it.
F2 [praise] R12 F2 resolved: "N not played" is visible text (index.html:1948). Leave out, Put back and Remove are 44 px targets (:1965-1970); their state changes were probed, not captured.
F3 [praise] R12 F7 resolved: AGENTS.md:65 and index.html:1904 both say Main.
F4 [defect] R12 F3 still open: the first card's action row sits under the hint strip (phone-03). Non-blocking.
F5 [defect] R12 F4 still open: the tab label wraps to two lines (phone-03, phone-05). Non-blocking.
F6 [defect] R12 F5 still open: no capture shows a silence label at 56 px or wider; the silence slivers in phone-08 and desktop-08 are under 10 px. Non-blocking.
F7 [defect] New, non-blocking: the bc-num index (:1968) sits under the playhead at the timeline start, so it reads as a clipped glyph.
F8 [defect] R12 F8 not resolved. This build measures +0.00 s (phone) and +0.06 s (desktop), but the phone runs in the record (M31 +0.09, M32 +0.13, M33 +0.00) come from three builds, not three on this one, and the M28 criterion is unamended. Blocking.

Verdict: OBJECT. Blocking: F8 (export length against the 0.1 s criterion).

Requested change:
- Run the phone 10-scene export twice more on this build. Then the user chooses, and DESIGN-LOG M28 records it: a stated tolerance (0.15 s covers every recorded run, the largest +0.13 s) or a diagnosis plan.
- Move the bc-num index off the playhead column (:1968).
