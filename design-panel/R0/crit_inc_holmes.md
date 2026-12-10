Anchor used: Holmes, Mismatch: exclusion is a gap between the designer's assumed user and the person's situation.

Observed: At 390 px the page overflows by 1025 px; 51 targets are under 44 px. Download video (x=1007) and the import modal (y=1363) are off-screen.

Findings:
F1 [defect] Three fixed columns exclude phone users; export and import are unreachable by touch.
F2 [defect] The import choice renders off-screen; a second drop fails silently.
F3 [defect] Card buttons B, C, check and remove have tooltips only; the stack has no name.
F4 [defect] Trim handles and reordering are drag-only.
F5 [claim] "Mark Speech", "RNNoise VAD" and unnamed tracks assume the premise. Credit: silent cards also say "silence".
F6 [defect] The 1280 px status line is clipped (desktop-05).
F7 [premise] The design assumes a mouse, a wide screen and known terms.

Verdict: OBJECT

Requested change:
F1: one column under about 720 px with tabs; 44 px targets.
F2: modal inside the viewport; say so on a second drop.
F3: aria-label per control with scene name.
F4: arrow keys on trim handles; move buttons on cards.
F5: "Find speech" with a gloss; name tracks Main, Overlay 1, Overlay 2.
F6: wrap the status line.