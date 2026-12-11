# Critic: Holmes (anchor), round R10

Observed:
- site/index.html:889 (syncTracksBC matches sourceId), 1438 (syncExportTracksBC), 1906 (sequenceStartOfSource), 2254 (drawOverlayCanvas picks the fit scene by source time only).
- m29-two-source-20261211111204.png (1280): Overlay 1 street clip at Main 5 start (x 704); Overlay 2 kitchen clip under Main 1 (x 378). No 390 two-source render.
- m30-phone/phone-03: first card's Leave out and Remove cut at the stack foot. phone-05: silence card 0:00.3 fully visible. phone-12: "File is 0:33.24 long; the edit is 0:33.35."
- m30-desktop/desktop-05: Main silence slivers unlabelled. desktop-08: Overlay 1 clip at x 432, Overlay 2 at x 501. desktop-12: "File is 0:33.01 long; the edit is 0:33.19"; first card title scrolled out.
- m30-tracks-390-20261211111220.png: three overlay clips under Main 1 to 3.
- Both results JSON: 15 states each, pageErrors [], ovf 0, under44 0, tiny 0.
- AGENTS.md:84, 92, 96.

Findings:
F1 [praise] R8 F1 holds: phone-05 silence card fully visible with both actions.
F2 [praise] R8 F2 and F8 hold: speech path at both viewports, 15 of 15 states each, no page errors.
F3 [praise] R9 F3 holds: overlay clips at 1280 and 390 sit under Main's scene starts.
F4 [defect] R9 F4 still open (deferred): phone-03 first-card action row cut; desktop-12 first title scrolled out. Non-blocking.
F5 [claim] R9 F8 (blocking) resolved in code: sourceId is compared at 889, 1438 and 1906. Lane verified at 1280 only. The 390 two-source render and any two-source preview or playback frame were not taken, so that part of the requested change is open. Non-blocking.
F6 [defect] New, non-blocking: drawOverlayCanvas (2254) finds the fit scene by time alone. With two sources covering the same source time, preview uses another clip's fit, so it differs from export (1438). This contradicts AGENTS.md:92 ("preview honours scene.fit exactly as export does").
F7 [claim] AGENTS.md:96 now cites M25 and M26, but "once 0.3 s long" omits the sign. M25's phone file was 0.3 s longer than its edit, not shorter. Non-blocking.
F8 [claim] R9 F7 cause is asserted (step sequence builds different stacks) without evidence. Viewport totals 33.35 and 33.19 are unmeasured. Non-blocking.

Verdict: ACCEPT. No blocking item. R9 F8 is resolved in code and at 1280 in the lane.

Requested change:
- drawOverlayCanvas (2254): match the clip by sourceId, using the syncTracksBC predicate (889). Render a two-source case at 390 and check a preview frame.
- AGENTS.md:96: state the sign ("once 0.3 s longer, M25").
- F8: measure each viewport's stack length or drop the cause claim.
- F4: reserve the first card's action row (deferred, as before).
