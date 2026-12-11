# Critic: Krug (anchor), round R12

Observed:
- m32-phone-20261211113857: phone-00-empty, phone-03-stack-after-split, phone-08-overlay-tracks-b-c, phone-results.json (15 of 15 states: ovf 0, under44 0, tiny 0).
- m32-desktop-20261211113857: desktop-05-stack-two-sources-speech, desktop-12-export-done, desktop-results.json (same zeros).
- m32-overlap-1280, m32-two-play-390, m32-unplaced-390 PNGs; DESIGN-LOG.md M32; site/index.html lines 698, 1926, 2111.

Findings:
1. [praise] Empty screen still passes the five-second test: Choose files, URL field, "No scenes yet" (phone-00).
2. [praise] R11 F2 holds: phone-08 shows Tracks with Main, two overlays, shared playhead; two-play-390 puts the street clip under Main 5 and the kitchen clip under Main 1 while playing.
3. [praise] New: the lane now shows a cut clip only where Main shows it (overlap-1280: segment under Main 1 only), and the unplaced case reads "Overlay 1 / 1 not played" in plain text (unplaced-390). A user can read why a clip is not on the lane.
4. [praise] Export status gives both lengths: phone "0:33.48 / 0:33.35", desktop "0:33.19 / 0:33.19".
5. [defect, non-blocking] R11 F4 unresolved, sixth round: phone-03 tab wraps to "Scenes 4 · 1 / waiting" (line 2111 unchanged).
6. [defect, non-blocking] R11 F5 unresolved: phone-03 cuts Leave out and Remove at the stack edge; desktop-05 and desktop-12 hide the first card's title (under the fold, scrolled).
7. [claim] R11 F6 stays deferred: status names the last result, not the waiting file (phone-03).
8. [claim] F56 is open in the log (+0.13 s phone); not a usability item.

Verdict: ACCEPT (no blocking item; F5 and F6 are polish deferred a sixth time)

Requested change:
- Shorten the tab to "Scenes 4 +1" or drop the count.
- Scroll the first card's action row and title fully into the stack.
- Name the waiting file in the status.
