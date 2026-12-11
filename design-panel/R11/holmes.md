# Critic: Holmes (anchor), round R11

Observed:
- site/index.html:889 (syncTracksBC), 1582 to 1603 (export hold), 1917 to 1925 (lane placement and track title), 2262 (drawOverlayCanvas).
- m31-two-390-20261211112223.png and m31-two-1280-20261211112223.png (fixture lanes).
- m31-phone phone-03, phone-05, phone-08, phone-12; m31-desktop desktop-05, desktop-08, desktop-12; both results JSON files.
- AGENTS.md:96.

Findings:
F1 [praise] R10 F1 to F3 hold: phone-05 shows both silence actions; each run has 15 of 15 states, no page errors, zero overflow. The 390 two-source lane places each overlay under its source's Main scene.
F2 [praise] R10 F6 is resolved in code: drawOverlayCanvas (2262) matches sourceId and time, as the export does.
F3 [praise] The export shortfall is gone: 0:33.44 for 0:33.35 (phone), 0:33.25 for 0:33.19 (desktop).
F4 [defect] R10 F4 is still open, deferred: phone-03 cuts the first card's Leave out and Remove; desktop-12 scrolls scene 1's title out. Non-blocking.
F5 [claim] R10 F5 is partly resolved: the 390 lane is rendered, but the preview frame R10 asked for is not, so overlay preview still rests on reading.
F6 [claim] The R9 cause, "the harness's step sequence builds a different stack", is contradicted: both files list the same ten labels at step 10, yet the totals differ. Withdraw it or measure scene lengths.
F7 [defect] New, non-blocking: unplaced overlay clips vanish from the lane (1917 to 1925). The only notice is a hover title, invisible to touch and keyboard users.
F8 [claim] AGENTS.md:96 "on the clock" should read "wall clock": the hold uses performance.now (1582 to 1599).

Verdict: ACCEPT. No blocking defect. R10 F6 is resolved; R10 F5 is partly resolved.

Requested change:
- Render one 390 preview frame where a Main clip of one source plays with an overlay clip of the other.
- Withdraw the viewport cause in DESIGN-LOG, or measure it.
- Show the unplaced-clip count as visible text in the track label.
- Reserve the first card's action row (R10 F4, deferred).
- Change AGENTS.md:96 to "wall clock".
