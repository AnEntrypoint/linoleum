# Critic: Krug (anchor), round R11

Observed:
- m31-phone-20261211112737: phone-00-empty, phone-03-stack-after-split, phone-08-overlay-tracks-b-c, phone-results.json (15 of 15 states: ovf 0, under44 0, tiny 0).
- m31-desktop-20261211112737: desktop-05-stack-two-sources-speech, desktop-12-export-done, desktop-results.json (same zeros).
- m31-two-390-20261211112223.png; DESIGN-LOG.md M31; site/index.html lines 697 and 2111.

Findings:
1. [praise] Empty screen still passes the five-second test: Choose files, URL field, "No scenes yet" (phone-00).
2. [praise] R9 F3 is resolved: phone-08 now shows the Tracks pane (Main, Overlay 1, Overlay 2, shared playhead). The two-source 390 render puts the street clip under Main 5 and the kitchen clip under Main 1.
3. [praise] Export status states both lengths: phone "0:33.44 / 0:33.35", desktop "0:33.25 / 0:33.19" (desktop-12).
4. [defect, non-blocking] R9 F4 unresolved: tab still wraps to "Scenes 4 · 1 / waiting" (phone-03); line 2111 unchanged. Fifth round deferred; a user will not stumble on it, but the tab is the navigation.
5. [defect, non-blocking] R9 F5 unresolved: phone-03 cuts the first card's Leave out and Remove at the stack edge. The desktop-05 scroll leaves the card's title hidden under the queue fold.
6. [claim] R9 F6 stays deferred: the status names the last result, not the waiting file (phone-03, desktop-05); only "1 waiting" in the fold says so.
7. [claim] Overlay clips with no covering Main scene (M31) are unrendered; the log says so.

Verdict: ACCEPT (no blocking item; F4 and F5 are polish deferred a fifth time)

Requested change:
- Shorten the tab to "Scenes 4 +1" or drop the count.
- Scroll the first card's action row into the stack.
- Name the waiting file in the status.
