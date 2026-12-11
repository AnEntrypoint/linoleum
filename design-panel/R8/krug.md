# Critic: Krug (anchor), round R8

Observed:
- m28-phone-20261211104231: phone-00-empty, phone-03-stack-after-split, phone-05a-nature-waiting-in-queue, phone-08-overlay-tracks-b-c, phone-results.json (15 of 15 steps, ovf 0, under44 0, tiny 0).
- m28-desktop-20261211104231: desktop-05-stack-two-sources-speech, desktop-12-export-done.
- site/index.html lines 697, 2086, 2112-2113; DESIGN-LOG.md M26.

Findings:
1. [praise] The empty screen still passes the five-second test: one blue Choose files, one URL field, "No scenes yet" (phone-00).
2. [claim] R7 F4 (waiting status) is withdrawn in the log, not fixed. The status still reads "kitchen.webm: 4 scenes found" (phone-03). The log is now honest.
3. [defect, non-blocking] R7 F5 is unresolved: the tab still wraps, "Scenes 9 · 1 waiting" on two lines (phone-03, 05, 05a). Line 2086 is unchanged.
4. [defect, non-blocking] R7 F6 is unresolved: phone-03 cuts the first card's Leave out and Remove at the stack edge. The desktop (desktop-05) is clean.
5. [praise] The desktop silence card and Leave out and Remove read clearly (desktop-05). The export status gives both lengths (desktop-12).
6. [defect, non-blocking] phone-08 is named overlay tracks but shows the Scenes pane, so it is no phone render of B and C.

Verdict: ACCEPT (no blocking item; F3, F4 and F6 are polish deferred for the third round).

Requested change:
- Shorten the tab label to "Scenes 4 +1", or move the waiting count out of it.
- Scroll the first card's action row into the stack, or pin the stack's foot below it.
- Capture phone-08 on the Tracks tab.