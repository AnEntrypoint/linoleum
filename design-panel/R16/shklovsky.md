# Critic: Shklovsky (anchor), round R16

Observed:
- phone-05-stack-two-sources-speech.png, desktop-05-stack-two-sources-speech.png: "No speech detected here" is visible on each silence card; the Find speech status is two full lines (phone-05, phone-12).
- design-panel/evidence/M39/silnote-390.png; design-panel/evidence/M38/lanes-duplicate-390.png ("1 not played" beside the Overlay 1 chips).
- phone-08-overlay-tracks-b-c.png: Overlay 2 chip row cut at the lanes pane foot. desktop-08 shows the lanes whole.
- site/index.html line 62 (.pane-lanes overflow-y auto, no fade cue); 1841 and 1904 (hover title, still "Silence: the voice detector scored no speech here"); 1854 (visible note); 1954 (same-source overlap); 1963 ("not played", no action).
- DESIGN-LOG.md line 1523 (M38 quotes the old sentence); AGENTS.md line 97 (export range).
- phone-results.json and desktop-results.json, step 12-export-done: phone 0:33.37 against 0:33.35; desktop 0:33.29 against 0:33.19.

Findings:
F1 [praise] R15 F1 resolved. The Overlay 1 bar sits inside its row (lanes-duplicate-390, phone-08).
F2 [praise] R15 F2 resolved. The status is two full lines at 390 with no clipping (phone-05, phone-12).
F3 [praise] R15 F6 resolved for touch. The silence explanation is visible text on each card (line 1854, silnote-390). The hover title remains as an extra.
F4 [defect] R15 F6, record part open. DESIGN-LOG line 1523 still gives the old sentence as the moved text, and the M39 corrections do not fix it. Record only; not blocking.
F5 [defect] R15 F7 open. In phone-08 the Overlay 2 chip row is cut at the pane foot, and .pane-lanes has no scroll cue. Deferred in M39.
F6 [claim] Export at the criterion edge. The desktop run reads +0.10 s (33.29 against 33.19), past the +0.01 to +0.09 s range AGENTS.md line 97 records. Phone is +0.02 s. Tolerance not reopened; the AGENTS range is stale.
F7 [claim] R15 F4, F5 and F8 remain open: a clip plays only over Main of its own source (1954); a left-out clip leaves the lane; "1 not played" (1963) names no clip. Owner's call or deferred.

Verdict: ACCEPT. No blocking defect.

Requested change:
- Correct DESIGN-LOG line 1523 to the shipped title text.
- Add the +0.10 s desktop run to AGENTS.md line 97, or re-measure.
- Give the lanes pane a fade cue as the queue has, or keep the Overlay 2 chip row whole at 390.
- Link "1 not played" to its clip or name the clip.
- Leave the export tolerance with the owner.
