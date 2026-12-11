# Critic: Holmes (anchor), round R12

Observed:
- site/index.html:889-890 (syncTracksBC), 1583-1603 (export hold), 1909-1926 (TimelineTrack overlapsOnA and "not played" label), 2258-2262 (drawOverlayCanvas).
- AGENTS.md:84 and AGENTS.md:96.
- phone-results.json and desktop-results.json: 15 of 15 states each; ovf, under44, tiny and pageErrors all 0; step 10 and step 12 scene labels match.
- Screenshots: phone-03, phone-12, desktop-12, m32-two-play-390, m32-unplaced-390, m32-overlap-1280.

Findings:
F1 [praise] R11 F1 holds: 15 of 15 states per size, zero overflow, zero targets under 44 px, zero tiny text, zero page errors.
F2 [praise] R11 F2 holds: drawOverlayCanvas matches sourceId and time.
F3 [claim] R11 F3 is withdrawn: the phone export now reads "File is 0:33.48 long; the edit is 0:33.35" (phone-12, +0.13 s). M32 keeps F56 open, correctly.
F4 [defect] R10 F4 open for two rounds: phone-03 cuts the first card's Leave out and Remove; desktop-12 scrolls its title out. Non-blocking.
F5 [claim] R11 F5 open: m32-two-play-390 shows kitchen Main over kitchen Overlay 2, so no cross-source frame is rendered. Non-blocking.
F6 [praise] R11 F6 resolved by withdrawal in M32; the viewport edit totals (0:33.35, 0:33.19) stay unexplained, as recorded.
F7 [praise] R11 F7 resolved: "1 not played" is visible text (site/index.html:1926; m32-unplaced-390).
F8 [praise] R11 F8 resolved: AGENTS.md:96 reads "wall clock".
F9 [praise] Cairo's lane fix holds: overlapsOnA (1909-1921) uses syncTracksBC's predicate; m32-overlap-1280 shows the partial segment at 0%, width 14.3%.

Verdict: ACCEPT. No blocking defect.

Requested change:
- Reserve the first card's action row (F4).
- Render one 390 frame with a Main clip of one source and an overlay of the other (F5).
- Measure the phone +0.13 s surplus, or label it as the open F56 case in the status record (F3).
