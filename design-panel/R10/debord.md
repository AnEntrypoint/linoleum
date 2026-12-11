# Critic: Debord (anchor), round R10

Observed:
- m30-desktop-20261211111220/desktop-12-export-done.png and desktop-results.json: "File is 0:33.01 long; the edit is 0:33.19." Probed file 33.010 s, shortfall 0.18 s.
- m30-phone-20261211111220/phone-results.json step 12: "File is 0:33.24 long; the edit is 0:33.35." Probed file 33.235 s, shortfall 0.11 s.
- site/index.html:1639: status reads both totals through fmtLong (two decimals, line 1803).
- AGENTS.md:96: "up to about 0.2 s short, and once 0.3 s long".
- desktop-05, desktop-08, desktop-12 PNGs; m30-tracks-390-20261211111220.png.
- Both results JSON files: zero overflow, zero targets under 44 px, zero tiny text, zero input under 16 px, zero page errors.

Findings:
F1 [praise]: R8 F1 holds. The 15 states at each viewport show no overflow, no undersized targets, no tiny text and no page errors.
F2 [defect, blocking]: R9 F2 is half applied. The status now shows two decimals, which was one option. The other option, a stated tolerance, is absent from the code and the status. The shortfall is 0.18 s on desktop and 0.11 s on phone, both over the 0.1 s criterion that M28 records as open. The cause is unmeasured.
F3 [claim]: R9 F3 resolved. AGENTS.md:96 gives a range that fits both new runs.
F4 [defect, non-blocking]: R9 F4 persists. In desktop-05, desktop-08 and desktop-12 the first card's title sits above the stack top. Deferred, as recorded.
F5 [praise]: R9 F5 holds. desktop-05 status reads 3 speech and 2 silence sections, with SCENES (9/9).
F6 [praise]: R9 F6 holds at both viewports. desktop-08 places Overlay 1 at Main scene 2 and Overlay 2 at Main scene 3. The 390 Tracks capture matches. syncTracksBC (line 889) and sequenceStartOfSource match on sourceId.

Verdict: OBJECT. Blocking item: F2.

Requested change:
- F2: finish the remaining half. Either measure the ten-scene shortfall to its cause and bring it under 0.1 s, or state a tolerance in code and have the status say when a gap is inside it. Keep the two-decimal totals. Name no cause without a measurement.
- F4: keep the first desktop card's title in view after the stack scrolls.
