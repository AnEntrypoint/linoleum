# Critic: Holmes (anchor), round R9

Observed:
- m29-phone-20261211110419/phone-03-stack-after-split.png: first card's Leave out and Remove cut at the stack foot.
- m29-phone-20261211110419/phone-05-stack-two-sources-speech.png: silence card 0:00.3 fully visible, both actions shown.
- m29-phone-20261211110419/phone-12-export-done.png: "File is 0:33.4 long; the edit is 0:33.4."
- m29-desktop-20261211110419/desktop-05-stack-two-sources-speech.png: silence slivers in Main unlabelled.
- m29-desktop-20261211110419/desktop-12-export-done.png: first card title out of view; Overlay 1 clip at x 432 and Overlay 2 at x 501 match Main scenes 2 and 3; "File is 0:33.0 long; the edit is 0:33.2."
- m29-tracks-390-20261211110419.png: overlay clips sit under Main segments 1, 2 and 3.
- Both results JSON: 15 states each, pageErrors [], ovf 0.
- site/index.html:1894-1909 (sequenceStartOfSource), 886-888 (syncTracksBC), 89 (silence query). AGENTS.md:84, 96.

Findings:
F1 [praise] R8 F1 holds: phone-05 silence card fully visible.
F2 [praise] R8 F2 and F8 hold: speech path at both viewports (9 scenes), 15 of 15 states each, no page errors.
F3 [praise] Overlay placement (R8 Cairo F7) now shows in desktop-12 and the Tracks capture.
F4 [defect] R8 F4 still open: phone-03 first-card actions cut; desktop-12 first-card title out of view. Deferred, non-blocking.
F5 [claim] R8 F3: slivers still unlabelled. Accepted in M26 by width; non-blocking.
F6 [claim] R8 F7 partly resolved: AGENTS:96 cites M26 for the 0.3 s long run, but all six M26 runs were short. The long run is M25, measured against a UI total. Non-blocking.
F7 [claim] R8 F9 unchanged: one ten-scene stack gives edit totals 33.4 (phone) and 33.2 (desktop), files 33.38 and 33.04. Unmeasured. Non-blocking.
F8 [defect] Blocking: sequenceStartOfSource and syncTracksBC match overlay clips by source time only, never comparing sourceId. Two sources both start at 0, so a copy of street 0 to 4 is placed over, and plays over, whichever kitchen scene covers 0 to 4 first. Commit 2be38cb's "where Main shows their source" holds only for one source. Static reading; the renders use one source for overlays.

Verdict: OBJECT. Blocking: F8.

Requested change:
- Compare sourceId in sequenceStartOfSource (index.html:1894) and in the B/C find in syncTracksBC (index.html:886-888). Render a two-source overlay fixture at 1280 and 390 to confirm.
- Non-blocking: reserve the first card's action row (F4); record per-scene durations for each viewport's stack (F7); correct AGENTS.md:96 (F6).
