# Critic: Provocateur (Debord), R1

Anchor used: The Society of the Spectacle, Thesis 1: images standing in for lived relations.

Observed:
- index.html: "Split + speech" copy says silence is "highlighted red"; Find speech says "offline" detector.
- index.html CSS: .scene-card.silence and .seg.silence are grey hatched; no red rule.
- r0/m8-desktop desktop-05: no red segment.
- sw.js: cross-origin requests return early, so esm.sh and jsdelivr modules are never cached.
- DESIGN-LOG: identical runs detect 4, 5, 4 scenes; speech unchecked.

Findings:
F1 [defect] Copy promises red silence; the stack draws grey hatching.
F2 [defect] "Offline" detector depends on uncached CDN modules.
F3 [claim] "Auto-detect cuts" promises a stable result; runs give 4, 5, 4.
F4 [claim] "Split into speech and silence" has no real-speech test.
F5 [praise] Status sentences state counts the code computes.
F6 [praise] Keyboard hint names only keys the M8 probe exercised.

Verdict: OBJECT

Requested change:
F1: Make silence red in CSS, or change the copy to "hatched grey".
F2: Drop "offline" from the title, or cache the CDN modules.
F3: Reword to "Find cuts" until the count is stable.
F4: Test Find speech on real speech before keeping the copy.
F5, F6: none.
